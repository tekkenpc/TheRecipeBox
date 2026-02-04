# Recipe Blog - User-Friendly Recipe Website

A beautiful, user-friendly recipe blog built for Cloudflare Pages with an easy-to-use admin panel.

## ✨ Features

- 🎨 Beautiful, warm design perfect for food blogging
- 📝 User-friendly admin panel (no coding required!)
- 📸 Image upload support
- 🔒 Secure authentication
- ⚡ Lightning-fast loading with Cloudflare
- 📱 Fully responsive (works on phones, tablets, computers)
- 🆓 Completely FREE to host

## 🏗️ What's Included

```
recipe-blog/
├── index.html           # Homepage with recipe grid
├── recipe.html          # Individual recipe page
├── styles.css           # Beautiful styling
├── app.js              # Homepage functionality
├── recipe.js           # Recipe detail page functionality
├── admin/              # Admin panel
│   ├── index.html      # Decap CMS interface
│   └── config.yml      # CMS configuration
├── recipes/            # Recipe markdown files
│   └── chocolate-chip-cookies.md  # Sample recipe
├── images/             # Uploaded images
├── build.js            # Build script
└── package.json        # Dependencies
```

## 🚀 Quick Start

See the detailed **DEPLOYMENT_GUIDE.md** for complete step-by-step instructions.

### Quick Summary:

1. Create a GitHub repository
2. Upload these files
3. Connect to Cloudflare Pages
4. Set up Decap CMS authentication
5. Start adding recipes!

## 📖 Recipe Format

Recipes are stored as simple markdown files with this format:

```yaml
---
title: "Recipe Name"
description: "Short description"
image: "/images/uploads/photo.jpg"
prepTime: "15 minutes"
cookTime: "30 minutes"
servings: "4-6"
category: "Dinner"
---

ingredients:
  - "2 cups flour"
  - "1 cup sugar"

instructions:
  - "Preheat oven to 350°F"
  - "Mix ingredients"

notes: "Optional tips and variations"
```

## 🎨 Customization

### Change Site Name
Edit `index.html` and `recipe.html` - search for "My Recipe Collection"

### Change Colors
Edit `styles.css` - modify the CSS variables at the top

### Add Features
The codebase is clean and well-commented for easy modifications

## 🔐 Admin Access

Once deployed:
- Admin URL: `https://your-site.pages.dev/admin`
- Login with GitHub
- Start creating recipes!

## 📸 Adding Recipes

1. Go to admin panel
2. Click "New Recipe"
3. Fill in the form
4. Upload a photo
5. Add ingredients and instructions
6. Click "Publish"

That's it! The recipe appears on your site immediately.

## 🆘 Support

Check the DEPLOYMENT_GUIDE.md for troubleshooting tips and common issues.

## 📄 License

Free to use and modify for personal projects!

---

Built with ❤️ for home cooks
