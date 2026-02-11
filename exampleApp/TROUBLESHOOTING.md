# Troubleshooting Guide

## Common Issues and Solutions

### ✅ Issue: Decorator Syntax Error

**Error:**
```
Support for the experimental syntax 'decorators' isn't currently enabled
```

**Solution:**
This has been fixed! The required Babel plugins are now included:
- `@babel/plugin-proposal-decorators`
- `@babel/plugin-proposal-class-properties`

If you still see this error:
1. Delete `node_modules`: `rm -rf node_modules`
2. Delete `package-lock.json`: `rm package-lock.json`
3. Reinstall: `npm install`
4. Restart dev server: `npm run dev`

---

### ✅ Issue: Module Not Found 'runtime-ui-framework'

**Error:**
```
Cannot find module 'runtime-ui-framework'
```

**Solution:**
The framework is aliased in `vite.config.ts`. Make sure you're running from the `exampleApp` directory:

```bash
cd /Users/xinqizhang/Desktop/RuntimeUI/exampleApp
npm install
npm run dev
```

---

### ✅ Issue: Videos Not Loading

**This is normal!** The app uses mock data by default.

**What you'll see:**
- 6 sample videos with placeholder images
- All functionality works perfectly

**To use real YouTube data:**
1. Get a YouTube API key from [Google Cloud Console](https://console.cloud.google.com/)
2. Create `.env` file: `cp .env.example .env`
3. Add your key: `VITE_YOUTUBE_API_KEY=your_key_here`
4. Restart dev server

---

### ✅ Issue: AI Not Customizing UI

**This is normal!** The app uses intelligent mock AI responses.

**What works:**
- "Show videos in 4 columns" ✓
- "Make cards bigger" ✓
- "Use dark theme" ✓
- "2 column layout" ✓

**To use real OpenAI:**
1. Get API key from [OpenAI Platform](https://platform.openai.com/)
2. Add to `.env`: `VITE_OPENAI_API_KEY=your_key_here`
3. Restart dev server

---

### ✅ Issue: Port Already in Use

**Error:**
```
Port 5173 is already in use
```

**Solution:**
```bash
# Kill the process
lsof -ti:5173 | xargs kill -9

# Or use a different port
npm run dev -- --port 3000
```

---

### ✅ Issue: TypeScript Errors

**Error:**
```
Cannot find type definitions...
```

**Solution:**
```bash
# Reinstall dependencies
npm install

# If still failing, try:
npm install --legacy-peer-deps
```

---

### ✅ Issue: Build Fails

**Solution:**
```bash
# Clean everything
rm -rf node_modules dist package-lock.json

# Reinstall
npm install

# Try building again
npm run build
```

---

### ✅ Issue: Hot Reload Not Working

**Solution:**
1. Stop dev server (Ctrl+C)
2. Clear Vite cache: `rm -rf node_modules/.vite`
3. Restart: `npm run dev`

---

### ✅ Issue: Tailwind Styles Not Applying

**Solution:**
Check that `tailwind.config.js` is properly configured:
```js
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  // ...
}
```

Then restart dev server.

---

## Still Having Issues?

1. **Check the console** - Look for error messages
2. **Check browser console** - F12 → Console tab
3. **Try fresh install**:
   ```bash
   rm -rf node_modules package-lock.json
   npm install
   npm run dev
   ```

4. **Check Node version**: `node --version` (should be 18+)

5. **Read the README**: `exampleApp/README.md`

---

## Quick Verification Checklist

- [ ] Running from `exampleApp` directory
- [ ] Node.js 18+ installed
- [ ] `npm install` completed successfully
- [ ] No errors during install
- [ ] Dev server started with `npm run dev`
- [ ] Browser shows the app at http://localhost:5173

---

**Everything should work out of the box! Mock data is included for testing.**
