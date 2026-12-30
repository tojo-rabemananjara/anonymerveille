"use client";

import Link from "next/link";
import { useBag } from "@/lib/bag";
import { titleCase, TYPES } from "@/lib/catalogue";
import { SHOP_NAME } from "@/lib/config";
import { useCatalogue } from "./catalogue-provider";

const link = "py-2 underline-offset-8 decoration-1 hover:underline";

export function Header() {
  const count = Object.values(useBag()).reduce((sum, n) => sum + n, 0);
  const hasSamples = useCatalogue().some((piece) => piece.is_sample);

  return (
    <>
      {hasSamples && (
        <p className="gutter bg-ink py-1.5 text-center text-[0.85rem] text-white">
          Preview: sample pieces, not for sale yet.
        </p>
      )}
      <header className="gutter relative z-10 flex flex-wrap items-center justify-between gap-x-8 bg-cobalt py-3 text-white sm:py-4">
        <Link
          href="/"
          className="py-1 text-[1.6rem] font-light tracking-[-0.02em] sm:text-[1.9rem]"
        >
          {SHOP_NAME}
        </Link>
        <Link href="/bag" className={`${link} sm:order-last`}>
          Bag{count > 0 && ` (${count})`}
        </Link>
        <nav
          aria-label="Pieces"
          className="flex w-full justify-between gap-x-6 sm:ml-auto sm:w-auto"
        >
          {TYPES.map((type) => (
            <Link key={type} href={`/${type}`} className={link}>
              {titleCase(type)}
            </Link>
          ))}
        </nav>
      </header>
    </>
  );
}
