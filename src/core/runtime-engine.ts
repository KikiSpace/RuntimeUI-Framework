/**
 * Runtime Engine - Main orchestrator for AI-assisted UI modifications
 */

import { ComponentRegistry } from './registry';
import { ConstraintsManager } from './constraints';
import { CodeValidator } from './validator';
import { APIGuard } from './api-guard';
import {
  AIGenerationConstraints,
  RuntimeContext,
  ValidationResult,
  DataAccessPolicy,
  ModificationRequest,
  ModificationResult,
} from './types';

export class RuntimeEngine {
  private registry = ComponentRegistry.getInstance();
  private validator = new CodeValidator();
  private history: Array<{ code: string; timestamp: number; rollbackToken: string }> = [];
  private currentConstraints: AIGenerationConstraints;

  constructor(constraints?: Partial<AIGenerationConstraints>) {
    this.currentConstraints = ConstraintsManager.createConstraints(constraints);
  }

  /**
   * Main entry point: Process AI-generated code modification
   */
  async processModification(request: ModificationRequest): Promise<ModificationResult> {
    console.log('[RuntimeEngine] Processing modification request...');
    console.log('[RuntimeEngine] User Query:', request.userQuery);

    // Step 1: Validate the generated code
    const validation = this.validator.validate(
      request.generatedCode,
      this.currentConstraints
    );

    if (!validation.valid) {
      console.error('[RuntimeEngine] Validation failed:', validation.errors);
      return {
        success: false,
        validation,
      };
    }

    // Step 2: Check for warnings
    if (validation.warnings.length > 0) {
      console.warn('[RuntimeEngine] Validation warnings:', validation.warnings);
    }

    // Step 3: Sandbox test
    const sandboxResult = await this.validator.testInSandbox(request.generatedCode);
    if (!sandboxResult.success) {
      validation.errors.push(`Sandbox test failed: ${sandboxResult.error}`);
      return {
        success: false,
        validation,
      };
    }

    // Step 4: Apply the modification
    const rollbackToken = this.saveToHistory(request.generatedCode);

    console.log('[RuntimeEngine] Modification applied successfully');

    return {
      success: true,
      validation,
      appliedCode: request.generatedCode,
      rollbackToken,
    };
  }

  /**
   * Rollback to a previous state
   */
  rollback(token: string): boolean {
    const entry = this.history.find(h => h.rollbackToken === token);
    if (!entry) {
      console.error('[RuntimeEngine] Rollback token not found');
      return false;
    }

    console.log('[RuntimeEngine] Rolling back to:', token);
    // In production, this would restore the previous component state
    return true;
  }

  /**
   * Update constraints at runtime
   */
  updateConstraints(constraints: Partial<AIGenerationConstraints>): void {
    this.currentConstraints = ConstraintsManager.createConstraints({
      ...this.currentConstraints,
      ...constraints,
    });
    console.log('[RuntimeEngine] Constraints updated:', this.currentConstraints);
  }

  /**
   * Get current constraints
   */
  getConstraints(): AIGenerationConstraints {
    return { ...this.currentConstraints };
  }

  /**
   * Create a secure execution context for components
   */
  createSecureContext(policy: DataAccessPolicy) {
    return {
      fetch: APIGuard.createSecureFetch(policy),
      // Add more secure APIs as needed
    };
  }

  private saveToHistory(code: string): string {
    const rollbackToken = `rollback_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
    this.history.push({
      code,
      timestamp: Date.now(),
      rollbackToken,
    });

    // Keep only last 10 modifications
    if (this.history.length > 10) {
      this.history.shift();
    }

    return rollbackToken;
  }

  /**
   * Get modification history
   */
  getHistory() {
    return [...this.history];
  }
}
