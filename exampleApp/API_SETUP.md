# API Setup Guide - Connect Real YouTube & AI

This guide will help you connect the example app to **real YouTube API** and **real AI** (Claude or OpenAI).

---

## 🎯 Quick Setup (5 minutes)

### Step 1: Create `.env` File

```bash
cd /Users/xinqizhang/Desktop/RuntimeUI/exampleApp
cp .env.example .env
```

### Step 2: Add Your API Keys

Open `.env` in your editor and add your keys:

```bash
# YouTube API (for real video search)
VITE_YOUTUBE_API_KEY=your_actual_youtube_key

# Claude API (recommended for AI coding)
VITE_ANTHROPIC_API_KEY=your_actual_claude_key

# OR OpenAI API (alternative)
VITE_OPENAI_API_KEY=your_actual_openai_key
```

### Step 3: Restart Dev Server

```bash
npm run dev
```

**That's it!** The app will now use real APIs instead of mocks.

---

## 🎬 Getting YouTube API Key

### 1. Go to Google Cloud Console
Visit: https://console.cloud.google.com/

### 2. Create a Project
- Click "Select a project" → "New Project"
- Name it: "RuntimeUI Demo"
- Click "Create"

### 3. Enable YouTube Data API v3
- Go to "APIs & Services" → "Library"
- Search for "YouTube Data API v3"
- Click on it → Click "Enable"

### 4. Create API Key
- Go to "APIs & Services" → "Credentials"
- Click "Create Credentials" → "API Key"
- Copy your API key

### 5. (Optional) Restrict the Key
- Click on your API key
- Under "API restrictions", select "Restrict key"
- Select "YouTube Data API v3"
- Save

### 6. Add to `.env`
```bash
VITE_YOUTUBE_API_KEY=AIzaSy...your_actual_key
```

**Cost:** FREE - 10,000 quota units per day (enough for ~1,000 searches)

---

## 🤖 Getting Claude (Anthropic) API Key - RECOMMENDED

### Why Claude?
- ✅ **Best for coding** - Excellent at generating React components
- ✅ **200K context** - Can handle complex requests
- ✅ **More reliable** - Consistent code quality
- ✅ **Cost-effective** - Pay per token

### 1. Go to Anthropic Console
Visit: https://console.anthropic.com/

### 2. Sign Up / Log In
- Create account or log in
- You may need to add payment method

### 3. Create API Key
- Go to "API Keys" section
- Click "Create Key"
- Name it: "RuntimeUI Demo"
- Copy your API key (starts with `sk-ant-...`)

### 4. Add to `.env`
```bash
VITE_ANTHROPIC_API_KEY=sk-ant-api03-...your_actual_key
```

**Cost:** Pay-as-you-go
- Claude 3.5 Sonnet: ~$3 per million input tokens
- For this demo: Approximately $0.01-0.05 per request
- Very affordable for testing!

---

## 🔄 Alternative: Getting OpenAI API Key

### 1. Go to OpenAI Platform
Visit: https://platform.openai.com/

### 2. Sign Up / Log In
- Create account or log in
- Add payment method (required for API access)

### 3. Create API Key
- Go to "API Keys"
- Click "Create new secret key"
- Name it: "RuntimeUI Demo"
- Copy your API key (starts with `sk-...`)

### 4. Add to `.env`
```bash
VITE_OPENAI_API_KEY=sk-...your_actual_key
```

**Cost:** Pay-as-you-go
- GPT-4: ~$30 per million input tokens (more expensive than Claude)
- For this demo: Approximately $0.10-0.30 per request

---

## 💰 Cost Comparison

| Service | Free Tier | Cost per Request | Best For |
|---------|-----------|------------------|----------|
| **YouTube API** | ✅ 10K units/day | FREE | Video search |
| **Claude (Anthropic)** | ❌ Pay-as-you-go | ~$0.01-0.05 | **AI Coding** ⭐ |
| **OpenAI (GPT-4)** | ❌ Pay-as-you-go | ~$0.10-0.30 | Alternative |

**Recommendation:** Use **YouTube API** (free) + **Claude** (best quality, affordable)

---

## 🧪 Testing Your Setup

### 1. Start the App
```bash
npm run dev
```

### 2. Test YouTube API
- Type a search query: "React tutorials"
- You should see real YouTube videos instead of mock data
- Thumbnails will be real YouTube thumbnails

### 3. Test AI (Claude or OpenAI)
- Click "Customize UI with AI" button
- Try: "Show videos in 4 columns"
- Watch the console:
  - With Claude: `🤖 Using Claude (Anthropic) for AI generation...`
  - With OpenAI: `🤖 Using OpenAI for AI generation...`
  - Without keys: `📝 Using mock AI responses`

### 4. Verify It Works
- The grid should change to 4 columns
- Console should show no errors
- Success message in chat

---

## 🔍 Troubleshooting

### YouTube API Issues

**Error: "API key not valid"**
```
Solution:
1. Make sure you enabled YouTube Data API v3
2. Check your key is correct in .env
3. Restart dev server
```

**Error: "Quota exceeded"**
```
Solution:
You've hit the free daily limit (10,000 units)
- Wait until tomorrow for reset
- Or upgrade to paid plan
```

### Claude API Issues

**Error: "Invalid API key"**
```
Solution:
1. Check key starts with sk-ant-
2. Make sure you copied the full key
3. Restart dev server
```

**Error: "Insufficient credits"**
```
Solution:
Add payment method in Anthropic console
```

### OpenAI API Issues

**Error: "Incorrect API key"**
```
Solution:
1. Check key starts with sk-
2. Make sure you copied the full key
3. Restart dev server
```

**Error: "You exceeded your current quota"**
```
Solution:
Add credits to your OpenAI account
```

---

## 📊 Monitoring Usage

### YouTube API
Check usage at: https://console.cloud.google.com/apis/dashboard

### Claude (Anthropic)
Check usage at: https://console.anthropic.com/settings/usage

### OpenAI
Check usage at: https://platform.openai.com/usage

---

## 🎯 What Works with Real APIs

### ✅ With Real YouTube API
- Real video search results
- Actual thumbnails
- Real channel names
- View counts
- Published dates
- Video descriptions

### ✅ With Real AI (Claude/OpenAI)
- Much better code generation
- Understands complex requests
- More creative layouts
- Better styling choices
- Handles edge cases
- More consistent results

### ❌ What Doesn't Change
- RuntimeUI validation (always active)
- Component protection (always enforced)
- Security checks (always running)

---

## 💡 Pro Tips

### 1. Start with Mock Data
- Test the app with mocks first
- Make sure everything works
- Then add API keys

### 2. Use Claude for Best Results
- Claude is specifically good at coding
- Better component generation
- More reliable outputs
- Worth the small cost!

### 3. Monitor Your Usage
- Check API dashboards regularly
- Set up billing alerts
- YouTube API is free but limited

### 4. Secure Your Keys
- Never commit `.env` to git
- Don't share your API keys
- Rotate keys periodically

### 5. Example Prompts That Work Well
With real AI, try these advanced prompts:
- "Create a masonry grid layout with varying card heights"
- "Add a hover animation that scales cards and shows a play button"
- "Use a dark theme with purple accents and rounded corners"
- "Make it look like Netflix's browse interface"

---

## 🚀 Ready to Go!

Once you have your API keys:

1. ✅ Add them to `.env`
2. ✅ Restart dev server: `npm run dev`
3. ✅ Search for real videos
4. ✅ Customize UI with real AI
5. ✅ See RuntimeUI protection in action!

**Have fun building with real APIs!** 🎉

---

## 📞 Need Help?

- YouTube API Docs: https://developers.google.com/youtube/v3
- Claude API Docs: https://docs.anthropic.com/
- OpenAI API Docs: https://platform.openai.com/docs

**Questions? Check the main README or TROUBLESHOOTING.md!**
