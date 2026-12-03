# Quick Setup: Why Your Plan Didn't Show Up

## The Problem
Your "3 Bedroom Bungalow (spacious)" plan doesn't appear on the website because GitHub persistence isn't configured.

**What happened:**
1. ✅ You uploaded the plan through the admin
2. ✅ The plan was saved locally to `data/catalog-additions.json`
3. ✅ You saw it in the admin dashboard
4. ❌ The images were NOT saved to GitHub (they were lost)
5. ❌ When the server restarted, the plan stayed but images disappeared
6. ❌ Website won't display plans with missing images

---

## 5-Minute Fix

### 1. Create GitHub Token
Go to: https://github.com/settings/tokens
- Click "Generate new token (classic)"
- Name: `BarnoPlans-Admin`
- Expiration: 90 days
- Scopes: Check ✅ `repo`
- Click "Generate token"
- **Copy the token (you won't see it again!)**

### 2. Add to .env File
Open `.env` in your Barno Plans folder and add:
```
GITHUB_TOKEN=ghp_xxxxxxxxxxxxxxxxxxxx
GITHUB_REPO=adamsbarno/barnoplans
GITHUB_BRANCH=main
```

**Replace:**
- `ghp_xxxxxxxxxxxxxxxxxxxx` with your actual token from step 1
- `adamsbarno/barnoplans` with your GitHub repo (check the URL bar)

### 3. Restart Server
```bash
npm start
```

Watch the console. You should see:
```
✓ GitHub persistence enabled: adamsbarno/barnoplans
```

### 4. Delete and Re-upload
In the admin panel:
1. Delete the old "3 Bedroom Bungalow (spacious)" plan
2. Add a new plan with the same name
3. Upload all images and PDF
4. Check the success message

### 5. Verify
1. ✅ Plan shows in admin dashboard
2. ✅ Check your GitHub repo → new files in `/images/` and `/pdfs/`
3. ✅ Refresh website (Ctrl+Shift+R)
4. ✅ Plan appears with images!

---

## If Using Render Cloud Deployment

Instead of editing `.env`, add variables to Render:

1. Go to: https://dashboard.render.com
2. Select your Barno Plans service
3. Go to **Settings** → **Environment**
4. Add:
   - `GITHUB_TOKEN=ghp_...`
   - `GITHUB_REPO=adamsbarno/barnoplans`
   - `GITHUB_BRANCH=main`
5. Click Save
6. Wait for automatic redeploy
7. Upload your plan again

---

## Troubleshooting

**Q: I see "GitHub is not configured" error**
- Did you add the token to `.env` or Render environment?
- Did you restart the server?
- Try again.

**Q: Error says "GitHub API error..."**
- Token might be expired → Generate a new one
- Repository name wrong → Check URL is correct
- Try again.

**Q: Plan still not showing**
- Restart server: `npm start`
- Hard refresh website: `Ctrl+Shift+R`
- Check GitHub repo for uploaded files

---

## Need Help?

For detailed setup: See [GITHUB_SETUP_GUIDE.md](./GITHUB_SETUP_GUIDE.md)
For admin panel help: See [ADMIN_GUIDE.md](./ADMIN_GUIDE.md)
