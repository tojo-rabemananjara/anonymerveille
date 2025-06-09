// Essential types for our e-commerce application

// Enums
export type OrderStatus =
  | "PENDING"
  | "CONFIRMED"
  | "PROCESSING"
  | "SHIPPED"
  | "DELIVERED"
  | "CANCELLED"
  | "REFUNDED"
  | "RETURNED";

export type PaymentStatus =
  | "PENDING"
  | "PROCESSING"
  | "SUCCEEDED"
  | "FAILED"
  | "CANCELLED"
  | "REFUNDED"
  | "PARTIALLY_REFUNDED";

export type DiscountType =
  | "PERCENTAGE"
  | "FIXED_AMOUNT"
  | "FREE_SHIPPING"
  | "BUY_X_GET_Y";

export type AddressType = "SHIPPING" | "BILLING" | "BOTH";

export type ReviewFit = "RUNS_SMALL" | "TRUE_TO_SIZE" | "RUNS_LARGE";

export type TicketStatus = "OPEN" | "IN_PROGRESS" | "RESOLVED" | "CLOSED";

export type TicketPriority = "LOW" | "MEDIUM" | "HIGH" | "URGENT";

// Core model interfaces
export interface User {
  id: string;
  email: string;
  name?: string;
  image?: string;
  emailVerified?: Date;
  firstName?: string;
  lastName?: string;
  phone?: string;
  dateOfBirth?: Date;
  preferences?: any;
  createdAt: Date;
  updatedAt: Date;
}

export interface CartItem {
  id: string;
  userId: string;
  sanityId: string;
  variantId?: string;
  size?: string;
  color?: string;
  quantity: number;
  priceAtAdd: number;
  productData?: any;
  createdAt: Date;
  updatedAt: Date;
}

export interface Address {
  id: string;
  userId: string;
  type: AddressType;
  firstName: string;
  lastName: string;
  company?: string;
  address1: string;
  address2?: string;
  city: string;
  state: string;
  zipCode: string;
  country: string;
  phone?: string;
  isDefault: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface Order {
  id: string;
  orderNumber: string;
  userId?: string;
  email: string;
  status: OrderStatus;
  subtotal: number;
  tax: number;
  shipping: number;
  discount: number;
  total: number;
  currency: string;
  stripePaymentId?: string;
  paymentStatus: PaymentStatus;
  paymentMethod?: string;
  shippingAddress: any;
  billingAddress?: any;
  trackingNumber?: string;
  shippingMethod?: string;
  estimatedDelivery?: Date;
  discountCodes?: any;
  notes?: string;
  createdAt: Date;
  updatedAt: Date;
  shippedAt?: Date;
  deliveredAt?: Date;
}

export interface OrderItem {
  id: string;
  orderId: string;
  sanityId: string;
  variantId?: string;
  size?: string;
  color?: string;
  quantity: number;
  priceAtOrder: number;
  productData: any;
}

export interface Review {
  id: string;
  userId: string;
  sanityId: string;
  orderId?: string;
  rating: number;
  title?: string;
  comment?: string;
  verified: boolean;
  helpful: number;
  images?: any;
  size?: string;
  color?: string;
  fit?: ReviewFit;
  createdAt: Date;
  updatedAt: Date;
}

export interface WishlistItem {
  id: string;
  userId: string;
  sanityId: string;
  variantId?: string;
  createdAt: Date;
}

export interface NewsletterSubscription {
  id: string;
  email: string;
  userId?: string;
  isActive: boolean;
  preferences?: any;
  createdAt: Date;
  updatedAt: Date;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  description?: string;
  image?: string;
  parentId?: string;
  isActive: boolean;
  sortOrder: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface DiscountCode {
  id: string;
  code: string;
  name?: string;
  description?: string;
  type: DiscountType;
  value: number;
  minAmount?: number;
  maxUses?: number;
  usedCount: number;
  validFrom: Date;
  validUntil: Date;
  isActive: boolean;
  categories?: any;
  products?: any;
  firstTimeOnly: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface Inventory {
  id: string;
  sanityId: string;
  variantId?: string;
  size?: string;
  color?: string;
  sku?: string;
  stock: number;
  reserved: number;
  lowStock: number;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface SizeGuide {
  id: string;
  category: string;
  sizeName: string;
  measurements: any;
  description?: string;
  sortOrder: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface SupportTicket {
  id: string;
  userId?: string;
  email: string;
  name: string;
  subject: string;
  message: string;
  status: TicketStatus;
  priority: TicketPriority;
  orderId?: string;
  response?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface ProductView {
  id: string;
  sanityId: string;
  userId?: string;
  sessionId?: string;
  source?: string;
  createdAt: Date;
}

// Extended types for frontend use
export interface ProductData {
  id: string;
  title: string;
  description?: string;
  price: number;
  compareAtPrice?: number;
  images: string[];
  category?: string;
  brand?: string;
  tags?: string[];
  variants?: ProductVariant[];
  sizes?: string[];
  colors?: string[];
  materials?: string[];
  careInstructions?: string[];
  isActive: boolean;
  isBestseller?: boolean;
  isNewArrival?: boolean;
  isSale?: boolean;
  seoTitle?: string;
  seoDescription?: string;
  slug: string;
  createdAt: string;
  updatedAt: string;
}

export interface ProductVariant {
  id: string;
  title: string;
  price: number;
  compareAtPrice?: number;
  sku?: string;
  barcode?: string;
  weight?: number;
  requiresShipping: boolean;
  taxable: boolean;
  inventoryQuantity: number;
  inventoryPolicy: "deny" | "continue";
  fulfillmentService: string;
  inventoryManagement: string;
  option1?: string; // Size
  option2?: string; // Color
  option3?: string; // Material
  image?: string;
}

export interface CartItemWithProduct extends CartItem {
  product: ProductData;
}

export interface OrderWithItems extends Order {
  items: (OrderItem & { product: ProductData })[];
  user?: User;
}

export interface ReviewWithUser extends Review {
  user: Pick<User, "id" | "name" | "image">;
}

export interface WishlistItemWithProduct extends WishlistItem {
  product: ProductData;
}

// API Response types
export interface ApiResponse<T = any> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

export interface PaginatedResponse<T> extends ApiResponse<T[]> {
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
    hasNext: boolean;
    hasPrev: boolean;
  };
}

// Cart types
export interface AddToCartRequest {
  sanityId: string;
  variantId?: string;
  size?: string;
  color?: string;
  quantity: number;
}

export interface UpdateCartRequest {
  id: string;
  quantity: number;
}

// Order types
export interface CreateOrderRequest {
  items: {
    sanityId: string;
    variantId?: string;
    size?: string;
    color?: string;
    quantity: number;
  }[];
  shippingAddress: Omit<Address, "id" | "userId" | "createdAt" | "updatedAt">;
  billingAddress?: Omit<Address, "id" | "userId" | "createdAt" | "updatedAt">;
  paymentMethodId: string;
  discountCode?: string;
  notes?: string;
}

// Filter and search types
export interface ProductFilters {
  category?: string;
  minPrice?: number;
  maxPrice?: number;
  sizes?: string[];
  colors?: string[];
  brands?: string[];
  tags?: string[];
  inStock?: boolean;
  onSale?: boolean;
  isNewArrival?: boolean;
  isBestseller?: boolean;
}

export interface ProductSort {
  field: "title" | "price" | "createdAt" | "updatedAt" | "popularity";
  direction: "asc" | "desc";
}

export interface SearchParams {
  query?: string;
  filters?: ProductFilters;
  sort?: ProductSort;
  page?: number;
  limit?: number;
}

// Newsletter types
export interface NewsletterSignupRequest {
  email: string;
  preferences?: {
    newArrivals?: boolean;
    sales?: boolean;
    styleGuides?: boolean;
    exclusiveOffers?: boolean;
  };
}

// Review types
export interface CreateReviewRequest {
  sanityId: string;
  orderId?: string;
  rating: number;
  title?: string;
  comment?: string;
  size?: string;
  color?: string;
  fit?: ReviewFit;
  images?: string[];
}

// Support ticket types
export interface CreateSupportTicketRequest {
  subject: string;
  message: string;
  orderId?: string;
  priority?: TicketPriority;
}

// User profile types
export interface UpdateUserProfileRequest {
  firstName?: string;
  lastName?: string;
  phone?: string;
  dateOfBirth?: string;
  preferences?: {
    preferredSize?: string;
    favoriteColors?: string[];
    stylePreferences?: string[];
    emailNotifications?: boolean;
    smsNotifications?: boolean;
  };
}

// Address types
export interface CreateAddressRequest {
  type: AddressType;
  firstName: string;
  lastName: string;
  company?: string;
  address1: string;
  address2?: string;
  city: string;
  state: string;
  zipCode: string;
  country: string;
  phone?: string;
  isDefault?: boolean;
}

// Discount code types
export interface ValidateDiscountRequest {
  code: string;
  subtotal: number;
  items: {
    sanityId: string;
    quantity: number;
    price: number;
  }[];
}

export interface DiscountValidationResponse {
  valid: boolean;
  discount?: {
    code: string;
    type: DiscountType;
    value: number;
    discountAmount: number;
    description?: string;
  };
  error?: string;
}

// Analytics types
export interface ProductViewEvent {
  sanityId: string;
  source?: string;
  sessionId?: string;
}

// Inventory types
export interface StockLevel {
  sanityId: string;
  variantId?: string;
  size?: string;
  color?: string;
  stock: number;
  reserved: number;
  available: number;
  isLowStock: boolean;
  isOutOfStock: boolean;
}

// Size guide types
export interface SizeGuideData {
  category: string;
  sizes: {
    name: string;
    measurements: {
      [key: string]: string; // e.g., "chest": "34-36", "waist": "28-30"
    };
    description?: string;
  }[];
}

// Error types
export interface ValidationError {
  field: string;
  message: string;
}

export interface ApiError {
  code: string;
  message: string;
  details?: any;
  validationErrors?: ValidationError[];
}

// Form types
export interface ContactFormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export interface CheckoutFormData {
  email: string;
  shippingAddress: CreateAddressRequest;
  billingAddress?: CreateAddressRequest;
  sameAsShipping: boolean;
  paymentMethod: string;
  discountCode?: string;
  notes?: string;
  saveInfo: boolean;
  createAccount: boolean;
  password?: string;
}

// Component prop types
export interface ProductCardProps {
  product: ProductData;
  showQuickView?: boolean;
  showWishlist?: boolean;
  showCompare?: boolean;
  className?: string;
}

export interface FilterSidebarProps {
  filters: ProductFilters;
  onFiltersChange: (filters: ProductFilters) => void;
  categories: Category[];
  priceRange: { min: number; max: number };
  availableSizes: string[];
  availableColors: string[];
  availableBrands: string[];
}

export interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  showFirstLast?: boolean;
  showPrevNext?: boolean;
  maxVisiblePages?: number;
}

// Hook return types
export interface UseCartReturn {
  items: CartItemWithProduct[];
  itemCount: number;
  subtotal: number;
  isLoading: boolean;
  error: string | null;
  addToCart: (item: AddToCartRequest) => Promise<void>;
  updateQuantity: (id: string, quantity: number) => Promise<void>;
  removeFromCart: (id: string) => Promise<void>;
  clearCart: () => Promise<void>;
  refreshCart: () => Promise<void>;
}

export interface UseWishlistReturn {
  items: WishlistItemWithProduct[];
  isLoading: boolean;
  error: string | null;
  addToWishlist: (sanityId: string, variantId?: string) => Promise<void>;
  removeFromWishlist: (id: string) => Promise<void>;
  isInWishlist: (sanityId: string, variantId?: string) => boolean;
  refreshWishlist: () => Promise<void>;
}

export interface UseProductsReturn {
  products: ProductData[];
  isLoading: boolean;
  error: string | null;
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
    hasNext: boolean;
    hasPrev: boolean;
  };
  filters: ProductFilters;
  sort: ProductSort;
  setFilters: (filters: ProductFilters) => void;
  setSort: (sort: ProductSort) => void;
  setPage: (page: number) => void;
  refreshProducts: () => Promise<void>;
}
