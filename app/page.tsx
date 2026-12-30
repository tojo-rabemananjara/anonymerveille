import { PieceGrid } from "@/components/piece-grid";

export default function Home() {
  return (
    <>
      <section className="relative isolate overflow-hidden bg-cobalt text-white lg:flex lg:aspect-[2.2/1] lg:items-end">
        <picture>
          <source media="(min-width: 640px)" srcSet="/hero-wide.webp" />
          <img
            src="/hero-tall.webp"
            alt="Gold rings, hoops and a chain laid out with a string of pearls"
            fetchPriority="high"
            className="aspect-[4/5] w-full object-cover object-bottom sm:aspect-video lg:absolute lg:inset-0 lg:-z-10 lg:aspect-auto lg:h-full lg:object-center"
          />
        </picture>
        <div className="gutter pt-6 pb-10 lg:pt-0 lg:pb-[4vw]">
          <h1 className="text-[clamp(2.9rem,7vw,4.5rem)] lg:max-w-[8ch] lg:text-[6.2vw]">
            Small marvels for every day
          </h1>
          <a
            href="#pieces"
            className="pill mt-6 bg-white text-ink hover:bg-peri lg:mt-[2.2vw]"
          >
            Shop all pieces
          </a>
        </div>
      </section>
      <section id="pieces" className="gutter scroll-mt-4 py-12 sm:py-20">
        <h2 className="mb-8 text-[clamp(2rem,4vw,3.25rem)] sm:mb-10">
          All pieces
        </h2>
        <PieceGrid />
      </section>
    </>
  );
}
