# Portfolio Deployment Guide

## Quick Start Commands

### 1. First Time Setup (Do this once)
```bash
# Navigate to your project folder
cd your-project-directory

# Install dependencies
pnpm install
```

---

## Running Locally

### Development Mode (with live reload)
```bash
pnpm dev
```
Then open: **http://localhost:3000**

### Production Mode (like real server)
```bash
pnpm build
pnpm start
```
Then open: **http://localhost:3000**

---

## Deploy to Vercel (Free & Easy)

### Option 1: Using Vercel CLI (Recommended)

```bash
# Install Vercel CLI (one time only)
npm install -g vercel

# Deploy from your project folder
vercel
```

Follow the prompts and your site will be live!

### Option 2: Using GitHub (Auto-deploy)

```bash
# Initialize git (one time)
git init

# Add all files
git add .

# Commit changes
git commit -m "Initial portfolio commit"

# Connect to GitHub (create repo on github.com first)
git remote add origin https://github.com/YOUR-USERNAME/YOUR-REPO.git
git branch -M main
git push -u origin main
```

Then go to [vercel.com](https://vercel.com) → Import your GitHub repo → Deploy!

---

## Save These Commands

### Copy this into a file called `commands.txt` in your project folder:

```
========== AFTER RESTARTING YOUR LAPTOP ==========

1. Open Command Prompt / Terminal
2. Navigate to project folder: cd path-to-your-project
3. Run: pnpm dev
4. Open: http://localhost:3000

========== TO BUILD FOR PRODUCTION ==========

pnpm build
pnpm start

========== TO DEPLOY LIVE ==========

vercel

========== USEFUL COMMANDS ==========

pnpm install         → Install packages
pnpm dev             → Start development server
pnpm build           → Build for production
pnpm start           → Run production build locally
vercel               → Deploy to Vercel
```

---

## Troubleshooting

**Issue: "pnpm command not found"**
```bash
npm install -g pnpm
```

**Issue: "Port 3000 already in use"**
```bash
pnpm dev -p 3001
```

**Issue: Changes not showing up**
- Stop the dev server (Ctrl+C)
- Run `pnpm dev` again
- Clear browser cache (Ctrl+Shift+Delete)

---

## Your Site is Live!

After deploying with Vercel, you'll get a URL like: `https://your-portfolio.vercel.app`

Share this URL with recruiters and keep building! 🚀
