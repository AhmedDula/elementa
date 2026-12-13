import type { Metadata } from "next";
import PeriodicTable from "../_components/PeriodicTable";
import Reveal from "../_components/Reveal";
import { elements } from "../data/elements";

export const metadata: Metadata = {
  title: "All 118 elements",
  description:
    "The full periodic table with atomic mass, electron configuration, electronegativity, melting and boiling points, searchable and filterable by family.",
  alternates: { canonical: "/elements" },
  openGraph: {
    title: "All 118 elements — Elementa",
    description: "Search the periodic table by name, symbol or atomic number.",
    url: "/elements",
  },
};

export default function ElementsPage() {
  return (
    <section className="px-5 pb-24 pt-32">
      <div className="mx-auto max-w-7xl">
        <Reveal>
          <p className="text-[0.65rem] uppercase tracking-[0.3em] text-mint/70">The table</p>
          <h1 className="mt-5 font-display text-heading">Every element, in its place.</h1>
          <p className="mt-5 max-w-2xl text-body text-foreground/65">
            Search by name, symbol or atomic number, filter by family, then open
            an element for its measured properties and its shell model.
          </p>
        </Reveal>

        <div className="mt-12">
          <PeriodicTable elements={elements} />
        </div>
      </div>
    </section>
  );
}
