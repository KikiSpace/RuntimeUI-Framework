/**
 * API Guard - Proxy layer for all data access
 * Prevents direct API calls and enforces data access policies
 */

import type { DataAccessPolicy } from './types';

export interface APIEndpoint {
  path: string;
  method: 'GET' | 'POST' | 'PUT' | 'DELETE';
  protected: boolean;
  requiresAuth?: boolean;
}

export class APIGuard {
  private static endpoints: Map<string, APIEndpoint> = new Map();
  private static requestLog: Array<{ endpoint: string; timestamp: number; allowed: boolean }> = [];

  /**
   * Register a protected API endpoint
   */
  static registerEndpoint(endpoint: APIEndpoint): void {
    this.endpoints.set(endpoint.path, endpoint);
  }

  /**
   * Create a proxied fetch function that enforces policies
   */
  static createSecureFetch(policy: DataAccessPolicy) {
    return async (url: string, options?: RequestInit): Promise<Response> => {
      const method = options?.method || 'GET';

      // Check if endpoint is allowed
      const allowed = this.isEndpointAllowed(url, policy);

      this.requestLog.push({
        endpoint: url,
        timestamp: Date.now(),
        allowed,
      });

      if (!allowed) {
        throw new Error(`API access denied: ${url} is not in allowed endpoints`);
      }

      // Check read/write permissions
      if (['POST', 'PUT', 'DELETE'].includes(method) && !policy.canWriteData) {
        throw new Error(`Write access denied for: ${url}`);
      }

      if (method === 'GET' && !policy.canReadData) {
        throw new Error(`Read access denied for: ${url}`);
      }

      // Proceed with actual fetch through secure proxy
      return this.proxyFetch(url, options);
    };
  }

  private static isEndpointAllowed(url: string, policy: DataAccessPolicy): boolean {
    // Check forbidden list first
    if (policy.forbiddenEndpoints?.some(pattern => url.includes(pattern))) {
      return false;
    }

    // If allowedEndpoints is defined, URL must match
    if (policy.allowedEndpoints && policy.allowedEndpoints.length > 0) {
      return policy.allowedEndpoints.some(pattern => url.includes(pattern));
    }

    // Check if endpoint is registered as protected
    const endpoint = this.endpoints.get(url);
    if (endpoint?.protected) {
      return false; // Protected endpoints require explicit permission
    }

    return true;
  }

  private static async proxyFetch(url: string, options?: RequestInit): Promise<Response> {
    // In production, this would route through a secure backend proxy
    // For now, we'll use standard fetch with validation
    console.log('[APIGuard] Proxied request:', url, options);
    return fetch(url, options);
  }

  static getRequestLog() {
    return [...this.requestLog];
  }

  static clearLog() {
    this.requestLog = [];
  }
}

/**
 * Data Store Guard - Protects local data access
 */
export class DataStoreGuard {
  private static protectedKeys: Set<string> = new Set();

  /**
   * Mark certain data keys as protected
   */
  static protect(key: string): void {
    this.protectedKeys.add(key);
  }

  /**
   * Create a proxied data access object
   */
  static createSecureStore<T extends Record<string, any>>(
    store: T,
    policy: DataAccessPolicy
  ): T {
    return new Proxy(store, {
      get: (target, prop: string) => {
        if (this.protectedKeys.has(prop) && !policy.canReadData) {
          throw new Error(`Read access denied for protected key: ${prop}`);
        }
        return (target as any)[prop];
      },
      set: (target, prop: string, value) => {
        if (this.protectedKeys.has(prop) && !policy.canWriteData) {
          throw new Error(`Write access denied for protected key: ${prop}`);
        }
        (target as any)[prop] = value;
        return true;
      },
    });
  }
}
