/**
 * Core types for RuntimeUI framework
 */

export type ProtectionLevel = 'locked' | 'protected' | 'modifiable';

export interface ComponentMetadata {
  id: string;
  name: string;
  protectionLevel: ProtectionLevel;
  maxSize?: number; // Max lines of code
  allowedOperations?: OperationType[];
  dataAccess?: DataAccessPolicy;
}

export type OperationType =
  | 'read-only'
  | 'update-props'
  | 'update-style'
  | 'update-children'
  | 'full-control';

export interface DataAccessPolicy {
  canReadData: boolean;
  canWriteData: boolean;
  allowedEndpoints?: string[];
  forbiddenEndpoints?: string[];
}

export interface AIGenerationConstraints {
  maxTokens: number;
  maxComponents: number;
  maxLinesPerComponent: number;
  allowedLibraries: string[];
  forbiddenPatterns: RegExp[];
  mustUseTemplates?: boolean;
}

export interface ValidationResult {
  valid: boolean;
  errors: string[];
  warnings: string[];
  metadata?: {
    tokensUsed?: number;
    componentsModified?: number;
  };
}

export interface RuntimeContext {
  user: {
    id: string;
    permissions: string[];
  };
  constraints: AIGenerationConstraints;
  protectedComponents: Set<string>;
}

export interface ModificationRequest {
  userQuery: string;
  targetComponents?: string[];
  generatedCode: string;
  context?: RuntimeContext;
}

export interface ModificationResult {
  success: boolean;
  validation: ValidationResult;
  appliedCode?: string;
  rollbackToken?: string;
}
