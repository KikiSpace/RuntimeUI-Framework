/**
 * Main App Component
 * Integrates YouTube Search with RuntimeUI Framework
 */

import React from 'react';
import { ConstraintsManager, ComponentRegistry } from './runtime-ui';
import { BrowserCodeValidator } from './utils/browser-validator';
import { executeComponentCode, DynamicComponentRegistry } from './utils/dynamic-component';
import { Header } from './components/Header';
import { SearchBar } from './components/SearchBar';
import { VideoGrid } from './components/VideoGrid';
import { AIConversation } from './components/AIConversation';
import { searchYouTube, getTrendingVideos } from './services/youtube';
import { generateUIModification } from './services/ai';
import type { YouTubeVideo, UIModificationResult } from './types';

interface AppState {
  videos: YouTubeVideo[];
  isLoading: boolean;
  hasSearched: boolean;
  currentQuery: string;
  gridClassName?: string; // Dynamic grid class from AI
  dynamicComponents: Map<string, React.ComponentType<any>>; // Dynamic components from AI
  componentCounter: number; // Counter for unique component IDs
}

export class App extends React.Component<{}, AppState> {
  private validator: BrowserCodeValidator;
  private constraints: any;

  constructor(props: {}) {
    super(props);

    // Initialize browser-compatible validator
    this.validator = new BrowserCodeValidator();

    // Set up constraints
    this.constraints = ConstraintsManager.createConstraints({
      maxTokens: 4000,
      maxComponents: 5,
      maxLinesPerComponent: 300,
      allowedLibraries: ['react', 'react-dom'],
      forbiddenPatterns: [
        /eval\(/,
        /Function\(/,
        /dangerouslySetInnerHTML/,
        /localStorage/,
        /sessionStorage/,
      ],
    });

    this.state = {
      videos: [],
      isLoading: false,
      hasSearched: false,
      currentQuery: '',
      dynamicComponents: new Map(),
      componentCounter: 0,
    };
  }

  async componentDidMount() {
    // Load trending videos on mount
    this.loadTrendingVideos();
  }

  loadTrendingVideos = async () => {
    this.setState({ isLoading: true });
    try {
      const result = await getTrendingVideos();
      this.setState({
        videos: result.videos,
        isLoading: false,
        hasSearched: false,
      });
    } catch (error) {
      console.error('Error loading trending videos:', error);
      this.setState({ isLoading: false });
    }
  };

  handleSearch = async (query: string) => {
    this.setState({ isLoading: true, currentQuery: query });

    try {
      const result = await searchYouTube(query);
      this.setState({
        videos: result.videos,
        isLoading: false,
        hasSearched: true,
      });
    } catch (error) {
      console.error('Search error:', error);
      this.setState({ isLoading: false });
    }
  };

  /**
   * Extract className from generated code
   * Looks specifically for grid layout classes
   */
  extractClassNameFromCode = (code: string): string | null => {
    // Try to find className that contains "grid" (for grid layouts)
    const gridClassMatch = code.match(/className="([^"]*grid[^"]*)"/);
    if (gridClassMatch && gridClassMatch[1]) {
      console.log('✓ Found grid className:', gridClassMatch[1]);
      return gridClassMatch[1];
    }

    // Fallback: try any className
    const classNameMatch = code.match(/className="([^"]+)"/);
    if (classNameMatch && classNameMatch[1]) {
      console.log('✓ Found className:', classNameMatch[1]);
      return classNameMatch[1];
    }

    console.log('⚠️ No className found in generated code');
    return null;
  };

  handleAIModification = async (userQuery: string): Promise<UIModificationResult> => {
    console.log('🤖 AI Modification Request:', userQuery);

    try {
      // Step 1: Call backend API to generate code (fixes CORS)
      const response = await fetch('http://localhost:3001/api/generate', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ query: userQuery }),
      });

      if (!response.ok) {
        throw new Error(`Backend API error: ${response.status}`);
      }

      const { code: generatedCode, aiProvider, requestType, removeCount } = await response.json();
      console.log(`📝 Generated Code (via ${aiProvider}, type: ${requestType}):`, generatedCode);

      // Handle component removal
      if (requestType === 'remove_component') {
        const componentsToRemove = this.state.dynamicComponents;
        const componentIds = Array.from(componentsToRemove.keys());

        if (componentIds.length === 0) {
          return {
            success: false,
            message: 'No components to remove',
            errors: [],
          };
        }

        let removedCount = 0;

        if (removeCount === 'all') {
          // Remove all components
          this.setState({ dynamicComponents: new Map() });
          removedCount = componentIds.length;
          console.log(`🗑️ Removed all ${removedCount} dynamic components`);
        } else {
          // Remove specific number of components (most recent first)
          const newComponents = new Map(componentsToRemove);
          const toRemove = componentIds.slice(-removeCount); // Remove last N components

          toRemove.forEach(id => {
            newComponents.delete(id);
            removedCount++;
          });

          this.setState({ dynamicComponents: newComponents });
          console.log(`🗑️ Removed ${removedCount} dynamic component(s)`);
        }

        return {
          success: true,
          message: `Removed ${removedCount} component(s) successfully!`,
          warnings: [],
        };
      }

      // Step 2: Validate using browser-compatible validator (only for code generation requests)
      const validation = this.validator.validate(generatedCode, this.constraints);

      console.log('✓ Validation Result:', validation);

      if (validation.valid) {
        console.log('\n' + '='.repeat(60));
        console.log('GENERATED CODE RECEIVED:');
        console.log('='.repeat(60));
        console.log(generatedCode);
        console.log('='.repeat(60) + '\n');

        // Handle different request types
        if (requestType === 'new_component') {
          // Step 3a: Execute and render new component
          const result = executeComponentCode(generatedCode);

          if (result.success && result.component) {
            const componentId = `dynamic_${this.state.componentCounter}`;
            const newComponents = new Map(this.state.dynamicComponents);
            newComponents.set(componentId, result.component);

            this.setState({
              dynamicComponents: newComponents,
              componentCounter: this.state.componentCounter + 1,
            }, () => {
              console.log(`✓ Dynamic component added: ${componentId}`);
            });

            return {
              success: true,
              message: `New component added successfully using ${aiProvider}!`,
              warnings: validation.warnings,
            };
          } else {
            return {
              success: false,
              message: 'Failed to execute component',
              errors: [result.error || 'Unknown error'],
            };
          }
        } else {
          // Step 3b: Extract className for grid modification
          const newClassName = this.extractClassNameFromCode(generatedCode);

          if (newClassName) {
            console.log('✓ Extracted className:', newClassName);
            console.log('Current gridClassName:', this.state.gridClassName);

            // Step 4: Apply the modification by updating state
            this.setState({ gridClassName: newClassName }, () => {
              console.log('✓ State updated! New gridClassName:', this.state.gridClassName);
            });

            return {
              success: true,
              message: `UI updated successfully using ${aiProvider}! ${validation.warnings.length > 0 ? '\n\nNote: ' + validation.warnings.join(', ') : ''}`,
              warnings: validation.warnings,
            };
          } else {
            // Fallback: Still mark as success but no visual change
            console.warn('⚠️ No className extracted from generated code!');
            return {
              success: true,
              message: `Code validated but no visual changes detected. Try: "Show videos in 2 columns" or "Use 4 column layout"`,
              warnings: validation.warnings,
            };
          }
        }
      } else {
        return {
          success: false,
          message: 'Cannot apply this modification',
          errors: validation.errors,
          warnings: validation.warnings,
        };
      }
    } catch (error) {
      console.error('AI Modification Error:', error);

      // Show helpful error message if backend is not running
      if (error instanceof TypeError && error.message.includes('fetch')) {
        return {
          success: false,
          message: 'Backend server not running. Please run: npm run server',
          errors: ['Backend API is not available. Start the server with: npm run server in a separate terminal.'],
        };
      }

      return {
        success: false,
        message: 'Error processing modification',
        errors: [error instanceof Error ? error.message : 'Unknown error'],
      };
    }
  };

  render() {
    const { videos, isLoading, hasSearched, currentQuery, gridClassName, dynamicComponents } = this.state;

    return (
      <div className="min-h-screen bg-gray-50">
        <Header />

        {/* Render Dynamic Components */}
        {Array.from(dynamicComponents.entries()).map(([id, Component]) => (
          <Component key={id} />
        ))}

        <main className="container mx-auto px-6 py-8">
          {/* Search Section */}
          <div className="mb-8">
            <SearchBar onSearch={this.handleSearch} isLoading={isLoading} />

            {/* Search Status */}
            <div className="text-center mt-4">
              {isLoading ? (
                <p className="text-gray-600">Searching...</p>
              ) : hasSearched ? (
                <p className="text-gray-600">
                  Found {videos.length} results for "{currentQuery}"
                </p>
              ) : (
                <p className="text-gray-600">Showing trending videos</p>
              )}
            </div>
          </div>

          {/* Video Grid */}
          <VideoGrid videos={videos} gridClassName={gridClassName} />

          {/* Info Box */}
          <div className="mt-12 bg-gradient-to-r from-purple-50 to-blue-50 border-2 border-purple-200 rounded-lg p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-3 flex items-center gap-2">
              <svg
                className="w-6 h-6 text-purple-600"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm-1-13h2v6h-2zm0 8h2v2h-2z" />
              </svg>
              RuntimeUI Framework Demo
            </h2>
            <p className="text-gray-700 mb-4">
              This app demonstrates the RuntimeUI framework. Click the "Customize UI
              with AI" button in the bottom-right corner to personalize the interface!
            </p>

            <div className="grid md:grid-cols-3 gap-4 text-sm">
              <div className="bg-white p-3 rounded border border-green-200">
                <div className="font-semibold text-green-800 mb-1">
                  ✨ AI-Modifiable
                </div>
                <div className="text-gray-600">
                  VideoCard, VideoGrid - Fully customizable
                </div>
              </div>

              <div className="bg-white p-3 rounded border border-yellow-200">
                <div className="font-semibold text-yellow-800 mb-1">
                  🛡️ Protected
                </div>
                <div className="text-gray-600">
                  Header, SearchBar - Style only
                </div>
              </div>

              <div className="bg-white p-3 rounded border border-red-200">
                <div className="font-semibold text-red-800 mb-1">🔒 Locked</div>
                <div className="text-gray-600">
                  API calls, Search logic - Cannot modify
                </div>
              </div>
            </div>

            <div className="mt-4 text-sm text-gray-600">
              <p className="font-semibold mb-2">Try these commands:</p>
              <ul className="space-y-1">
                <li>• "Show videos in 4 columns"</li>
                <li>• "Make video cards bigger"</li>
                <li>• "Use dark theme for cards"</li>
                <li>• "Make the grid more compact"</li>
              </ul>
            </div>
          </div>
        </main>

        {/* AI Conversation UI */}
        <AIConversation onModificationRequest={this.handleAIModification} />
      </div>
    );
  }
}
