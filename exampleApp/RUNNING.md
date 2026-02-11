# Running the RuntimeUI Example App

## Quick Start

The app now requires **both frontend and backend** to run properly:

### Option 1: Run Both Together (Recommended)

```bash
npm install
npm run dev:all
```

This runs both the frontend (Vite) and backend (Express) simultaneously.

### Option 2: Run Separately

**Terminal 1 - Backend Server:**
```bash
npm run server
```
You should see: `🚀 RuntimeUI Backend Server running on http://localhost:3001`

**Terminal 2 - Frontend Dev Server:**
```bash
npm run dev
```
You should see: Vite dev server running on `http://localhost:5173`

Then open http://localhost:5173 in your browser.

---

## Why Do I Need a Backend Server?

**The Problem:**
- Browser security (CORS policy) blocks direct API calls to Claude and OpenAI from frontend JavaScript
- Error: "Access to fetch at 'https://api.anthropic.com/v1/messages' has been blocked by CORS policy"

**The Solution:**
- Backend server (Node.js/Express) makes API calls on behalf of the frontend
- No CORS issues because server-to-server calls are allowed
- Frontend calls: `http://localhost:3001/api/generate`
- Backend calls: Claude/OpenAI APIs

---

## What Happens When You Make an AI Request?

1. **You type:** "Show videos in 2 columns"
2. **Frontend** → Sends request to `http://localhost:3001/api/generate`
3. **Backend** → Tries Claude API first, then OpenAI, then mock responses
4. **Backend** → Returns generated code to frontend
5. **Frontend** → Validates code, extracts className
6. **Frontend** → Updates VideoGrid with new className
7. **UI** → Changes in real-time! 🎉

---

## Testing the Real-Time UI Modification

### 1. Make Sure Both Servers Are Running

**Check backend:**
```bash
curl http://localhost:3001/api/health
# Should return: {"status":"ok","timestamp":"..."}
```

**Check frontend:**
Open http://localhost:5173 in browser

### 2. Test with Mock AI (No API Keys)

Click "Customize UI with AI" button and try:

- "Show videos in 2 columns" → Grid changes to 2 columns
- "Show videos in 3 columns" → Grid changes to 3 columns
- "Show videos in 4 columns" → Grid changes to 4 columns

**Expected Console Output:**
```
🤖 AI Modification Request: Show videos in 2 columns
📝 Generated Code (via mock): ...
✓ Extracted className: grid grid-cols-1 lg:grid-cols-2 gap-8
✓ Validation Result: { valid: true, ... }
```

**Expected UI:** Grid should visually change to 2 columns!

### 3. Test with Real API (Claude/OpenAI)

If you have API keys in `.env`:

```bash
# .env file
VITE_ANTHROPIC_API_KEY=sk-ant-...
# OR
VITE_OPENAI_API_KEY=sk-...
```

Restart the backend server:
```bash
npm run server
```

**Expected Console Output:**
```
🤖 Received query: Show videos in 2 columns
Trying Claude API...
✓ Claude API succeeded
```

Try more advanced prompts:
- "Create a masonry grid layout"
- "Add dark theme to cards"
- "Make cards bigger with hover effects"

---

## Troubleshooting

### Error: "Backend server not running"

**Problem:** Frontend can't connect to backend

**Solution:**
```bash
# In a separate terminal
npm run server
```

Wait for: `🚀 RuntimeUI Backend Server running on http://localhost:3001`

### Error: "CORS policy" in console

**Problem:** Backend server is not running, frontend is trying to call APIs directly

**Solution:**
```bash
npm run server
```

### UI Not Changing After AI Request

**Problem:** Backend is running but UI doesn't update

**Check Console:**
- Look for "✓ Extracted className: ..."
- If you see this, the code is being generated correctly

**Try These Commands:**
- "Show videos in 2 columns" (works with mock AI)
- "Show videos in 4 columns" (works with mock AI)
- "Use 3 column layout" (works with mock AI)

**If Still Not Working:**
1. Check both servers are running
2. Clear browser cache (Cmd+Shift+R or Ctrl+Shift+R)
3. Check browser console for errors

### Backend API Errors

**Claude API Error:**
```
Claude API error: {"error":{"message":"Invalid API key"}}
```
**Solution:** Check your `VITE_ANTHROPIC_API_KEY` in `.env` file

**OpenAI API Error:**
```
OpenAI API error: {"error":{"message":"Incorrect API key"}}
```
**Solution:** Check your `VITE_OPENAI_API_KEY` in `.env` file

**Both APIs Failing:**
Backend will automatically fall back to mock responses. No action needed!

---

## Architecture

```
┌─────────────┐         ┌──────────────┐         ┌─────────────┐
│   Browser   │ ──────> │   Backend    │ ──────> │   Claude    │
│  (React)    │ <────── │  (Express)   │ <────── │   API       │
└─────────────┘         └──────────────┘         └─────────────┘
  localhost:5173          localhost:3001           anthropic.com

Frontend → Backend: POST /api/generate { query: "..." }
Backend → Claude: POST /v1/messages { model: "claude-3-5-sonnet", ... }
Backend → Frontend: { code: "...", aiProvider: "claude" }
Frontend → Updates VideoGrid with extracted className
```

---

## Development Workflow

### Starting Development

```bash
# Install dependencies (first time only)
npm install

# Run both servers together
npm run dev:all
```

### Making Changes

**Frontend changes** (src/*.tsx):
- Vite auto-reloads
- Changes appear instantly

**Backend changes** (server.js):
- Restart backend: Ctrl+C, then `npm run server`
- Frontend doesn't need restart

### Testing AI Features

1. Start with mock AI (no API keys needed)
2. Test basic commands work
3. Add API keys to `.env` for real AI
4. Test advanced commands

---

## API Endpoints

### POST /api/generate

Generate UI modification code.

**Request:**
```json
{
  "query": "Show videos in 2 columns"
}
```

**Response:**
```json
{
  "code": "export class VideoGrid extends React.Component { ... }",
  "aiProvider": "claude" // or "openai" or "mock"
}
```

### GET /api/health

Health check endpoint.

**Response:**
```json
{
  "status": "ok",
  "timestamp": "2025-02-11T..."
}
```

---

## Next Steps

Once you have the app running:

1. ✅ Test mock AI responses (no API keys)
2. ✅ Add API keys to `.env` for real AI
3. ✅ Try advanced UI customizations
4. ✅ Explore RuntimeUI protection features

**Happy coding!** 🚀
