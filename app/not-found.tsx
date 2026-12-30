import Link from "next/link";

export default function NotFound() {
  return (
    <section className="gutter py-16 pb-24 sm:py-28">
      <h1 className="text-[clamp(2.75rem,7vw,5.5rem)]">Page not found</h1>
      <p className="mt-5 text-[1.15rem]">
        The piece may have sold or the link may have changed.
      </p>
      <Link
        href="/#pieces"
        className="pill mt-8 bg-cobalt text-white hover:bg-cobalt-deep"
      >
        Shop all pieces
      </Link>
    </section>
  );
}
