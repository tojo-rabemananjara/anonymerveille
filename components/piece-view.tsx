"use client";

import Link from "next/link";
import { useState } from "react";
import { setQuantity, useBag } from "@/lib/bag";
import { formatPrice, priceLabel, type Piece } from "@/lib/catalogue";
import { formatShipping } from "@/lib/shipping";
import { useCatalogue } from "./catalogue-provider";
import { PieceImage } from "./piece-image";

export function PieceView({ initial }: { initial: Piece }) {
  const piece = useCatalogue().find((p) => p.id === initial.id);
  return piece ? (
    <Details piece={piece} />
  ) : (
    <Details piece={initial} withdrawn />
  );
}

function Details({ piece, withdrawn }: { piece: Piece; withdrawn?: boolean }) {
  const bag = useBag();
  const [choice, setChoice] = useState<string>();
  const [justAdded, setJustAdded] = useState<string>();

  const hasOptions = piece.variants.length > 1;
  const selected = hasOptions
    ? piece.variants.find((variant) => variant.id === choice)
    : piece.variants[0];
  const inBag = selected ? (bag[selected.id] ?? 0) : 0;
  const soldOut =
    withdrawn || piece.variants.every((variant) => variant.stock === 0);
  const noneLeft = !!selected && inBag >= selected.stock;

  const label = withdrawn
    ? "No longer available"
    : soldOut || selected?.stock === 0
      ? "Sold out"
      : !selected
        ? `Choose a ${optionWord(piece)}`
        : noneLeft
          ? "All we have is in your bag"
          : "Add to bag";

  return (
    <div className="md:grid md:grid-cols-[55fr_45fr]">
      <PieceImage
        piece={piece}
        eager
        className="aspect-square md:aspect-auto md:h-[min(100svh,56rem)] md:min-h-[36rem]"
      />
      <div className="gutter flex flex-col justify-center py-10 md:py-14">
        <div className="max-w-[30rem]">
          <h1 className="text-[clamp(2.4rem,5vw,4.25rem)]">{piece.name}</h1>
          <p className="mt-3 text-[1.35rem]">
            {selected ? formatPrice(selected.price_cents) : priceLabel(piece)}
          </p>
          <p className="mt-6 text-[1.1rem]">{piece.description}</p>

          {hasOptions && (
            <fieldset className="mt-8">
              <legend className="mb-3 capitalize">{optionWord(piece)}</legend>
              <div className="flex flex-wrap gap-2">
                {piece.variants.map((variant) => (
                  <label
                    key={variant.id}
                    className="pill border border-ink/30 px-5! has-checked:border-cobalt has-checked:bg-cobalt has-checked:text-white has-disabled:border-ink/15 has-disabled:text-muted has-disabled:line-through has-focus-visible:outline-2 has-focus-visible:outline-offset-3 has-enabled:cursor-pointer"
                  >
                    <input
                      type="radio"
                      name="variant"
                      className="sr-only"
                      disabled={soldOut || variant.stock === 0}
                      checked={variant.id === choice}
                      onChange={() => setChoice(variant.id)}
                    />
                    {variant.label.replace(/^size /i, "")}
                    {variant.stock === 0 && (
                      <span className="sr-only"> (sold out)</span>
                    )}
                  </label>
                ))}
              </div>
            </fieldset>
          )}

          <button
            type="button"
            disabled={soldOut || !selected || noneLeft}
            onClick={() => {
              if (!selected) return;
              setQuantity(selected.id, inBag + 1);
              setJustAdded(selected.id);
            }}
            className="pill mt-8 w-full bg-cobalt text-white hover:bg-cobalt-deep disabled:bg-peri-light disabled:text-muted"
          >
            {label}
          </button>
          <p role="status" className="mt-3 min-h-6">
            {justAdded && justAdded === selected?.id && inBag > 0 && (
              <>
                Added.{" "}
                <Link href="/bag" className="underline underline-offset-4">
                  View your bag
                </Link>
              </>
            )}
          </p>

          <dl className="mt-6 grid grid-cols-[auto_1fr] gap-x-8 gap-y-2 border-t border-ink/15 pt-6">
            {[
              ["Material", piece.material],
              ["Size", piece.dimensions],
              ["Shipping", formatShipping()],
            ].map(
              ([term, detail]) =>
                detail && (
                  <div key={term} className="contents">
                    <dt className="text-muted">{term}</dt>
                    <dd>{detail}</dd>
                  </div>
                ),
            )}
          </dl>
        </div>
      </div>
    </div>
  );
}

const optionWord = (piece: Piece) =>
  piece.type === "necklaces" ? "length" : "size";
