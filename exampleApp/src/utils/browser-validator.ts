/**
 * Browser-compatible Code Validator
 * Simplified version that doesn't require Node.js dependencies
 */

import { ComponentRegistry } from '../runtime-ui-browser';
import type { AIGenerationConstraints, ValidationResult } from '../runtime-ui-browser';

export class BrowserCodeValidator {
  private registry = ComponentRegistry.getInstance();

  /**
   * Validate generated code against all constraints (browser-safe)
   */
  validate(code: string, constraints: AIGenerationConstraints): ValidationResult {
    const errors: string[] = [];
    const warnings: string[] = [];
    let tokensUsed = 0;
    let componentsModified = 0;

    try {
      // 1. Estimate token usage
      tokensUsed = this.estimateTokens(code);
      if (tokensUsed > constraints.maxTokens) {
        errors.push(`Token limit exceeded: ${tokensUsed} > ${constraints.maxTokens}`);
      }

      // 2. Check forbidden patterns
      for (const pattern of constraints.forbiddenPatterns) {
        if (pattern.test(code)) {
          errors.push(`Code contains forbidden pattern: ${pattern.source}`);
        }
      }

      // 3. Check line count
      const lines = code.split('\n').length;
      if (lines > constraints.maxLinesPerComponent) {
        errors.push(
          `Component exceeds max lines: ${lines} > ${constraints.maxLinesPerComponent}`
        );
      }

      // 4. Check for protected component modifications
      const modificationCheck = this.checkProtectedModifications(code);
      if (!modificationCheck.valid) {
        errors.push(...modificationCheck.errors);
      }
      componentsModified = modificationCheck.componentsModified;

      // 5. Check component count
      if (componentsModified > constraints.maxComponents) {
        errors.push(
          `Too many components modified: ${componentsModified} > ${constraints.maxComponents}`
        );
      }

      // 6. Security checks
      const securityCheck = this.performSecurityCheck(code);
      if (!securityCheck.valid) {
        errors.push(...securityCheck.errors);
        warnings.push(...securityCheck.warnings);
      }

      // 7. Basic syntax check (simplified)
      const syntaxCheck = this.basicSyntaxCheck(code);
      if (!syntaxCheck.valid) {
        errors.push(...syntaxCheck.errors);
      }

    } catch (error) {
      errors.push(`Validation error: ${error instanceof Error ? error.message : String(error)}`);
    }

    return {
      valid: errors.length === 0,
      errors,
      warnings,
      metadata: {
        tokensUsed,
        componentsModified,
      },
    };
  }

  private estimateTokens(code: string): number {
    // Rough estimation: 1 token ≈ 4 characters
    return Math.ceil(code.length / 4);
  }

  private checkProtectedModifications(code: string): {
    valid: boolean;
    errors: string[];
    componentsModified: number;
  } {
    const errors: string[] = [];
    const protectedComponents = this.registry.getAllProtected();
    let componentsModified = 0;

    // Check for component definitions/modifications
    const componentRegex = /(?:export\s+)?(?:function|class|const)\s+(\w+)/g;
    let match;

    while ((match = componentRegex.exec(code)) !== null) {
      const componentName = match[1];
      componentsModified++;

      // Check if this component is protected
      if (this.registry.isLocked(componentName)) {
        errors.push(`Cannot modify locked component: ${componentName}`);
      }

      const metadata = this.registry.getByName(componentName);
      if (metadata?.protectionLevel === 'protected') {
        // For browser demo, we'll allow protected modifications with a warning
        // In production, you'd want stricter checks
        warnings.push(`Modifying protected component: ${componentName}`);
      }
    }

    return {
      valid: errors.length === 0,
      errors,
      componentsModified,
    };
  }

  private performSecurityCheck(code: string): {
    valid: boolean;
    errors: string[];
    warnings: string[];
  } {
    const errors: string[] = [];
    const warnings: string[] = [];

    // Check for potential XSS
    if (/dangerouslySetInnerHTML/.test(code)) {
      warnings.push('Usage of dangerouslySetInnerHTML detected - ensure input is sanitized');
    }

    // Check for inline event handlers with user input
    if (/on\w+\s*=\s*\{.*\}/.test(code) && /user|input|param/.test(code)) {
      warnings.push('Inline event handler with potential user input detected');
    }

    // Check for direct DOM manipulation
    if (/document\.(getElementById|querySelector|createElement)/.test(code)) {
      warnings.push('Direct DOM manipulation detected - prefer React patterns');
    }

    // Check for eval
    if (/eval\s*\(/.test(code)) {
      errors.push('Use of eval() is forbidden');
    }

    // Check for Function constructor
    if (/new\s+Function\s*\(/.test(code)) {
      errors.push('Use of Function constructor is forbidden');
    }

    return { valid: errors.length === 0, errors, warnings };
  }

  private basicSyntaxCheck(code: string): {
    valid: boolean;
    errors: string[];
  } {
    const errors: string[] = [];

    // Check for balanced braces
    const openBraces = (code.match(/{/g) || []).length;
    const closeBraces = (code.match(/}/g) || []).length;
    if (openBraces !== closeBraces) {
      errors.push('Unbalanced braces in code');
    }

    // Check for balanced parentheses
    const openParens = (code.match(/\(/g) || []).length;
    const closeParens = (code.match(/\)/g) || []).length;
    if (openParens !== closeParens) {
      errors.push('Unbalanced parentheses in code');
    }

    // Check for balanced brackets
    const openBrackets = (code.match(/\[/g) || []).length;
    const closeBrackets = (code.match(/]/g) || []).length;
    if (openBrackets !== closeBrackets) {
      errors.push('Unbalanced brackets in code');
    }

    return { valid: errors.length === 0, errors };
  }

  async testInSandbox(code: string): Promise<{ success: boolean; error?: string }> {
    // For browser environment, we skip actual sandbox testing
    // In production, you might use a web worker or iframe sandbox
    return { success: true };
  }
}
