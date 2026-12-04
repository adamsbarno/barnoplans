# Quick Upload Guide - Step by Step

## When You Add a New Plan Through Admin

### ✅ What Happens Automatically
1. Admin uploads images and PDF through the web interface
2. System saves them to `/images` and `/pdfs` folders
3. Database is updated in `data/catalog-additions.json`
4. Files are automatically synced to GitHub

### ⏳ But There's One Critical Step YOU Must Do

After uploading through admin:

**Step 1:** Open Terminal
- Press `Ctrl + `` (backtick) in VS Code
- Or click Terminal menu → New Terminal

**Step 2:** Push to GitHub
```bash
git push origin main
```

**Step 3:** Wait for Deployment
- Go to https://dashboard.render.com
- Watch the deployment status
- Takes 1-3 minutes usually

**Step 4:** Refresh Your Website
- Clear your browser cache (Ctrl + Shift + Delete)
- Refresh the page
- Your new plan should appear!

---

## Why Do I Need to Push?

The system is two-part:

```
Your Local Computer → GitHub Repository → Render.com (Live Website)
     (admin uploads)      (git push)        (auto-deploys)
```

If you skip `git push`, the changes stay on your computer and never reach the live website.

---

## Troubleshooting

### New Plan Shows in Admin but Not on Website
1. Did you run `git push origin main`? 
   - Run it again if unsure
2. Wait 5 minutes for Render to redeploy
3. Clear browser cache (Ctrl + Shift + Delete)
4. Refresh website

### Duplicate Plans Appearing
1. Check the admin panel for duplicates
2. Delete the old ones through admin
3. Run `git push origin main`
4. Wait 2-3 minutes for deployment

### Uploaded Images Not Showing
1. Images should auto-upload to GitHub
2. If not showing, check the image files exist:
   - Look in `/images` folder
   - Should have filename like: `3-bedroom-...-mainImage-xxxxx.png`
3. Run `git push origin main`
4. Wait for Render deployment

---

## Command Reference

```bash
# Check git status
git status

# See recent commits
git log --oneline -5

# Push changes to GitHub
git push origin main

# Pull latest changes from GitHub
git pull origin main
```

---

## Remember

✅ Upload through admin
✅ Run `git push origin main`
✅ Wait for Render to redeploy
✅ Clear browser cache and refresh

That's it! Your new plan will appear.
