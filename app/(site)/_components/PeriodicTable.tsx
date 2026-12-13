"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { categories, type ChemicalElement } from "../data/elements";
import { CATEGORY_COLORS, colorFor } from "@/lib/table/palette";

export default function PeriodicTable({ elements }: { elements: ChemicalElement[] }) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<string | null>(null);

  const term = query.trim().toLowerCase();

  const isMatch = (element: ChemicalElement) => {
    const matchesTerm =
      !term ||
      element.name.toLowerCase().includes(term) ||
      element.symbol.toLowerCase() === term ||
      String(element.number) === term;
    const matchesCategory = !category || element.category === category;

    return matchesTerm && matchesCategory;
  };

  const matches = useMemo(() => elements.filter(isMatch).length, [elements, term, category]);

  return (
    <div>
      <div className="flex flex-wrap items-center gap-3">
        <label className="relative flex-1 sm:max-w-xs">
          <span className="sr-only">Search an element</span>
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search: gold, Fe, 79"
            className="w-full rounded-full border border-white/15 bg-white/[0.03] px-4 py-2 text-caption text-foreground placeholder:text-foreground/35 focus:border-mint/60 focus:outline-none"
          />
        </label>

        <p className="text-caption text-foreground/40">
          {matches} of {elements.length}
        </p>

        {category && (
          <button
            type="button"
            onClick={() => setCategory(null)}
            className="rounded-full border border-white/15 px-3 py-1 text-[0.65rem] uppercase tracking-[0.15em] text-foreground/60 hover:border-mint/50 hover:text-mint"
          >
            Clear filter
          </button>
        )}
      </div>

      <div
        className="mt-6 grid gap-[3px] sm:gap-1.5"
        style={{ gridTemplateColumns: "repeat(18, minmax(0, 1fr))" }}
      >
        {elements.map((element) => {
          const dimmed = !isMatch(element);
          const color = colorFor(element.category);

          return (
            <Link
              key={element.symbol}
              href={`/elements/${element.symbol.toLowerCase()}`}
              style={{
                gridColumn: element.xpos,
                gridRow: element.ypos,
                borderColor: `${color}55`,
                backgroundColor: dimmed ? "rgba(255,255,255,0.02)" : `${color}14`,
              }}
              className={`group relative flex aspect-square flex-col justify-between rounded-[3px] border p-1 transition-all sm:rounded-md sm:p-1.5 ${
                dimmed ? "opacity-25" : "hover:-translate-y-0.5 hover:bg-white/10"
              }`}
              aria-label={`${element.name}, element ${element.number}`}
            >
              <span className="text-[0.4rem] leading-none text-foreground/50 sm:text-[0.55rem]">
                {element.number}
              </span>
              <span
                className="text-[0.6rem] font-semibold leading-none sm:text-sm"
                style={{ color }}
              >
                {element.symbol}
              </span>
              <span className="hidden truncate text-[0.4rem] leading-none text-foreground/40 sm:block">
                {element.name}
              </span>
            </Link>
          );
        })}
      </div>

      <div className="mt-6 flex flex-wrap gap-2">
        {categories.map((item) => {
          const active = category === item.id;
          const color = CATEGORY_COLORS[item.id].hex;

          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setCategory(active ? null : item.id)}
              aria-pressed={active}
              className={`flex items-center gap-2 rounded-full border px-3 py-1.5 text-[0.62rem] uppercase tracking-[0.14em] transition-colors ${
                active ? "text-background" : "text-foreground/60 hover:text-foreground"
              }`}
              style={{
                borderColor: `${color}66`,
                backgroundColor: active ? color : "transparent",
              }}
            >
              <span
                className="h-1.5 w-1.5 rounded-full"
                style={{ backgroundColor: active ? "#05070c" : color }}
              />
              {item.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}
