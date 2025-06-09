# Sanity Studio Deployment Guide

## 🎉 Deployment Successful!

Your Sanity Studio has been successfully deployed and is now available to content contributors.

## Studio Access Information

### **Studio URL**
```
https://anonymerveille-usa-v2.sanity.studio/
```

### **Project Details**
- **Project ID**: `vhhz9xh1`
- **Project Name**: `anonymerveille-usa-content`
- **Dataset**: `production`
- **Studio Host**: `anonymerveille-usa-v2`

### **⚠️ Important Note**
The original studio URL `https://anonymerveille-usa.sanity.studio/` is no longer available due to a deleted project association. Please use the new URL above.

## Content Management Features Available

### **E-commerce Content**
- ✅ **Products**: Complete product management with variants, pricing, images
- ✅ **Categories**: Hierarchical category structure with SEO
- ✅ **Brands**: Brand management with social media integration
- ✅ **Collections**: Curated and automatic product collections

### **Content Marketing**
- ✅ **Blog Posts**: Full blog management with rich content
- ✅ **Homepage**: Dynamic homepage content management
- ✅ **Pages**: Custom page creation and management

### **Advanced Features**
- ✅ **SEO Optimization**: Built-in SEO fields for all content
- ✅ **Image Management**: Advanced image handling with alt text
- ✅ **Product Variants**: Size, color, material management
- ✅ **Publishing Workflow**: Draft/published status control

## Adding Content Contributors

### **Step 1: Access Project Management**
1. Visit: https://www.sanity.io/manage/project/vhhz9xh1
2. Or run: `npx sanity manage` from the project directory

### **Step 2: Invite Users**
1. Go to the **"Members"** tab
2. Click **"Invite members"**
3. Enter email addresses of content contributors
4. Assign appropriate roles:
   - **Administrator**: Full access to all content and settings
   - **Editor**: Can create, edit, and publish content
   - **Contributor**: Can create and edit content (requires approval)

### **Step 3: Set Permissions**
Configure dataset permissions:
- **Read**: View content
- **Write**: Create and edit content
- **Create**: Add new documents
- **Delete**: Remove content

## Content Contributor Onboarding

### **Getting Started Guide for Contributors**

1. **Access the Studio**
   - Visit: https://anonymerveille-usa-v2.sanity.studio/
   - Sign in with your invited email account

2. **Studio Navigation**
   - **Products**: Manage product catalog
   - **Categories**: Organize product categories
   - **Brands**: Manage brand information
   - **Collections**: Create curated product collections
   - **Blog Posts**: Write and manage blog content
   - **Homepage**: Update homepage content
   - **Pages**: Create custom pages

3. **Content Creation Workflow**
   - Create content in draft mode
   - Preview changes before publishing
   - Use SEO fields for search optimization
   - Add proper alt text to all images

## Environment Variables

### **Important: Sanity Studio vs Next.js Environment Variables**

Sanity Studio requires environment variables with the `SANITY_STUDIO_` prefix, not `NEXT_PUBLIC_`. This is because Sanity has its own build system that only recognizes `SANITY_STUDIO_` prefixed variables.

### **For Sanity Studio Development and Deployment:**
```bash
# .env.local or .env.production
SANITY_STUDIO_PROJECT_ID=vhhz9xh1
SANITY_STUDIO_DATASET=production
SANITY_STUDIO_API_VERSION=2025-05-26
```

### **For Next.js Frontend (if using Sanity in Next.js):**
```bash
# .env.local
NEXT_PUBLIC_SANITY_PROJECT_ID=vhhz9xh1
NEXT_PUBLIC_SANITY_DATASET=production
NEXT_PUBLIC_SANITY_API_VERSION=2025-05-26
NEXT_PUBLIC_SANITY_STUDIO_URL=https://anonymerveille-usa-v2.sanity.studio/
```

### **Why Both?**
- `SANITY_STUDIO_*` variables are used by Sanity Studio build process
- `NEXT_PUBLIC_*` variables are used by Next.js frontend to connect to Sanity
- You can have both in the same `.env.local` file for full compatibility

## Deployment Commands

### **Deploy Studio Updates**
```bash
# Build and deploy studio with explicit environment variables
SANITY_STUDIO_PROJECT_ID=vhhz9xh1 SANITY_STUDIO_DATASET=production npx sanity deploy

# Or use the deployment script
./deploy-studio.sh
```

### **Schema Updates**
```bash
# Deploy schema changes
SANITY_STUDIO_PROJECT_ID=vhhz9xh1 SANITY_STUDIO_DATASET=production npx sanity schema deploy
```

### **Check Deployment Status**
```bash
# Verify deployment
SANITY_STUDIO_PROJECT_ID=vhhz9xh1 SANITY_STUDIO_DATASET=production npx sanity debug
```

## Content Guidelines

### **Product Management**
- Always add high-quality images with alt text
- Fill in SEO fields for better search visibility
- Use consistent naming conventions
- Set appropriate product flags (bestseller, new arrival, sale)

### **Category Organization**
- Create logical category hierarchies
- Use descriptive category names
- Add category images for better UX
- Set proper sort orders

### **Blog Content**
- Write engaging excerpts for social sharing
- Use proper heading structure
- Link related products when relevant
- Set reading time estimates

### **SEO Best Practices**
- Keep titles under 60 characters
- Keep descriptions under 160 characters
- Use descriptive alt text for images
- Create meaningful URL slugs

## Troubleshooting

### **Common Issues**

1. **Can't Access Studio**
   - Ensure you're using the correct URL: https://anonymerveille-usa-v2.sanity.studio/
   - Check if you're invited to the project
   - Verify you're using the correct email
   - Clear browser cache and cookies

2. **"Missing environment variable" Errors**
   - Ensure you're using `SANITY_STUDIO_` prefixed variables for studio deployment
   - Use explicit environment variables when deploying:
     ```bash
     SANITY_STUDIO_PROJECT_ID=vhhz9xh1 SANITY_STUDIO_DATASET=production npx sanity deploy
     ```

3. **"Project not found" Errors**
   - Verify you're using the correct project ID: `vhhz9xh1`
   - Clear Sanity cache: `rm -rf .sanity/runtime`
   - Redeploy with correct environment variables

4. **Schema Errors**
   - Run `npx sanity schema validate`
   - Check for TypeScript errors
   - Ensure all required fields are defined

### **Getting Help**
- Check Sanity documentation: https://www.sanity.io/docs
- Contact project administrator
- Use the Vision plugin in studio for GROQ queries

## Security & Best Practices

### **Access Control**
- Regularly review project members
- Use appropriate role assignments
- Monitor content changes through activity logs

### **Content Backup**
- Sanity automatically backs up your content
- Export important data periodically
- Use version control for schema changes

### **Performance**
- Optimize images before uploading
- Use appropriate image formats
- Keep content organized and structured

## Next Steps

1. **Invite Content Contributors**
   - Add team members to the project
   - Provide them with this guide
   - Set up content creation workflows

2. **Content Population**
   - Add initial product catalog
   - Create category structure
   - Set up homepage content
   - Write initial blog posts

3. **Frontend Integration**
   - Update frontend to use new schema fields
   - Implement SEO meta tags
   - Add new content sections

4. **Monitoring & Maintenance**
   - Monitor studio usage
   - Update schemas as needed
   - Regular content audits

---

## Quick Reference

**Studio URL**: https://anonymerveille-usa-v2.sanity.studio/
**Management**: https://www.sanity.io/manage/project/vhhz9xh1
**Documentation**: https://www.sanity.io/docs

### **Deployment Commands Quick Reference**
```bash
# Deploy studio
SANITY_STUDIO_PROJECT_ID=vhhz9xh1 SANITY_STUDIO_DATASET=production npx sanity deploy

# Debug configuration
SANITY_STUDIO_PROJECT_ID=vhhz9xh1 SANITY_STUDIO_DATASET=production npx sanity debug

# Validate schema
SANITY_STUDIO_PROJECT_ID=vhhz9xh1 SANITY_STUDIO_DATASET=production npx sanity schema validate
```

Your enhanced e-commerce content management system is now live and ready for your team! 🚀 