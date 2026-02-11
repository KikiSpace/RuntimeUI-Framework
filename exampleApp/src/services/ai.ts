/**
 * AI Service for generating UI modifications
 * Supports both Anthropic Claude and OpenAI
 */

const ANTHROPIC_API_KEY = import.meta.env.VITE_ANTHROPIC_API_KEY;
const OPENAI_API_KEY = import.meta.env.VITE_OPENAI_API_KEY;

/**
 * Mock AI responses for when OpenAI API is not available
 */
function generateMockAICode(query: string): string {
  const lowerQuery = query.toLowerCase();

  // Grid layout changes
  if (lowerQuery.includes('3 column') || lowerQuery.includes('three column')) {
    return `
      // Updated VideoGrid to show 3 columns
      export class VideoGrid extends React.Component {
        render() {
          return (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {this.props.videos.map((video) => (
                <VideoCard key={video.id} video={video} />
              ))}
            </div>
          );
        }
      }
    `;
  }

  if (lowerQuery.includes('4 column') || lowerQuery.includes('four column')) {
    return `
      // Updated VideoGrid to show 4 columns
      export class VideoGrid extends React.Component {
        render() {
          return (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {this.props.videos.map((video) => (
                <VideoCard key={video.id} video={video} />
              ))}
            </div>
          );
        }
      }
    `;
  }

  if (lowerQuery.includes('2 column') || lowerQuery.includes('two column')) {
    return `
      // Updated VideoGrid to show 2 columns
      export class VideoGrid extends React.Component {
        render() {
          return (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {this.props.videos.map((video) => (
                <VideoCard key={video.id} video={video} />
              ))}
            </div>
          );
        }
      }
    `;
  }

  // Color/theme changes
  if (lowerQuery.includes('dark') || lowerQuery.includes('black')) {
    return `
      // Updated VideoCard with dark theme
      export class VideoCard extends React.Component {
        render() {
          return (
            <div className="bg-gray-900 rounded-lg overflow-hidden shadow-lg hover:shadow-2xl transition-shadow cursor-pointer border border-gray-700">
              <img src={this.props.video.thumbnail} className="w-full h-48 object-cover" />
              <div className="p-4 bg-gray-800">
                <h3 className="font-semibold text-lg mb-2 text-white line-clamp-2">
                  {this.props.video.title}
                </h3>
                <p className="text-sm text-gray-300">{this.props.video.channelTitle}</p>
              </div>
            </div>
          );
        }
      }
    `;
  }

  if (lowerQuery.includes('blue') || lowerQuery.includes('accent')) {
    return `
      // Updated VideoCard with blue accent
      export class VideoCard extends React.Component {
        render() {
          return (
            <div className="bg-white rounded-lg overflow-hidden shadow-lg hover:shadow-2xl transition-shadow cursor-pointer border-2 border-blue-500">
              <img src={this.props.video.thumbnail} className="w-full h-48 object-cover" />
              <div className="p-4">
                <h3 className="font-semibold text-lg mb-2 text-blue-900 line-clamp-2">
                  {this.props.video.title}
                </h3>
                <p className="text-sm text-blue-600">{this.props.video.channelTitle}</p>
              </div>
            </div>
          );
        }
      }
    `;
  }

  // Card size changes
  if (lowerQuery.includes('bigger') || lowerQuery.includes('larger')) {
    return `
      // Updated VideoCard with larger size
      export class VideoCard extends React.Component {
        render() {
          return (
            <div className="bg-white rounded-lg overflow-hidden shadow-lg hover:shadow-2xl transition-shadow cursor-pointer">
              <img src={this.props.video.thumbnail} className="w-full h-64 object-cover" />
              <div className="p-6">
                <h3 className="font-bold text-2xl mb-3 line-clamp-2">
                  {this.props.video.title}
                </h3>
                <p className="text-base text-gray-600 mb-2">{this.props.video.channelTitle}</p>
                <p className="text-sm text-gray-500 line-clamp-3">{this.props.video.description}</p>
              </div>
            </div>
          );
        }
      }
    `;
  }

  if (lowerQuery.includes('smaller') || lowerQuery.includes('compact')) {
    return `
      // Updated VideoCard with compact size
      export class VideoCard extends React.Component {
        render() {
          return (
            <div className="bg-white rounded overflow-hidden shadow hover:shadow-lg transition-shadow cursor-pointer">
              <img src={this.props.video.thumbnail} className="w-full h-32 object-cover" />
              <div className="p-2">
                <h3 className="font-semibold text-sm mb-1 line-clamp-2">
                  {this.props.video.title}
                </h3>
                <p className="text-xs text-gray-600">{this.props.video.channelTitle}</p>
              </div>
            </div>
          );
        }
      }
    `;
  }

  // Default response
  return `
    // Updated VideoGrid with custom styling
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
    }
  `;
}

/**
 * Generate UI modification code using Claude (Anthropic)
 */
async function generateWithClaude(userQuery: string): Promise<string> {
  const response = await fetch('https://api.anthropic.com/v1/messages', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-api-key': ANTHROPIC_API_KEY!,
      'anthropic-version': '2023-06-01',
    },
    body: JSON.stringify({
      model: 'claude-3-5-sonnet-20241022',
      max_tokens: 2000,
      messages: [
        {
          role: 'user',
          content: `You are a React component code generator. Generate ONLY valid React class component code using Tailwind CSS classes.

User request: ${userQuery}

Requirements:
- Return ONLY the component code, no explanations
- Use React class component syntax
- Use Tailwind CSS for styling
- Keep it under 200 lines
- Make sure it's syntactically correct

Example format:
export class ComponentName extends React.Component {
  render() {
    return (
      <div className="...">
        {/* component content */}
      </div>
    );
  }
}`,
        },
      ],
    }),
  });

  if (!response.ok) {
    const error = await response.text();
    throw new Error(`Claude API error: ${error}`);
  }

  const data = await response.json();
  return data.content[0].text;
}

/**
 * Generate UI modification code using OpenAI
 */
async function generateWithOpenAI(userQuery: string): Promise<string> {
  const response = await fetch('https://api.openai.com/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${OPENAI_API_KEY}`,
    },
    body: JSON.stringify({
      model: 'gpt-4',
      messages: [
        {
          role: 'system',
          content:
            'You are a React component code generator. Generate only valid React component code using Tailwind CSS classes. Return only the component code, no explanations.',
        },
        {
          role: 'user',
          content: `Generate React component code for this request: ${userQuery}. The component should be a class component using Tailwind CSS.`,
        },
      ],
      temperature: 0.7,
      max_tokens: 1000,
    }),
  });

  if (!response.ok) {
    const error = await response.text();
    throw new Error(`OpenAI API error: ${error}`);
  }

  const data = await response.json();
  return data.choices[0].message.content;
}

/**
 * Generate UI modification code using AI
 * Tries Claude first (recommended), then OpenAI, then falls back to mock
 */
export async function generateUIModification(userQuery: string): Promise<string> {
  // Try Claude first (best for coding)
  if (ANTHROPIC_API_KEY && ANTHROPIC_API_KEY !== 'your_anthropic_api_key_here') {
    console.log('🤖 Using Claude (Anthropic) for AI generation...');
    try {
      return await generateWithClaude(userQuery);
    } catch (error) {
      console.error('Claude API error:', error);
      console.log('Falling back to mock responses...');
    }
  }

  // Try OpenAI as fallback
  if (OPENAI_API_KEY && OPENAI_API_KEY !== 'your_openai_api_key_here') {
    console.log('🤖 Using OpenAI for AI generation...');
    try {
      return await generateWithOpenAI(userQuery);
    } catch (error) {
      console.error('OpenAI API error:', error);
      console.log('Falling back to mock responses...');
    }
  }

  // Use mock responses if no API keys
  console.log('📝 Using mock AI responses (no API keys configured)');
  await new Promise((resolve) => setTimeout(resolve, 1000)); // Simulate AI delay
  return generateMockAICode(userQuery);
}
