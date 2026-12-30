"use client";

import Link from "next/link";
import { isSoldOut, priceLabel, type PieceType } from "@/lib/catalogue";
import { useCatalogue } from "./catalogue-provider";
import { PieceImage } from "./piece-image";

export function PieceGrid({
  type,
  except,
}: {
  type?: PieceType;
  except?: string;
}) {
  const pieces = useCatalogue().filter(
    (piece) => (!type || piece.type === type) && piece.slug !== except,
  );
  if (!pieces.length) {
    return <p className="text-muted">Nothing here yet. New pieces are coming.</p>;
  }
  return (
    <ul className="grid grid-cols-2 gap-x-3 gap-y-8 sm:gap-x-5 lg:grid-cols-3 lg:gap-y-12">
      {pieces.map((piece) => (
        <li key={piece.id}>
          <Link href={`/piece/${piece.slug}`} className="group block">
            <PieceImage piece={piece} />
            <span className="mt-3 flex flex-wrap items-baseline justify-between gap-x-4">
              <span className="text-[1.15rem] underline-offset-4 group-hover:underline">
                {piece.name}
              </span>
              <span className="text-muted">
                {isSoldOut(piece) ? "Sold out" : priceLabel(piece)}
              </span>
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
