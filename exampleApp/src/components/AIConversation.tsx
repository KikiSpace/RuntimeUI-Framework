/**
 * AI Conversation UI - The interface for runtime UI modifications
 */

import React from 'react';
import type { UIModificationRequest, UIModificationResult } from '../types';

interface AIConversationProps {
  onModificationRequest: (query: string) => Promise<UIModificationResult>;
}

interface AIConversationState {
  messages: Array<{
    id: string;
    type: 'user' | 'system' | 'success' | 'error';
    content: string;
    timestamp: number;
  }>;
  inputValue: string;
  isProcessing: boolean;
  isOpen: boolean;
}

export class AIConversation extends React.Component<
  AIConversationProps,
  AIConversationState
> {
  private messagesEndRef = React.createRef<HTMLDivElement>();

  state: AIConversationState = {
    messages: [
      {
        id: '0',
        type: 'system',
        content:
          '👋 Hi! I can help you customize the UI. Try saying:\n\n• "Show videos in 4 columns"\n• "Make video cards bigger"\n• "Use dark theme for cards"\n• "Make grid more compact"',
        timestamp: Date.now(),
      },
    ],
    inputValue: '',
    isProcessing: false,
    isOpen: false,
  };

  componentDidUpdate(
    prevProps: AIConversationProps,
    prevState: AIConversationState
  ) {
    if (prevState.messages.length !== this.state.messages.length) {
      this.scrollToBottom();
    }
  }

  scrollToBottom = () => {
    this.messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const { inputValue } = this.state;

    if (!inputValue.trim() || this.state.isProcessing) return;

    // Add user message
    const userMessage = {
      id: Date.now().toString(),
      type: 'user' as const,
      content: inputValue,
      timestamp: Date.now(),
    };

    this.setState({
      messages: [...this.state.messages, userMessage],
      inputValue: '',
      isProcessing: true,
    });

    try {
      // Process the modification
      const result = await this.props.onModificationRequest(inputValue);

      // Add result message
      const resultMessage = {
        id: (Date.now() + 1).toString(),
        type: result.success ? ('success' as const) : ('error' as const),
        content: result.success
          ? `✓ ${result.message}`
          : `✗ ${result.message}\n\n${result.errors?.join('\n') || ''}`,
        timestamp: Date.now(),
      };

      this.setState((state) => ({
        messages: [...state.messages, resultMessage],
        isProcessing: false,
      }));
    } catch (error) {
      const errorMessage = {
        id: (Date.now() + 1).toString(),
        type: 'error' as const,
        content: `Error: ${error instanceof Error ? error.message : 'Unknown error'}`,
        timestamp: Date.now(),
      };

      this.setState((state) => ({
        messages: [...state.messages, errorMessage],
        isProcessing: false,
      }));
    }
  };

  toggleOpen = () => {
    this.setState((state) => ({ isOpen: !state.isOpen }));
  };

  render() {
    const { messages, inputValue, isProcessing, isOpen } = this.state;

    return (
      <div className="fixed bottom-4 right-4 z-50">
        {/* Toggle Button */}
        {!isOpen && (
          <button
            onClick={this.toggleOpen}
            className="bg-gradient-to-r from-purple-600 to-blue-600 text-white px-6 py-3 rounded-full shadow-lg hover:shadow-xl transition-all transform hover:scale-105 flex items-center gap-2"
          >
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z"
              />
            </svg>
            Customize UI with AI
          </button>
        )}

        {/* Chat Panel */}
        {isOpen && (
          <div className="bg-white rounded-lg shadow-2xl border border-gray-200 w-96 flex flex-col h-[600px]">
            {/* Header */}
            <div className="bg-gradient-to-r from-purple-600 to-blue-600 text-white px-4 py-3 rounded-t-lg flex items-center justify-between">
              <div className="flex items-center gap-2">
                <svg
                  className="w-5 h-5"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm-1-13h2v6h-2zm0 8h2v2h-2z" />
                </svg>
                <h3 className="font-semibold">AI UI Customizer</h3>
              </div>
              <button
                onClick={this.toggleOpen}
                className="hover:bg-white hover:bg-opacity-20 rounded p-1 transition-colors"
              >
                <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              </button>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-gray-50">
              {messages.map((message) => (
                <div
                  key={message.id}
                  className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[80%] px-4 py-2 rounded-lg whitespace-pre-line ${
                      message.type === 'user'
                        ? 'bg-blue-600 text-white'
                        : message.type === 'success'
                          ? 'bg-green-100 text-green-900 border border-green-300'
                          : message.type === 'error'
                            ? 'bg-red-100 text-red-900 border border-red-300'
                            : 'bg-white text-gray-800 border border-gray-200'
                    }`}
                  >
                    {message.content}
                  </div>
                </div>
              ))}

              {isProcessing && (
                <div className="flex justify-start">
                  <div className="bg-white px-4 py-2 rounded-lg border border-gray-200">
                    <div className="flex gap-1">
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                      <div
                        className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"
                        style={{ animationDelay: '0.1s' }}
                      ></div>
                      <div
                        className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"
                        style={{ animationDelay: '0.2s' }}
                      ></div>
                    </div>
                  </div>
                </div>
              )}

              <div ref={this.messagesEndRef} />
            </div>

            {/* Input */}
            <form onSubmit={this.handleSubmit} className="p-4 border-t">
              <div className="flex gap-2">
                <input
                  type="text"
                  value={inputValue}
                  onChange={(e) => this.setState({ inputValue: e.target.value })}
                  placeholder="Describe how you want to change the UI..."
                  className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 text-sm"
                  disabled={isProcessing}
                />
                <button
                  type="submit"
                  disabled={isProcessing || !inputValue.trim()}
                  className="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors"
                >
                  <svg
                    className="w-5 h-5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"
                    />
                  </svg>
                </button>
              </div>
            </form>
          </div>
        )}
      </div>
    );
  }
}
