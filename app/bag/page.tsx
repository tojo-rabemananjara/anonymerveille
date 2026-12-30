import type { Metadata } from "next";
import { BagView } from "@/components/bag-view";

export const metadata: Metadata = { title: "Your bag" };

export default function BagPage() {
  return (
    <section className="gutter py-10 pb-20 sm:py-16 sm:pb-28">
      <h1 className="text-[clamp(2.75rem,7vw,5.5rem)]">Your bag</h1>
      <BagView />
    </section>
  );
}
