# Image Upload Fix - Admin Plan Upload

## Problem You Experienced

When you added a new house plan through the admin panel with images, the images didn't show up on the plan details page even after:
- ✗ Uploading and compressing the images
- ✗ Seeing the plan appear in the admin dashboard
- ✗ Navigating to the plan details page

The JSON data for the plan was saved correctly, but the actual image files were missing.

## Root Cause

The app is designed to run on **Render** (a cloud platform), which has **ephemeral file storage**. This means:

- **Local filesystem files are deleted** when the app restarts or is redeployed
- **Only files in the GitHub repository persist** across deployments
- When you uploaded images, they were saved locally but NOT committed to GitHub
- Result: Images vanished after the next app restart or deployment

This is a common issue with serverless/cloud deployments where you can't rely on local storage.

## Solution Implemented

Updated the admin plan upload system to **persist images to GitHub**:

### What Now Happens When You Upload an Image:

1. ✅ Image is saved to the local filesystem (`/images/` folder)
2. ✅ Image is Base64 encoded
3. ✅ Image is committed to GitHub repository
4. ✅ GitHub acts as the permanent storage
5. ✅ App can download images from GitHub if local copy is missing
6. ✅ Images persist across restarts and redeployments

### Technical Details:

**File: `server.js`**

- Modified `POST /api/admin/plans` endpoint to be `async`
- Updated `saveFile()` function to call `syncFileToGitHub()` after saving locally
- Enhanced `syncFileToGitHub()` to handle binary files (images and PDFs)
  - Text files: Converted to UTF-8 then Base64
  - Binary files: Already in bytes, converted directly to Base64
- Added error handling with helpful error messages

## How to Use

**When adding a new plan through the admin panel:**

1. Log in to admin dashboard
2. Click **"Add a new house plan"**
3. Fill in plan details
4. Upload images and PDF:
   - Main image (JPG, PNG, etc.)
   - Exterior image
   - Floor plan image
   - PDF file
5. Click **"Add plan"**
6. **Wait for upload to complete** (this now includes GitHub sync)
7. Plan and images are now saved permanently!

## Important Notes

### Local Development
- If you're running the app locally, images work either way:
  - Saved locally ✅
  - Synced to GitHub ✅ (optional)

### Production (Render)
- Images MUST be committed to GitHub to persist
- Make sure you have configured:
  - `GITHUB_TOKEN` environment variable
  - `GITHUB_REPO` environment variable (e.g., `username/repo`)
  - GitHub token has write access to the repository

### File Size Limits
- Maximum file size: 15 MB per file (multer limit)
- Recommended: Compress images to 5-10 MB for faster GitHub sync

## Troubleshooting

### "Images not showing after uploading"

**Check:**
1. Wait a few seconds - GitHub sync takes time
2. Refresh the page
3. Clear browser cache (Ctrl+Shift+Delete)
4. Check if GitHub token is configured in Render environment variables

### "Upload shows error about GitHub"

**Solution:**
1. Verify `GITHUB_TOKEN` is set in Render dashboard
2. Verify `GITHUB_REPO` is set correctly (format: `owner/repo`)
3. Token needs write access to repository
4. Try uploading again

### "Images show briefly then disappear"

**This suggests:**
- Local file was saved but GitHub sync failed
- App restarted and lost local copy
- Solution: Check GitHub token and retry upload

## Future Improvements

Could implement:
- 🔄 Automatic image download from GitHub on startup if local files missing
- 📊 Progress indicator during upload/GitHub sync
- 🖼️ Image preview after successful upload
- 🔗 Direct GitHub links in admin panel

## Questions?

If you continue having issues:
1. Check the server logs for error messages
2. Verify GitHub credentials in Render environment
3. Try uploading a smaller test image first
4. Contact support with error message
