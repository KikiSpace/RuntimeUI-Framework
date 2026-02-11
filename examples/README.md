# RuntimeUI Examples

Complete examples demonstrating all features of the RuntimeUI framework.

## Examples Overview

### 1. [basic-usage.tsx](./basic-usage.tsx)
**Component Protection Basics**

Learn how to use decorators to protect components:
- `@Locked` - Complete protection
- `@Protected` - Partial protection with allowed operations
- `@AIModifiable` - Explicit AI modification with constraints

**Key Concepts:**
- Component metadata
- Protection levels
- Operation restrictions

---

### 2. [runtime-modification.ts](./runtime-modification.ts)
**Runtime Modification Flow**

Complete flow from user query to UI update:
- Initialize RuntimeEngine
- Process AI-generated code
- Handle validation results
- Rollback mechanism

**Key Concepts:**
- Constraint configuration
- Validation pipeline
- Error handling
- History management

---

### 3. [api-protection.tsx](./api-protection.tsx)
**API and Data Security**

Secure API access and data store protection:
- Register protected endpoints
- Create secure fetch with policies
- Protect sensitive data keys
- Handle access denials

**Key Concepts:**
- APIGuard usage
- DataStoreGuard usage
- Allowlist/denylist patterns
- Secure component patterns

---

### 4. [complete-app-example.tsx](./complete-app-example.tsx)
**Full Application Example**

Complete e-commerce app with all features:
- Multi-tier component protection
- AI query interface
- Validation and error handling
- Usage scenarios

**Key Concepts:**
- Application architecture
- User interaction flow
- Real-world patterns
- Best practices

---

## Running Examples

### Option 1: Direct Import

```typescript
import { demonstrateUsageScenarios } from './examples/complete-app-example';

// Run demonstration
await demonstrateUsageScenarios();
```

### Option 2: Create Test File

```typescript
// test-example.ts
import { RuntimeEngine } from '../src/index';

async function test() {
  const engine = new RuntimeEngine();

  // Paste example code here
}

test();
```

### Option 3: Interactive Playground

```typescript
// Create a simple playground
import React from 'react';
import ReactDOM from 'react-dom';
import { App } from './examples/complete-app-example';

ReactDOM.render(<App />, document.getElementById('root'));
```

---

## Example Scenarios

### Scenario 1: Valid Modification

```typescript
const result = await engine.processModification({
  userQuery: 'Make product grid 4 columns',
  generatedCode: `
    function ProductGrid() {
      return (
        <div style={{ gridTemplateColumns: 'repeat(4, 1fr)' }}>
          {/* content */}
        </div>
      );
    }
  `
});

// Expected: result.success === true
```

### Scenario 2: Locked Component Violation

```typescript
const result = await engine.processModification({
  userQuery: 'Update payment processor',
  generatedCode: `
    @Locked
    class PaymentProcessor {
      // Modified code
    }
  `
});

// Expected: result.success === false
// Error: "Cannot modify locked component: PaymentProcessor"
```

### Scenario 3: Dangerous Code Detection

```typescript
const result = await engine.processModification({
  userQuery: 'Add feature',
  generatedCode: `
    function Component() {
      eval('alert("XSS")');  // Dangerous!
      return <div>Test</div>;
    }
  `
});

// Expected: result.success === false
// Error: "Code contains forbidden pattern: /eval\\(/"
```

### Scenario 4: Size Limit Exceeded

```typescript
const largeCode = 'function X() {\n' + '  return <div>x</div>;\n'.repeat(300) + '}';

const result = await engine.processModification({
  userQuery: 'Create component',
  generatedCode: largeCode
});

// Expected: result.success === false
// Error: "Component exceeds max lines: 603 > 200"
```

### Scenario 5: API Access Violation

```typescript
const result = await engine.processModification({
  userQuery: 'Load data',
  generatedCode: `
    function Component() {
      useEffect(() => {
        // Attempt to access forbidden endpoint
        secureFetch('/api/admin');
      }, []);
      return <div>Data</div>;
    }
  `
});

// Expected: Runtime error when component executes
// Error: "API access denied: /api/admin is not in allowed endpoints"
```

---

## Testing Checklist

Use this checklist to verify your RuntimeUI integration:

### Component Protection
- [ ] Locked components cannot be modified
- [ ] Protected components only allow specified operations
- [ ] AI-modifiable components work within constraints

### Constraints
- [ ] Token limit is enforced
- [ ] Component count limit is enforced
- [ ] Line count limit is enforced
- [ ] Forbidden patterns are detected

### API Security
- [ ] Protected endpoints are blocked
- [ ] Allowed endpoints are accessible
- [ ] Read/write permissions are enforced

### Data Security
- [ ] Protected data keys cannot be accessed
- [ ] Public data is accessible
- [ ] Data access policies are enforced

### Validation
- [ ] Multi-stage validation works
- [ ] Errors are reported correctly
- [ ] Warnings are shown appropriately
- [ ] Sandbox testing catches runtime errors

### Rollback
- [ ] Rollback tokens are generated
- [ ] Rollback restores previous state
- [ ] History is maintained

---

## Common Patterns

### Pattern 1: Progressive Enhancement

```typescript
// Start restrictive
const engine = new RuntimeEngine({
  maxTokens: 2000,
  maxComponents: 3
});

// Relax for specific user actions
if (userIsPremium) {
  engine.updateConstraints({
    maxTokens: 8000,
    maxComponents: 10
  });
}
```

### Pattern 2: Conditional Protection

```typescript
function protectComponent(component: any, userRole: string) {
  if (userRole === 'admin') {
    return AIModifiable()(component);
  } else {
    return Protected({ allowedOperations: ['read-only'] })(component);
  }
}
```

### Pattern 3: Layered Security

```typescript
// Layer 1: Component-level
@Protected({ allowedOperations: ['update-style'] })

// Layer 2: Data-level
dataAccess: { canReadData: true, canWriteData: false }

// Layer 3: API-level
allowedEndpoints: ['/api/public']

// Layer 4: Constraint-level
maxSize: 200
```

---

## Debugging Tips

### 1. Enable Verbose Logging

```typescript
const result = await engine.processModification({...});

console.log('Validation:', result.validation);
console.log('Errors:', result.validation.errors);
console.log('Warnings:', result.validation.warnings);
console.log('Metadata:', result.validation.metadata);
```

### 2. Check Request Log

```typescript
import { APIGuard } from 'runtime-ui-framework';

const log = APIGuard.getRequestLog();
console.log('API Requests:', log);
```

### 3. Inspect Component Registry

```typescript
import { ComponentRegistry } from 'runtime-ui-framework';

const registry = ComponentRegistry.getInstance();
const protectedComponents = registry.getAllProtected();
console.log('Protected:', protectedComponents);
```

### 4. Use Helper Utilities

```typescript
import { getCodeStats, formatValidationResult } from 'runtime-ui-framework';

console.log(getCodeStats(code));
console.log(formatValidationResult(result.validation));
```

---

## Next Steps

1. Try each example in order
2. Modify constraints to see effects
3. Create your own protected components
4. Build a complete integration
5. Deploy to production

**Happy coding! 🚀**
