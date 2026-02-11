/**
 * Example 3: API and Data Protection
 */

import React, { useEffect, useState } from 'react';
import { APIGuard, DataStoreGuard, useSecureFetch } from '../src/index';

// Step 1: Register protected endpoints
APIGuard.registerEndpoint({
  path: '/api/admin',
  method: 'POST',
  protected: true,  // AI cannot access this
});

APIGuard.registerEndpoint({
  path: '/api/user-profile',
  method: 'GET',
  protected: false,  // AI can read this
});

// Step 2: Protect sensitive data keys
DataStoreGuard.protect('authToken');
DataStoreGuard.protect('creditCard');
DataStoreGuard.protect('ssn');

// Step 3: Component using secure API access
export function UserProfileComponent() {
  const [profile, setProfile] = useState(null);

  // Create secure fetch with policy
  const secureFetch = useSecureFetch({
    canReadData: true,
    canWriteData: false,
    allowedEndpoints: ['/api/user-profile', '/api/user-preferences'],
    forbiddenEndpoints: ['/api/admin', '/api/payments'],
  });

  useEffect(() => {
    async function loadProfile() {
      try {
        // This will work - allowed endpoint
        const response = await secureFetch('/api/user-profile');
        const data = await response.json();
        setProfile(data);
      } catch (error) {
        console.error('Access denied:', error);
      }
    }

    loadProfile();
  }, []);

  return (
    <div>
      {profile ? <div>Profile: {JSON.stringify(profile)}</div> : <div>Loading...</div>}
    </div>
  );
}

// Example: AI-generated component attempting forbidden access
export function ForbiddenAccessComponent() {
  const secureFetch = useSecureFetch({
    canReadData: true,
    canWriteData: false,
    allowedEndpoints: ['/api/public'],
  });

  useEffect(() => {
    async function attemptForbiddenAccess() {
      try {
        // This will be blocked by APIGuard
        const response = await secureFetch('/api/admin');
      } catch (error) {
        console.error('Expected error:', error.message);
        // "API access denied: /api/admin is not in allowed endpoints"
      }
    }

    attemptForbiddenAccess();
  }, []);

  return <div>Check console for access denial</div>;
}

// Example: Protected data store usage
const userStore = {
  username: 'john_doe',
  email: 'john@example.com',
  authToken: 'secret-token-123',
  preferences: { theme: 'dark' },
};

// Create secure proxy for AI-modifiable component
const secureStore = DataStoreGuard.createSecureStore(userStore, {
  canReadData: true,
  canWriteData: false,  // Read-only access
});

export function DataAccessComponent() {
  try {
    // This works - public data
    console.log('Username:', secureStore.username);

    // This will throw error - protected key
    console.log('Token:', secureStore.authToken);
  } catch (error) {
    console.error('Data access denied:', error.message);
  }

  return <div>Check console for data access control</div>;
}
