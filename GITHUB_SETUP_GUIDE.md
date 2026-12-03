# GitHub Persistence Setup Guide

## Why GitHub Persistence is Needed

Render.com (and other cloud platforms) have **ephemeral file systems** — any files you upload are deleted when the app restarts, redeploys, or during platform maintenance.

**Problem Without GitHub Persistence:**
- You upload a plan with images through the admin panel
- Images are saved locally but never persisted to GitHub
- When the server restarts → images are lost
- Plan shows in admin dashboard but images don't load on website
- After redeploy, the entire plan disappears

**Solution: Persist images to GitHub**
- When you upload images, they're automatically committed to your GitHub repository
- Files survive server restarts and redeploys
- Plan data is permanently stored and survives all outages

---

## Step 1: Create a GitHub Personal Access Token

1. Go to: https://github.com/settings/tokens
2. Click **"Generate new token"** → **"Generate new token (classic)"**
3. Configure the token:
   - **Token name:** `BarnoPlans-Admin` (or similar)
   - **Expiration:** 90 days (or longer if you prefer)
   - **Scopes:** Select these:
     - ✅ `repo` (Full control of private repositories)
     - ✅ `workflow` (optional, if you use Actions)
   - Click **"Generate token"**
4. **Copy the token immediately** — you won't see it again!

---

## Step 2: Set Environment Variables

### Option A: Local Development (.env file)

Add these lines to your `.env` file:

```env
GITHUB_TOKEN=ghp_xxxxxxxxxxxxxxxxxxxx
GITHUB_REPO=your-username/barnoplans
GITHUB_BRANCH=main
```

**Example:**
```env
GITHUB_TOKEN=ghp_1A2B3C4D5E6F7G8H9I0J
GITHUB_REPO=adamsbarno/barnoplans
GITHUB_BRANCH=main
```

### Option B: Render Deployment

1. Go to your Render dashboard: https://dashboard.render.com
2. Select your **Barno Plans service**
3. Go to **Settings** → **Environment**
4. Add these variables:
   - `GITHUB_TOKEN` = your token from Step 1
   - `GITHUB_REPO` = `your-username/barnoplans`
   - `GITHUB_BRANCH` = `main` (or your branch name)
5. Click **Save**
6. The service will automatically redeploy with the new variables

---

## Step 3: Verify Configuration

**Local Testing:**
```bash
npm start
```

Watch the console output at startup. You should see one of these:

✅ **Success:**
```
✓ GitHub persistence enabled: adamsbarno/barnoplans
```

❌ **Not Configured:**
```
⚠ GitHub persistence NOT configured. Uploaded images will be lost on restart.
  Set GITHUB_TOKEN and GITHUB_REPO environment variables to enable persistence.
```

---

## Troubleshooting: Plan Not Showing After Upload

### Problem: Plan appears in admin but not on website

**Most likely cause:** Images weren't persisted because GitHub wasn't configured.

**Check:**

1. **Look at server startup logs**
   - Local: Run `npm start` and check console
   - Render: Check **Logs** tab in service settings
   - Should show: `✓ GitHub persistence enabled: ...`

2. **Try uploading a plan again**
   - Admin → Add New Plan
   - Upload images and PDF
   - If you get an error message about GitHub, check Step 2

3. **Force browser refresh**
   - Windows: `Ctrl + Shift + R`
   - Mac: `Cmd + Shift + R`

4. **Check GitHub repository**
   - Go to: https://github.com/your-username/barnoplans
   - Look for `/images/` and `/pdfs/` folders
   - If files are there, the upload worked!

### Problem: Uploaded error message: "GitHub is not configured"

**Solution:**
1. Add `GITHUB_TOKEN` and `GITHUB_REPO` to your `.env` (local) or Render Environment settings
2. Restart the server: `npm start` (local) or redeploy (Render)
3. Try uploading again

### Problem: Error: "GitHub API error..."

**Causes:**
- Token is expired → Generate a new one (Step 1)
- Token doesn't have `repo` scope → Regenerate with correct scopes
- Repository name is wrong → Check `GITHUB_REPO` matches your actual repo
- Network issue → Wait a moment and try again

---

## Important Notes

⚠️ **Never commit your GITHUB_TOKEN to git!**
- It's sensitive like a password
- Use `.env` file (not committed) or Render's Environment settings
- If you accidentally commit it, regenerate the token immediately

✅ **File naming in GitHub:**
- Images go to `/images/` folder
- PDFs go to `/pdfs/` folder
- Files named like: `3-bedroom-spacious-mainImage-a1b2c3d4.jpg`

✅ **What happens after upload:**
1. File is uploaded to your GitHub repository
2. `data/catalog-additions.json` is updated with file paths
3. Files are immediately available on your website
4. Files survive server restarts and redeploys

---

## Verifying It Works

After uploading a plan with GitHub configured:

1. ✅ You see success message in admin
2. ✅ Plan appears in admin dashboard table
3. ✅ Check GitHub repo → see new files in `/images/` and `/pdfs/`
4. ✅ Refresh website (Ctrl+Shift+R) → plan appears with images
5. ✅ Server restart → images still visible
6. ✅ Redeploy → plan and images still there

If any step fails, check the server logs for GitHub error messages.
