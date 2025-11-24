# Quick Setup Guide

## 📦 For GitHub Repository

### Step 1: Initialize Git
```bash
cd farmapp
git init
git add .
git commit -m "Initial commit: FarmConnect demo"
```

### Step 2: Create GitHub Repo
1. Go to https://github.com/new
2. Create repository (e.g., `farmconnect-demo`)
3. **Don't** initialize with README

### Step 3: Push to GitHub
```bash
git remote add origin https://github.com/YOUR_USERNAME/farmconnect-demo.git
git branch -M main
git push -u origin main
```

## 🚀 For Vercel Deployment

### Option A: Via GitHub (Easiest)
1. Go to https://vercel.com
2. Click "Add New Project"
3. Import your GitHub repository
4. Vercel auto-detects settings
5. Click "Deploy"
6. Done! Demo is live at root URL

### Option B: Via CLI
```bash
npm install -g vercel
vercel login
vercel
```

## ✅ What Gets Deployed

- **Root URL (`/`)** → Serves `/demo/index.html`
- **Demo folder** → Self-contained demo application
- **All assets** → CSS, JS, images load correctly

## 📁 Project Structure

```
farmapp/
├── demo/              ← This is what gets served at root
│   ├── index.html
│   ├── css/style.css
│   └── js/app.js
├── vercel.json        ← Routes / to /demo/index.html
├── .gitignore         ← Git ignore rules
└── README.md          ← Project documentation
```

## 🎯 After Deployment

Your demo will be available at:
- `https://your-project.vercel.app/` (root)
- `https://your-project.vercel.app/demo/` (also works)

All features work without any backend!

