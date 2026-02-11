# Quick Start Guide

Get started with RuntimeUI in 5 minutes.

## Installation

```bash
npm install
npm run build
```

## Basic Usage

### Step 1: Mark Your Components

```typescript
import { Locked, Protected, AIModifiable } from 'runtime-ui-framework';

// Critical components - AI cannot touch
@Locked
class PaymentForm extends React.Component {
  // ... payment logic
}

// Can be styled but not rewritten
@Protected({ allowedOperations: ['update-style'] })
class Header extends React.Component {
  // ... header content
}

// Fully customizable by AI
@AIModifiable({ maxSize: 300 })
class Dashboard extends React.Component {
  // ... dashboard content
}
```

### Step 2: Initialize Runtime Engine

```typescript
import { RuntimeEngine } from 'runtime-ui-framework';

const engine = new RuntimeEngine({
  maxTokens: 4000,
  maxComponents: 10,
  maxLinesPerComponent: 200,
});
```

### Step 3: Process AI Modifications

```typescript
async function updateUI(userQuery: string) {
  // Your AI generates code based on query
  const aiCode = await yourAI.generate(userQuery);

  // Validate and apply through RuntimeEngine
  const result = await engine.processModification({
    userQuery,
    generatedCode: aiCode,
  });

  if (result.success) {
    console.log('✓ UI updated!');
    // Apply the code (hot reload component)
  } else {
    console.error('✗ Blocked:', result.validation.errors);
  }
}
```

### Step 4: Protect Your APIs

```typescript
import { APIGuard } from 'runtime-ui-framework';

// Register protected endpoints
APIGuard.registerEndpoint({
  path: '/api/admin',
  method: 'POST',
  protected: true, // AI cannot access
});

// Use secure fetch in components
const secureFetch = APIGuard.createSecureFetch({
  canReadData: true,
  canWriteData: false,
  allowedEndpoints: ['/api/products'],
});
```

## Common Scenarios

### Scenario 1: Allow Style Changes Only

```typescript
@Protected({
  allowedOperations: ['update-style'],
  maxSize: 50,
})
class Button extends React.Component {
  render() {
    return <button>Click Me</button>;
  }
}
```

AI can modify:
```typescript
// ✓ Allowed - style change
<button style={{ color: 'blue' }}>Click Me</button>
```

AI cannot:
```typescript
// ✗ Blocked - structural change
<a href="#">Click Me</a>
```

### Scenario 2: Control Data Access

```typescript
@AIModifiable({
  dataAccess: {
    canReadData: true,
    canWriteData: false,
    allowedEndpoints: ['/api/user-profile'],
    forbiddenEndpoints: ['/api/admin'],
  },
})
class ProfileWidget extends React.Component {
  // ... component
}
```

### Scenario 3: Limit Code Size

```typescript
@AIModifiable({
  maxSize: 100, // Max 100 lines
  allowedOperations: ['full-control'],
})
class SimpleCard extends React.Component {
  // ... component
}
```

## Constraint Configuration

### Conservative (Tight Security)
```typescript
new RuntimeEngine({
  maxTokens: 2000,
  maxComponents: 3,
  maxLinesPerComponent: 100,
  allowedLibraries: ['react'],
  forbiddenPatterns: [/eval/, /Function/, /fetch/, /localStorage/],
});
```

### Moderate (Balanced)
```typescript
new RuntimeEngine({
  maxTokens: 4000,
  maxComponents: 8,
  maxLinesPerComponent: 200,
  allowedLibraries: ['react', 'react-dom'],
  forbiddenPatterns: [/eval/, /Function/],
});
```

### Permissive (More Freedom)
```typescript
new RuntimeEngine({
  maxTokens: 8000,
  maxComponents: 15,
  maxLinesPerComponent: 500,
  allowedLibraries: ['react', 'react-dom', 'styled-components', 'lodash'],
  forbiddenPatterns: [/eval/],
});
```

## Error Handling

```typescript
const result = await engine.processModification({...});

if (!result.success) {
  // Show specific errors to user
  result.validation.errors.forEach(error => {
    console.error('Error:', error);
  });

  // Show warnings (non-blocking)
  result.validation.warnings.forEach(warning => {
    console.warn('Warning:', warning);
  });

  // Check metadata
  console.log('Tokens used:', result.validation.metadata?.tokensUsed);
  console.log('Components modified:', result.validation.metadata?.componentsModified);
}
```

## Rollback

```typescript
// Save rollback token
const result = await engine.processModification({...});
const rollbackToken = result.rollbackToken;

// Rollback if needed
if (userWantsToUndo) {
  engine.rollback(rollbackToken);
}

// View history
const history = engine.getHistory();
console.log('Last 10 modifications:', history);
```

## Best Practices

1. **Start with @Locked** for all critical components
2. **Use @Protected** for semi-critical components with limited operations
3. **Only use @AIModifiable** for truly customizable UI
4. **Always use secure fetch** instead of raw fetch
5. **Start with tight constraints** and relax as needed
6. **Monitor the request log** for suspicious activity
7. **Test rollback** mechanism in your setup

## Testing

```typescript
// Test protected component modification
const result = await engine.processModification({
  userQuery: 'Update header',
  generatedCode: `
    class Header extends React.Component {
      render() { return <header>Modified</header>; }
    }
  `,
});

console.log('Should be blocked:', !result.success);

// Test constraint violation
const hugeCode = 'function X() {\n'.repeat(1000) + '}';
const result2 = await engine.processModification({
  userQuery: 'Create component',
  generatedCode: hugeCode,
});

console.log('Should exceed size limit:', !result2.success);
```

## Next Steps

1. Read [ARCHITECTURE.md](./ARCHITECTURE.md) for detailed design
2. Explore [examples/](./examples/) for complete examples
3. Customize constraints for your use case
4. Integrate with your AI provider (OpenAI, Anthropic, etc.)
5. Add hot module reloading for seamless updates

## Support

- Report issues on GitHub
- Read the full architecture docs
- Check example implementations
