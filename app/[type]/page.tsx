import type { Metadata } from "next";
import { PieceGrid } from "@/components/piece-grid";
import { titleCase, TYPES, type PieceType } from "@/lib/catalogue";

export const dynamicParams = false;
export const generateStaticParams = () => TYPES.map((type) => ({ type }));

export async function generateMetadata({
  params,
}: PageProps<"/[type]">): Promise<Metadata> {
  return { title: titleCase((await params).type as PieceType) };
}

export default async function TypePage({ params }: PageProps<"/[type]">) {
  const type = (await params).type as PieceType;
  return (
    <section className="gutter py-10 sm:py-16">
      <h1 className="mb-8 text-[clamp(2.75rem,7vw,5.5rem)] sm:mb-12">
        {titleCase(type)}
      </h1>
      <PieceGrid type={type} />
    </section>
  );
}
