/**
 * Decorators for component protection
 */

import type { ComponentMetadata, ProtectionLevel, OperationType, DataAccessPolicy } from './types';
import { ComponentRegistry } from './registry';

const registry = ComponentRegistry.getInstance();

export interface ProtectedOptions {
  allowedOperations?: OperationType[];
  maxSize?: number;
  dataAccess?: DataAccessPolicy;
}

/**
 * Marks a component as completely locked - AI cannot modify
 */
export function Locked(target: any) {
  const metadata: ComponentMetadata = {
    id: generateComponentId(target),
    name: target.name,
    protectionLevel: 'locked',
    allowedOperations: [],
  };
  registry.register(metadata);
  return target;
}

/**
 * Marks a component as protected with specific constraints
 */
export function Protected(options: ProtectedOptions = {}) {
  return function (target: any) {
    const metadata: ComponentMetadata = {
      id: generateComponentId(target),
      name: target.name,
      protectionLevel: 'protected',
      allowedOperations: options.allowedOperations || ['read-only'],
      maxSize: options.maxSize,
      dataAccess: options.dataAccess,
    };
    registry.register(metadata);
    return target;
  };
}

/**
 * Explicitly marks a component as AI-modifiable with constraints
 */
export function AIModifiable(options: ProtectedOptions = {}) {
  return function (target: any) {
    const metadata: ComponentMetadata = {
      id: generateComponentId(target),
      name: target.name,
      protectionLevel: 'modifiable',
      allowedOperations: options.allowedOperations || ['full-control'],
      maxSize: options.maxSize || 500,
      dataAccess: options.dataAccess || {
        canReadData: true,
        canWriteData: false,
      },
    };
    registry.register(metadata);
    return target;
  };
}

function generateComponentId(target: any): string {
  return `${target.name}_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
}
