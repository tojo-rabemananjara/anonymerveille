import type { Metadata } from "next";
import Link from "next/link";
import { EmptyBag } from "@/components/empty-bag";

export const metadata: Metadata = {
  title: "Thank you",
  robots: { index: false },
};

export default function ThankYouPage() {
  return (
    <section className="gutter py-16 pb-24 sm:py-28">
      <EmptyBag />
      <h1 className="text-[clamp(2.75rem,7vw,5.5rem)]">Thank you</h1>
      <p className="mt-5 max-w-[34rem] text-[1.15rem]">
        Your payment went through and we have your order. We’ll pack it with care
        and send it to the address you gave at checkout.
      </p>
      <Link
        href="/"
        className="pill mt-8 bg-cobalt text-white hover:bg-cobalt-deep"
      >
        Back to the shop
      </Link>
    </section>
  );
}
