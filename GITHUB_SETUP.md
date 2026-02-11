# Push to GitHub - Step by Step Guide

Git is already initialized and your first commit is ready! Follow these steps to push to GitHub.

## Option 1: Using GitHub CLI (Fastest)

If you have GitHub CLI installed:

```bash
# Create repo and push in one command
gh repo create RuntimeUI --public --source=. --remote=origin --push

# Or for private repo
gh repo create RuntimeUI --private --source=. --remote=origin --push
```

Done! Your repo is now at: `https://github.com/YOUR_USERNAME/RuntimeUI`

---

## Option 2: Using GitHub Website (Manual)

### Step 1: Create Repository on GitHub

1. Go to https://github.com/new
2. Repository name: `RuntimeUI`
3. Description: `AI-assisted runtime UI framework with security boundaries`
4. Choose Public or Private
5. **DO NOT** initialize with README, .gitignore, or license (we already have these)
6. Click "Create repository"

### Step 2: Connect and Push

GitHub will show you commands. Use these:

```bash
# Add remote (replace YOUR_USERNAME with your GitHub username)
git remote add origin https://github.com/YOUR_USERNAME/RuntimeUI.git

# Rename branch to main (optional, recommended)
git branch -M main

# Push to GitHub
git push -u origin main
```

### Step 3: Verify

Visit: `https://github.com/YOUR_USERNAME/RuntimeUI`

You should see all your files!

---

## Option 3: Using SSH (If you have SSH keys set up)

```bash
# Add remote with SSH
git remote add origin git@github.com:YOUR_USERNAME/RuntimeUI.git

# Push
git branch -M main
git push -u origin main
```

---

## What Gets Pushed

✅ All source code (src/)
✅ All examples (examples/)
✅ All documentation (*.md files)
✅ Configuration (package.json, tsconfig.json)
✅ License (LICENSE)

❌ NOT pushed (in .gitignore):
- node_modules/
- dist/
- .env files
- OS files (.DS_Store)

---

## Recommended: Add Topics

After pushing, add these topics to your GitHub repo for discoverability:

1. Go to your repo on GitHub
2. Click "⚙️ Settings" → "Manage topics"
3. Add topics:
   - `ai-assisted`
   - `runtime-ui`
   - `react`
   - `typescript`
   - `code-generation`
   - `security`
   - `framework`

---

## Recommended: Enable GitHub Pages (Optional)

Host your documentation:

1. Go to Settings → Pages
2. Source: Deploy from branch
3. Branch: main, folder: / (root)
4. Save

Your docs will be available at: `https://YOUR_USERNAME.github.io/RuntimeUI`

---

## Suggested README Badge

Add this to your README.md (after pushing):

```markdown
![GitHub stars](https://img.shields.io/github/stars/YOUR_USERNAME/RuntimeUI?style=social)
![GitHub forks](https://img.shields.io/github/forks/YOUR_USERNAME/RuntimeUI?style=social)
![GitHub issues](https://img.shields.io/github/issues/YOUR_USERNAME/RuntimeUI)
![GitHub license](https://img.shields.io/github/license/YOUR_USERNAME/RuntimeUI)
```

---

## Future Commits

After making changes:

```bash
# See what changed
git status

# Add changes
git add .

# Commit with message
git commit -m "Your commit message"

# Push to GitHub
git push
```

---

## Troubleshooting

### Error: "remote origin already exists"
```bash
# Remove existing remote
git remote remove origin

# Add again with correct URL
git remote add origin https://github.com/YOUR_USERNAME/RuntimeUI.git
```

### Error: "Permission denied"
```bash
# Use HTTPS instead of SSH
git remote set-url origin https://github.com/YOUR_USERNAME/RuntimeUI.git
```

### Error: "failed to push"
```bash
# Make sure you created the repo on GitHub first
# Then try force push (only for initial push)
git push -u origin main --force
```

---

## Next Steps After Pushing

1. ✅ Add repository description on GitHub
2. ✅ Add topics for discoverability
3. ✅ Enable issues for bug reports
4. ✅ Enable discussions for community
5. ✅ Add CONTRIBUTING.md (optional)
6. ✅ Set up GitHub Actions for CI/CD (optional)
7. ✅ Publish to npm (optional)

---

## Share Your Work!

After pushing, share on:
- Twitter/X: "Just built RuntimeUI - a framework for safe AI-assisted UI development 🚀"
- LinkedIn: Post about your project
- Reddit: r/reactjs, r/typescript, r/programming
- Dev.to: Write a blog post

**Your repo is ready to go! 🎉**
