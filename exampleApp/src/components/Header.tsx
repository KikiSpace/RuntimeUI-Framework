/**
 * Header Component - Protected
 * Brand identity is protected, only styling can be modified
 */

import React from 'react';
import { Protected } from '../runtime-ui-browser';

/**
 * @Protected - Header structure is protected
 * AI can only update colors and spacing, not content
 */
@Protected({
  allowedOperations: ['update-style'],
  maxSize: 100,
})
export class Header extends React.Component {
  render() {
    return (
      <header className="bg-gradient-to-r from-red-600 to-red-700 text-white shadow-lg">
        <div className="container mx-auto px-6 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <svg
                className="w-10 h-10"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M21.582 7.186c-.252-1.346-1.123-2.407-2.384-2.633C16.254 4.046 12 4 12 4s-4.254.046-7.198.553c-1.261.226-2.132 1.287-2.384 2.633C2.046 9.86 2 12 2 12s.046 2.14.418 4.814c.252 1.346 1.123 2.407 2.384 2.633C7.746 19.954 12 20 12 20s4.254-.046 7.198-.553c1.261-.226 2.132-1.287 2.384-2.633C21.954 14.14 22 12 22 12s-.046-2.14-.418-4.814zM10 15V9l5.196 3L10 15z" />
              </svg>
              <div>
                <h1 className="text-2xl font-bold">YouTube Search</h1>
                <p className="text-sm text-red-100">
                  Powered by RuntimeUI Framework
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <span className="text-sm bg-white bg-opacity-20 px-3 py-1 rounded-full">
                AI-Customizable UI
              </span>
            </div>
          </div>
        </div>
      </header>
    );
  }
}
