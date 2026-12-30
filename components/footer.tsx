import Link from "next/link";
import { formatPrice, titleCase, TYPES } from "@/lib/catalogue";
import { SHIPPING_AREA, SHIPPING_CENTS, SHOP_NAME } from "@/lib/config";

export function Footer() {
  return (
    <footer className="gutter mt-auto bg-peri pt-14 pb-10">
      <p className="text-[clamp(2.5rem,14.8vw,16rem)] leading-none font-extralight tracking-[-0.04em]">
        {SHOP_NAME}
      </p>
      <div className="mt-10 flex flex-wrap justify-between gap-x-12 gap-y-4">
        <nav aria-label="Footer" className="flex flex-wrap gap-x-6">
          {TYPES.map((type) => (
            <Link
              key={type}
              href={`/${type}`}
              className="py-2 underline-offset-4 hover:underline"
            >
              {titleCase(type)}
            </Link>
          ))}
        </nav>
        <p className="py-2">
          Shipping within {SHIPPING_AREA} is {formatPrice(SHIPPING_CENTS)} per
          order. Secure payment by Stripe.
        </p>
      </div>
    </footer>
  );
}
