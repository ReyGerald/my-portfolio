# Quick Start Guide - After Restarting Your Laptop

## Open Command Prompt and run these commands:

### Step 1: Navigate to your project folder
```bash
cd C:\path\to\your\portfolio
```

### Step 2: Install dependencies (ONLY THE FIRST TIME)
```bash
pnpm install
```

### Step 3: Start development server
```bash
pnpm dev
```

Then open your browser to: **http://localhost:3000**

---

## Deploy to Live Website (Vercel)

Run this when you want to go live:

```bash
vercel
```

Follow the prompts and your portfolio will be live!

---

## Additional Useful Commands

| Command | What it does |
|---------|-------------|
| `pnpm dev` | Start local development server |
| `pnpm build` | Build for production |
| `pnpm start` | Run production build locally |
| `vercel` | Deploy to Vercel |
| `vercel --prod` | Deploy as production |

---

## Your Portfolio Structure

- **Home** - Main landing page with featured work
- **About** - Your story and what you value
- **Projects** - All your projects with demos and GitHub links
- **Skills** - Technical expertise and certifications
- **Contact** - Get in touch form
- **Resume** - Professional resume

---

## Need Help?

1. Check **DEPLOYMENT_GUIDE.md** for more detailed instructions
2. Make sure `pnpm` is installed: `pnpm -v`
3. Clear browser cache if changes don't show: `Ctrl+Shift+Delete`
