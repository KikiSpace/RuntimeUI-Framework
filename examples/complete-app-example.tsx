/**
 * Example 4: Complete Application with AI Runtime Modifications
 */

import React, { useState } from 'react';
import {
  RuntimeEngine,
  APIGuard,
  DataStoreGuard,
  Locked,
  Protected,
  AIModifiable,
} from '../src/index';

// ============================================
// LOCKED COMPONENTS (AI Cannot Touch)
// ============================================

@Locked
class AuthenticationProvider extends React.Component {
  render() {
    return (
      <div className="auth-provider">
        {/* Core auth logic - completely protected */}
        {this.props.children}
      </div>
    );
  }
}

@Locked
class PaymentProcessor extends React.Component {
  processPayment() {
    // Critical business logic - AI cannot modify
    console.log('Processing payment...');
  }

  render() {
    return <div>Payment Gateway</div>;
  }
}

// ============================================
// PROTECTED COMPONENTS (Limited AI Modification)
// ============================================

@Protected({
  allowedOperations: ['update-style', 'update-props'],
  maxSize: 100,
  dataAccess: {
    canReadData: true,
    canWriteData: false,
  },
})
class AppHeader extends React.Component<{ logo: string; title: string }> {
  render() {
    return (
      <header>
        <img src={this.props.logo} alt="logo" />
        <h1>{this.props.title}</h1>
        {/* AI can update styling and props, but not structure */}
      </header>
    );
  }
}

@Protected({
  allowedOperations: ['update-style'],
  maxSize: 50,
})
class Footer extends React.Component {
  render() {
    return (
      <footer>
        <p>&copy; 2024 Company - AI can only update styles</p>
      </footer>
    );
  }
}

// ============================================
// AI-MODIFIABLE COMPONENTS (Full Control)
// ============================================

@AIModifiable({
  allowedOperations: ['full-control'],
  maxSize: 500,
  dataAccess: {
    canReadData: true,
    canWriteData: false,
    allowedEndpoints: ['/api/products', '/api/user-preferences'],
    forbiddenEndpoints: ['/api/admin', '/api/payment'],
  },
})
class ProductGrid extends React.Component<{ products: any[] }> {
  render() {
    // AI can completely rewrite this component
    return (
      <div className="product-grid">
        {this.props.products.map(product => (
          <div key={product.id} className="product-card">
            <h3>{product.name}</h3>
            <p>${product.price}</p>
          </div>
        ))}
      </div>
    );
  }
}

@AIModifiable({
  maxSize: 300,
  dataAccess: {
    canReadData: true,
    canWriteData: false,
  },
})
class UserDashboardWidget extends React.Component {
  render() {
    return (
      <div className="dashboard-widget">
        <h2>Welcome User!</h2>
        {/* AI can modify layout based on user preferences */}
      </div>
    );
  }
}

// ============================================
// MAIN APPLICATION WITH RUNTIME ENGINE
// ============================================

export function App() {
  const [engine] = useState(
    () =>
      new RuntimeEngine({
        maxTokens: 4000,
        maxComponents: 8,
        maxLinesPerComponent: 400,
        allowedLibraries: ['react', 'react-dom'],
        forbiddenPatterns: [/eval\(/, /dangerouslySetInnerHTML/, /fetch\(/],
      })
  );

  const [uiState, setUiState] = useState({
    layout: 'grid',
    theme: 'light',
  });

  // User queries AI to modify UI
  const handleUserQuery = async (query: string) => {
    console.log('User Query:', query);

    // In real app, this would call your AI service (GPT-4, Claude, etc.)
    const aiGeneratedCode = await simulateAIGeneration(query);

    // Process through runtime engine
    const result = await engine.processModification({
      userQuery: query,
      generatedCode: aiGeneratedCode,
    });

    if (result.success) {
      console.log('✓ UI updated successfully');
      console.log('Validation:', result.validation);

      // Apply the new code (in production, this would hot-reload components)
      // setUiState(...);
    } else {
      console.error('✗ AI modification blocked:');
      console.error('Errors:', result.validation.errors);
      console.error('Warnings:', result.validation.warnings);
    }

    return result;
  };

  return (
    <AuthenticationProvider>
      <div className="app">
        <AppHeader logo="/logo.png" title="My E-commerce App" />

        <main>
          {/* AI-Modifiable Zone */}
          <UserDashboardWidget />
          <ProductGrid products={[]} />
        </main>

        <Footer />

        {/* Protected Payment Processing */}
        <PaymentProcessor />

        {/* AI Query Interface */}
        <AIQueryInterface onQuery={handleUserQuery} />
      </div>
    </AuthenticationProvider>
  );
}

// ============================================
// AI QUERY INTERFACE
// ============================================

function AIQueryInterface({ onQuery }: { onQuery: (query: string) => Promise<any> }) {
  const [query, setQuery] = useState('');
  const [result, setResult] = useState<any>(null);

  const handleSubmit = async () => {
    const res = await onQuery(query);
    setResult(res);
  };

  return (
    <div className="ai-interface">
      <h3>Ask AI to Modify UI</h3>
      <textarea
        value={query}
        onChange={e => setQuery(e.target.value)}
        placeholder="E.g., 'Make the product grid show 4 columns instead of 3'"
      />
      <button onClick={handleSubmit}>Submit to AI</button>

      {result && (
        <div className="result">
          <h4>{result.success ? 'Success ✓' : 'Failed ✗'}</h4>
          {result.validation.errors.length > 0 && (
            <div className="errors">
              <strong>Errors:</strong>
              <ul>
                {result.validation.errors.map((err: string, i: number) => (
                  <li key={i}>{err}</li>
                ))}
              </ul>
            </div>
          )}
          {result.validation.warnings.length > 0 && (
            <div className="warnings">
              <strong>Warnings:</strong>
              <ul>
                {result.validation.warnings.map((warn: string, i: number) => (
                  <li key={i}>{warn}</li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

// ============================================
// SIMULATE AI CODE GENERATION
// ============================================

async function simulateAIGeneration(query: string): Promise<string> {
  // In production, this calls your AI API
  // For demo, return sample code based on query

  if (query.includes('product grid')) {
    return `
      import React from 'react';

      export class ProductGrid extends React.Component {
        render() {
          return (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '20px' }}>
              {this.props.products.map(product => (
                <div key={product.id} style={{ border: '1px solid #ccc', padding: '15px' }}>
                  <h3>{product.name}</h3>
                  <p>\${product.price}</p>
                  <button>Add to Cart</button>
                </div>
              ))}
            </div>
          );
        }
      }
    `;
  }

  return `
    import React from 'react';
    export function UpdatedComponent() {
      return <div>Updated based on: {query}</div>;
    }
  `;
}

// ============================================
// USAGE SCENARIOS
// ============================================

export async function demonstrateUsageScenarios() {
  const engine = new RuntimeEngine();

  // Scenario 1: Valid modification
  console.log('\n=== Scenario 1: Valid UI Modification ===');
  const result1 = await engine.processModification({
    userQuery: 'Make product grid 4 columns',
    generatedCode: `
      function ProductGrid({ products }) {
        return <div style={{ gridTemplateColumns: 'repeat(4, 1fr)' }}>...</div>;
      }
    `,
  });
  console.log('Result:', result1.success ? 'ALLOWED' : 'BLOCKED');

  // Scenario 2: Attempt to modify locked component
  console.log('\n=== Scenario 2: Attempt to Modify Locked Component ===');
  const result2 = await engine.processModification({
    userQuery: 'Update payment processor',
    generatedCode: `
      class PaymentProcessor {
        processPayment() { /* modified */ }
      }
    `,
  });
  console.log('Result:', result2.success ? 'ALLOWED' : 'BLOCKED');
  console.log('Errors:', result2.validation.errors);

  // Scenario 3: Attempt dangerous code
  console.log('\n=== Scenario 3: Attempt Dangerous Code ===');
  const result3 = await engine.processModification({
    userQuery: 'Add interactive feature',
    generatedCode: `
      function Component() {
        eval('alert("XSS")');
        return <div>Dangerous</div>;
      }
    `,
  });
  console.log('Result:', result3.success ? 'ALLOWED' : 'BLOCKED');
  console.log('Errors:', result3.validation.errors);

  // Scenario 4: Exceed size limit
  console.log('\n=== Scenario 4: Exceed Size Limit ===');
  const largeCode = 'function Component() {\n' + '  return <div>x</div>;\n'.repeat(300) + '}';
  const result4 = await engine.processModification({
    userQuery: 'Create large component',
    generatedCode: largeCode,
  });
  console.log('Result:', result4.success ? 'ALLOWED' : 'BLOCKED');
  console.log('Errors:', result4.validation.errors);
}
