import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PieceGrid } from "@/components/piece-grid";
import { PieceView } from "@/components/piece-view";
import { fetchCatalogue } from "@/lib/catalogue";

export const dynamicParams = false;

export async function generateStaticParams() {
  return (await fetchCatalogue()).map(({ slug }) => ({ slug }));
}

async function findPiece(params: Promise<{ slug: string }>) {
  const { slug } = await params;
  const piece = (await fetchCatalogue()).find((p) => p.slug === slug);
  return piece ?? notFound();
}

export async function generateMetadata({
  params,
}: PageProps<"/piece/[slug]">): Promise<Metadata> {
  const { name, description } = await findPiece(params);
  return { title: name, description };
}

export default async function PiecePage({ params }: PageProps<"/piece/[slug]">) {
  const piece = await findPiece(params);
  return (
    <>
      <PieceView initial={piece} />
      <section className="gutter py-14 sm:py-20">
        <h2 className="mb-8 text-[clamp(1.8rem,3.5vw,2.75rem)]">
          More {piece.type}
        </h2>
        <PieceGrid type={piece.type} except={piece.slug} />
      </section>
    </>
  );
}
