import { PrismaClient } from "@prisma/client";
import type {
  User,
  CartItem,
  Order,
  OrderItem,
  Inventory,
  Review,
  WishlistItem,
  NewsletterSubscription,
  DiscountCode,
  Category,
  AddToCartRequest,
  CreateOrderRequest,
  CreateReviewRequest,
  NewsletterSignupRequest,
  StockLevel,
} from "../types";

const prisma = new PrismaClient();

// Cart utilities
export async function addToCart(
  userId: string,
  item: AddToCartRequest
): Promise<CartItem> {
  // Check if item already exists in cart
  const existingItem = await prisma.cartItem.findUnique({
    where: {
      userId_sanityId_variantId_size_color: {
        userId,
        sanityId: item.sanityId,
        variantId: item.variantId || "",
        size: item.size || "",
        color: item.color || "",
      },
    },
  });

  if (existingItem) {
    // Update quantity
    return await prisma.cartItem.update({
      where: { id: existingItem.id },
      data: { quantity: existingItem.quantity + item.quantity },
    });
  } else {
    // Create new cart item
    return await prisma.cartItem.create({
      data: {
        userId,
        sanityId: item.sanityId,
        variantId: item.variantId,
        size: item.size,
        color: item.color,
        quantity: item.quantity,
        priceAtAdd: 0, // This should be set from product data
      },
    });
  }
}

export async function getCartItems(userId: string): Promise<CartItem[]> {
  return await prisma.cartItem.findMany({
    where: { userId },
    orderBy: { createdAt: "desc" },
  });
}

export async function updateCartItemQuantity(
  id: string,
  quantity: number
): Promise<CartItem> {
  if (quantity <= 0) {
    await prisma.cartItem.delete({ where: { id } });
    throw new Error("Item removed from cart");
  }

  return await prisma.cartItem.update({
    where: { id },
    data: { quantity },
  });
}

export async function removeFromCart(id: string): Promise<void> {
  await prisma.cartItem.delete({ where: { id } });
}

export async function clearCart(userId: string): Promise<void> {
  await prisma.cartItem.deleteMany({ where: { userId } });
}

// Order utilities
export async function createOrder(
  userId: string | null,
  orderData: CreateOrderRequest
): Promise<Order> {
  const orderNumber = `ORD-${Date.now()}-${Math.random().toString(36).substr(2, 9).toUpperCase()}`;

  return await prisma.order.create({
    data: {
      orderNumber,
      userId,
      email: orderData.shippingAddress.firstName + "@example.com", // This should come from user or form
      status: "PENDING",
      subtotal: 0, // Calculate from items
      tax: 0,
      shipping: 0,
      total: 0,
      shippingAddress: orderData.shippingAddress,
      billingAddress: orderData.billingAddress,
      notes: orderData.notes,
      items: {
        create: orderData.items.map((item) => ({
          sanityId: item.sanityId,
          variantId: item.variantId,
          size: item.size,
          color: item.color,
          quantity: item.quantity,
          priceAtOrder: 0, // This should be fetched from product data
          productData: {}, // This should be fetched from Sanity
        })),
      },
    },
    include: {
      items: true,
    },
  });
}

export async function getOrdersByUser(userId: string): Promise<Order[]> {
  return await prisma.order.findMany({
    where: { userId },
    include: { items: true },
    orderBy: { createdAt: "desc" },
  });
}

export async function getOrderById(id: string): Promise<Order | null> {
  return await prisma.order.findUnique({
    where: { id },
    include: { items: true, user: true },
  });
}

// Inventory utilities
export async function getStockLevel(
  sanityId: string,
  variantId?: string,
  size?: string,
  color?: string
): Promise<StockLevel | null> {
  const inventory = await prisma.inventory.findUnique({
    where: {
      sanityId_variantId_size_color: {
        sanityId,
        variantId: variantId || "",
        size: size || "",
        color: color || "",
      },
    },
  });

  if (!inventory) return null;

  const available = inventory.stock - inventory.reserved;

  return {
    sanityId,
    variantId,
    size,
    color,
    stock: inventory.stock,
    reserved: inventory.reserved,
    available,
    isLowStock: available <= inventory.lowStock,
    isOutOfStock: available <= 0,
  };
}

export async function updateInventory(
  sanityId: string,
  variantId: string | undefined,
  size: string | undefined,
  color: string | undefined,
  stockChange: number
): Promise<void> {
  await prisma.inventory.upsert({
    where: {
      sanityId_variantId_size_color: {
        sanityId,
        variantId: variantId || "",
        size: size || "",
        color: color || "",
      },
    },
    update: {
      stock: { increment: stockChange },
    },
    create: {
      sanityId,
      variantId,
      size,
      color,
      stock: Math.max(0, stockChange),
    },
  });
}

export async function reserveInventory(
  sanityId: string,
  variantId: string | undefined,
  size: string | undefined,
  color: string | undefined,
  quantity: number
): Promise<boolean> {
  const inventory = await prisma.inventory.findUnique({
    where: {
      sanityId_variantId_size_color: {
        sanityId,
        variantId: variantId || "",
        size: size || "",
        color: color || "",
      },
    },
  });

  if (!inventory || inventory.stock - inventory.reserved < quantity) {
    return false;
  }

  await prisma.inventory.update({
    where: { id: inventory.id },
    data: { reserved: { increment: quantity } },
  });

  return true;
}

export async function releaseInventory(
  sanityId: string,
  variantId: string | undefined,
  size: string | undefined,
  color: string | undefined,
  quantity: number
): Promise<void> {
  await prisma.inventory.updateMany({
    where: {
      sanityId,
      variantId: variantId || "",
      size: size || "",
      color: color || "",
    },
    data: { reserved: { decrement: quantity } },
  });
}

// Review utilities
export async function createReview(
  userId: string,
  reviewData: CreateReviewRequest
): Promise<Review> {
  return await prisma.review.create({
    data: {
      userId,
      sanityId: reviewData.sanityId,
      orderId: reviewData.orderId,
      rating: reviewData.rating,
      title: reviewData.title,
      comment: reviewData.comment,
      size: reviewData.size,
      color: reviewData.color,
      fit: reviewData.fit,
      images: reviewData.images,
    },
  });
}

export async function getReviewsByProduct(sanityId: string): Promise<Review[]> {
  return await prisma.review.findMany({
    where: { sanityId },
    include: { user: { select: { id: true, name: true, image: true } } },
    orderBy: { createdAt: "desc" },
  });
}

export async function getReviewsByUser(userId: string): Promise<Review[]> {
  return await prisma.review.findMany({
    where: { userId },
    orderBy: { createdAt: "desc" },
  });
}

// Wishlist utilities
export async function addToWishlist(
  userId: string,
  sanityId: string,
  variantId?: string
): Promise<WishlistItem> {
  return await prisma.wishlistItem.create({
    data: {
      userId,
      sanityId,
      variantId,
    },
  });
}

export async function removeFromWishlist(
  userId: string,
  sanityId: string,
  variantId?: string
): Promise<void> {
  await prisma.wishlistItem.deleteMany({
    where: {
      userId,
      sanityId,
      variantId: variantId || null,
    },
  });
}

export async function getWishlistItems(
  userId: string
): Promise<WishlistItem[]> {
  return await prisma.wishlistItem.findMany({
    where: { userId },
    orderBy: { createdAt: "desc" },
  });
}

export async function isInWishlist(
  userId: string,
  sanityId: string,
  variantId?: string
): Promise<boolean> {
  const item = await prisma.wishlistItem.findUnique({
    where: {
      userId_sanityId_variantId: {
        userId,
        sanityId,
        variantId: variantId || "",
      },
    },
  });
  return !!item;
}

// Newsletter utilities
export async function subscribeToNewsletter(
  data: NewsletterSignupRequest,
  userId?: string
): Promise<NewsletterSubscription> {
  return await prisma.newsletterSubscription.upsert({
    where: { email: data.email },
    update: {
      isActive: true,
      preferences: data.preferences,
      userId,
    },
    create: {
      email: data.email,
      userId,
      preferences: data.preferences,
    },
  });
}

export async function unsubscribeFromNewsletter(email: string): Promise<void> {
  await prisma.newsletterSubscription.update({
    where: { email },
    data: { isActive: false },
  });
}

// Category utilities
export async function getCategories(): Promise<Category[]> {
  return await prisma.category.findMany({
    where: { isActive: true },
    orderBy: { sortOrder: "asc" },
    include: {
      children: {
        where: { isActive: true },
        orderBy: { sortOrder: "asc" },
      },
    },
  });
}

export async function getCategoryBySlug(
  slug: string
): Promise<Category | null> {
  return await prisma.category.findUnique({
    where: { slug },
    include: {
      children: {
        where: { isActive: true },
        orderBy: { sortOrder: "asc" },
      },
    },
  });
}

// Discount code utilities
export async function validateDiscountCode(
  code: string
): Promise<DiscountCode | null> {
  const discount = await prisma.discountCode.findUnique({
    where: { code: code.toUpperCase() },
  });

  if (!discount || !discount.isActive) return null;
  if (new Date() < discount.validFrom || new Date() > discount.validUntil)
    return null;
  if (discount.maxUses && discount.usedCount >= discount.maxUses) return null;

  return discount;
}

export async function applyDiscountCode(code: string): Promise<void> {
  await prisma.discountCode.update({
    where: { code: code.toUpperCase() },
    data: { usedCount: { increment: 1 } },
  });
}

// Analytics utilities
export async function trackProductView(
  sanityId: string,
  userId?: string,
  sessionId?: string,
  source?: string
): Promise<void> {
  await prisma.productView.create({
    data: {
      sanityId,
      userId,
      sessionId,
      source,
    },
  });
}

export async function getPopularProducts(
  limit: number = 10
): Promise<{ sanityId: string; views: number }[]> {
  const result = await prisma.productView.groupBy({
    by: ["sanityId"],
    _count: { sanityId: true },
    orderBy: { _count: { sanityId: "desc" } },
    take: limit,
  });

  return result.map((item) => ({
    sanityId: item.sanityId,
    views: item._count.sanityId,
  }));
}

// User utilities
export async function updateUserProfile(
  userId: string,
  data: Partial<User>
): Promise<User> {
  return await prisma.user.update({
    where: { id: userId },
    data,
  });
}

export async function getUserById(id: string): Promise<User | null> {
  return await prisma.user.findUnique({
    where: { id },
    include: {
      addresses: true,
      orders: { include: { items: true } },
      reviews: true,
      wishlistItems: true,
    },
  });
}

// Cleanup function
export async function cleanup(): Promise<void> {
  await prisma.$disconnect();
}

export default prisma;
