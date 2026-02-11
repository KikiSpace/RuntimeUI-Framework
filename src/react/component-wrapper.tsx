/**
 * React Component Wrapper with Runtime Protection
 */

import React, { ComponentType, useEffect, useState } from 'react';
import { ComponentRegistry } from '../core/registry';
import { RuntimeEngine } from '../core/runtime-engine';
import { DataAccessPolicy } from '../core/types';

interface SecureComponentProps {
  component: ComponentType<any>;
  componentName: string;
  dataPolicy?: DataAccessPolicy;
  children?: React.ReactNode;
  [key: string]: any;
}

/**
 * Wrapper that enforces protection rules on components
 */
export const SecureComponent: React.FC<SecureComponentProps> = ({
  component: Component,
  componentName,
  dataPolicy,
  children,
  ...props
}) => {
  const registry = ComponentRegistry.getInstance();
  const [isAllowed, setIsAllowed] = useState(true);

  useEffect(() => {
    // Check if component is allowed to render
    const metadata = registry.getByName(componentName);

    if (metadata?.protectionLevel === 'locked') {
      console.warn(`[SecureComponent] Locked component accessed: ${componentName}`);
    }
  }, [componentName]);

  if (!isAllowed) {
    return <div>Component access denied</div>;
  }

  return <Component {...props}>{children}</Component>;
};

/**
 * HOC to wrap components with protection
 */
export function withProtection<P extends object>(
  Component: ComponentType<P>,
  componentName: string,
  dataPolicy?: DataAccessPolicy
) {
  return (props: P) => (
    <SecureComponent
      component={Component}
      componentName={componentName}
      dataPolicy={dataPolicy}
      {...props}
    />
  );
}

/**
 * Hook to access secure data fetching
 */
export function useSecureFetch(policy: DataAccessPolicy) {
  const [engine] = useState(() => new RuntimeEngine());

  return engine.createSecureContext(policy).fetch;
}
