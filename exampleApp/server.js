/**
 * Backend API Server for RuntimeUI Example App
 * Handles AI API calls to avoid CORS issues
 */

import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(express.json());

/**
 * Detect if the request is for grid modification, new component, or component removal
 */
function detectRequestType(query) {
  const lowerQuery = query.toLowerCase();

  // Component removal keywords
  const removalKeywords = ['remove', 'delete', 'clear', 'dismiss', 'hide', 'get rid of'];
  const isRemoval = removalKeywords.some(keyword => lowerQuery.includes(keyword));

  if (isRemoval) {
    return 'remove_component';
  }

  // Grid modification keywords
  const gridKeywords = ['column', 'grid', 'layout', 'row', 'compact', 'spacing', 'gap'];
  const isGridModification = gridKeywords.some(keyword => lowerQuery.includes(keyword));

  // New component keywords
  const newComponentKeywords = ['timer', 'counter', 'clock', 'button', 'add', 'create'];
  const isNewComponent = newComponentKeywords.some(keyword => lowerQuery.includes(keyword));

  if (isGridModification && !isNewComponent) {
    return 'grid_modification';
  } else if (isNewComponent) {
    return 'new_component';
  }

  // Default to grid modification for ambiguous cases
  return 'grid_modification';
}

/**
 * Generate prompts based on request type
 */
function generatePromptForType(query, requestType) {
  if (requestType === 'grid_modification') {
    return `User wants: "${query}"

Generate ONLY this pattern - replace X with the number of columns the user requested:

<div className="grid grid-cols-1 md:grid-cols-X lg:grid-cols-X gap-6">

CRITICAL:
- If user says "2 columns" → use grid-cols-2 for BOTH md: and lg:
- If user says "3 columns" → use grid-cols-3 for BOTH md: and lg:
- If user says "4 columns" → use grid-cols-4 for BOTH md: and lg:

Return the COMPLETE VideoGrid class component:
export class VideoGrid extends React.Component {
  render() {
    return (
      <div className="grid grid-cols-1 md:grid-cols-X lg:grid-cols-X gap-6">
        {this.props.videos.map((video) => (
          <VideoCard key={video.id} video={video} />
        ))}
      </div>
    );
  }
}

Replace X with the correct number!`;
  } else {
    // New component
    return `User wants: "${query}"

Generate a STANDALONE React class component for this request.

Requirements:
- Use React.Component class syntax
- Include useState or state management if needed (use this.state and this.setState)
- Use Tailwind CSS for styling
- Make it self-contained and ready to render
- Component should be named based on its purpose (Timer, Counter, etc.)
- Return ONLY the component code, no explanations

Example structure:
export class Timer extends React.Component {
  constructor(props) {
    super(props);
    this.state = { time: 0 };
  }

  componentDidMount() {
    // Setup logic
  }

  componentWillUnmount() {
    // Cleanup logic
  }

  render() {
    return (
      <div className="...">
        {/* Component JSX */}
      </div>
    );
  }
}

Generate the component now!`;
  }
}

/**
 * Generate UI modification code using Claude (Anthropic)
 * Tries multiple models in order: claude-3-5-sonnet-latest → claude-3-sonnet-latest
 */
async function generateWithClaude(userQuery, requestType) {
  const ANTHROPIC_API_KEY = process.env.VITE_ANTHROPIC_API_KEY;

  if (!ANTHROPIC_API_KEY || ANTHROPIC_API_KEY === 'your_anthropic_api_key_here') {
    throw new Error('Claude API key not configured');
  }

  const prompt = generatePromptForType(userQuery, requestType);

  // Try models in order of preference (use "latest" aliases which always work)
  const models = ['claude-3-5-sonnet-latest', 'claude-3-sonnet-20240229'];

  for (const model of models) {
    try {
      const response = await fetch('https://api.anthropic.com/v1/messages', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-api-key': ANTHROPIC_API_KEY,
          'anthropic-version': '2023-06-01',
        },
        body: JSON.stringify({
          model: model,
          max_tokens: 2000,
          messages: [
            {
              role: 'user',
              content: prompt,
            },
          ],
        }),
      });

      if (response.ok) {
        const data = await response.json();
        const generatedCode = data.content[0].text;
        console.log(`✓ Claude succeeded with model: ${model}`);
        console.log('📝 Generated code preview:', generatedCode.substring(0, 300) + '...');
        return generatedCode;
      }

      // If not ok, try next model
      const errorData = await response.json();
      if (errorData.error?.type === 'not_found_error') {
        console.log(`Model ${model} not found, trying next...`);
        continue;
      }

      // For other errors, throw
      throw new Error(`Claude API error: ${JSON.stringify(errorData)}`);
    } catch (error) {
      // If it's the last model, throw the error
      if (model === models[models.length - 1]) {
        throw error;
      }
      // Otherwise continue to next model
      console.log(`Model ${model} failed, trying next...`);
    }
  }

  throw new Error('All Claude models failed');
}

/**
 * Generate UI modification code using OpenAI
 * Tries multiple models in order: gpt-4o → gpt-4o-mini → gpt-3.5-turbo
 */
async function generateWithOpenAI(userQuery, requestType) {
  const OPENAI_API_KEY = process.env.VITE_OPENAI_API_KEY;

  if (!OPENAI_API_KEY || OPENAI_API_KEY === 'your_openai_api_key_here') {
    throw new Error('OpenAI API key not configured');
  }

  const prompt = generatePromptForType(userQuery, requestType);

  // Try models in order of preference
  const models = ['gpt-4o', 'gpt-4o-mini', 'gpt-3.5-turbo'];

  for (const model of models) {
    try {
      const response = await fetch('https://api.openai.com/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${OPENAI_API_KEY}`,
        },
        body: JSON.stringify({
          model: model,
          messages: [
            {
              role: 'system',
              content:
                'You are a React component code generator. Generate only valid React component code using Tailwind CSS classes. Return only the component code, no explanations.',
            },
            {
              role: 'user',
              content: prompt,
            },
          ],
          temperature: 0.7,
          max_tokens: 1000,
        }),
      });

      if (response.ok) {
        const data = await response.json();
        const generatedCode = data.choices[0].message.content;
        console.log(`✓ OpenAI succeeded with model: ${model}`);
        console.log('📝 Generated code preview:', generatedCode.substring(0, 300) + '...');
        return generatedCode;
      }

      // If not ok, try next model
      const errorData = await response.json();
      if (errorData.error?.code === 'model_not_found') {
        console.log(`Model ${model} not available, trying next...`);
        continue;
      }

      // For other errors, throw
      throw new Error(`OpenAI API error: ${JSON.stringify(errorData)}`);
    } catch (error) {
      // If it's the last model, throw the error
      if (model === models[models.length - 1]) {
        throw error;
      }
      // Otherwise continue to next model
      console.log(`Model ${model} failed, trying next...`);
    }
  }

  throw new Error('All OpenAI models failed');
}

/**
 * Mock AI responses for when AI API is not available
 */
function generateMockAICode(query, requestType) {
  const lowerQuery = query.toLowerCase();

  // Handle new component requests
  if (requestType === 'new_component') {
    if (lowerQuery.includes('timer')) {
      return `// Timer component to track time spent on site
export class Timer extends React.Component {
  constructor(props) {
    super(props);
    this.state = { seconds: 0 };
    this.interval = null;
  }

  componentDidMount() {
    this.interval = setInterval(() => {
      this.setState({ seconds: this.state.seconds + 1 });
    }, 1000);
  }

  componentWillUnmount() {
    if (this.interval) {
      clearInterval(this.interval);
    }
  }

  formatTime(seconds) {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    return \`\${hours.toString().padStart(2, '0')}:\${minutes.toString().padStart(2, '0')}:\${secs.toString().padStart(2, '0')}\`;
  }

  render() {
    return (
      <div className="fixed top-4 right-4 bg-gradient-to-r from-purple-600 to-blue-600 text-white px-6 py-3 rounded-lg shadow-lg">
        <div className="text-sm font-semibold mb-1">Time on Site</div>
        <div className="text-2xl font-bold font-mono">{this.formatTime(this.state.seconds)}</div>
      </div>
    );
  }
}`;
    }

    if (lowerQuery.includes('counter')) {
      return `// Counter component
export class Counter extends React.Component {
  constructor(props) {
    super(props);
    this.state = { count: 0 };
  }

  render() {
    return (
      <div className="fixed bottom-4 left-4 bg-white border-2 border-gray-300 px-6 py-4 rounded-lg shadow-lg">
        <div className="text-gray-700 text-lg font-semibold mb-2">Counter</div>
        <div className="text-4xl font-bold text-blue-600 mb-3">{this.state.count}</div>
        <div className="flex gap-2">
          <button
            onClick={() => this.setState({ count: this.state.count + 1 })}
            className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600">
            +
          </button>
          <button
            onClick={() => this.setState({ count: this.state.count - 1 })}
            className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600">
            -
          </button>
          <button
            onClick={() => this.setState({ count: 0 })}
            className="bg-gray-500 text-white px-4 py-2 rounded hover:bg-gray-600">
            Reset
          </button>
        </div>
      </div>
    );
  }
}`;
    }
  }

  // Grid layout changes
  if (lowerQuery.includes('3 column') || lowerQuery.includes('three column')) {
    return `// Updated VideoGrid to show 3 columns
export class VideoGrid extends React.Component {
  render() {
    return (
      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-3 gap-6">
        {this.props.videos.map((video) => (
          <VideoCard key={video.id} video={video} />
        ))}
      </div>
    );
  }
}`;
  }

  if (lowerQuery.includes('4 column') || lowerQuery.includes('four column')) {
    return `// Updated VideoGrid to show 4 columns
export class VideoGrid extends React.Component {
  render() {
    return (
      <div className="grid grid-cols-1 md:grid-cols-4 lg:grid-cols-4 gap-4">
        {this.props.videos.map((video) => (
          <VideoCard key={video.id} video={video} />
        ))}
      </div>
    );
  }
}`;
  }

  if (lowerQuery.includes('2 column') || lowerQuery.includes('two column')) {
    return `// Updated VideoGrid to show 2 columns
export class VideoGrid extends React.Component {
  render() {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8">
        {this.props.videos.map((video) => (
          <VideoCard key={video.id} video={video} />
        ))}
      </div>
    );
  }
}`;
  }

  // Default response
  return `// Updated VideoGrid with custom styling
export class VideoGrid extends React.Component {
  render() {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 p-4">
        {this.props.videos.map((video) => (
          <VideoCard key={video.id} video={video} />
        ))}
      </div>
    );
  }
}`;
}

/**
 * API Endpoint: Generate UI modification
 */
app.post('/api/generate', async (req, res) => {
  try {
    const { query } = req.body;

    if (!query) {
      return res.status(400).json({ error: 'Query is required' });
    }

    console.log('🤖 Received query:', query);

    // Detect request type
    const requestType = detectRequestType(query);
    console.log(`📋 Request type: ${requestType}`);

    // Handle component removal - no need for AI code generation
    if (requestType === 'remove_component') {
      console.log('🗑️ Component removal request detected');

      // Parse how many or which components to remove
      let removeCount = 'all'; // Default: remove all
      const numberMatch = query.match(/\b(\d+)\b/);
      if (numberMatch) {
        removeCount = parseInt(numberMatch[1]);
      }

      return res.json({
        code: '', // No code needed for removal
        aiProvider: 'system',
        requestType: 'remove_component',
        removeCount: removeCount,
      });
    }

    let generatedCode;
    let aiProvider = 'mock';

    // Try Claude first (recommended)
    try {
      console.log('Trying Claude API...');
      generatedCode = await generateWithClaude(query, requestType);
      aiProvider = 'claude';
      console.log('✓ Claude API succeeded');
    } catch (claudeError) {
      console.log('Claude failed:', claudeError.message);

      // Try OpenAI as fallback
      try {
        console.log('Trying OpenAI API...');
        generatedCode = await generateWithOpenAI(query, requestType);
        aiProvider = 'openai';
        console.log('✓ OpenAI API succeeded');
      } catch (openaiError) {
        console.log('OpenAI failed:', openaiError.message);

        // Use mock responses
        console.log('Using mock responses...');
        generatedCode = generateMockAICode(query, requestType);
        aiProvider = 'mock';
      }
    }

    console.log('\n' + '='.repeat(60));
    console.log('FULL GENERATED CODE:');
    console.log('='.repeat(60));
    console.log(generatedCode);
    console.log('='.repeat(60) + '\n');

    res.json({
      code: generatedCode,
      aiProvider,
      requestType,
    });
  } catch (error) {
    console.error('Error generating code:', error);
    res.status(500).json({ error: error.message });
  }
});

/**
 * Health check endpoint
 */
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

const server = app.listen(PORT, () => {
  console.log(`\n🚀 RuntimeUI Backend Server running on http://localhost:${PORT}`);
  console.log(`📡 API endpoint: http://localhost:${PORT}/api/generate\n`);
});

// Handle server errors
server.on('error', (error) => {
  if (error.code === 'EADDRINUSE') {
    console.error(`\n❌ Error: Port ${PORT} is already in use!`);
    console.error('\n💡 Solutions:');
    console.error(`   1. Kill the process: lsof -ti:${PORT} | xargs kill -9`);
    console.error(`   2. Use a different port: PORT=3002 npm run server`);
    console.error(`   3. Check if server is already running in another terminal\n`);
    process.exit(1);
  } else {
    console.error('\n❌ Server error:', error);
    process.exit(1);
  }
});
