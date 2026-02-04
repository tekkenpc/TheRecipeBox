# Admin Panel Setup & Troubleshooting

## ⚠️ Important: The Admin Panel Requires Authentication Setup

The error you're seeing (`Cannot read properties of null`) happens because Decap CMS is configured to use `git-gateway` authentication, but you haven't set that up yet.

## 🔧 Two Options to Fix This

### Option 1: Set Up Authentication First (Recommended)

The admin panel **requires** authentication to work. Here's the quick version:

#### Step 1: Enable Netlify Identity (5 minutes)

1. Go to https://app.netlify.com
2. Sign up/login with GitHub (free)
3. Click **Add new site** → **Import an existing project**
4. Connect to GitHub and select your `recipe-blog` repository
5. Deploy settings:
   - Build command: (leave empty)
   - Publish directory: `.`
6. Click **Deploy site**

#### Step 2: Enable Identity & Git Gateway

1. Once deployed, go to **Site settings** → **Identity**
2. Click **Enable Identity**
3. Under **Registration**, select **Invite only**
4. Scroll to **Services** → **Git Gateway**
5. Click **Enable Git Gateway**

#### Step 3: Add GitHub OAuth (Required)

1. Go to https://github.com/settings/developers
2. Click **OAuth Apps** → **New OAuth App**
3. Fill in:
   - App name: `Recipe Blog Admin`
   - Homepage URL: `https://YOUR-CLOUDFLARE-SITE.pages.dev`
   - Callback URL: `https://api.netlify.com/auth/done`
4. Click **Register application**
5. **Copy** the Client ID and generate a Client Secret

6. Back in Netlify:
   - Go to **Identity** → **Settings**
   - Scroll to **External providers**
   - Click **Add provider** → **GitHub**
   - Paste your Client ID and Secret
   - Click **Save**

#### Step 4: Invite Your Wife

1. In Netlify, go to **Identity** tab
2. Click **Invite users**
3. Enter her email
4. She'll get an invitation email

#### Step 5: Add Identity Widget to Your Site

Edit `admin/index.html` in your GitHub repository and add this script before `</head>`:

```html
<script src="https://identity.netlify.com/v1/netlify-identity-widget.js"></script>
```

Then commit and push to GitHub. Cloudflare will auto-redeploy.

#### Step 6: Test

1. Go to `https://your-cloudflare-site.pages.dev/admin`
2. Click **Login with GitHub**
3. You should see the admin panel!

---

### Option 2: Use Test Mode (Quick Test Only - Not for Production!)

If you just want to **see** what the admin panel looks like without setting up auth:

1. In your GitHub repository, edit `admin/config.yml`
2. Change line 2 from:
   ```yaml
   name: git-gateway
   ```
   to:
   ```yaml
   name: test-repo
   ```

3. Commit the change
4. Wait for Cloudflare to redeploy
5. Visit `/admin` again

**WARNING:** Test mode doesn't actually save to GitHub! It's only for previewing the interface.

---

## 🆘 Common Errors & Solutions

### Error: "Cannot read properties of null"
**Cause:** No authentication configured
**Solution:** Follow Option 1 above to set up Netlify Identity

### Error: "Config failed to load"
**Cause:** `config.yml` has syntax errors
**Solution:** Check that your YAML indentation is correct (use spaces, not tabs)

### Error: "Failed to load entries"
**Cause:** Git Gateway not enabled
**Solution:** Make sure you enabled Git Gateway in Netlify Identity settings

### Admin panel shows but can't login
**Cause:** GitHub OAuth not configured
**Solution:** Complete Step 3 above with correct callback URL

### Changes don't appear on the site
**Cause:** Site not rebuilding or JavaScript not loading recipes from GitHub
**Solution:** Currently the site uses sample data. Once you add recipes through CMS, you'll need to update the JavaScript to read from the actual markdown files.

---

## 📝 Next Steps After Authentication Works

Once the admin panel is working and your wife can log in, you'll need to update the JavaScript files to read actual recipe data from the markdown files instead of the sample data.

I can help you with that next step once authentication is working!

---

## 🎯 Quick Checklist

- [ ] Netlify account created
- [ ] Site deployed to Netlify
- [ ] Identity enabled
- [ ] Git Gateway enabled  
- [ ] GitHub OAuth app created
- [ ] GitHub provider added to Netlify
- [ ] User invited via email
- [ ] Identity widget added to admin/index.html
- [ ] Can access /admin and see login button
- [ ] Can log in successfully
- [ ] Can see "Recipes" in the CMS

Once all checkboxes are complete, the admin panel is fully functional!
