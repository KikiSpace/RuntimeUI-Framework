/**
 * Browser-safe RuntimeUI exports
 */

// Core
export { ComponentRegistry } from './registry';
export { ConstraintsManager } from './constraints';
export { APIGuard, DataStoreGuard } from './api-guard';

// Decorators
export { Locked, Protected, AIModifiable } from './decorators';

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
} from './types';
