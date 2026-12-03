# Plan Upload Troubleshooting Checklist

## ❌ Plan Uploaded But Not Showing on Website

Use this checklist to diagnose why your plan isn't displaying:

### Step 1: Check Admin Dashboard
- [ ] Go to `/admin.html`
- [ ] Log in with admin credentials
- [ ] Does your plan appear in the Plans table?
  - **YES** → Go to Step 2
  - **NO** → Upload failed; check for error message, see Step 4

### Step 2: Check GitHub Configuration
- [ ] Look at server console/logs at startup
- [ ] Do you see: `✓ GitHub persistence enabled: ...`?
  - **YES** → Go to Step 3
  - **NO** → GitHub not configured; see QUICK_SETUP.md or GITHUB_SETUP_GUIDE.md

### Step 3: Verify Images in GitHub
- [ ] Go to: https://github.com/adamsbarno/barnoplans
- [ ] Check the `/images/` folder
- [ ] Do you see your plan's image files?
  - **YES** → Go to Step 4
  - **NO** → Images weren't synced; upload failed; see DEBUGGING_IMAGES.md

### Step 4: Browser Cache & Refresh
- [ ] Hard refresh website: `Ctrl + Shift + R` (Windows) or `Cmd + Shift + R` (Mac)
- [ ] Does plan now appear with images?
  - **YES** → Problem solved! ✅
  - **NO** → Go to Step 5

### Step 5: Check data/catalog-additions.json
- [ ] Is plan in `data/catalog-additions.json`?
  - **YES** → Continue below
  - **NO** → Upload failed; see Step 6

If plan is in JSON, check these fields:
- [ ] `id` exists and is unique
- [ ] `name` is correct
- [ ] `image` path exists: `images/...`
- [ ] `images.main`, `.exterior`, `.floor` paths exist
- [ ] `pdf` path exists: `pdfs/...`
- [ ] `price` is a number
- [ ] `bedrooms`, `bathrooms`, `floors`, `garage` are numbers

### Step 6: Check API Response
- [ ] Open browser console: F12 or Ctrl+Shift+I
- [ ] Go to your website's plans page
- [ ] Go to Network tab
- [ ] Look for `/api/catalog` request
- [ ] Is your plan in the response?
  - **YES** → Frontend issue; check Step 4
  - **NO** → Backend issue; see Step 5

---

## ⚠️ Error Messages & Solutions

### "GitHub is not configured"
**Cause:** GitHub token not set
**Fix:** See QUICK_SETUP.md steps 1-3

### "GitHub API error 401"
**Cause:** Invalid or expired token
**Fix:** 
1. Go to https://github.com/settings/tokens
2. Regenerate token with new one
3. Update .env or Render environment
4. Restart server

### "GitHub API error 404"
**Cause:** Repository name is wrong
**Fix:**
1. Check repository URL in browser
2. Update GITHUB_REPO in .env or Render
3. Restart server

### "Failed to save plan files"
**Cause:** GitHub sync failed
**Fix:**
1. Check server logs for specific error
2. Verify GitHub credentials
3. Check repository name
4. Try uploading again

### "Plan appears in admin but no images on website"
**Cause:** GitHub persistence not configured OR images upload failed
**Fix:** See DEBUGGING_IMAGES.md

---

## ✅ Verification Checklist

After following the fix, verify everything works:

- [ ] Server shows: `✓ GitHub persistence enabled`
- [ ] Admin dashboard loads and shows plans
- [ ] Upload succeeds without error
- [ ] Plan appears in admin table
- [ ] GitHub repo has new files in `/images/` and `/pdfs/`
- [ ] Website shows plan with images
- [ ] Hard refresh shows plan immediately
- [ ] Server restart → plan still visible
- [ ] Can edit plan details
- [ ] Can delete plan from admin
- [ ] Can add new plans

If all checks pass, your upload system is working correctly! ✅

---

## 🆘 Still Having Issues?

1. Check [DOCS_INDEX.md](./DOCS_INDEX.md) for all documentation
2. Read [DEBUGGING_IMAGES.md](./DEBUGGING_IMAGES.md) for image-specific issues
3. Read [GITHUB_SETUP_GUIDE.md](./GITHUB_SETUP_GUIDE.md) for setup problems
4. Check server logs for error messages

---

## 📝 Common Causes Summary

| Issue | Most Likely Cause | Solution |
|-------|-------------------|----------|
| Plan in admin but not on website | GitHub not configured | QUICK_SETUP.md |
| Images not loading | GitHub sync failed | DEBUGGING_IMAGES.md |
| Upload shows error | GitHub credentials wrong | GITHUB_SETUP_GUIDE.md |
| Plan disappears after restart | Images not in GitHub | Setup GitHub persistence |
| Can't delete plan | Admin permissions issue | Re-login to admin |
| Can't edit plan | Form validation error | Check required fields |
