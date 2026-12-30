/** Shop settings. Change shipping here; prices and stock live in Supabase. */
export const SHOP_NAME = "Anonymerveille";
export const CURRENCY = "usd";
export const SHIPPING_CENTS = 600;
export const SHIPPING_LABEL = "Standard shipping";
export const SHIPPING_COUNTRIES = ["US"] as const;
export const SHIPPING_AREA = "the United States";

// Both values are public by design: the database only lets them read active
// pieces. The secret key is never stored here (see README).
export const SUPABASE_URL = "https://ritvpufelcqgdkukbzcn.supabase.co";
export const SUPABASE_PUBLISHABLE_KEY =
  "sb_publishable_OjS7jZ6bd9akm6k9b1Thiw_Hdj_4B3D";
