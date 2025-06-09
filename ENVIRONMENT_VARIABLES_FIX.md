# Environment Variables Fix for Sanity Studio

## The Problem

You were experiencing "Missing environment variable: NEXT_PUBLIC_SANITY_..." errors when deploying Sanity Studio. This was happening because:

1. **Sanity Studio uses its own environment variable system** that requires the `SANITY_STUDIO_` prefix
2. **`NEXT_PUBLIC_` prefixed variables are for Next.js**, not Sanity Studio
3. **During the build process**, Sanity only recognizes and includes `SANITY_STUDIO_` prefixed variables

## The Solution

### Files Updated:

1. **`src/sanity/env.ts`** - Changed from `NEXT_PUBLIC_` to `SANITY_STUDIO_` prefix
2. **`sanity.cli.ts`** - Updated CLI configuration to use `SANITY_STUDIO_` variables
3. **`deploy-studio.sh`** - Updated deployment script with correct environment variables
4. **`SANITY_DEPLOYMENT_GUIDE.md`** - Updated documentation with correct variable names

### Environment Variable Mapping:

| Old (Next.js) | New (Sanity Studio) | Purpose |
|---------------|---------------------|---------|
| `NEXT_PUBLIC_SANITY_PROJECT_ID` | `SANITY_STUDIO_PROJECT_ID` | Project ID for Studio |
| `NEXT_PUBLIC_SANITY_DATASET` | `SANITY_STUDIO_DATASET` | Dataset name for Studio |
| `NEXT_PUBLIC_SANITY_API_VERSION` | `SANITY_STUDIO_API_VERSION` | API version for Studio |

## Why Both Prefixes Exist

- **`SANITY_STUDIO_*`**: Used by Sanity Studio build process and CLI tools
- **`NEXT_PUBLIC_*`**: Used by Next.js frontend applications to connect to Sanity

## Environment File Setup

You can have both sets of variables in your `.env.local` file:

```bash
# For Sanity Studio
SANITY_STUDIO_PROJECT_ID=vhhz9xh1
SANITY_STUDIO_DATASET=production
SANITY_STUDIO_API_VERSION=2025-05-26

# For Next.js Frontend (if needed)
NEXT_PUBLIC_SANITY_PROJECT_ID=vhhz9xh1
NEXT_PUBLIC_SANITY_DATASET=production
NEXT_PUBLIC_SANITY_API_VERSION=2025-05-26
```

## Verification

After the fix, the deployment now shows:

```
Including the following environment variables as part of the JavaScript bundle:
- SANITY_STUDIO_API_VERSION
- SANITY_STUDIO_PROJECT_ID
- SANITY_STUDIO_DATASET
```

This confirms that Sanity is properly recognizing and including the environment variables.

## Key Takeaway

**Always use `SANITY_STUDIO_` prefixed environment variables for Sanity Studio deployment and CLI operations.** The `NEXT_PUBLIC_` prefix is specifically for Next.js applications, not Sanity Studio.

## References

- [Sanity Environment Variables Documentation](https://www.sanity.io/docs/environment-variables)
- [Sanity CLI Configuration](https://www.sanity.io/docs/cli)

---

✅ **Status**: Fixed and deployed successfully to https://anonymerveille-usa-v2.sanity.studio/ 