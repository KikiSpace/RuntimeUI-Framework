/**
 * SearchBar Component - Protected
 * Users can update styling but not the search functionality
 */

import React from 'react';
import { Protected } from '../runtime-ui-browser';

interface SearchBarProps {
  onSearch: (query: string) => void;
  isLoading?: boolean;
}

interface SearchBarState {
  query: string;
}

/**
 * @Protected - Search functionality is protected
 * AI can only update styling, not the search logic
 */
@Protected({
  allowedOperations: ['update-style'],
  maxSize: 150,
})
export class SearchBar extends React.Component<SearchBarProps, SearchBarState> {
  state: SearchBarState = {
    query: '',
  };

  handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const { query } = this.state;
    if (query.trim()) {
      this.props.onSearch(query.trim());
    }
  };

  handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    this.setState({ query: e.target.value });
  };

  render() {
    const { isLoading } = this.props;
    const { query } = this.state;

    return (
      <form onSubmit={this.handleSubmit} className="w-full max-w-3xl mx-auto">
        <div className="flex gap-2">
          <input
            type="text"
            value={query}
            onChange={this.handleChange}
            placeholder="Search YouTube videos..."
            className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent text-lg"
            disabled={isLoading}
          />
          <button
            type="submit"
            disabled={isLoading || !query.trim()}
            className="px-8 py-3 bg-red-600 text-white rounded-lg font-semibold hover:bg-red-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors"
          >
            {isLoading ? 'Searching...' : 'Search'}
          </button>
        </div>
      </form>
    );
  }
}
