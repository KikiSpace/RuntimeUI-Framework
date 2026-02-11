/**
 * Example 1: Basic Usage - Protecting Components
 */

import React from 'react';
import { Locked, Protected, AIModifiable } from '../src/index';

// This component CANNOT be modified by AI at all
@Locked
export class CriticalAuthComponent extends React.Component {
  render() {
    return <div>Authentication Logic - LOCKED</div>;
  }
}

// This component can only have props updated, not full rewrite
@Protected({
  allowedOperations: ['update-props', 'update-style'],
  maxSize: 100,
})
export class NavigationBar extends React.Component<{ theme: string }> {
  render() {
    return (
      <nav style={{ background: this.props.theme }}>
        <h1>My App</h1>
      </nav>
    );
  }
}

// This component is fully AI-modifiable with constraints
@AIModifiable({
  allowedOperations: ['full-control'],
  maxSize: 300,
  dataAccess: {
    canReadData: true,
    canWriteData: false,
    allowedEndpoints: ['/api/user-preferences'],
  },
})
export class UserDashboard extends React.Component {
  render() {
    return (
      <div>
        <h2>Dashboard</h2>
        <p>AI can modify this component</p>
      </div>
    );
  }
}
