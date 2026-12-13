import Link from "next/link";
import { elements } from "../data/elements";

export default function SiteFooter() {
  const highlights = ["H", "C", "Fe", "Au", "U", "Og"]
    .map((symbol) => elements.find((element) => element.symbol === symbol))
    .filter(Boolean);

  return (
    <footer className="border-t border-white/10 px-5 py-14">
      <div className="mx-auto flex max-w-7xl flex-col gap-10 md:flex-row md:justify-between">
        <div className="max-w-sm">
          <p className="font-display text-2xl text-mint">Elementa</p>
          <p className="mt-3 text-caption text-foreground/60">
            All 118 elements, their measured properties, a 3D shell model on every
            page, and the periodic trends that explain them.
          </p>
        </div>

        <div>
          <p className="text-[0.65rem] uppercase tracking-[0.2em] text-foreground/40">Jump to</p>
          <ul className="mt-3 grid grid-cols-2 gap-x-8 gap-y-2 text-caption text-foreground/70">
            {highlights.map((element) => (
              <li key={element!.symbol}>
                <Link
                  className="transition-colors hover:text-mint"
                  href={`/elements/${element!.symbol.toLowerCase()}`}
                >
                  {element!.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="text-[0.65rem] uppercase tracking-[0.2em] text-foreground/40">Colophon</p>
          <ul className="mt-3 space-y-2 text-caption text-foreground/60">
            <li>Next.js App Router, TypeScript</li>
            <li>Three.js shells, GSAP motion</li>
            <li>Element data from andrejewski/periodic-table (ISC)</li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
