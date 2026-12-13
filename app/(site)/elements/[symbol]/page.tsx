import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import AtomScene from "../../_components/AtomScene";
import Reveal from "../../_components/Reveal";
import { elements, elementsBySlug, categoryLabels, massLabel, massSentence } from "../../data/elements";
import { CATEGORY_COLORS, colorFor, formatDensity, formatNumber } from "@/lib/table/palette";

type Params = { symbol: string };

export function generateStaticParams(): Params[] {
  return elements.map((element) => ({ symbol: element.symbol.toLowerCase() }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { symbol } = await params;
  const element = elementsBySlug.get(symbol.toLowerCase());

  if (!element) return { title: "Element not found" };

  const description = `${element.name} (${element.symbol}) is element ${element.number}, a ${
    categoryLabels[element.category]
  } in group ${element.group}, period ${element.period}. Atomic mass ${massLabel(element)}, electron configuration ${
    element.configuration || "unknown"
  }.`;

  return {
    title: `${element.name} (${element.symbol})`,
    description,
    alternates: { canonical: `/elements/${symbol.toLowerCase()}` },
    openGraph: {
      title: `${element.name} (${element.symbol}) — Elementa`,
      description,
      url: `/elements/${symbol.toLowerCase()}`,
    },
    twitter: { card: "summary", title: `${element.name} (${element.symbol})`, description },
  };
}

const Property = ({ label, value }: { label: string; value: string }) => (
  <div className="border-t border-white/10 py-4">
    <dt className="text-[0.62rem] uppercase tracking-[0.18em] text-foreground/40">{label}</dt>
    <dd className="mt-1.5 text-caption text-foreground/85">{value}</dd>
  </div>
);

export default async function ElementPage({ params }: { params: Promise<Params> }) {
  const { symbol } = await params;
  const element = elementsBySlug.get(symbol.toLowerCase());

  if (!element) notFound();

  const color = colorFor(element.category);
  const index = elements.findIndex((item) => item.symbol === element.symbol);
  const previous = elements[(index - 1 + elements.length) % elements.length];
  const next = elements[(index + 1) % elements.length];
  const family = elements.filter(
    (item) => item.category === element.category && item.symbol !== element.symbol
  );

  // Missing measurements stay missing: the dataset has no atomic radius for 47
  // elements and no electron affinity for 33. The page says so rather than
  // printing a zero, and counts what it could report.
  const properties: { label: string; value: string; reported: boolean }[] = [
    {
      label: "Atomic mass",
      value: massLabel(element),
      reported: element.atomicMass !== null || element.massNumber !== null,
    },
    {
      label: "Density",
      value: element.density !== null ? `${formatDensity(element.density)} g/cm³` : "—",
      reported: element.density !== null,
    },
    {
      label: "Melting point",
      value: element.melt !== null ? `${formatNumber(element.melt, 1)} K` : "—",
      reported: element.melt !== null,
    },
    {
      label: "Boiling point",
      value: element.boil !== null ? `${formatNumber(element.boil, 1)} K` : "—",
      reported: element.boil !== null,
    },
    {
      label: "Electronegativity",
      value: element.electronegativity !== null ? `${formatNumber(element.electronegativity, 2)} (Pauling)` : "—",
      reported: element.electronegativity !== null,
    },
    {
      label: "Atomic radius",
      value: element.atomicRadius !== null ? `${formatNumber(element.atomicRadius, 0)} pm` : "—",
      reported: element.atomicRadius !== null,
    },
    {
      label: "Ionization energy",
      value: element.ionizationEnergy !== null ? `${formatNumber(element.ionizationEnergy, 1)} kJ/mol` : "—",
      reported: element.ionizationEnergy !== null,
    },
    {
      label: "Electron affinity",
      value: element.electronAffinity !== null ? `${formatNumber(element.electronAffinity, 1)} kJ/mol` : "—",
      reported: element.electronAffinity !== null,
    },
    {
      label: "Oxidation states",
      value: element.oxidationStates || "—",
      reported: Boolean(element.oxidationStates),
    },
    { label: "Bonding", value: element.bondingType ?? "—", reported: element.bondingType !== null },
  ];

  const reportedProperties = properties.filter((property) => property.reported).length;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ChemicalSubstance",
    name: element.name,
    symbol: element.symbol,
    description: `${element.name} is element ${element.number}, a ${categoryLabels[element.category]}.`,
    url: `/elements/${element.symbol.toLowerCase()}`,
    identifier: `CAS-${element.number}`,
  };

  return (
    <article>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <section className="relative overflow-hidden px-5 pb-14 pt-28 md:flex md:min-h-[85svh] md:items-center md:pb-0">
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background: `radial-gradient(circle at 65% 45%, ${color}22, transparent 60%)`,
          }}
        />

        <div className="relative mx-auto w-full max-w-7xl md:pr-[46%]">
          <Link
            href="/elements"
            className="text-[0.65rem] uppercase tracking-[0.25em] text-foreground/50 transition-colors hover:text-mint"
          >
            ← All elements
          </Link>

          <div className="mt-8 flex flex-wrap items-end gap-x-8 gap-y-4">
            <p className="font-display text-[clamp(4rem,10vw,9rem)] leading-none" style={{ color }}>
              {element.symbol}
            </p>
            <div>
              <h1 className="font-display text-heading">{element.name}</h1>
              <p className="mt-2 text-caption uppercase tracking-[0.2em] text-foreground/50">
                {element.number} · {categoryLabels[element.category]} · period {element.period} · group{" "}
                {element.group}
              </p>
            </div>
          </div>

          <p className="mt-8 max-w-2xl text-body text-foreground/70">
            {element.name} is a {categoryLabels[element.category].toLowerCase()} with{" "}
            {massSentence(element)} and the electron configuration{" "}
            <span className="text-foreground/90">{element.configuration || "—"}</span>. It is a{" "}
            {element.phase ?? "—"} at room temperature
            {element.yearDiscovered && element.yearDiscovered !== "Ancient"
              ? `, and was first isolated in ${element.yearDiscovered}`
              : ", and has been known since antiquity"}
            .
          </p>
        </div>

        {/* Same rule as the home hero: the shell model gets its own space instead
            of orbiting through the text. */}
        <div className="relative mx-auto mt-10 aspect-square w-full max-w-[min(78vw,26rem)] md:absolute md:inset-y-0 md:right-0 md:mt-0 md:aspect-auto md:h-full md:w-[44%] md:max-w-none">
          <AtomScene element={element} className="h-full w-full" />
        </div>
      </section>

      <section className="px-5 py-20">
        <div className="mx-auto grid max-w-7xl gap-12 md:grid-cols-[1.1fr_1fr]">
          <Reveal>
            <h2 className="text-[0.65rem] uppercase tracking-[0.3em] text-mint/70">Measured properties</h2>
            <dl className="mt-6 grid grid-cols-1 gap-x-10 sm:grid-cols-2">
              {properties.map((property) => (
                <Property key={property.label} label={property.label} value={property.value} />
              ))}
            </dl>

            <p className="mt-5 text-caption text-foreground/45">
              {reportedProperties} of {properties.length} listed properties are reported for{" "}
              {element.name}. A dash means the dataset holds no measured value, not zero.
            </p>
          </Reveal>

          <Reveal delay={0.08}>
            <h2 className="text-[0.65rem] uppercase tracking-[0.3em] text-mint/70">Shell model</h2>
            <p className="mt-5 text-caption text-foreground/60">
              Electrons per shell, from the dataset. The model is a Bohr diagram in
              three dimensions: shells are rings, electrons are spread evenly
              around them, and it is not a picture of where an electron actually is.
            </p>

            <ul className="mt-6 space-y-3">
              {element.shells.map((count, shellIndex) => (
                <li key={shellIndex} className="flex items-center gap-4">
                  <span className="w-16 text-[0.62rem] uppercase tracking-[0.16em] text-foreground/40">
                    Shell {shellIndex + 1}
                  </span>
                  <span className="h-1.5 flex-1 overflow-hidden rounded-full bg-white/10">
                    <span
                      className="block h-full rounded-full"
                      style={{
                        width: `${Math.min((count / 32) * 100, 100)}%`,
                        backgroundColor: color,
                      }}
                    />
                  </span>
                  <span className="w-8 text-right text-caption text-foreground/70">{count}</span>
                </li>
              ))}
            </ul>

            <p className="mt-6 text-caption text-foreground/50">
              Configuration: <span className="text-foreground/80">{element.configuration || "—"}</span>
            </p>
          </Reveal>
        </div>
      </section>

      {family.length > 0 && (
        <section className="border-y border-white/10 px-5 py-20">
          <div className="mx-auto max-w-7xl">
            <Reveal>
              <h2 className="text-[0.65rem] uppercase tracking-[0.3em] text-mint/70">
                The rest of the {categoryLabels[element.category].toLowerCase()}s
              </h2>
            </Reveal>

            <div className="mt-8 flex flex-wrap gap-2">
              {family.map((item) => (
                <Link
                  key={item.symbol}
                  href={`/elements/${item.symbol.toLowerCase()}`}
                  className="rounded-lg border px-3 py-2 text-caption transition-colors hover:bg-white/5"
                  style={{ borderColor: `${CATEGORY_COLORS[item.category].hex}44`, color: "#eaf1ff" }}
                >
                  <span style={{ color: CATEGORY_COLORS[item.category].hex }}>{item.symbol}</span>{" "}
                  {item.name}
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="px-5 py-16">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-6">
          <Link
            href={`/elements/${previous.symbol.toLowerCase()}`}
            className="text-caption text-foreground/60 transition-colors hover:text-mint"
          >
            ← {previous.number}. {previous.name}
          </Link>
          <Link
            href={`/elements/${next.symbol.toLowerCase()}`}
            className="text-caption text-foreground/60 transition-colors hover:text-mint"
          >
            {next.number}. {next.name} →
          </Link>
        </div>
      </section>
    </article>
  );
}
