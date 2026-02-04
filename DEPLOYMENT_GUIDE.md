# Recipe Blog - Deployment Guide

## 🎯 What You're Building

A beautiful recipe blog with:
- ✅ User-friendly admin panel (no coding required for your wife!)
- ✅ Image uploads
- ✅ Beautiful recipe cards
- ✅ Hosted FREE on Cloudflare Pages
- ✅ Secure login with GitHub

## 📋 Prerequisites

You need:
1. **GitHub account** (you have this ✓)
2. **Cloudflare account** - Sign up free at https://dash.cloudflare.com/sign-up
3. **10 minutes of your time**

## 🚀 Step-by-Step Deployment

### Step 1: Create GitHub Repository

1. Go to https://github.com/new
2. Repository name: `recipe-blog` (or any name you like)
3. Set to **Public** (required for free Decap CMS)
4. Click "Create repository"
5. **DON'T** initialize with README yet

### Step 2: Upload Your Files

**Option A: Using GitHub Website (Easier)**

1. On your new repository page, click "uploading an existing file"
2. Drag and drop ALL files from this `recipe-blog` folder
3. Scroll down and click "Commit changes"

**Option B: Using Git Command Line**

```bash
cd recipe-blog
git init
git add .
git commit -m "Initial recipe blog setup"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/recipe-blog.git
git push -u origin main
```

### Step 3: Enable GitHub Identity Provider

This allows your wife to log into the admin panel:

1. Go to your repository on GitHub
2. Click **Settings** (top menu)
3. Scroll down to **GitHub Pages** section
4. Under "Source", select `main` branch
5. Click **Save**

Now go to:
1. https://github.com/settings/developers
2. Click "OAuth Apps" → "New OAuth App"
3. Fill in:
   - **Application name**: `Recipe Blog Admin`
   - **Homepage URL**: `https://YOUR-SITE.pages.dev` (you'll update this later)
   - **Authorization callback URL**: `https://api.netlify.com/auth/done`
4. Click "Register application"
5. **SAVE** the Client ID and generate a Client Secret (you'll need these!)

### Step 4: Deploy to Cloudflare Pages

1. Log into Cloudflare: https://dash.cloudflare.com
2. Click **Workers & Pages** in the left sidebar
3. Click **Create application** → **Pages** → **Connect to Git**
4. Click **Connect GitHub** and authorize Cloudflare
5. Select your `recipe-blog` repository
6. Configure build:
   - **Production branch**: `main`
   - **Build command**: `npm install && npm run build`
   - **Build output directory**: `.` (just a period)
7. Click **Save and Deploy**

Wait 2-3 minutes for the build to complete!

### Step 5: Set Up Decap CMS Authentication

**IMPORTANT: This enables the admin panel login!**

1. Go to https://app.netlify.com (yes, Netlify - it's just for authentication)
2. Sign up/login with GitHub
3. Click **Add new site** → **Import an existing project**
4. Choose **GitHub** and select your `recipe-blog` repository
5. Deploy settings:
   - Build command: `npm run build`
   - Publish directory: `.`
6. Click **Deploy**
7. Once deployed, go to **Site settings** → **Identity**
8. Click **Enable Identity**
9. Under **Registration preferences**, select "Invite only"
10. Scroll to **External providers** → **Add provider** → **GitHub**
11. Paste your GitHub OAuth Client ID and Secret from Step 3
12. **Services** → **Git Gateway** → Click **Enable Git Gateway**

### Step 6: Invite Your Wife

1. In Netlify, go to **Identity** tab
2. Click **Invite users**
3. Enter your wife's email address
4. She'll receive an email to set up her account

### Step 7: Update Configuration

Update the admin URL in your Cloudflare Pages:

1. Go back to your repository
2. Edit `admin/config.yml`
3. The file should stay as is (it's already configured for git-gateway)
4. Commit and push

### Step 8: Connect Netlify Identity to Your Cloudflare Site

Add this script to your site to enable authentication:

1. Edit `admin/index.html` in your repository
2. Add this line before `</head>`:
   ```html
   <script src="https://identity.netlify.com/v1/netlify-identity-widget.js"></script>
   ```
3. Commit and push changes

## 🎉 You're Done!

### Access Points:

**Public Website (for everyone):**
- `https://YOUR-SITE.pages.dev`

**Admin Panel (for your wife only):**
- `https://YOUR-SITE.pages.dev/admin`

## 👩‍🍳 How Your Wife Uses It

1. Go to `https://YOUR-SITE.pages.dev/admin`
2. Click "Login with GitHub"
3. Click "New Recipe"
4. Fill in the form:
   - Recipe title
   - Description
   - Upload a photo
   - Add ingredients (click + to add more)
   - Add instructions (click + to add more)
   - Prep time, cook time, servings
5. Click **Publish**
6. Recipe appears on the website instantly!

## 🔧 Customization

### Change the Site Name

Edit `index.html` and `recipe.html`:
- Change "My Recipe Collection" to whatever you want

### Change Colors

Edit `styles.css` and modify the color variables at the top:
```css
:root {
    --cream: #FFF8F0;        /* Background color */
    --terracotta: #D4835C;   /* Accent color */
    --deep-clay: #8B5A3C;    /* Header color */
    --sage: #9CAF88;         /* Secondary accent */
}
```

### Add Custom Domain

1. In Cloudflare Pages dashboard
2. Go to your project → **Custom domains**
3. Click **Set up a custom domain**
4. Follow the instructions

## 🆘 Troubleshooting

**Admin panel won't load:**
- Make sure you enabled Git Gateway in Netlify
- Check that the Netlify Identity widget script is added to admin/index.html

**Can't login:**
- Make sure your wife accepted the email invitation
- Verify GitHub OAuth app is configured correctly

**Recipes not showing:**
- Check that the build completed successfully in Cloudflare
- Look at the browser console for errors (F12)

**Images not uploading:**
- Make sure the images/uploads folder exists in your repository
- Check file sizes (keep under 5MB)

## 📝 Additional Features You Can Add Later

- Recipe search functionality
- Categories and filtering
- Print-friendly recipe cards
- Recipe ratings
- Nutritional information
- Recipe notes/variations

## 🎨 Need Help?

If you run into issues:
1. Check Cloudflare Pages build logs
2. Check Netlify site logs
3. Look at browser console (press F12)

---

**Made with ❤️ for home cooks everywhere!**
