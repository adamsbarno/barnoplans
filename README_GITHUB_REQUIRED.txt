================================================================================
IMPORTANT: Why Your Plan Didn't Show Up + How to Fix It
================================================================================

Your "3 Bedroom Bungalow (spacious)" plan doesn't appear on the website because
GitHub persistence isn't configured. Here's what happened and how to fix it:

THE PROBLEM:
• You uploaded the plan through admin → it saved locally ✓
• You saw it in the admin dashboard ✓
• But images were NOT saved to GitHub (Render will delete them) ✗
• When app restarts → images are gone, plan is hidden ✗

ROOT CAUSE:
Render.com (and similar cloud platforms) have EPHEMERAL file systems. Any
files you upload are automatically deleted when the app restarts or redeploys.
To keep images permanent, they must be committed to GitHub.

THE SOLUTION:
1. Create a GitHub Personal Access Token (5 minutes)
2. Add token to your .env file (or Render environment settings)
3. Restart the server
4. Re-upload the plan
5. Done! Images now persist forever

NEXT STEPS:
See QUICK_SETUP.md for the 5-minute fix!
Or see GITHUB_SETUP_GUIDE.md for detailed setup instructions.

================================================================================
