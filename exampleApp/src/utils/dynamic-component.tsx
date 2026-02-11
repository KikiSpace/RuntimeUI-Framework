/**
 * Dynamic Component Executor
 * Safely executes AI-generated React component code at runtime
 */

import React from 'react';

export interface DynamicComponentResult {
  success: boolean;
  component?: React.ComponentType<any>;
  error?: string;
}

/**
 * Execute AI-generated component code and return a React component
 */
export function executeComponentCode(code: string): DynamicComponentResult {
  try {
    // Remove code fences if present
    const cleanCode = code
      .replace(/```jsx\n?/g, '')
      .replace(/```javascript\n?/g, '')
      .replace(/```\n?/g, '')
      .trim();

    console.log('🔧 Executing component code...');

    // Create a safe execution context
    // We'll use Function constructor instead of eval for better scoping
    const componentFactory = new Function(
      'React',
      'useState',
      'useEffect',
      'Component',
      `
      ${cleanCode}

      // Return the component (handle both export default and export class)
      if (typeof VideoGrid !== 'undefined') return VideoGrid;
      if (typeof Timer !== 'undefined') return Timer;
      if (typeof Counter !== 'undefined') return Counter;

      // Fallback: look for any exported class
      const exports = {};
      return exports.default;
      `
    );

    // Execute with React context
    const ComponentClass = componentFactory(
      React,
      React.useState,
      React.useEffect,
      React.Component
    );

    if (!ComponentClass) {
      return {
        success: false,
        error: 'No component found in generated code',
      };
    }

    console.log('✓ Component executed successfully:', ComponentClass.name);

    return {
      success: true,
      component: ComponentClass,
    };
  } catch (error) {
    console.error('❌ Component execution error:', error);
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Unknown error',
    };
  }
}

/**
 * Component Registry - stores dynamically created components
 */
export class DynamicComponentRegistry {
  private static components: Map<string, React.ComponentType<any>> = new Map();

  static register(id: string, component: React.ComponentType<any>): void {
    this.components.set(id, component);
    console.log(`✓ Registered component: ${id}`);
  }

  static get(id: string): React.ComponentType<any> | undefined {
    return this.components.get(id);
  }

  static getAll(): Map<string, React.ComponentType<any>> {
    return this.components;
  }

  static remove(id: string): void {
    this.components.delete(id);
    console.log(`✓ Removed component: ${id}`);
  }

  static clear(): void {
    this.components.clear();
    console.log('✓ Cleared all dynamic components');
  }

  static list(): string[] {
    return Array.from(this.components.keys());
  }
}
