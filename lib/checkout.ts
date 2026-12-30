import type { Piece, Variant } from "./catalogue";

export type BagItem = { variantId: string; quantity: number };
export type OrderLine = { piece: Piece; variant: Variant; quantity: number };

export const MAX_LINES = 50;

/** A problem the customer can act on. Its message is shown to them as is. */
export class CheckoutError extends Error {}

/** Reads an untrusted request body. Returns null unless it is a usable bag. */
export function parseItems(body: unknown): BagItem[] | null {
  const items = (body as { items?: unknown } | null)?.items;
  if (!Array.isArray(items) || !items.length || items.length > MAX_LINES) {
    return null;
  }
  const totals = new Map<string, number>();
  for (const item of items) {
    const { variantId, quantity } = item ?? {};
    if (typeof variantId !== "string") return null;
    if (!Number.isInteger(quantity) || quantity < 1 || quantity > 99) return null;
    totals.set(variantId, (totals.get(variantId) ?? 0) + quantity);
  }
  return [...totals].map(([variantId, quantity]) => ({ variantId, quantity }));
}

/** Matches a bag to the live catalogue, so prices never come from the browser. */
export function resolveLines(
  items: BagItem[],
  pieces: Piece[],
  { live }: { live: boolean },
): OrderLine[] {
  return items.map(({ variantId, quantity }) => {
    for (const piece of pieces) {
      const variant = piece.variants.find((v) => v.id === variantId);
      if (!variant) continue;
      if (live && piece.is_sample) {
        throw new CheckoutError(`${piece.name} is a sample and isn’t for sale.`);
      }
      if (variant.stock === 0) {
        throw new CheckoutError(
          `${lineName({ piece, variant })} just sold out. Remove it to continue.`,
        );
      }
      if (variant.stock < quantity) {
        throw new CheckoutError(
          `Only ${variant.stock} left of ${lineName({ piece, variant })}. Lower the quantity to continue.`,
        );
      }
      return { piece, variant, quantity };
    }
    throw new CheckoutError(
      "A piece in your bag is no longer available. Remove it to continue.",
    );
  });
}

export function lineName({ piece, variant }: Pick<OrderLine, "piece" | "variant">) {
  return piece.variants.length > 1
    ? `${piece.name}, ${variant.label.toLowerCase()}`
    : piece.name;
}
