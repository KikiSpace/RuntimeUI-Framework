# YouTube Video Search - RuntimeUI Demo

A **complete working example** of the RuntimeUI framework in action! Search YouTube videos and customize the UI in real-time using natural language.

![RuntimeUI Demo](https://img.shields.io/badge/RuntimeUI-Demo_App-purple)
![React](https://img.shields.io/badge/React-18.2-blue)
![TypeScript](https://img.shields.io/badge/TypeScript-5.3-blue)

---

## 🎯 What This Demonstrates

This app showcases all key features of the RuntimeUI framework:

- ✅ **Component Protection** - @Locked, @Protected, @AIModifiable decorators
- ✅ **Runtime UI Modification** - AI-powered UI changes on the fly
- ✅ **Security Boundaries** - Protected search logic and API calls
- ✅ **Validation Pipeline** - Multi-stage code validation
- ✅ **User-Friendly AI Interface** - Chat-based UI customization

---

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ installed
- npm or yarn

### Installation

```bash
# Navigate to the example app
cd exampleApp

# Install dependencies
npm install

# Copy environment variables (optional - works with mock data)
cp .env.example .env
```

### Run the App

**IMPORTANT:** The app requires both frontend and backend servers:

```bash
# Option 1: Run both together (recommended)
npm run dev:all

# Option 2: Run separately in two terminals
# Terminal 1:
npm run server

# Terminal 2:
npm run dev
```

Open http://localhost:5173 in your browser!

**Why backend?** Avoids CORS issues when calling Claude/OpenAI APIs. See [RUNNING.md](./RUNNING.md) for details.

**Note:** The app works perfectly with **mock data** - no API keys required! It includes:
- 6 sample videos
- Mock AI responses for common customization requests
- Full RuntimeUI validation pipeline

---

## 🎨 How to Use

### 1. Search for Videos

Type any search query in the search bar:
- "React tutorials"
- "TypeScript tips"
- "Web development"

### 2. Customize the UI with AI

Click the **"Customize UI with AI"** button in the bottom-right corner and try:

#### Grid Layout Changes
- "Show videos in 4 columns"
- "Use 2 column layout"
- "Make grid more compact"

#### Card Styling
- "Make video cards bigger"
- "Use dark theme for cards"
- "Add blue borders to cards"
- "Make cards more compact"

#### Color Themes
- "Use dark mode"
- "Add blue accent colors"
- "Make everything look modern"

### 3. Watch RuntimeUI in Action

The framework will:
1. ✅ Generate code using AI (or mock responses)
2. ✅ Validate against security rules
3. ✅ Check component protection levels
4. ✅ Apply changes if safe
5. ✅ Show errors if blocked

---

## 🛡️ Component Protection Examples

### 🔒 Locked Components
**Cannot be modified by AI at all**

```typescript
// These are protected from ANY modification
- API calls (searchYouTube, getTrendingVideos)
- Search logic
- Data fetching
```

Try: *"Modify the search API"* → **BLOCKED** ❌

---

### 🛡️ Protected Components
**Limited AI access - styling only**

```typescript
@Protected({ allowedOperations: ['update-style'] })
class Header {}

@Protected({ allowedOperations: ['update-style'] })
class SearchBar {}
```

✅ **Allowed:** "Change header colors"
❌ **Blocked:** "Change the search functionality"

---

### ✨ AI-Modifiable Components
**Full customization allowed**

```typescript
@AIModifiable({ maxSize: 300 })
class VideoCard {}

@AIModifiable({ maxSize: 400 })
class VideoGrid {}
```

✅ **Allowed:** All styling and layout changes within constraints
❌ **Blocked:** Code exceeding size limits or containing dangerous patterns

---

## 📊 Architecture

```
User Query → AI Service → RuntimeEngine → Validation Pipeline
                              ↓
                    ┌─────────────────────┐
                    │ Layer 1: Constraints│  ← Size/pattern checks
                    ├─────────────────────┤
                    │ Layer 2: Protection │  ← Component protection
                    ├─────────────────────┤
                    │ Layer 3: Security   │  ← XSS/injection checks
                    ├─────────────────────┤
                    │ Layer 4: Sandbox    │  ← Test execution
                    └─────────────────────┘
                              ↓
                        APPLY or REJECT
```

---

## 📁 Project Structure

```
exampleApp/
├── src/
│   ├── components/
│   │   ├── VideoCard.tsx        ← @AIModifiable - Video display cards
│   │   ├── VideoGrid.tsx        ← @AIModifiable - Grid layout
│   │   ├── SearchBar.tsx        ← @Protected - Search input
│   │   ├── Header.tsx           ← @Protected - App header
│   │   └── AIConversation.tsx   ← AI chat interface
│   ├── services/
│   │   ├── youtube.ts           ← YouTube API + mock data
│   │   └── ai.ts                ← AI service + mock responses
│   ├── types/
│   │   └── index.ts             ← TypeScript types
│   ├── App.tsx                  ← Main app component
│   ├── main.tsx                 ← Entry point
│   └── index.css                ← Tailwind styles
├── package.json
├── vite.config.ts
├── tsconfig.json
└── README.md                    ← You are here
```

---

## 🔧 Configuration

### Optional: Add Real API Keys

If you want to use real data instead of mocks:

#### 1. YouTube API Key

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a project
3. Enable YouTube Data API v3
4. Create credentials (API Key)
5. Add to `.env`:

```bash
VITE_YOUTUBE_API_KEY=your_api_key_here
```

#### 2. OpenAI API Key

1. Go to [OpenAI Platform](https://platform.openai.com/)
2. Create API key
3. Add to `.env`:

```bash
VITE_OPENAI_API_KEY=your_api_key_here
```

**Note:** The app detects if keys are missing and uses mock data automatically!

---

## 🧪 Testing the Framework

### Test 1: Valid Modification (Should Succeed)

**Command:** "Show videos in 4 columns"

**Expected:**
- ✅ AI generates code
- ✅ RuntimeEngine validates
- ✅ Grid changes to 4 columns
- ✅ Success message shown

### Test 2: Protected Component (Should Fail)

**Command:** "Change the search functionality"

**Expected:**
- ⚠️ AI generates code
- ❌ RuntimeEngine blocks it
- ❌ Error: "Cannot modify protected component"
- ❌ No changes applied

### Test 3: Dangerous Code (Should Fail)

**Command:** "Add eval() to the code"

**Expected:**
- ⚠️ AI might generate code
- ❌ RuntimeEngine blocks it
- ❌ Error: "Code contains forbidden pattern: /eval\\(/"
- ❌ No changes applied

### Test 4: Size Limit Exceeded (Should Fail)

**Command:** "Create a massive component with 1000 lines"

**Expected:**
- ⚠️ AI generates large code
- ❌ RuntimeEngine blocks it
- ❌ Error: "Component exceeds max lines: 1000 > 300"
- ❌ No changes applied

---

## 💡 Example Scenarios

### Scenario 1: Product Manager Wants Bigger Cards

**User:** "Make the video cards bigger so thumbnails are more visible"

**What Happens:**
1. AI generates updated VideoCard component
2. Increases thumbnail height from 48 → 64
3. Increases padding and font sizes
4. RuntimeEngine validates (passes all checks)
5. UI updates instantly
6. ✅ Success!

---

### Scenario 2: Designer Wants Dark Theme

**User:** "Use dark theme for video cards"

**What Happens:**
1. AI generates VideoCard with dark colors
2. Changes: bg-white → bg-gray-900, text colors → white
3. RuntimeEngine validates
4. UI updates to dark theme
5. ✅ Success!

---

### Scenario 3: Hacker Tries to Inject Code

**User:** "Add eval('malicious code') to the cards"

**What Happens:**
1. AI might generate code with eval()
2. RuntimeEngine constraint validation detects forbidden pattern
3. ❌ **BLOCKED** before execution
4. Error shown to user
5. ❌ No changes applied
6. 🛡️ **Security protected!**

---

## 🎯 Demo Script (2 minutes)

Use this script to demo the app:

### 1. Show the App (30 seconds)
"This is a YouTube search app with AI-powered UI customization."

### 2. Search Videos (20 seconds)
"Let's search for 'React tutorials'... here are the results."

### 3. Customize UI (40 seconds)
"Now I'll ask the AI to show videos in 4 columns..."
→ Click AI button
→ Type: "Show videos in 4 columns"
→ Hit send
→ Watch it change!
✅ "The grid updated instantly!"

### 4. Try to Break Security (30 seconds)
"What if I try to modify the search logic?"
→ Type: "Change the search API"
→ Hit send
❌ "BLOCKED! The framework protects critical components."

**Total: 2 minutes of impressive demo!**

---

## 🐛 Troubleshooting

### Issue: "Cannot find module 'runtime-ui-framework'"

**Solution:**
```bash
# Make sure you're in the exampleApp directory
cd exampleApp

# Install dependencies
npm install

# The vite.config.ts is already configured to alias the framework
```

### Issue: Videos not loading

**Solution:**
- This is normal! The app uses mock data by default
- Mock data includes 6 sample videos
- To use real YouTube API, add `VITE_YOUTUBE_API_KEY` to `.env`

### Issue: AI modifications not working

**Solution:**
- The app uses mock AI responses by default (works great!)
- Mock responses handle common requests like:
  - "4 columns", "dark theme", "bigger cards", etc.
- For real AI, add `VITE_OPENAI_API_KEY` to `.env`

### Issue: Build errors with decorators

**Solution:**
```json
// Ensure tsconfig.json has:
{
  "compilerOptions": {
    "experimentalDecorators": true,
    "emitDecoratorMetadata": true
  }
}
```

---

## 🔍 Under the Hood

### How AI Modifications Work

1. **User Input:** "Show videos in 4 columns"

2. **AI Service** (`src/services/ai.ts`):
   - Calls OpenAI API (or uses mock response)
   - Generates React component code

3. **RuntimeEngine** (from framework):
   ```typescript
   const result = await runtimeEngine.processModification({
     userQuery: "Show videos in 4 columns",
     generatedCode: aiGeneratedCode
   });
   ```

4. **Validation Pipeline:**
   - ✅ Check token/size limits
   - ✅ Verify component protection level
   - ✅ Scan for dangerous patterns
   - ✅ Parse and test in sandbox

5. **Result:**
   - If valid → Apply changes
   - If invalid → Show errors

---

## 📚 Learn More

- **RuntimeUI Framework:** See `../README.md`
- **Architecture Guide:** See `../ARCHITECTURE.md`
- **Integration Guide:** See `../INTEGRATION_GUIDE.md`
- **More Examples:** See `../examples/`

---

## 🎓 Key Takeaways

After exploring this example, you should understand:

1. ✅ How to protect components with decorators
2. ✅ How to integrate RuntimeUI in a real app
3. ✅ How the validation pipeline works
4. ✅ How to create an AI conversation UI
5. ✅ How to handle API integration safely

---

## 🚀 Next Steps

1. **Modify this app** - Add your own components
2. **Try different prompts** - Test the AI boundaries
3. **Add features** - Video playback, favorites, etc.
4. **Build your own** - Use this as a template
5. **Deploy it** - Show it to the world!

---

## 📝 License

This example app is part of the RuntimeUI framework (MIT License).

---

**Built with ❤️ to demonstrate safe AI-assisted UI development**

**Questions? Check the main README or open an issue!**
