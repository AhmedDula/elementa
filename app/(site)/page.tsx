import Link from "next/link";
import AtomScene from "./_components/AtomScene";
import PeriodicTable from "./_components/PeriodicTable";
import Reveal from "./_components/Reveal";
import { elements, elementsBySymbol, familyCount, pageCount } from "./data/elements";

export default function Home() {
  const hero = elementsBySymbol.get("Au") ?? elements[0];
  const featured = ["H", "C", "O", "Fe", "Au", "U"]
    .map((symbol) => elementsBySymbol.get(symbol))
    .filter(Boolean);

  return (
    <>
      <section className="relative overflow-hidden px-5 pb-14 pt-28 md:flex md:min-h-[100svh] md:items-center md:pb-0">
        <div className="grid-backdrop pointer-events-none absolute inset-0" />

        <div className="relative mx-auto w-full max-w-7xl md:pr-[47%]">
          <p className="text-[0.65rem] uppercase tracking-[0.35em] text-mint/80">
            118 elements, measured
          </p>

          <h1 className="mt-6 max-w-3xl font-display text-hero">
            The periodic table,
            <span className="block text-mint">in motion.</span>
          </h1>

          <p className="mt-7 max-w-xl text-body text-foreground/70">
            Every element with its real numbers, a shell model you can turn in
            the browser, and the trends that run across the rows and down the
            columns.
          </p>

          <div className="mt-9 flex flex-wrap gap-3">
            <Link
              href="/elements"
              className="rounded-full bg-mint px-6 py-3 text-caption font-medium uppercase tracking-[0.18em] text-background transition-transform hover:-translate-y-0.5"
            >
              Open the table
            </Link>
            <Link
              href="/trends"
              className="rounded-full border border-white/20 px-6 py-3 text-caption uppercase tracking-[0.18em] text-foreground/80 transition-colors hover:border-mint/60 hover:text-mint"
            >
              See the trends
            </Link>
          </div>

          <dl className="mt-14 grid max-w-lg grid-cols-3 gap-6 border-t border-white/10 pt-6">
            <div>
              <dt className="text-[0.6rem] uppercase tracking-[0.18em] text-foreground/40">Elements</dt>
              <dd className="mt-1 font-display text-2xl text-foreground">{elements.length}</dd>
            </div>
            <div>
              <dt className="text-[0.6rem] uppercase tracking-[0.18em] text-foreground/40">Families</dt>
              <dd className="mt-1 font-display text-2xl text-foreground">{familyCount}</dd>
            </div>
            <div>
              <dt className="text-[0.6rem] uppercase tracking-[0.18em] text-foreground/40">Pages</dt>
              <dd className="mt-1 font-display text-2xl text-foreground">{pageCount}</dd>
            </div>
          </dl>
        </div>

        {/* The atom keeps its own column on wide screens and its own row on
            phones, so no electron ever travels across the copy. */}
        <div className="relative mx-auto mt-10 aspect-square w-full max-w-[min(76vw,28rem)] md:absolute md:inset-y-0 md:right-0 md:mt-0 md:aspect-auto md:h-full md:w-[45%] md:max-w-none">
          <AtomScene element={hero} scrollLinked className="h-full w-full" />
        </div>
      </section>

      <section id="table" className="px-5 py-20">
        <div className="mx-auto max-w-7xl">
          <Reveal className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-[0.65rem] uppercase tracking-[0.3em] text-mint/70">The table</p>
              <h2 className="mt-4 font-display text-heading">Search it, filter it, open anything.</h2>
            </div>
            <Link href="/elements" className="text-caption uppercase tracking-[0.2em] text-mint/80 hover:text-mint">
              Full page →
            </Link>
          </Reveal>

          <Reveal delay={0.08} className="mt-10">
            <PeriodicTable elements={elements} />
          </Reveal>
        </div>
      </section>

      <section id="how" className="border-y border-white/10 px-5 py-20">
        <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-3">
          <Reveal>
            <p className="text-[0.6rem] uppercase tracking-[0.2em] text-foreground/40">01 — Data</p>
            <h3 className="mt-3 font-display text-2xl">Numbers, not adjectives</h3>
            <p className="mt-3 text-caption leading-relaxed text-foreground/65">
              Mass, radius, electronegativity, ionization energy, melting and
              boiling points, oxidation states and electron configuration for
              every element, straight from the dataset.
            </p>
          </Reveal>

          <Reveal delay={0.06}>
            <p className="text-[0.6rem] uppercase tracking-[0.2em] text-foreground/40">02 — Shells</p>
            <h3 className="mt-3 font-display text-2xl">A model you can turn</h3>
            <p className="mt-3 text-caption leading-relaxed text-foreground/65">
              Each element page draws its shells and electron counts in 3D. It is
              the Bohr diagram with a third dimension, and the page says so
              rather than pretending it is a quantum orbital.
            </p>
          </Reveal>

          <Reveal delay={0.12}>
            <p className="text-[0.6rem] uppercase tracking-[0.2em] text-foreground/40">03 — Trends</p>
            <h3 className="mt-3 font-display text-2xl">The pattern behind it</h3>
            <p className="mt-3 text-caption leading-relaxed text-foreground/65">
              Plot a property across all 118 elements and the periodic law shows
              up: radius falling across a period, electronegativity climbing,
              noble gases sitting at the edge.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="px-5 py-20">
        <div className="mx-auto max-w-7xl">
          <Reveal>
            <p className="text-[0.65rem] uppercase tracking-[0.3em] text-mint/70">Start somewhere</p>
          </Reveal>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {featured.map((element, index) => (
              <Reveal key={element!.symbol} delay={index * 0.04}>
                <Link
                  href={`/elements/${element!.symbol.toLowerCase()}`}
                  className="group flex items-center justify-between rounded-2xl border border-white/10 bg-white/[0.02] px-5 py-6 transition-colors hover:border-mint/40"
                >
                  <div>
                    <p className="font-display text-3xl" style={{ color: "#8ef0c0" }}>
                      {element!.symbol}
                    </p>
                    <p className="mt-1 text-caption text-foreground/70">{element!.name}</p>
                  </div>
                  <div className="text-right text-[0.65rem] uppercase tracking-[0.15em] text-foreground/40">
                    <p>{element!.number}</p>
                    <p className="mt-1">{element!.phase}</p>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
