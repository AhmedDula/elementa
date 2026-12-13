import type { Metadata } from "next";
import Reveal from "../_components/Reveal";
import TrendChart from "./_components/TrendChart";
import { elements } from "../data/elements";

export const metadata: Metadata = {
  title: "Periodic trends",
  description:
    "Atomic radius, electronegativity, ionization energy and melting point plotted across all 118 elements, and the periodic law they describe.",
  alternates: { canonical: "/trends" },
  openGraph: {
    title: "Periodic trends — Elementa",
    description: "Four properties plotted across all 118 elements.",
    url: "/trends",
  },
};

export default function TrendsPage() {
  return (
    <section className="px-5 pb-24 pt-32">
      <div className="mx-auto max-w-7xl">
        <Reveal>
          <p className="text-[0.65rem] uppercase tracking-[0.3em] text-mint/70">The periodic law</p>
          <h1 className="mt-5 max-w-3xl font-display text-heading">
            Properties do not change at random. They repeat.
          </h1>
          <p className="mt-5 max-w-2xl text-body text-foreground/65">
            Put every element in order of atomic number and measure one property
            at a time. The pattern that appears is the reason the table has rows
            and columns at all.
          </p>
        </Reveal>

        <div className="mt-12">
          <TrendChart elements={elements} />
        </div>
      </div>
    </section>
  );
}
