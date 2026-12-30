"use client";

import { useSyncExternalStore } from "react";

/** The bag only remembers what and how many. Names and prices come from the catalogue. */
export type Bag = Record<string, number>;

const KEY = "bag";
const EMPTY: Bag = {};
const listeners = new Set<() => void>();
let cache: { raw: string | null; bag: Bag } = { raw: null, bag: EMPTY };

function read(): Bag {
  let raw: string | null = null;
  try {
    raw = localStorage.getItem(KEY);
  } catch {
    return cache.bag; // Storage is blocked: keep the bag for this visit only.
  }
  if (raw !== cache.raw) {
    let bag = EMPTY;
    try {
      bag = Object.fromEntries(
        Object.entries(JSON.parse(raw ?? "{}") as Bag).filter(
          ([, quantity]) => Number.isInteger(quantity) && quantity > 0,
        ),
      );
    } catch {}
    cache = { raw, bag };
  }
  return cache.bag;
}

function write(bag: Bag) {
  const raw = JSON.stringify(bag);
  try {
    localStorage.setItem(KEY, raw);
    cache = { raw, bag };
  } catch {
    cache = { raw: null, bag };
  }
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  window.addEventListener("storage", listener);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", listener);
  };
}

export const useBag = () => useSyncExternalStore(subscribe, read, () => EMPTY);

export function setQuantity(variantId: string, quantity: number) {
  const bag = { ...read() };
  if (quantity > 0) bag[variantId] = quantity;
  else delete bag[variantId];
  write(bag);
}

export const emptyBag = () => write(EMPTY);
