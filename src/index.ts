/**
 * RuntimeUI Framework - Main Export
 */

// Core
export { RuntimeEngine } from './core/runtime-engine';
export { ComponentRegistry } from './core/registry';
export { ConstraintsManager } from './core/constraints';
export { CodeValidator } from './core/validator';
export { APIGuard, DataStoreGuard } from './core/api-guard';

// Decorators
export { Locked, Protected, AIModifiable } from './core/decorators';

// Types
export type {
  ProtectionLevel,
  ComponentMetadata,
  OperationType,
  DataAccessPolicy,
  AIGenerationConstraints,
  ValidationResult,
  RuntimeContext,
  ModificationRequest,
  ModificationResult,
} from './core/types';

// React Components
export { SecureComponent, withProtection, useSecureFetch } from './react/component-wrapper';

// Utilities
export {
  formatValidationResult,
  calculateComplexity,
  estimateExecutionTime,
  quickSafetyCheck,
  suggestConstraints,
  diffCode,
  extractComponentNames,
  sanitizeUserQuery,
  formatBytes,
  getCodeStats,
} from './utils/helpers';
