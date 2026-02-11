/**
 * Browser-safe exports from RuntimeUI framework
 * Only exports modules that work in browser environment
 */

// Core exports (browser-safe)
export { ComponentRegistry } from '../../../src/core/registry';
export { ConstraintsManager } from '../../../src/core/constraints';
export { APIGuard, DataStoreGuard } from '../../../src/core/api-guard';

// Decorators (browser-safe)
export { Locked, Protected, AIModifiable } from '../../../src/core/decorators';

// Types (always safe)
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
} from '../../../src/core/types';

// React components (browser-safe)
export { SecureComponent, withProtection, useSecureFetch } from '../../../src/react/component-wrapper';

// NOTE: We intentionally exclude:
// - CodeValidator (requires Node.js @typescript-eslint/parser)
// - RuntimeEngine (uses CodeValidator)
// These are replaced by BrowserCodeValidator in utils/browser-validator.ts
