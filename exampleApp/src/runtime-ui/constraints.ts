/**
 * AI Generation Constraints Manager
 */

import type { AIGenerationConstraints } from './types';

export class ConstraintsManager {
  private static defaultConstraints: AIGenerationConstraints = {
    maxTokens: 4000,
    maxComponents: 10,
    maxLinesPerComponent: 200,
    allowedLibraries: ['react', 'react-dom'],
    forbiddenPatterns: [
      /eval\(/,
      /Function\(/,
      /require\(/,
      /import\(/,
      /fetch\(/,  // Force use of proxy
      /XMLHttpRequest/,
      /localStorage/,
      /sessionStorage/,
      /document\.cookie/,
      /__proto__/,
      /constructor\[/,
    ],
  };

  static createConstraints(overrides?: Partial<AIGenerationConstraints>): AIGenerationConstraints {
    return {
      ...this.defaultConstraints,
      ...overrides,
    };
  }

  static validateConstraints(
    code: string,
    constraints: AIGenerationConstraints
  ): { valid: boolean; violations: string[] } {
    const violations: string[] = [];

    // Check forbidden patterns
    for (const pattern of constraints.forbiddenPatterns) {
      if (pattern.test(code)) {
        violations.push(`Code contains forbidden pattern: ${pattern.source}`);
      }
    }

    // Check line count
    const lines = code.split('\n').length;
    if (lines > constraints.maxLinesPerComponent) {
      violations.push(
        `Component exceeds max lines: ${lines} > ${constraints.maxLinesPerComponent}`
      );
    }

    // Check for only allowed libraries (simplified check)
    const importRegex = /import.*from\s+['"]([^'"]+)['"]/g;
    let match;
    while ((match = importRegex.exec(code)) !== null) {
      const library = match[1].split('/')[0];
      if (!constraints.allowedLibraries.includes(library)) {
        violations.push(`Unauthorized library import: ${library}`);
      }
    }

    return {
      valid: violations.length === 0,
      violations,
    };
  }

  static estimateTokens(code: string): number {
    // Rough estimation: 1 token ≈ 4 characters
    return Math.ceil(code.length / 4);
  }
}
