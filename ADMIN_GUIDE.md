# Admin Panel Guide - Plan Management

## ⚠️ IMPORTANT: GitHub Setup Required for Image Uploads

**Before adding new plans with images, you MUST set up GitHub persistence.**

Without GitHub configured:
- ❌ Uploaded images are lost when server restarts
- ❌ Plans will show in admin but images won't load on website
- ❌ After redeploy, images disappear completely

**Setup takes 5 minutes:**
👉 See [GITHUB_SETUP_GUIDE.md](./GITHUB_SETUP_GUIDE.md)

**Quick check:** At server startup, you should see one of these:
- ✅ `✓ GitHub persistence enabled: your-username/barnoplans`
- ❌ `⚠ GitHub persistence NOT configured. Uploaded images will be lost on restart.`

If you see the warning, follow the GitHub setup guide before uploading plans.

---

## How to Access the Admin Panel

1. Go to `/admin.html` on your Barno Plans website
2. Log in with your admin credentials (username and password)
3. You'll see the admin dashboard with your catalog and orders

## Managing Plans

### View Plans

The Plans table shows all your house plans with the following columns:
- **Plan**: The plan name
- **Category**: The bedroom category (e.g., "2 Bedroom", "3 Bedroom")
- **Price**: The plan price in KSh
- **Action**: Price editing controls
- **PDF**: The PDF file name
- **Edit/Delete**: Buttons to edit or delete the plan

### Edit a Plan

To edit a plan (name, bedrooms, bathrooms, floors, etc.):

1. Click the **Edit** button in the plan's row
2. A dialog box will open with all plan details
3. Modify any of these fields:
   - **Plan name**: Change the name displayed to customers
   - **Category**: The bedroom category (e.g., "2 Bedroom", "3 Bedroom")
   - **Bedrooms**: Number of bedrooms
   - **Bathrooms**: Number of bathrooms
   - **Floors**: Number of floors
   - **Garage**: Number of garage spaces
   - **Price**: Price in KSh
   - **Description**: Brief description of the plan
4. Click **Save changes**
5. The plan will be updated and the dialog will close

**Example:**
To change "3 Bedroom Bungalow Home" to "3 Bedroom Bungalow Plan":
1. Click the **Edit** button for that plan
2. Change the plan name from "3 Bedroom Bungalow Home" to "3 Bedroom Bungalow Plan"
3. Click **Save changes**
4. The website will immediately show the updated name

### Edit Plan Price

To quickly change just the price:

1. Find the plan in the table
2. Enter the new price in the **Price** column input field
3. Click the **Save** button next to it
4. Wait for the "Saved" message to appear

### Delete a Plan

To remove a plan from your catalog:

1. Click the **Delete** button in the plan's row
2. A confirmation dialog will appear asking: "Are you sure you want to delete [Plan Name]? This action cannot be undone."
3. Click **OK** to confirm deletion
4. The plan will be removed from the public catalog and customer won't be able to purchase it

**What happens when you delete:**
- The plan is immediately removed from your website
- Existing orders for that plan are still visible in the Orders section
- Download links for previously purchased plans still work

### Add a New Plan

To add a completely new house plan:

1. Click the **Add a new house plan** section to expand it
2. Fill in all the required fields:
   - **Plan name** (required): e.g., "5 Bedroom Luxury Home"
   - **Category** (optional): e.g., "5 Bedroom"
   - **Bedrooms** (required): e.g., 5
   - **Bathrooms**: e.g., 3
   - **Floors**: Default is 1
   - **Price** (required): e.g., 3500
   - **Description** (optional): Brief description
3. Upload the required images:
   - **Main image**: The primary plan photo
   - **Exterior image**: The exterior view
   - **Floor plan image**: The floor plan drawing
4. Upload the **PDF package**: The complete PDF file customers will download
5. Click **Add plan**
6. Wait for the success message

## Changes Persist

All changes you make (edit, delete) are saved to the `data/catalog-overrides.json` file. These changes:
- ✅ Are permanent
- ✅ Override the original plan data
- ✅ Persist even after restarting the server
- ✅ Take effect immediately on the website

## Troubleshooting

**Edit/Delete buttons not appearing:**
- Make sure you're logged in with admin credentials
- Refresh the page

**Changes not saving:**
- Check the error message that appears
- Ensure you have valid data in all required fields
- Contact support if the issue persists

**Can't delete a plan:**
- Make sure the plan exists
- Try logging out and back in
- Clear your browser cache

## Security Notes

- The admin panel requires authentication
- Changes are logged (via git if using version control)
- Only authorized users can access admin functions
- Use strong admin credentials
