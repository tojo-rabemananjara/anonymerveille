# E-commerce Architecture Recommendations

## 🎯 Optimal Data Separation

### PostgreSQL Schema (Transactional Data)
```prisma
// User & Authentication
model User {
  id            String    @id @default(uuid())
  email         String    @unique
  name          String?
  image         String?
  emailVerified DateTime?
  createdAt     DateTime  @default(now())
  
  // Relations
  accounts      Account[]
  sessions      Session[]
  orders        Order[]
  cartItems     CartItem[]
  addresses     Address[]
  reviews       Review[]
}

// Shopping Cart
model CartItem {
  id          String   @id @default(uuid())
  userId      String
  sanityId    String   // Reference to Sanity product
  variantId   String?  // For product variants
  quantity    Int
  priceAtAdd  Int      // Price when added to cart
  createdAt   DateTime @default(now())
  
  user User @relation(fields: [userId], references: [id], onDelete: Cascade)
  @@unique([userId, sanityId, variantId])
}

// Orders & Transactions
model Order {
  id              String      @id @default(uuid())
  userId          String?
  email           String      // For guest checkout
  status          OrderStatus @default(PENDING)
  subtotal        Int
  tax             Int
  shipping        Int
  total           Int
  currency        String      @default("USD")
  stripePaymentId String?
  
  // Shipping
  shippingAddress Json
  billingAddress  Json?
  trackingNumber  String?
  
  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt
  
  user  User?       @relation(fields: [userId], references: [id])
  items OrderItem[]
}

model OrderItem {
  id            String @id @default(uuid())
  orderId       String
  sanityId      String  // Reference to Sanity product
  variantId     String? // For product variants
  quantity      Int
  priceAtOrder  Int     // Price at time of order
  productData   Json    // Snapshot of product data
  
  order Order @relation(fields: [orderId], references: [id], onDelete: Cascade)
}

// Inventory Management
model Inventory {
  id        String @id @default(uuid())
  sanityId  String @unique // Reference to Sanity product
  variantId String? // For variants
  stock     Int    @default(0)
  reserved  Int    @default(0) // Items in carts
  
  @@unique([sanityId, variantId])
}

// User Reviews
model Review {
  id       String @id @default(uuid())
  userId   String
  sanityId String // Reference to Sanity product
  rating   Int    // 1-5 stars
  title    String?
  comment  String?
  verified Boolean @default(false) // Verified purchase
  
  createdAt DateTime @default(now())
  
  user User @relation(fields: [userId], references: [id], onDelete: Cascade)
  @@unique([userId, sanityId])
}

enum OrderStatus {
  PENDING
  CONFIRMED
  PROCESSING
  SHIPPED
  DELIVERED
  CANCELLED
  REFUNDED
}
```

### Sanity Schema (Content Data)
```javascript
// Enhanced Product Schema
export default defineType({
  name: 'product',
  title: 'Product',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Product Title',
      type: 'string',
      validation: Rule => Rule.required()
    }),
    defineField({
      name: 'slug',
      title: 'URL Slug',
      type: 'slug',
      options: { source: 'title', maxLength: 96 },
      validation: Rule => Rule.required()
    }),
    defineField({
      name: 'description',
      title: 'Description',
      type: 'array',
      of: [{ type: 'block' }]
    }),
    defineField({
      name: 'shortDescription',
      title: 'Short Description',
      type: 'text',
      rows: 3
    }),
    defineField({
      name: 'images',
      title: 'Product Images',
      type: 'array',
      of: [{ 
        type: 'image', 
        options: { hotspot: true },
        fields: [
          { name: 'alt', type: 'string', title: 'Alt Text' }
        ]
      }]
    }),
    defineField({
      name: 'price',
      title: 'Base Price',
      type: 'number',
      validation: Rule => Rule.required().min(0)
    }),
    defineField({
      name: 'compareAtPrice',
      title: 'Compare at Price',
      type: 'number'
    }),
    defineField({
      name: 'variants',
      title: 'Product Variants',
      type: 'array',
      of: [{
        type: 'object',
        fields: [
          { name: 'name', type: 'string', title: 'Variant Name' },
          { name: 'sku', type: 'string', title: 'SKU' },
          { name: 'price', type: 'number', title: 'Price' },
          { name: 'image', type: 'image', title: 'Variant Image' }
        ]
      }]
    }),
    defineField({
      name: 'categories',
      title: 'Categories',
      type: 'array',
      of: [{ type: 'reference', to: [{ type: 'category' }] }]
    }),
    defineField({
      name: 'brand',
      title: 'Brand',
      type: 'reference',
      to: [{ type: 'brand' }]
    }),
    defineField({
      name: 'tags',
      title: 'Tags',
      type: 'array',
      of: [{ type: 'string' }]
    }),
    defineField({
      name: 'seo',
      title: 'SEO Settings',
      type: 'object',
      fields: [
        { name: 'metaTitle', type: 'string', title: 'Meta Title' },
        { name: 'metaDescription', type: 'text', title: 'Meta Description' }
      ]
    }),
    defineField({
      name: 'status',
      title: 'Status',
      type: 'string',
      options: {
        list: [
          { title: 'Active', value: 'active' },
          { title: 'Draft', value: 'draft' },
          { title: 'Archived', value: 'archived' }
        ]
      },
      initialValue: 'draft'
    })
  ]
})
```

## 🚀 Transition to Non-Local Backend

### Option 1: Vercel (Recommended for Next.js)
```bash
# Deploy to Vercel
npm install -g vercel
vercel

# Database: Vercel Postgres or Neon
# Advantages: Seamless Next.js integration, edge functions
```

### Option 2: Railway/PlanetScale
```bash
# Railway for full-stack deployment
# PlanetScale for serverless MySQL
# Advantages: Git-based deployments, branch databases
```

### Option 3: AWS/Google Cloud
```bash
# More complex but scalable
# Use RDS/Cloud SQL for PostgreSQL
# Deploy Next.js on Vercel/Netlify or containers
```

## 🔄 Migration Strategy

### Phase 1: Clean Up Current Schema
1. Remove duplicate Product model from Prisma
2. Add inventory tracking
3. Enhance order management

### Phase 2: Sync Mechanism
```typescript
// API route to sync Sanity products with inventory
export async function POST(request: Request) {
  const { sanityId, stock } = await request.json()
  
  await prisma.inventory.upsert({
    where: { sanityId },
    update: { stock },
    create: { sanityId, stock }
  })
}
```

### Phase 3: Enhanced Features
- Real-time inventory updates
- Advanced analytics
- Multi-currency support
- Internationalization

## 📊 Performance Optimizations

### Caching Strategy
```typescript
// Use Next.js ISR for product pages
export async function generateStaticParams() {
  const products = await sanityClient.fetch(`*[_type == "product"]`)
  return products.map(product => ({ slug: product.slug.current }))
}

// Revalidate every hour
export const revalidate = 3600
```

### Database Optimization
- Index frequently queried fields
- Use connection pooling
- Implement read replicas for analytics

## 🛡️ Security Considerations
- Environment variables for all secrets
- Rate limiting on API routes
- Input validation with Zod
- CSRF protection
- Secure payment handling 