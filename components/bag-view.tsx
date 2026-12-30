"use client";

import Link from "next/link";
import { useState } from "react";
import { setQuantity, useBag } from "@/lib/bag";
import { formatPrice } from "@/lib/catalogue";
import { SHIPPING_CENTS } from "@/lib/config";
import { useCatalogue } from "./catalogue-provider";
import { PieceImage } from "./piece-image";

const step =
  "size-11 rounded-full border border-ink/25 text-[1.2rem] leading-none hover:border-ink disabled:opacity-35 disabled:hover:border-ink/25";

export function BagView() {
  const bag = useBag();
  const pieces = useCatalogue();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string>();

  const lines = Object.entries(bag).map(([variantId, quantity]) => {
    const piece = pieces.find((p) => p.variants.some((v) => v.id === variantId));
    const variant = piece?.variants.find((v) => v.id === variantId);
    return { variantId, quantity, piece, variant };
  });

  if (!lines.length) {
    return (
      <>
        <p className="mt-4 text-[1.15rem]">Your bag is empty.</p>
        <Link
          href="/#pieces"
          className="pill mt-8 bg-cobalt text-white hover:bg-cobalt-deep"
        >
          Shop all pieces
        </Link>
      </>
    );
  }

  const subtotal = lines.reduce(
    (sum, { variant, quantity }) => sum + (variant?.price_cents ?? 0) * quantity,
    0,
  );
  const blocked = lines.some(
    ({ variant, quantity }) => !variant || variant.stock < quantity,
  );

  async function checkout() {
    setBusy(true);
    setError(undefined);
    try {
      const response = await fetch("/api/checkout", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          items: lines.map(({ variantId, quantity }) => ({ variantId, quantity })),
        }),
      });
      const result = await response.json();
      if (!response.ok) {
        setError(result.error);
        setBusy(false);
        return;
      }
      window.location.assign(result.url);
    } catch {
      setError("We couldn’t reach checkout. Check your connection and try again.");
      setBusy(false);
    }
  }

  return (
    <div className="mt-10 grid gap-12 lg:grid-cols-[1fr_22rem] lg:gap-20">
      <ul className="divide-y divide-ink/15 border-y border-ink/15">
        {lines.map(({ variantId, quantity, piece, variant }) => (
          <li key={variantId} className="flex gap-4 py-5 sm:gap-6">
            {piece && variant ? (
              <>
                <Link href={`/piece/${piece.slug}`} className="w-24 shrink-0 sm:w-32">
                  <PieceImage piece={piece} />
                </Link>
                <div className="flex min-w-0 flex-1 flex-col">
                  <div className="flex flex-wrap justify-between gap-x-4">
                    <Link
                      href={`/piece/${piece.slug}`}
                      className="text-[1.15rem] underline-offset-4 hover:underline"
                    >
                      {piece.name}
                    </Link>
                    <span>{formatPrice(variant.price_cents * quantity)}</span>
                  </div>
                  {piece.variants.length > 1 && (
                    <p className="text-muted">{variant.label}</p>
                  )}
                  {variant.stock < quantity && (
                    <p className="text-vermilion">
                      {variant.stock === 0
                        ? "Sold out. Remove it to continue."
                        : `Only ${variant.stock} left. Lower the quantity to continue.`}
                    </p>
                  )}
                  <div className="mt-auto flex items-center gap-3 pt-3">
                    <button
                      type="button"
                      className={step}
                      aria-label={`One less ${piece.name}`}
                      disabled={quantity === 1}
                      onClick={() => setQuantity(variantId, quantity - 1)}
                    >
                      −
                    </button>
                    <span className="min-w-5 text-center" aria-label="Quantity">
                      {quantity}
                    </span>
                    <button
                      type="button"
                      className={step}
                      aria-label={`One more ${piece.name}`}
                      disabled={quantity >= variant.stock}
                      onClick={() => setQuantity(variantId, quantity + 1)}
                    >
                      +
                    </button>
                    <Remove name={piece.name} variantId={variantId} />
                  </div>
                </div>
              </>
            ) : (
              <>
                <p className="flex-1 text-vermilion">
                  This piece is no longer available. Remove it to continue.
                </p>
                <Remove name="this piece" variantId={variantId} />
              </>
            )}
          </li>
        ))}
      </ul>

      <section aria-label="Summary">
        <dl className="grid grid-cols-[1fr_auto] gap-y-2 [&>dd]:text-right">
          <dt>Pieces</dt>
          <dd>{formatPrice(subtotal)}</dd>
          <dt>Shipping</dt>
          <dd>{formatPrice(SHIPPING_CENTS)}</dd>
          <dt className="mt-3 border-t border-ink/15 pt-4 text-[1.35rem]">Total</dt>
          <dd className="mt-3 border-t border-ink/15 pt-4 text-[1.35rem]">
            {formatPrice(subtotal + SHIPPING_CENTS)}
          </dd>
        </dl>
        <button
          type="button"
          disabled={busy || blocked}
          onClick={checkout}
          className="pill mt-6 w-full bg-cobalt text-white hover:bg-cobalt-deep disabled:bg-peri-light disabled:text-muted"
        >
          {busy ? "Opening checkout…" : "Check out"}
        </button>
        <p role="alert" className="mt-3 text-vermilion">
          {error}
        </p>
      </section>
    </div>
  );
}

function Remove({ name, variantId }: { name: string; variantId: string }) {
  return (
    <button
      type="button"
      aria-label={`Remove ${name}`}
      onClick={() => setQuantity(variantId, 0)}
      className="ml-auto self-center py-2 text-muted underline underline-offset-4 hover:text-ink"
    >
      Remove
    </button>
  );
}
