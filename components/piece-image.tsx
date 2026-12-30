import type { Piece, PieceType } from "@/lib/catalogue";

/** The piece's photo, or a drawn tile until it has one. */
export function PieceImage({
  piece,
  className = "aspect-[4/5]",
  eager = false,
}: {
  piece: Piece;
  className?: string;
  eager?: boolean;
}) {
  if (!piece.image_url) {
    const { tile, drawing } = PLACEHOLDERS[piece.type];
    return (
      <div
        role="img"
        aria-label={`${piece.name}, photo coming soon`}
        className={`grid w-full place-items-center ${tile} ${className}`}
      >
        <svg
          viewBox="0 0 100 100"
          className="w-1/2 max-w-64"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
        >
          {drawing}
        </svg>
      </div>
    );
  }
  return (
    // Photos can come from any address, so this is a plain img.
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={piece.image_url}
      alt={piece.image_alt || piece.name}
      width={960}
      height={1200}
      loading={eager ? "eager" : "lazy"}
      className={`w-full bg-peri object-cover ${className}`}
    />
  );
}

const PLACEHOLDERS: Record<
  PieceType,
  { tile: string; drawing: React.ReactNode }
> = {
  rings: {
    tile: "bg-peri text-ink",
    drawing: (
      <>
        <circle cx="50" cy="62" r="29" />
        <circle cx="50" cy="62" r="25" />
        <path d="M38 14h24l8 9-20 14-20-14zM30 23h40M42 23l8 14 8-14" />
      </>
    ),
  },
  earrings: {
    tile: "bg-cobalt text-white",
    drawing: (
      <>
        <path d="M27 38V24c0-9 12-9 12 0M73 38V24c0-9-12-9-12 0" />
        <path d="M27 38c9 16 14 23 14 31a14 14 0 0 1-28 0c0-8 5-15 14-31zM73 38c9 16 14 23 14 31a14 14 0 0 1-28 0c0-8 5-15 14-31z" />
      </>
    ),
  },
  necklaces: {
    tile: "bg-vermilion text-white",
    drawing: (
      <>
        <path d="M12 12c2 34 18 56 38 60 20-4 36-26 38-60" />
        <circle cx="50" cy="83" r="10" />
        <circle cx="50" cy="83" r="3" />
      </>
    ),
  },
  bracelets: {
    tile: "bg-peri-light text-cobalt",
    drawing: (
      <>
        <path d="M38 80C2 70 4 22 50 22s48 48 12 58" />
        <circle cx="42" cy="81" r="5" />
        <circle cx="58" cy="81" r="5" />
      </>
    ),
  },
};
