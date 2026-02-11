/**
 * Utility helpers for RuntimeUI
 */

import { AIGenerationConstraints, ValidationResult } from '../core/types';

/**
 * Create a human-readable summary of validation results
 */
export function formatValidationResult(result: ValidationResult): string {
  const lines: string[] = [];

  lines.push(`Validation: ${result.valid ? 'PASSED ✓' : 'FAILED ✗'}`);
  lines.push('');

  if (result.metadata) {
    lines.push('Metadata:');
    if (result.metadata.tokensUsed) {
      lines.push(`  - Tokens used: ${result.metadata.tokensUsed}`);
    }
    if (result.metadata.componentsModified) {
      lines.push(`  - Components modified: ${result.metadata.componentsModified}`);
    }
    lines.push('');
  }

  if (result.errors.length > 0) {
    lines.push('Errors:');
    result.errors.forEach(error => lines.push(`  ✗ ${error}`));
    lines.push('');
  }

  if (result.warnings.length > 0) {
    lines.push('Warnings:');
    result.warnings.forEach(warning => lines.push(`  ⚠ ${warning}`));
    lines.push('');
  }

  return lines.join('\n');
}

/**
 * Calculate complexity score for generated code
 */
export function calculateComplexity(code: string): number {
  let score = 0;

  // Line count
  const lines = code.split('\n').length;
  score += lines * 0.5;

  // Nesting depth
  const maxNesting = getMaxNestingDepth(code);
  score += maxNesting * 10;

  // Number of functions
  const functionCount = (code.match(/function\s+\w+/g) || []).length;
  score += functionCount * 5;

  // Number of conditionals
  const conditionalCount = (code.match(/\b(if|else|switch|case)\b/g) || []).length;
  score += conditionalCount * 3;

  // Number of loops
  const loopCount = (code.match(/\b(for|while|forEach|map)\b/g) || []).length;
  score += loopCount * 3;

  return Math.round(score);
}

function getMaxNestingDepth(code: string): number {
  let maxDepth = 0;
  let currentDepth = 0;

  for (const char of code) {
    if (char === '{') {
      currentDepth++;
      maxDepth = Math.max(maxDepth, currentDepth);
    } else if (char === '}') {
      currentDepth--;
    }
  }

  return maxDepth;
}

/**
 * Estimate how long code will take to execute (in ms)
 */
export function estimateExecutionTime(code: string): number {
  const complexity = calculateComplexity(code);

  // Rough estimation: higher complexity = longer execution
  // Base execution: 10ms
  // Each complexity point: +0.5ms
  return 10 + complexity * 0.5;
}

/**
 * Check if code is likely safe based on heuristics
 */
export function quickSafetyCheck(code: string): {
  safe: boolean;
  issues: string[];
} {
  const issues: string[] = [];

  // Known dangerous patterns
  const dangerousPatterns = [
    { pattern: /eval\s*\(/, message: 'Contains eval()' },
    { pattern: /Function\s*\(/, message: 'Contains Function constructor' },
    { pattern: /__proto__/, message: 'Prototype pollution risk' },
    { pattern: /constructor\[/, message: 'Constructor access' },
    { pattern: /document\.cookie/, message: 'Cookie access' },
    { pattern: /localStorage/, message: 'LocalStorage access' },
    { pattern: /sessionStorage/, message: 'SessionStorage access' },
  ];

  for (const { pattern, message } of dangerousPatterns) {
    if (pattern.test(code)) {
      issues.push(message);
    }
  }

  return {
    safe: issues.length === 0,
    issues,
  };
}

/**
 * Generate a suggested constraint profile based on code analysis
 */
export function suggestConstraints(code: string): Partial<AIGenerationConstraints> {
  const lines = code.split('\n').length;
  const complexity = calculateComplexity(code);

  const suggestions: Partial<AIGenerationConstraints> = {};

  // Suggest max lines based on current code
  suggestions.maxLinesPerComponent = Math.max(100, Math.ceil(lines * 1.5));

  // Suggest token limit
  const estimatedTokens = Math.ceil(code.length / 4);
  suggestions.maxTokens = Math.max(2000, estimatedTokens * 2);

  // Suggest component limit based on complexity
  suggestions.maxComponents = complexity > 100 ? 5 : 10;

  return suggestions;
}

/**
 * Diff two versions of code
 */
export function diffCode(
  oldCode: string,
  newCode: string
): {
  added: number;
  removed: number;
  changed: number;
} {
  const oldLines = oldCode.split('\n');
  const newLines = newCode.split('\n');

  let added = 0;
  let removed = 0;
  let changed = 0;

  const maxLen = Math.max(oldLines.length, newLines.length);

  for (let i = 0; i < maxLen; i++) {
    const oldLine = oldLines[i];
    const newLine = newLines[i];

    if (!oldLine && newLine) {
      added++;
    } else if (oldLine && !newLine) {
      removed++;
    } else if (oldLine !== newLine) {
      changed++;
    }
  }

  return { added, removed, changed };
}

/**
 * Extract component names from code
 */
export function extractComponentNames(code: string): string[] {
  const names: string[] = [];

  // Class components
  const classMatches = code.matchAll(/class\s+(\w+)\s+extends/g);
  for (const match of classMatches) {
    names.push(match[1]);
  }

  // Function components (starting with capital letter)
  const funcMatches = code.matchAll(/function\s+([A-Z]\w+)/g);
  for (const match of funcMatches) {
    names.push(match[1]);
  }

  // Arrow function components
  const arrowMatches = code.matchAll(/const\s+([A-Z]\w+)\s*=\s*\(/g);
  for (const match of arrowMatches) {
    names.push(match[1]);
  }

  return [...new Set(names)]; // Remove duplicates
}

/**
 * Sanitize user input before passing to AI
 */
export function sanitizeUserQuery(query: string): string {
  // Remove potential injection attempts
  return query
    .replace(/<script>/gi, '')
    .replace(/<\/script>/gi, '')
    .replace(/javascript:/gi, '')
    .replace(/on\w+\s*=/gi, '')
    .trim()
    .slice(0, 500); // Max 500 chars
}

/**
 * Format bytes to human-readable size
 */
export function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(2)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

/**
 * Get code statistics
 */
export function getCodeStats(code: string) {
  return {
    bytes: code.length,
    bytesFormatted: formatBytes(code.length),
    lines: code.split('\n').length,
    characters: code.length,
    words: code.split(/\s+/).length,
    components: extractComponentNames(code).length,
    complexity: calculateComplexity(code),
    estimatedTokens: Math.ceil(code.length / 4),
    estimatedExecutionTime: estimateExecutionTime(code),
  };
}
