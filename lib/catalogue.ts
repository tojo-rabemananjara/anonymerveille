import { SUPABASE_PUBLISHABLE_KEY, SUPABASE_URL } from "./config";

export const TYPES = ["rings", "earrings", "necklaces", "bracelets"] as const;
export type PieceType = (typeof TYPES)[number];

export type Variant = {
  id: string;
  label: string;
  price_cents: number;
  stock: number;
};

export type Piece = {
  id: string;
  slug: string;
  name: string;
  type: PieceType;
  description: string;
  material: string;
  dimensions: string;
  image_url: string;
  image_alt: string;
  is_sample: boolean;
  variants: Variant[];
};

const SELECT =
  "id,slug,name,type,description,material,dimensions,image_url,image_alt,is_sample,variants(id,label,price_cents,stock)";

/** Active pieces, in display order. Used at build time, in the browser and in the Worker. */
export async function fetchCatalogue(): Promise<Piece[]> {
  const query = new URLSearchParams({
    select: SELECT,
    active: "is.true",
    order: "sort,name",
    "variants.order": "sort,label",
  });
  const response = await fetch(`${SUPABASE_URL}/rest/v1/products?${query}`, {
    headers: { apikey: SUPABASE_PUBLISHABLE_KEY },
  });
  if (!response.ok) {
    throw new Error(`Could not load the catalogue (${response.status})`);
  }
  const pieces: Piece[] = await response.json();
  return pieces.filter((piece) => piece.variants.length > 0);
}

export const titleCase = (type: PieceType) =>
  type[0].toUpperCase() + type.slice(1);

export function formatPrice(cents: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: cents % 100 === 0 ? 0 : 2,
  }).format(cents / 100);
}

export function priceLabel(piece: Piece) {
  const prices = piece.variants.map((variant) => variant.price_cents);
  const lowest = Math.min(...prices);
  return lowest === Math.max(...prices)
    ? formatPrice(lowest)
    : `From ${formatPrice(lowest)}`;
}

export const isSoldOut = (piece: Piece) =>
  piece.variants.every((variant) => variant.stock === 0);
