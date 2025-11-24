# Deployment Guide - FarmConnect Demo

## 🚀 Quick Deployment to Vercel

### Option 1: Deploy via GitHub (Recommended)

1. **Initialize Git Repository:**
```bash
cd farmapp
git init
git add .
git commit -m "Initial commit: FarmConnect demo"
```

2. **Create GitHub Repository:**
   - Go to [GitHub](https://github.com/new)
   - Create a new repository (e.g., `farmconnect-demo`)
   - **Don't** initialize with README, .gitignore, or license

3. **Push to GitHub:**
```bash
git remote add origin https://github.com/YOUR_USERNAME/farmconnect-demo.git
git branch -M main
git push -u origin main
```

4. **Deploy to Vercel:**
   - Go to [Vercel Dashboard](https://vercel.com)
   - Click "Add New Project"
   - Import your GitHub repository
   - Vercel will auto-detect settings
   - Click "Deploy"
   - Your demo will be live at `https://your-project.vercel.app`

### Option 2: Deploy via Vercel CLI

1. **Install Vercel CLI:**
```bash
npm install -g vercel
```

2. **Login to Vercel:**
```bash
vercel login
```

3. **Deploy:**
```bash
cd farmapp
vercel
```

4. **Follow the prompts:**
   - Link to existing project or create new
   - Confirm settings
   - Deploy!

## 📋 Vercel Configuration

The `vercel.json` file is pre-configured to:
- Route root URL (`/`) to `/demo/index.html`
- Serve demo at the root of your domain
- Cache static assets for optimal performance

## ✅ Verification

After deployment, verify:
- ✅ Root URL shows the demo (`https://your-project.vercel.app/`)
- ✅ CSS loads correctly (`/demo/css/style.css`)
- ✅ JavaScript loads correctly (`/demo/js/app.js`)
- ✅ All features work (cart, products, calculator, etc.)

## 🔧 Troubleshooting

### Demo not showing?
- Check `vercel.json` configuration
- Verify `demo/index.html` exists
- Check Vercel deployment logs

### Assets not loading?
- Ensure paths in `demo/index.html` are relative (`css/style.css`, `js/app.js`)
- Check browser console for 404 errors
- Verify file structure matches

### Need to update?
- Push changes to GitHub
- Vercel will auto-deploy
- Or run `vercel --prod` for manual deployment

## 📝 Notes

- Demo uses localStorage (no backend needed)
- All data persists in browser
- Perfect for showcasing features
- Fully static - works on any hosting platform

