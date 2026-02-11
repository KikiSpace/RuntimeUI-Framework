/**
 * Dynamic Component Executor
 * Safely executes AI-generated React component code at runtime
 */

import React from 'react';
// @ts-ignore - Babel standalone doesn't have types
import * as Babel from '@babel/standalone';

export interface DynamicComponentResult {
  success: boolean;
  component?: React.ComponentType<any>;
  error?: string;
}

export function executeComponentCode(code: string): DynamicComponentResult {
  try {
    // Remove code fences if present
    let cleanCode = code
      .replace(/```jsx\n?/g, '')
      .replace(/```javascript\n?/g, '')
      .replace(/```tsx\n?/g, '')
      .replace(/```\n?/g, '')
      .trim();

    console.log('🔧 Executing component code...');

    // Remove 'export' keywords - they don't work in Function constructor
    cleanCode = cleanCode.replace(/export\s+(default\s+)?class/g, 'class');
    cleanCode = cleanCode.replace(/export\s+(default\s+)?/g, '');

    // Extract component name from class definition
    const classMatch = cleanCode.match(/class\s+(\w+)\s+extends/);
    const componentName = classMatch ? classMatch[1] : null;

    if (!componentName) {
      return {
        success: false,
        error: 'Could not find component class name',
      };
    }

    console.log('Found component:', componentName);

    // Use Babel to transpile JSX to plain JavaScript
    const transpiled = Babel.transform(cleanCode, {
      presets: ['react'],
      filename: 'dynamic-component.jsx',
    });

    const transpiledCode = transpiled.code;
    console.log('Transpiled code:', transpiledCode.substring(0, 300) + '...');

    // Create a safe execution context
    // We'll use Function constructor instead of eval for better scoping
    const componentFactory = new Function(
      'React',
      `
      ${transpiledCode}

      // Return the component by name
      return ${componentName};
      `
    );

    // Execute with React context
    const ComponentClass = componentFactory(React);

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
