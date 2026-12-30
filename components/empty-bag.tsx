"use client";

import { useEffect } from "react";
import { emptyBag } from "@/lib/bag";

/** Rendered on the thank-you page, which Stripe only opens after payment. */
export function EmptyBag() {
  useEffect(emptyBag, []);
  return null;
}
