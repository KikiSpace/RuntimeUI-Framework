/**
 * Code Validator - Validates AI-generated code before execution
 */

import { parse } from '@typescript-eslint/parser';
import { ComponentRegistry } from './registry';
import { ConstraintsManager } from './constraints';
import { AIGenerationConstraints, ValidationResult } from './types';

export class CodeValidator {
  private registry = ComponentRegistry.getInstance();

  /**
   * Validate generated code against all constraints
   */
  validate(code: string, constraints: AIGenerationConstraints): ValidationResult {
    const errors: string[] = [];
    const warnings: string[] = [];
    let tokensUsed = 0;
    let componentsModified = 0;

    try {
      // 1. Check constraints (forbidden patterns, size limits)
      const constraintCheck = ConstraintsManager.validateConstraints(code, constraints);
      if (!constraintCheck.valid) {
        errors.push(...constraintCheck.violations);
      }

      // 2. Estimate token usage
      tokensUsed = ConstraintsManager.estimateTokens(code);
      if (tokensUsed > constraints.maxTokens) {
        errors.push(`Token limit exceeded: ${tokensUsed} > ${constraints.maxTokens}`);
      }

      // 3. Parse code and check for protected component modifications
      const modificationCheck = this.checkProtectedModifications(code);
      if (!modificationCheck.valid) {
        errors.push(...modificationCheck.errors);
      }
      componentsModified = modificationCheck.componentsModified;

      // 4. Check component count
      if (componentsModified > constraints.maxComponents) {
        errors.push(
          `Too many components modified: ${componentsModified} > ${constraints.maxComponents}`
        );
      }

      // 5. Static analysis for security issues
      const securityCheck = this.performSecurityCheck(code);
      if (!securityCheck.valid) {
        errors.push(...securityCheck.errors);
        warnings.push(...securityCheck.warnings);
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

  /**
   * Check if code modifies protected components
   */
  private checkProtectedModifications(code: string): {
    valid: boolean;
    errors: string[];
    componentsModified: number;
  } {
    const errors: string[] = [];
    const protectedComponents = this.registry.getAllProtected();
    let componentsModified = 0;

    // Check for component definitions/modifications
    const componentRegex = /(?:function|class|const)\s+(\w+)/g;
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
        // Check if operation is allowed
        const operation = this.detectOperation(code, componentName);
        if (!metadata.allowedOperations?.includes(operation)) {
          errors.push(
            `Operation '${operation}' not allowed on protected component: ${componentName}`
          );
        }
      }
    }

    return {
      valid: errors.length === 0,
      errors,
      componentsModified,
    };
  }

  private detectOperation(code: string, componentName: string): any {
    // Simplified operation detection
    if (code.includes(`${componentName} = `)) return 'full-control';
    if (code.includes('style=')) return 'update-style';
    if (code.includes('children')) return 'update-children';
    if (code.includes('props')) return 'update-props';
    return 'read-only';
  }

  /**
   * Perform security-focused static analysis
   */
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

    return { valid: errors.length === 0, errors, warnings };
  }

  /**
   * Sandbox execution test
   */
  async testInSandbox(code: string): Promise<{ success: boolean; error?: string }> {
    try {
      // In production, this would execute in an isolated VM
      // For now, we'll just do syntax validation
      const ast = parse(code, {
        ecmaVersion: 2020,
        sourceType: 'module',
        ecmaFeatures: { jsx: true },
      });

      return { success: true };
    } catch (error) {
      return {
        success: false,
        error: error instanceof Error ? error.message : String(error),
      };
    }
  }
}
