/**
 * Central registry for component metadata and protection rules
 */

import type { ComponentMetadata } from './types';

export class ComponentRegistry {
  private static instance: ComponentRegistry;
  private components: Map<string, ComponentMetadata> = new Map();
  private nameToMetadata: Map<string, ComponentMetadata> = new Map();

  private constructor() {}

  static getInstance(): ComponentRegistry {
    if (!ComponentRegistry.instance) {
      ComponentRegistry.instance = new ComponentRegistry();
    }
    return ComponentRegistry.instance;
  }

  register(metadata: ComponentMetadata): void {
    this.components.set(metadata.id, metadata);
    this.nameToMetadata.set(metadata.name, metadata);
  }

  getById(id: string): ComponentMetadata | undefined {
    return this.components.get(id);
  }

  getByName(name: string): ComponentMetadata | undefined {
    return this.nameToMetadata.get(name);
  }

  isLocked(componentName: string): boolean {
    const metadata = this.getByName(componentName);
    return metadata?.protectionLevel === 'locked';
  }

  isProtected(componentName: string): boolean {
    const metadata = this.getByName(componentName);
    return metadata?.protectionLevel === 'protected';
  }

  isModifiable(componentName: string): boolean {
    const metadata = this.getByName(componentName);
    return metadata?.protectionLevel === 'modifiable';
  }

  getAllProtected(): ComponentMetadata[] {
    return Array.from(this.components.values()).filter(
      c => c.protectionLevel === 'locked' || c.protectionLevel === 'protected'
    );
  }

  clear(): void {
    this.components.clear();
    this.nameToMetadata.clear();
  }
}
