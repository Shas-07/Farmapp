# FarmConnect - Agricultural Marketplace Platform

A comprehensive agricultural marketplace platform connecting farmers, traders, customers, and suppliers.

## 🚀 Demo

**Live Demo:** [View Demo on Vercel](https://your-project.vercel.app)

The demo showcases all features of the FarmConnect platform in a single-page application.

## 📁 Project Structure

```
farmapp/
├── demo/                    # Demo application (deployed to root on Vercel)
│   ├── index.html          # Main demo page
│   ├── css/
│   │   └── style.css       # Demo styles
│   └── js/
│       └── app.js          # Demo functionality
├── pages/                   # Main application HTML files
├── css/                     # Main application stylesheets
├── js/                      # Main application JavaScript
├── images/                  # Image assets
├── php/                     # Backend PHP files
├── index.html              # Redirects to demo
├── vercel.json             # Vercel deployment configuration
└── README.md               # This file
```

## 🎯 Features

### Demo Application
- **Home Page** - Landing page with hero section
- **Login/Signup** - User authentication (localStorage-based)
- **Customer Portal** - Browse and purchase farm products
  - Product search
  - Shopping cart
  - Checkout with payment options
- **Trader/Distributor** - Wholesale trading platform
  - Manage products by category (Seeds, Samplings, Bonsai, Flowers)
  - Add products dynamically
- **Equipment Marketplace** - Farm equipment listings
  - Categories: Tractors, Plows, Irrigation Systems
- **Land Listings** - Agricultural land marketplace
  - Rent, Lease, and Sale options
- **Calculator** - Built-in calculator tool

### Main Application
- Multiple role-based pages (Customer, Trader, Supplier, Distributor)
- PHP backend for authentication
- Database integration ready

## 🛠️ Technologies Used

- **Frontend:** HTML5, CSS3, JavaScript
- **Backend:** PHP, MySQL
- **Deployment:** Vercel (for demo)

## 📦 Installation & Setup

### For Local Development

1. Clone the repository:
```bash
git clone <your-repo-url>
cd farmapp
```

2. For main app (requires PHP server):
```bash
# Using PHP built-in server
php -S localhost:8000
```

3. For demo (no server needed):
```bash
# Simply open demo/index.html in your browser
# Or use any static file server
```

### For Vercel Deployment

1. **Install Vercel CLI** (optional):
```bash
npm i -g vercel
```

2. **Deploy:**
```bash
vercel
```

Or connect your GitHub repository to Vercel dashboard - it will auto-deploy.

## 🌐 Deployment

### Vercel Configuration

The `vercel.json` file is configured to:
- Route root URL (`/`) to `/demo/index.html`
- Serve the demo application at the root

### GitHub Setup

1. Initialize git repository:
```bash
git init
git add .
git commit -m "Initial commit"
```

2. Create GitHub repository and push:
```bash
git remote add origin <your-github-repo-url>
git branch -M main
git push -u origin main
```

3. Connect to Vercel:
   - Go to [Vercel Dashboard](https://vercel.com)
   - Import your GitHub repository
   - Vercel will auto-detect and deploy

## 📝 Demo Features

- ✅ Fully functional single-page application
- ✅ No backend required (uses localStorage)
- ✅ All features from main app
- ✅ Responsive design
- ✅ Modern UI/UX

## 🔧 Configuration

### Vercel Settings

The demo folder is automatically served at root via `vercel.json`:
```json
{
  "rewrites": [
    {
      "source": "/",
      "destination": "/demo/index.html"
    }
  ]
}
```

## 📧 Support

For questions or issues, please refer to the project documentation or create an issue in the repository.

---

**Built with ❤️ for farmers and agricultural communities**
