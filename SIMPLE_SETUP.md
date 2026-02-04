# SIMPLE Cloudflare Pages Setup (Recommended)

This is the EASIEST way to get your recipe blog running on Cloudflare Pages.

## 🎯 What You Need

1. GitHub account (you have this ✓)
2. Cloudflare account (free at https://dash.cloudflare.com/sign-up)

## 📦 Setup Steps

### Part 1: GitHub (5 minutes)

1. **Create Repository**
   - Go to https://github.com/new
   - Name: `recipe-blog`
   - Make it **Public** ⚠️ (required for free admin panel)
   - Click "Create repository"

2. **Upload Files**
   - Click "uploading an existing file"
   - Drag ALL files from the recipe-blog folder
   - Click "Commit changes"

### Part 2: Cloudflare Pages (3 minutes)

1. **Deploy to Cloudflare**
   - Go to https://dash.cloudflare.com
   - Click "Workers & Pages" → "Create application" → "Pages"
   - Click "Connect to Git"
   - Authorize GitHub
   - Select your `recipe-blog` repository
   
2. **Configure Build**
   - Production branch: `main`
   - Build command: `npm install && npm run build`
   - Build output directory: `.`
   - Click "Save and Deploy"

3. **Wait**
   - Build takes 2-3 minutes
   - You'll get a URL like: `recipe-blog-xyz.pages.dev`

✅ Your website is now LIVE!

### Part 3: Admin Panel Setup (7 minutes)

For your wife to add recipes, we need to set up authentication:

#### Option A: Using Netlify Identity (Recommended - Easier)

1. **Create Netlify Account**
   - Go to https://app.netlify.com
   - Sign up with GitHub (free)

2. **Import Site**
   - Click "Add new site" → "Import an existing project"
   - Choose GitHub → Select `recipe-blog`
   - Build command: `npm run build`
   - Publish directory: `.`
   - Click "Deploy"

3. **Enable Identity**
   - Go to "Site settings" → "Identity"
   - Click "Enable Identity"
   - Under "Registration", choose "Invite only"

4. **Add GitHub Provider**
   - First, create GitHub OAuth app:
     * Go to https://github.com/settings/developers
     * Click "OAuth Apps" → "New OAuth App"
     * Application name: `Recipe Blog Admin`
     * Homepage URL: `https://YOUR-CLOUDFLARE-SITE.pages.dev`
     * Callback URL: `https://api.netlify.com/auth/done`
     * Click "Register application"
     * **SAVE the Client ID and generate Client Secret**
   
   - Back in Netlify:
     * Go to "Identity" → "Settings and usage"
     * Scroll to "External providers"
     * Click "Add provider" → "GitHub"
     * Paste Client ID and Client Secret
     * Click "Save"

5. **Enable Git Gateway**
   - In Netlify, go to "Identity" → "Services"
   - Find "Git Gateway" → Click "Enable Git Gateway"

6. **Invite Your Wife**
   - Go to "Identity" tab
   - Click "Invite users"
   - Enter her email
   - She'll get an invite email

7. **Add Identity Widget to Site**
   - Edit `admin/index.html` in your GitHub repo
   - Add before `</head>`:
     ```html
     <script src="https://identity.netlify.com/v1/netlify-identity-widget.js"></script>
     ```
   - Commit changes
   - Cloudflare will auto-rebuild

#### Option B: Simple Password (Easier but less secure)

Coming soon - this requires Cloudflare Workers which is slightly more complex.

## 🎉 You're Done!

**Your Website**: `https://your-site.pages.dev`
**Admin Panel**: `https://your-site.pages.dev/admin`

## 👩‍🍳 How to Add Recipes

1. Visit `https://your-site.pages.dev/admin`
2. Click "Login with GitHub"
3. Click "New Recipe" in Recipes section
4. Fill out the form:
   - Title: Name of the recipe
   - Description: Short summary
   - Image: Click to upload a photo
   - Prep Time: e.g., "15 minutes"
   - Cook Time: e.g., "30 minutes"
   - Servings: e.g., "4-6"
   - Ingredients: Click "Add ingredients" for each one
   - Instructions: Click "Add instructions" for each step
   - Notes: Optional tips
   - Category: Choose from dropdown
5. Click "Publish"
6. Recipe appears on the site immediately!

## ⚙️ Configuration

### Custom Domain (Optional)

1. In Cloudflare Pages dashboard
2. Go to your project
3. Click "Custom domains"
4. Click "Set up a custom domain"
5. Enter your domain (e.g., `recipes.yourdomain.com`)
6. Follow DNS instructions

### Change Site Name

Edit these files in your GitHub repo:
- `index.html` - Line 8: Change "My Recipe Collection"
- `recipe.html` - Line 9: Change "My Recipe Collection"

Commit changes and Cloudflare rebuilds automatically!

### Change Colors

Edit `styles.css` - change the color codes at the top:
```css
:root {
    --cream: #FFF8F0;        /* Light background */
    --terracotta: #D4835C;   /* Orange accent */
    --deep-clay: #8B5A3C;    /* Dark header */
    --sage: #9CAF88;         /* Green accent */
}
```

## 🔧 Troubleshooting

**Build failed on Cloudflare:**
- Check the build log for errors
- Make sure all files were uploaded to GitHub

**Admin panel won't load:**
- Make sure Git Gateway is enabled in Netlify
- Check that Identity widget script is in admin/index.html

**Can't log in:**
- Make sure your wife accepted the email invitation
- Check GitHub OAuth app settings

**Recipes not showing:**
- Check Cloudflare build completed successfully
- Press F12 in browser to see console errors
- Make sure build.js ran successfully

**Changes not appearing:**
- Cloudflare auto-rebuilds when you push to GitHub
- Wait 2-3 minutes after committing changes

## 💡 Tips

- Keep image sizes under 5MB for faster loading
- Use descriptive recipe titles for better SEO
- Take photos in good lighting for best results
- Add tags to recipes for future search functionality

---

Need help? Check the build logs in Cloudflare Pages dashboard!
