"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { fetchCatalogue, type Piece } from "@/lib/catalogue";

const Context = createContext<Piece[]>([]);
export const useCatalogue = () => useContext(Context);

/**
 * Pages ship with the catalogue as it was at build time, then ask the database
 * once for current prices and stock, so edits show up without a new deploy.
 */
export function CatalogueProvider({
  initial,
  children,
}: {
  initial: Piece[];
  children: React.ReactNode;
}) {
  const [pieces, setPieces] = useState(initial);

  useEffect(() => {
    let current = true;
    fetchCatalogue().then(
      (latest) => current && setPieces(latest),
      () => {}, // Offline or paused database: the built-in copy still works.
    );
    return () => {
      current = false;
    };
  }, []);

  return <Context value={pieces}>{children}</Context>;
}
