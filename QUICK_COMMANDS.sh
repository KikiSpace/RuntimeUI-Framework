#!/bin/bash

echo "🚀 RuntimeUI - Quick Commands"
echo "=============================="
echo ""

# Colors
GREEN='\033[0;32m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

echo -e "${BLUE}📦 Installation & Build${NC}"
echo "  npm install              # Install dependencies"
echo "  npm run build           # Build the framework"
echo ""

echo -e "${BLUE}🧪 Testing${NC}"
echo "  # Create a test file in your app:"
echo "  cp examples/basic-usage.tsx YOUR_APP/test-runtime.tsx"
echo ""

echo -e "${BLUE}🔗 Link to Your App${NC}"
echo "  npm link                # In RuntimeUI directory"
echo "  npm link runtime-ui-framework  # In your app directory"
echo ""

echo -e "${BLUE}📤 Push to GitHub${NC}"
echo "  # Option 1: GitHub CLI"
echo "  gh repo create RuntimeUI --public --source=. --remote=origin --push"
echo ""
echo "  # Option 2: Manual"
echo "  # 1. Create repo on https://github.com/new"
echo "  # 2. Run these commands:"
echo "  git remote add origin https://github.com/YOUR_USERNAME/RuntimeUI.git"
echo "  git branch -M main"
echo "  git push -u origin main"
echo ""

echo -e "${BLUE}📝 Documentation${NC}"
echo "  README.md              # Main overview"
echo "  GET_STARTED.md         # Quick start"
echo "  INTEGRATION_GUIDE.md   # How to use in your app"
echo "  QUICKSTART.md          # 5-minute tutorial"
echo "  ARCHITECTURE.md        # Deep dive"
echo "  GITHUB_SETUP.md        # GitHub setup guide"
echo ""

echo -e "${GREEN}✅ Your repo is initialized and ready to push!${NC}"
echo ""
