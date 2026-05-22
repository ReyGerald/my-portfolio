# 🚀 Portfolio Deployment Guide

Complete guide to run your portfolio locally and deploy it online!

---

## 📋 Table of Contents
1. [First Time Setup](#first-time-setup)
2. [Run Locally](#run-locally)
3. [Deploy to GitHub](#deploy-to-github)
4. [Deploy to Vercel](#deploy-to-vercel)
5. [Troubleshooting](#troubleshooting)

---

## 🔧 First Time Setup

### Step 1: Open Terminal/Command Prompt

**Windows:**
- Press `Win + R`, type `cmd`, press Enter
- Or search for "Command Prompt" in Start menu

**Mac/Linux:**
- Open Terminal application

### Step 2: Navigate to Your Project

```bash
cd path-to-your-project-folder
```

Example on Windows:
```bash
cd "C:\Users\Rey Gerald\Desktop\OJT MYSELF\3rd 2nd Sem\Porfolio Latest.worktrees\agents-add-repos-and-fix-code-bug"
```

### Step 3: Install pnpm (Package Manager)

First time only:
```bash
npm install -g pnpm
```

### Step 4: Install Project Dependencies

```bash
pnpm install
```

This creates a `node_modules` folder with all required packages. ⏳ **Wait 2-5 minutes...**

---

## 🌐 Run Locally

### Development Mode (Best for Testing & Changes)

```bash
pnpm dev
```

**Output:** You'll see:
```
Local:        http://localhost:3000
```

✅ **Open this link in your browser:** http://localhost:3000

**Features:**
- 🔄 Live reload - changes appear instantly
- 🐛 See errors immediately
- 💻 Perfect for development

**Stop the server:** Press `Ctrl + C` in terminal

---

### Production Mode (Like Real Server)

```bash
pnpm build
```

Then run:
```bash
pnpm start
```

Open: http://localhost:3000

**Use when:**
- Testing before deploying to production
- Want to see how it performs on a real server

**Stop the server:** Press `Ctrl + C` in terminal

---

## 📤 Deploy to GitHub

### Prerequisites
- Create GitHub account: https://github.com (free)
- Have git installed on your computer

### Step-by-Step Guide

**Step 1: Open Terminal in Your Project Folder**

```bash
cd "C:\Users\Rey Gerald\Desktop\OJT MYSELF\3rd 2nd Sem\Porfolio Latest.worktrees\agents-add-repos-and-fix-code-bug"
```

**Step 2: Create New GitHub Repository**

1. Go to https://github.com/new
2. Give it a name (e.g., `my-portfolio`)
3. Click "Create repository"
4. Copy the repository URL (looks like: `https://github.com/YOUR-USERNAME/my-portfolio.git`)

**Step 3: Push Your Code to GitHub**

Run these commands in terminal:

```bash
# Add all files
git add -A

# Create commit
git commit -m "Initial portfolio commit with repositories"

# Connect to GitHub (replace URL with your repo URL)
git remote add origin https://github.com/YOUR-USERNAME/my-portfolio.git

# Rename branch to main
git branch -M main

# Push code to GitHub
git push -u origin main
```

✅ Your code is now on GitHub!

**Verify:** Go to your GitHub repo URL, you should see all your files there

---

## 🎯 Deploy to Vercel (Easiest & Free!)

### Option A: Deploy from GitHub (Recommended - Auto-Updates!)

**Best:** Every time you push to GitHub, Vercel automatically redeploys your site!

**Steps:**

1. **Make sure code is on GitHub** (follow steps above)

2. **Go to Vercel:** https://vercel.com

3. **Sign Up/Login** (use your GitHub account)

4. **Import Your Repository:**
   - Click "New Project"
   - Click "Import Git Repository"
   - Select your portfolio repository
   - Click "Import"

5. **Configure (Usually Auto-Detected):**
   - Framework: Next.js
   - Build Command: `pnpm build`
   - Install Command: `pnpm install`
   - Start Command: `pnpm start`
   - Click "Deploy"

6. **Wait & Get Your Link** ✅
   - Vercel will build and deploy
   - You'll get a URL like: `https://my-portfolio-abc123.vercel.app`

**Auto-Deployment:** 
After this, every time you push to GitHub, Vercel automatically redeploys! No extra steps needed.

---

### Option B: Deploy Using Vercel CLI

**For quick testing without GitHub:**

**Step 1: Install Vercel CLI**

```bash
npm install -g vercel
```

**Step 2: Deploy from Project Folder**

Navigate to your project:
```bash
cd "C:\Users\Rey Gerald\Desktop\OJT MYSELF\3rd 2nd Sem\Porfolio Latest.worktrees\agents-add-repos-and-fix-code-bug"
```

Then deploy:
```bash
vercel
```

**Step 3: Follow the Prompts**
- Link to Vercel account (or create new account)
- Select project settings
- Deploy!

**You get a live URL immediately!** ✅

---

## 🎯 Quick Reference Commands

### Essential Commands
```bash
pnpm install          # Install packages (do this first!)
pnpm dev              # Run locally with live reload
pnpm build            # Build for production
pnpm start            # Run production build
vercel                # Deploy to Vercel
```

### Git Commands
```bash
git add -A                                          # Stage all changes
git commit -m "Your message"                        # Create commit
git push                                            # Push to GitHub
git remote add origin https://github.com/user/repo  # Connect to GitHub
```

---

## 🆘 Troubleshooting

### ❌ "pnpm: command not found"
```bash
npm install -g pnpm
```

### ❌ "Port 3000 already in use"
Use a different port:
```bash
pnpm dev -p 3001
```
Then open: http://localhost:3001

### ❌ Changes not showing up locally
1. Stop dev server: `Ctrl + C`
2. Start again: `pnpm dev`
3. Clear browser cache: `Ctrl + Shift + Delete`
4. Refresh page: `F5` or `Ctrl + R`

### ❌ Getting errors when running `pnpm dev`
1. Delete `node_modules` folder
2. Run: `pnpm install`
3. Run: `pnpm dev` again

### ❌ Git push fails
Check your GitHub URL is correct:
```bash
git remote -v
```

Should show your repository URL.

---

## 📊 Deployment Comparison

| Method | Cost | Setup Time | Auto-Update |
|--------|------|-----------|-------------|
| **Vercel** | Free | 5 mins | ✅ Yes (with GitHub) |
| **GitHub Pages** | Free | 10 mins | ✅ Yes |
| **Your Own Server** | $5-20/mo | 30 mins | ❌ Manual |

---

## ✅ Your Portfolio is Live!

After deploying with Vercel, you get a URL like:
```
https://your-portfolio.vercel.app
```

### Next Steps:
1. ✅ Share the URL with recruiters
2. ✅ Add to your resume
3. ✅ Keep updating your projects
4. ✅ Make commits and push to GitHub (auto-deploys!)

### Keep Code Updated:
```bash
# After making changes locally:
git add -A
git commit -m "Update projects"
git push
# ↑ Vercel automatically redeploys! 🚀
```

---

**Questions?** Check the troubleshooting section or run the commands in order!

Good luck! 🎉
