import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  console.log("🌱 Starting database seeding...");

  // Create categories
  const categories = await Promise.all([
    prisma.category.upsert({
      where: { slug: "tops" },
      update: {},
      create: {
        name: "Tops",
        slug: "tops",
        description: "Stylish tops for every occasion",
        isActive: true,
        sortOrder: 1,
      },
    }),
    prisma.category.upsert({
      where: { slug: "dresses" },
      update: {},
      create: {
        name: "Dresses",
        slug: "dresses",
        description: "Elegant dresses for special moments",
        isActive: true,
        sortOrder: 2,
      },
    }),
    prisma.category.upsert({
      where: { slug: "outerwear" },
      update: {},
      create: {
        name: "Outerwear",
        slug: "outerwear",
        description: "Coats, jackets, and blazers",
        isActive: true,
        sortOrder: 3,
      },
    }),
    prisma.category.upsert({
      where: { slug: "accessories" },
      update: {},
      create: {
        name: "Accessories",
        slug: "accessories",
        description: "Bags, jewelry, and more",
        isActive: true,
        sortOrder: 4,
      },
    }),
  ]);

  console.log("✅ Categories created");

  // Create subcategories
  await Promise.all([
    prisma.category.upsert({
      where: { slug: "blouses" },
      update: {},
      create: {
        name: "Blouses",
        slug: "blouses",
        description: "Professional and casual blouses",
        parentId: categories[0].id,
        isActive: true,
        sortOrder: 1,
      },
    }),
    prisma.category.upsert({
      where: { slug: "sweaters" },
      update: {},
      create: {
        name: "Sweaters",
        slug: "sweaters",
        description: "Cozy sweaters and cardigans",
        parentId: categories[0].id,
        isActive: true,
        sortOrder: 2,
      },
    }),
    prisma.category.upsert({
      where: { slug: "handbags" },
      update: {},
      create: {
        name: "Handbags",
        slug: "handbags",
        description: "Designer handbags and purses",
        parentId: categories[3].id,
        isActive: true,
        sortOrder: 1,
      },
    }),
  ]);

  console.log("✅ Subcategories created");

  // Create size guides
  const sizeGuides = await Promise.all([
    prisma.sizeGuide.upsert({
      where: { category_sizeName: { category: "tops", sizeName: "XS" } },
      update: {},
      create: {
        category: "tops",
        sizeName: "XS",
        measurements: {
          bust: "32-34",
          waist: "24-26",
          hips: "34-36",
        },
        description: "Extra Small",
        sortOrder: 1,
      },
    }),
    prisma.sizeGuide.upsert({
      where: { category_sizeName: { category: "tops", sizeName: "S" } },
      update: {},
      create: {
        category: "tops",
        sizeName: "S",
        measurements: {
          bust: "34-36",
          waist: "26-28",
          hips: "36-38",
        },
        description: "Small",
        sortOrder: 2,
      },
    }),
    prisma.sizeGuide.upsert({
      where: { category_sizeName: { category: "tops", sizeName: "M" } },
      update: {},
      create: {
        category: "tops",
        sizeName: "M",
        measurements: {
          bust: "36-38",
          waist: "28-30",
          hips: "38-40",
        },
        description: "Medium",
        sortOrder: 3,
      },
    }),
    prisma.sizeGuide.upsert({
      where: { category_sizeName: { category: "tops", sizeName: "L" } },
      update: {},
      create: {
        category: "tops",
        sizeName: "L",
        measurements: {
          bust: "38-40",
          waist: "30-32",
          hips: "40-42",
        },
        description: "Large",
        sortOrder: 4,
      },
    }),
    prisma.sizeGuide.upsert({
      where: { category_sizeName: { category: "tops", sizeName: "XL" } },
      update: {},
      create: {
        category: "tops",
        sizeName: "XL",
        measurements: {
          bust: "40-42",
          waist: "32-34",
          hips: "42-44",
        },
        description: "Extra Large",
        sortOrder: 5,
      },
    }),
  ]);

  console.log("✅ Size guides created");

  // Create sample inventory for the products we have in the frontend
  const inventoryItems = [
    {
      sanityId: "oversized-sweater",
      variantId: null,
      size: "S",
      color: "Beige",
      sku: "OS-BG-S",
      stock: 15,
      lowStock: 5,
    },
    {
      sanityId: "oversized-sweater",
      variantId: null,
      size: "M",
      color: "Beige",
      sku: "OS-BG-M",
      stock: 20,
      lowStock: 5,
    },
    {
      sanityId: "oversized-sweater",
      variantId: null,
      size: "L",
      color: "Beige",
      sku: "OS-BG-L",
      stock: 3, // Low stock
      lowStock: 5,
    },
    {
      sanityId: "casual-jacket",
      variantId: null,
      size: "S",
      color: "Navy",
      sku: "CJ-NV-S",
      stock: 12,
      lowStock: 3,
    },
    {
      sanityId: "casual-jacket",
      variantId: null,
      size: "M",
      color: "Navy",
      sku: "CJ-NV-M",
      stock: 18,
      lowStock: 3,
    },
    {
      sanityId: "casual-jacket",
      variantId: null,
      size: "L",
      color: "Navy",
      sku: "CJ-NV-L",
      stock: 0, // Out of stock
      lowStock: 3,
    },
    {
      sanityId: "leather-bag",
      variantId: null,
      size: null,
      color: "Brown",
      sku: "LB-BR",
      stock: 8,
      lowStock: 2,
    },
    {
      sanityId: "leather-bag",
      variantId: null,
      size: null,
      color: "Black",
      sku: "LB-BK",
      stock: 12,
      lowStock: 2,
    },
  ];

  for (const item of inventoryItems) {
    await prisma.inventory.upsert({
      where: {
        sanityId_variantId_size_color: {
          sanityId: item.sanityId,
          variantId: item.variantId || "",
          size: item.size || "",
          color: item.color || "",
        },
      },
      update: {
        stock: item.stock,
        lowStock: item.lowStock,
        sku: item.sku,
      },
      create: {
        sanityId: item.sanityId,
        variantId: item.variantId,
        size: item.size,
        color: item.color,
        sku: item.sku,
        stock: item.stock,
        lowStock: item.lowStock,
        isActive: true,
      },
    });
  }

  console.log("✅ Inventory items created");

  // Create discount codes
  const discountCodes = await Promise.all([
    prisma.discountCode.upsert({
      where: { code: "WELCOME10" },
      update: {},
      create: {
        code: "WELCOME10",
        name: "Welcome Discount",
        description: "10% off your first order",
        type: "PERCENTAGE",
        value: 10,
        minAmount: 5000, // $50 minimum
        maxUses: 1000,
        usedCount: 0,
        validFrom: new Date("2024-01-01"),
        validUntil: new Date("2025-12-31"),
        isActive: true,
        firstTimeOnly: true,
      },
    }),
    prisma.discountCode.upsert({
      where: { code: "FREESHIP" },
      update: {},
      create: {
        code: "FREESHIP",
        name: "Free Shipping",
        description: "Free shipping on orders over $100",
        type: "FREE_SHIPPING",
        value: 0,
        minAmount: 10000, // $100 minimum
        maxUses: null, // Unlimited
        usedCount: 0,
        validFrom: new Date("2024-01-01"),
        validUntil: new Date("2025-12-31"),
        isActive: true,
        firstTimeOnly: false,
      },
    }),
    prisma.discountCode.upsert({
      where: { code: "SAVE20" },
      update: {},
      create: {
        code: "SAVE20",
        name: "Save $20",
        description: "$20 off orders over $150",
        type: "FIXED_AMOUNT",
        value: 2000, // $20 in cents
        minAmount: 15000, // $150 minimum
        maxUses: 500,
        usedCount: 0,
        validFrom: new Date("2024-01-01"),
        validUntil: new Date("2025-06-30"),
        isActive: true,
        firstTimeOnly: false,
      },
    }),
  ]);

  console.log("✅ Discount codes created");

  // Create a test user
  const testUser = await prisma.user.upsert({
    where: { email: "test@markiva.com" },
    update: {},
    create: {
      email: "test@markiva.com",
      name: "Test User",
      firstName: "Test",
      lastName: "User",
      phone: "+1-555-0123",
      preferences: {
        preferredSize: "M",
        favoriteColors: ["Black", "Navy", "Beige"],
        emailNotifications: true,
      },
    },
  });

  console.log("✅ Test user created");

  // Create sample addresses for test user
  await Promise.all([
    prisma.address.upsert({
      where: { id: "test-address-1" },
      update: {},
      create: {
        id: "test-address-1",
        userId: testUser.id,
        type: "SHIPPING",
        firstName: "Test",
        lastName: "User",
        address1: "123 Fashion Street",
        city: "New York",
        state: "NY",
        zipCode: "10001",
        country: "US",
        phone: "+1-555-0123",
        isDefault: true,
      },
    }),
    prisma.address.upsert({
      where: { id: "test-address-2" },
      update: {},
      create: {
        id: "test-address-2",
        userId: testUser.id,
        type: "BILLING",
        firstName: "Test",
        lastName: "User",
        address1: "456 Style Avenue",
        city: "Los Angeles",
        state: "CA",
        zipCode: "90210",
        country: "US",
        phone: "+1-555-0456",
        isDefault: false,
      },
    }),
  ]);

  console.log("✅ Test addresses created");

  // Create sample reviews
  const reviews = await Promise.all([
    prisma.review.create({
      data: {
        userId: testUser.id,
        sanityId: "oversized-sweater",
        orderId: null,
        rating: 5,
        title: "Perfect for fall!",
        comment:
          "This sweater is incredibly soft and comfortable. The oversized fit is exactly what I was looking for. Great quality!",
        verified: true,
        size: "M",
        color: "Beige",
        fit: "TRUE_TO_SIZE",
        helpful: 3,
      },
    }),
    prisma.review.create({
      data: {
        userId: testUser.id,
        sanityId: "casual-jacket",
        orderId: null,
        rating: 4,
        title: "Great for work",
        comment:
          "Professional looking jacket that goes with everything. The material is nice but could be a bit warmer.",
        verified: true,
        size: "M",
        color: "Navy",
        fit: "TRUE_TO_SIZE",
        helpful: 1,
      },
    }),
  ]);

  console.log("✅ Sample reviews created");

  // Create newsletter subscription
  await prisma.newsletterSubscription.upsert({
    where: { email: testUser.email },
    update: {},
    create: {
      email: testUser.email,
      userId: testUser.id,
      isActive: true,
      preferences: {
        newArrivals: true,
        sales: true,
        styleGuides: false,
        exclusiveOffers: true,
      },
    },
  });

  console.log("✅ Newsletter subscription created");

  // Create sample product views for analytics
  const productViews = [
    { sanityId: "oversized-sweater", count: 45 },
    { sanityId: "casual-jacket", count: 32 },
    { sanityId: "leather-bag", count: 28 },
  ];

  for (const view of productViews) {
    for (let i = 0; i < view.count; i++) {
      await prisma.productView.create({
        data: {
          sanityId: view.sanityId,
          userId: Math.random() > 0.5 ? testUser.id : null,
          sessionId: `session-${Math.random().toString(36).substr(2, 9)}`,
          source: Math.random() > 0.5 ? "homepage" : "search",
        },
      });
    }
  }

  console.log("✅ Sample product views created");

  console.log("🎉 Database seeding completed successfully!");
  console.log("\n📊 Summary:");
  console.log(`- Categories: ${categories.length}`);
  console.log(`- Size guides: ${sizeGuides.length}`);
  console.log(`- Inventory items: ${inventoryItems.length}`);
  console.log(`- Discount codes: ${discountCodes.length}`);
  console.log(`- Reviews: ${reviews.length}`);
  console.log(`- Test user: ${testUser.email}`);
}

main()
  .catch((e) => {
    console.error("❌ Error during seeding:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
