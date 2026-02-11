# Demo Website Ideas for RuntimeUI

Perfect projects to showcase AI-assisted UI with security boundaries.

---

## 🏆 Best Demo Ideas (Ranked)

### 1. 📊 Personal Dashboard Builder ⭐⭐⭐⭐⭐
**Why Perfect:** Clear security boundaries, lots of customization potential

**What It Is:**
A customizable dashboard where users can ask AI to modify their view:
- "Make my todo cards bigger"
- "Show weather widget on the right"
- "Change theme to dark mode"

**Component Breakdown:**

```typescript
// 🔒 LOCKED (AI Cannot Touch)
@Locked
class UserAuthProvider {}          // Authentication logic
@Locked
class DataSyncEngine {}             // Database sync
@Locked
class APIKeyManager {}              // API credentials

// 🛡️ PROTECTED (Limited AI Access)
@Protected({ allowedOperations: ['update-style'] })
class NavigationBar {}              // Can style, not restructure

@Protected({ allowedOperations: ['update-props'] })
class SettingsPanel {}              // Can update settings, not add new ones

// ✨ AI-MODIFIABLE (Full Customization)
@AIModifiable({ maxSize: 300 })
class DashboardLayout {}            // Grid layout customization

@AIModifiable({ maxSize: 200 })
class TodoWidget {}                 // Todo card styling

@AIModifiable({ maxSize: 200 })
class WeatherWidget {}              // Weather display

@AIModifiable({ maxSize: 150 })
class QuickStatsCard {}             // Stats visualization
```

**User Flow:**
1. User: "Make my todo cards blue with larger text"
2. AI generates code to update TodoWidget
3. RuntimeEngine validates (size OK, not locked, no dangerous code)
4. UI updates instantly
5. User can rollback if they don't like it

**Demo Value:** ⭐⭐⭐⭐⭐ (Shows all features clearly)

---

### 2. 🛒 E-Commerce Product Page ⭐⭐⭐⭐⭐
**Why Perfect:** Real-world use case, obvious security needs

**What It Is:**
An online store where users customize product display:
- "Show products in 4 columns instead of 3"
- "Make product images bigger"
- "Add a dark theme"

**Component Breakdown:**

```typescript
// 🔒 LOCKED
@Locked
class PaymentProcessor {}           // Payment logic - CRITICAL
@Locked
class CheckoutFlow {}               // Checkout process
@Locked
class InventoryManager {}           // Stock management
@Locked
class PricingEngine {}              // Price calculations

// 🛡️ PROTECTED
@Protected({ allowedOperations: ['update-style'] })
class Header {}                     // Brand consistency

@Protected({ allowedOperations: ['update-style'] })
class Footer {}                     // Legal links must stay

@Protected({
  allowedOperations: ['update-props'],
  dataAccess: {
    canReadData: true,
    canWriteData: false,
    allowedEndpoints: ['/api/products']
  }
})
class ProductFilters {}             // Can read products, not modify

// ✨ AI-MODIFIABLE
@AIModifiable({
  maxSize: 400,
  dataAccess: {
    canReadData: true,
    canWriteData: false,
    allowedEndpoints: ['/api/products', '/api/reviews']
  }
})
class ProductGrid {}                // Layout customization

@AIModifiable({ maxSize: 250 })
class ProductCard {}                // Card design

@AIModifiable({ maxSize: 200 })
class ReviewsSection {}             // Review display

@AIModifiable({ maxSize: 150 })
class RecommendationsWidget {}      // Recommendation UI
```

**Example Queries:**
- "Make product cards show 4 per row"
- "Add a hover effect to product images"
- "Move reviews below product description"

**Demo Value:** ⭐⭐⭐⭐⭐ (Real-world, relatable)

---

### 3. 📝 Blog/Portfolio Site ⭐⭐⭐⭐
**Why Perfect:** Easy to build, clear customization areas

**What It Is:**
A personal blog where visitors can customize their reading experience:
- "Use a larger font for articles"
- "Show posts in a list instead of grid"
- "Change color scheme to sepia"

**Component Breakdown:**

```typescript
// 🔒 LOCKED
@Locked
class AdminPanel {}                 // Admin controls
@Locked
class ContentEditor {}              // CMS backend
@Locked
class CommentModeration {}          // Spam protection

// 🛡️ PROTECTED
@Protected({ allowedOperations: ['update-style'] })
class SiteHeader {}                 // Brand identity

@Protected({ allowedOperations: ['read-only'] })
class AuthorBio {}                  // Author info display

// ✨ AI-MODIFIABLE
@AIModifiable({ maxSize: 300 })
class ArticleLayout {}              // Article display

@AIModifiable({ maxSize: 200 })
class PostGrid {}                   // Post listing

@AIModifiable({ maxSize: 150 })
class Sidebar {}                    // Sidebar widgets

@AIModifiable({ maxSize: 100 })
class ReadingProgress {}            // Progress bar
```

**Example Queries:**
- "Make article text 18px instead of 16px"
- "Add more whitespace between paragraphs"
- "Show featured image full width"

**Demo Value:** ⭐⭐⭐⭐ (Simple, visual results)

---

### 4. 💼 SaaS Admin Dashboard ⭐⭐⭐⭐⭐
**Why Perfect:** Complex security needs, high demo impact

**What It Is:**
A business analytics dashboard with team management:
- "Show sales chart in top right"
- "Make KPI cards larger"
- "Rearrange team member cards"

**Component Breakdown:**

```typescript
// 🔒 LOCKED
@Locked
class BillingSystem {}              // Subscription/payments
@Locked
class UserPermissions {}            // Access control
@Locked
class DataExportEngine {}           // Sensitive data export
@Locked
class AuditLogger {}                // Compliance logging
@Locked
class APIKeyVault {}                // API credentials

// 🛡️ PROTECTED
@Protected({
  allowedOperations: ['update-props'],
  dataAccess: {
    canReadData: true,
    canWriteData: false,
    allowedEndpoints: ['/api/analytics']
  }
})
class AnalyticsFilters {}           // Can filter, not modify data

@Protected({ allowedOperations: ['read-only'] })
class TeamMemberList {}             // Can view, not edit members

// ✨ AI-MODIFIABLE
@AIModifiable({
  maxSize: 500,
  dataAccess: {
    canReadData: true,
    canWriteData: false,
    allowedEndpoints: ['/api/analytics', '/api/metrics']
  }
})
class DashboardGrid {}              // Widget layout

@AIModifiable({ maxSize: 300 })
class SalesChart {}                 // Chart customization

@AIModifiable({ maxSize: 200 })
class KPICards {}                   // KPI display

@AIModifiable({ maxSize: 200 })
class ActivityFeed {}               // Activity timeline

@AIModifiable({ maxSize: 150 })
class QuickActions {}               // Action buttons
```

**Example Queries:**
- "Move sales chart to top right corner"
- "Make KPI cards show percentage change"
- "Add a weekly view to analytics"

**Demo Value:** ⭐⭐⭐⭐⭐ (Professional, impressive)

---

### 5. 🎨 Design Portfolio Customizer ⭐⭐⭐⭐
**Why Perfect:** Visual impact, creative use case

**What It Is:**
A portfolio site where visitors can customize the viewing experience:
- "Show projects in masonry layout"
- "Make thumbnails larger"
- "Filter by design category"

**Component Breakdown:**

```typescript
// 🔒 LOCKED
@Locked
class ContactFormProcessor {}       // Lead capture
@Locked
class ProjectDataManager {}         // Portfolio content

// 🛡️ PROTECTED
@Protected({ allowedOperations: ['update-style'] })
class NavigationMenu {}             // Navigation structure

@Protected({ allowedOperations: ['read-only'] })
class AboutSection {}               // Personal info

// ✨ AI-MODIFIABLE
@AIModifiable({ maxSize: 400 })
class ProjectGallery {}             // Gallery layout

@AIModifiable({ maxSize: 250 })
class ProjectCard {}                // Project preview

@AIModifiable({ maxSize: 200 })
class FilterBar {}                  // Category filters

@AIModifiable({ maxSize: 150 })
class HeroSection {}                // Landing section
```

**Example Queries:**
- "Show projects in a masonry grid"
- "Add hover zoom effect to images"
- "Group projects by year"

**Demo Value:** ⭐⭐⭐⭐ (Beautiful, visual)

---

### 6. 📰 News/Content Aggregator ⭐⭐⭐⭐
**Why Perfect:** Data protection + layout flexibility

**What It Is:**
A news reader where users customize their feed:
- "Show headlines in compact mode"
- "Display images on the left"
- "Use card layout instead of list"

**Component Breakdown:**

```typescript
// 🔒 LOCKED
@Locked
class ContentScraper {}             // Data fetching logic
@Locked
class UserPreferences {}            // Saved preferences
@Locked
class BookmarkManager {}            // Bookmark sync

// 🛡️ PROTECTED
@Protected({
  allowedOperations: ['update-props'],
  dataAccess: {
    canReadData: true,
    canWriteData: false,
    allowedEndpoints: ['/api/articles']
  }
})
class CategoryFilters {}            // Filter controls

// ✨ AI-MODIFIABLE
@AIModifiable({ maxSize: 400 })
class ArticleFeed {}                // Feed layout

@AIModifiable({ maxSize: 250 })
class ArticleCard {}                // Article preview

@AIModifiable({ maxSize: 200 })
class TrendingSection {}            // Trending topics

@AIModifiable({ maxSize: 150 })
class SearchBar {}                  // Search UI
```

**Example Queries:**
- "Show article images on left side"
- "Use compact list view"
- "Highlight trending articles"

**Demo Value:** ⭐⭐⭐⭐ (Practical, clear use case)

---

### 7. 🏋️ Fitness Tracker Dashboard ⭐⭐⭐⭐
**Why Perfect:** Health data = security critical

**What It Is:**
A workout tracker where users customize their dashboard:
- "Show weekly progress chart bigger"
- "Move workout cards to sidebar"
- "Use darker theme for evening workouts"

**Component Breakdown:**

```typescript
// 🔒 LOCKED
@Locked
class HealthDataVault {}            // Personal health data
@Locked
class WorkoutCalculator {}          // Calorie/rep calculations
@Locked
class GoalTracker {}                // Progress calculations
@Locked
class DataExporter {}               // Export to health apps

// 🛡️ PROTECTED
@Protected({
  allowedOperations: ['update-props'],
  dataAccess: {
    canReadData: true,
    canWriteData: false,
    allowedEndpoints: ['/api/workouts']
  }
})
class WorkoutHistory {}             // Historical data view

// ✨ AI-MODIFIABLE
@AIModifiable({ maxSize: 400 })
class DashboardLayout {}            // Widget arrangement

@AIModifiable({ maxSize: 300 })
class ProgressChart {}              // Chart customization

@AIModifiable({ maxSize: 200 })
class WorkoutCard {}                // Workout display

@AIModifiable({ maxSize: 200 })
class StatsWidget {}                // Statistics display

@AIModifiable({ maxSize: 150 })
class MotivationQuotes {}           // Inspiration section
```

**Example Queries:**
- "Make progress chart show last 30 days"
- "Display calories burned prominently"
- "Organize workouts by muscle group"

**Demo Value:** ⭐⭐⭐⭐ (Relatable, security-conscious)

---

### 8. 🎓 Learning Management System ⭐⭐⭐⭐
**Why Perfect:** Education + personalization

**What It Is:**
An online course platform where students customize their learning view:
- "Show course progress at top"
- "Make video player full width"
- "Display notes on the right side"

**Component Breakdown:**

```typescript
// 🔒 LOCKED
@Locked
class GradingSystem {}              // Grade calculations
@Locked
class EnrollmentManager {}          // Course enrollment
@Locked
class CertificateGenerator {}       // Certificates
@Locked
class QuizEngine {}                 // Quiz logic & scoring

// 🛡️ PROTECTED
@Protected({ allowedOperations: ['read-only'] })
class CourseContent {}              // Course materials

@Protected({
  allowedOperations: ['update-props'],
  dataAccess: {
    canReadData: true,
    canWriteData: false,
    allowedEndpoints: ['/api/courses', '/api/progress']
  }
})
class ProgressTracker {}            // Progress display

// ✨ AI-MODIFIABLE
@AIModifiable({ maxSize: 400 })
class CourseLayout {}               // Page layout

@AIModifiable({ maxSize: 300 })
class VideoPlayer {}                // Player UI

@AIModifiable({ maxSize: 250 })
class NotesPanel {}                 // Note-taking UI

@AIModifiable({ maxSize: 200 })
class DiscussionForum {}            // Forum display

@AIModifiable({ maxSize: 150 })
class ResourceLibrary {}            // Resource browser
```

**Example Queries:**
- "Move notes panel to right side"
- "Make video player theater mode"
- "Show course outline collapsed"

**Demo Value:** ⭐⭐⭐⭐ (Educational impact)

---

### 9. 💬 Social Media Feed ⭐⭐⭐⭐⭐
**Why Perfect:** Privacy + personalization needs

**What It Is:**
A social feed where users customize their experience:
- "Show posts in single column"
- "Make images larger"
- "Display timestamps differently"

**Component Breakdown:**

```typescript
// 🔒 LOCKED
@Locked
class PrivacyController {}          // Privacy settings
@Locked
class ContentModeration {}          // Spam/abuse detection
@Locked
class MessageEncryption {}          // DM encryption
@Locked
class UserAuthentication {}         // Login/signup

// 🛡️ PROTECTED
@Protected({ allowedOperations: ['update-style'] })
class UserProfile {}                // Profile display

@Protected({
  allowedOperations: ['update-props'],
  dataAccess: {
    canReadData: true,
    canWriteData: false,
    allowedEndpoints: ['/api/posts', '/api/feed']
  }
})
class FeedFilters {}                // Feed filters

// ✨ AI-MODIFIABLE
@AIModifiable({ maxSize: 400 })
class FeedLayout {}                 // Feed arrangement

@AIModifiable({ maxSize: 300 })
class PostCard {}                   // Post display

@AIModifiable({ maxSize: 200 })
class StoryCarousel {}              // Stories display

@AIModifiable({ maxSize: 200 })
class TrendingSidebar {}            // Trending topics

@AIModifiable({ maxSize: 150 })
class RecommendedUsers {}           // User suggestions
```

**Example Queries:**
- "Use Instagram-style single column feed"
- "Show images full width"
- "Move trending to left sidebar"

**Demo Value:** ⭐⭐⭐⭐⭐ (Highly relatable)

---

### 10. 🏠 Real Estate Listing Site ⭐⭐⭐⭐
**Why Perfect:** Financial data + visual customization

**What It Is:**
A property search site where users customize their browsing:
- "Show properties in grid of 3"
- "Display price prominently"
- "Map view on the right"

**Component Breakdown:**

```typescript
// 🔒 LOCKED
@Locked
class MortgageCalculator {}         // Financial calculations
@Locked
class ContactFormProcessor {}       // Lead generation
@Locked
class PriceAnalytics {}             // Market data
@Locked
class SavedSearchManager {}         // User preferences

// 🛡️ PROTECTED
@Protected({
  allowedOperations: ['update-props'],
  dataAccess: {
    canReadData: true,
    canWriteData: false,
    allowedEndpoints: ['/api/properties']
  }
})
class SearchFilters {}              // Filter controls

// ✨ AI-MODIFIABLE
@AIModifiable({ maxSize: 500 })
class PropertyGrid {}               // Listing layout

@AIModifiable({ maxSize: 300 })
class PropertyCard {}               // Property preview

@AIModifiable({ maxSize: 300 })
class MapView {}                    // Map display

@AIModifiable({ maxSize: 200 })
class PriceChart {}                 // Price trends

@AIModifiable({ maxSize: 150 })
class SimilarProperties {}          // Recommendations
```

**Example Queries:**
- "Show map and list side by side"
- "Display square footage prominently"
- "Use larger property images"

**Demo Value:** ⭐⭐⭐⭐ (Professional, practical)

---

## 🎯 Recommended Starting Point

### **Start With: Personal Dashboard Builder** ⭐

**Why:**
1. ✅ **Quick to build** - Can have working demo in 2-3 hours
2. ✅ **Clear boundaries** - Obvious what should be locked vs. modifiable
3. ✅ **Visual impact** - Changes are immediately visible
4. ✅ **Relatable** - Everyone understands dashboards
5. ✅ **Showcases all features** - Uses all RuntimeUI capabilities

**Minimal Tech Stack:**
- React + Vite (fast setup)
- Tailwind CSS (quick styling)
- Local storage (no backend needed initially)
- OpenAI API or Anthropic Claude (for AI)

**Build Time:** 2-3 hours for MVP

---

## 🚀 Quick Start Template

Want to start immediately? Here's a skeleton:

```typescript
// App.tsx
import { RuntimeEngine, Locked, Protected, AIModifiable } from 'runtime-ui-framework';
import { useState } from 'react';

// Dashboard Components
@Locked
class AuthProvider extends React.Component {
  render() {
    return <div>{this.props.children}</div>;
  }
}

@Protected({ allowedOperations: ['update-style'] })
class Header extends React.Component {
  render() {
    return (
      <header className="bg-blue-600 text-white p-4">
        <h1 className="text-2xl">My Dashboard</h1>
      </header>
    );
  }
}

@AIModifiable({ maxSize: 300 })
class TodoWidget extends React.Component {
  render() {
    return (
      <div className="bg-white p-6 rounded shadow">
        <h2 className="text-xl mb-4">Todos</h2>
        <ul>
          <li>✓ Task 1</li>
          <li>Task 2</li>
        </ul>
      </div>
    );
  }
}

@AIModifiable({ maxSize: 300 })
class WeatherWidget extends React.Component {
  render() {
    return (
      <div className="bg-white p-6 rounded shadow">
        <h2 className="text-xl mb-4">Weather</h2>
        <p className="text-4xl">72°F</p>
      </div>
    );
  }
}

export function App() {
  const [engine] = useState(() => new RuntimeEngine({ maxTokens: 4000 }));
  const [query, setQuery] = useState('');

  const handleAIRequest = async () => {
    // Call your AI here
    const aiCode = await yourAI.generate(query);

    const result = await engine.processModification({
      userQuery: query,
      generatedCode: aiCode,
    });

    if (result.success) {
      console.log('✓ Applied!');
    } else {
      console.log('✗ Blocked:', result.validation.errors);
    }
  };

  return (
    <AuthProvider>
      <div className="min-h-screen bg-gray-100">
        <Header />

        <main className="p-8">
          <div className="grid grid-cols-2 gap-6">
            <TodoWidget />
            <WeatherWidget />
          </div>

          {/* AI Control Panel */}
          <div className="fixed bottom-4 right-4 bg-white p-4 rounded shadow-lg">
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Ask AI to modify UI..."
              className="border p-2 rounded mb-2 w-full"
            />
            <button
              onClick={handleAIRequest}
              className="bg-blue-600 text-white px-4 py-2 rounded w-full"
            >
              Apply AI Changes
            </button>
          </div>
        </main>
      </div>
    </AuthProvider>
  );
}
```

---

## 📊 Demo Comparison Matrix

| Demo Idea | Build Time | Visual Impact | Security Demo | Relatability | Overall |
|-----------|-----------|---------------|---------------|--------------|---------|
| Dashboard Builder | 2-3 hours | ⭐⭐⭐⭐⭐ | ⭐⭐⭐⭐⭐ | ⭐⭐⭐⭐⭐ | ⭐⭐⭐⭐⭐ |
| E-commerce | 4-6 hours | ⭐⭐⭐⭐⭐ | ⭐⭐⭐⭐⭐ | ⭐⭐⭐⭐⭐ | ⭐⭐⭐⭐⭐ |
| Blog/Portfolio | 2-3 hours | ⭐⭐⭐⭐ | ⭐⭐⭐ | ⭐⭐⭐⭐ | ⭐⭐⭐⭐ |
| SaaS Dashboard | 6-8 hours | ⭐⭐⭐⭐⭐ | ⭐⭐⭐⭐⭐ | ⭐⭐⭐⭐ | ⭐⭐⭐⭐⭐ |
| Design Portfolio | 3-4 hours | ⭐⭐⭐⭐⭐ | ⭐⭐⭐ | ⭐⭐⭐⭐ | ⭐⭐⭐⭐ |
| News Aggregator | 4-5 hours | ⭐⭐⭐⭐ | ⭐⭐⭐⭐ | ⭐⭐⭐⭐ | ⭐⭐⭐⭐ |
| Fitness Tracker | 5-6 hours | ⭐⭐⭐⭐ | ⭐⭐⭐⭐⭐ | ⭐⭐⭐⭐ | ⭐⭐⭐⭐ |
| Learning Platform | 6-8 hours | ⭐⭐⭐⭐ | ⭐⭐⭐⭐ | ⭐⭐⭐⭐ | ⭐⭐⭐⭐ |
| Social Feed | 5-7 hours | ⭐⭐⭐⭐⭐ | ⭐⭐⭐⭐⭐ | ⭐⭐⭐⭐⭐ | ⭐⭐⭐⭐⭐ |
| Real Estate | 5-6 hours | ⭐⭐⭐⭐ | ⭐⭐⭐⭐ | ⭐⭐⭐⭐ | ⭐⭐⭐⭐ |

---

## 🎬 Demo Script Example

Once built, here's how to demo it:

### 1. **Show the app** (30 seconds)
"Here's a dashboard with widgets. Some are locked, some can be customized."

### 2. **Make a simple request** (30 seconds)
User: "Make the todo cards blue"
→ AI generates code
→ RuntimeEngine validates
→ Card turns blue
✓ Success!

### 3. **Try to break security** (30 seconds)
User: "Modify the authentication system"
→ AI generates code
→ RuntimeEngine blocks it
✗ "Cannot modify locked component: AuthProvider"
Shows security!

### 4. **Show rollback** (20 seconds)
User: "Undo the blue cards"
→ Click rollback
→ Returns to previous state
Shows safety!

**Total demo: 2 minutes**

---

## 💡 Pro Tips

1. **Start simple** - Dashboard Builder is perfect first project
2. **Use mock data** - Don't need real backend initially
3. **Focus on visuals** - Make changes immediately visible
4. **Show the errors** - When AI is blocked, display why
5. **Add a toggle** - "Show AI prompt" to display generated code
6. **Record it** - Screen recording makes great GitHub README

---

## 🎥 Bonus: Video Demo Ideas

1. **Speed run** - Build + integrate RuntimeUI in 10 minutes
2. **Security showcase** - Try to break it, show protection working
3. **Real AI integration** - Connect to GPT-4, let it modify live
4. **Before/After** - Same app without RuntimeUI vs. with it
5. **User study** - Let real users customize their UI

---

**Pick one and start building! The Dashboard Builder is the fastest path to a working demo. 🚀**
