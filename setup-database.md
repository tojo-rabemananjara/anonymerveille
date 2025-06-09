# Database Setup Guide

## 1. Create .env file in your project root with:

```bash
# Database
DATABASE_URL="postgresql://postgres:password@localhost:5432/anonymerveille?schema=public"

# NextAuth
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="your-secret-key-here-change-in-production"

# Google OAuth (replace with your actual credentials)
GOOGLE_CLIENT_ID="your-google-client-id"
GOOGLE_CLIENT_SECRET="your-google-client-secret"

# Stripe (replace with your actual keys)
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY="pk_test_your_stripe_publishable_key"
STRIPE_SECRET_KEY="sk_test_your_stripe_secret_key"

# Sanity
NEXT_PUBLIC_SANITY_PROJECT_ID="your-sanity-project-id"
NEXT_PUBLIC_SANITY_DATASET="production"
SANITY_API_TOKEN="your-sanity-api-token"
```

## 2. Set up PostgreSQL locally:

### Option A: Using Docker (Recommended)
```bash
docker run --name postgres-ecommerce -e POSTGRES_PASSWORD=password -e POSTGRES_DB=anonymerveille -p 5432:5432 -d postgres:15
```

### Option B: Install PostgreSQL locally
- Download from https://postgresql.org/download/
- Create database: `createdb anonymerveille`

## 3. Run migrations:
```bash
npx prisma migrate dev --name "initial_ecommerce_schema"
```

## 4. Generate Prisma client:
```bash
npx prisma generate
``` 