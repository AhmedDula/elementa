"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import gsap from "gsap";
import Link from "next/link";
import { type ChemicalElement } from "../../data/elements";
import { colorFor, formatNumber } from "@/lib/table/palette";

type MetricId = "atomicRadius" | "electronegativity" | "ionizationEnergy" | "melt";

type Metric = { id: MetricId; label: string; unit: string; note: string };

const METRICS: Metric[] = [
  {
    id: "atomicRadius",
    label: "Atomic radius",
    unit: "pm",
    note: "Falls across a period as the nucleus pulls the same shells closer, and rises down a group as new shells are added.",
  },
  {
    id: "electronegativity",
    label: "Electronegativity",
    unit: "Pauling",
    note: "Climbs towards fluorine: the small atoms on the right of the table hold electrons hardest.",
  },
  {
    id: "ionizationEnergy",
    label: "Ionization energy",
    unit: "kJ/mol",
    note: "The energy needed to remove an electron. Noble gases sit at the peaks, alkali metals in the troughs.",
  },
  {
    id: "melt",
    label: "Melting point",
    unit: "K",
    note: "Highest through the transition metals, lowest at the noble gases, with carbon's covalent network as the outlier.",
  },
];

const WIDTH = 1000;
const HEIGHT = 420;
const PADDING = { top: 24, right: 24, bottom: 36, left: 56 };

export default function TrendChart({ elements }: { elements: ChemicalElement[] }) {
  const [metricId, setMetricId] = useState<MetricId>("atomicRadius");
  const [hovered, setHovered] = useState<{ element: ChemicalElement; value: number } | null>(null);
  const svgRef = useRef<SVGSVGElement>(null);

  const metric = METRICS.find((item) => item.id === metricId) ?? METRICS[0];

  const points = useMemo(() => {
    const values = elements
      .map((element) => ({ element, value: element[metricId] }))
      .filter(
        (entry): entry is { element: ChemicalElement; value: number } =>
          typeof entry.value === "number"
      );

    const max = Math.max(...values.map((entry) => entry.value));
    const min = Math.min(...values.map((entry) => entry.value));
    const span = max - min || 1;
    const innerWidth = WIDTH - PADDING.left - PADDING.right;
    const innerHeight = HEIGHT - PADDING.top - PADDING.bottom;

    return values.map((entry) => ({
      ...entry,
      x: PADDING.left + ((entry.element.number - 1) / 117) * innerWidth,
      y: PADDING.top + innerHeight - ((entry.value - min) / span) * innerHeight,
    }));
  }, [elements, metricId]);

  useEffect(() => {
    const svg = svgRef.current;
    if (!svg) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const dots = svg.querySelectorAll("circle");
    const tween = gsap.fromTo(
      dots,
      { scale: 0, transformOrigin: "center" },
      { scale: 1, duration: 0.5, stagger: 0.004, ease: "power2.out" }
    );

    return () => {
      tween.kill();
    };
  }, [metricId]);

  const values = points.map((point) => point.value);
  const max = Math.max(...values);
  const min = Math.min(...values);

  return (
    <div>
      <div className="flex flex-wrap gap-2">
        {METRICS.map((item) => {
          const active = item.id === metricId;

          return (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                setMetricId(item.id);
                setHovered(null);
              }}
              aria-pressed={active}
              className={`rounded-full border px-4 py-2 text-[0.65rem] uppercase tracking-[0.16em] transition-colors ${
                active
                  ? "border-mint bg-mint text-background"
                  : "border-white/15 text-foreground/60 hover:border-mint/50 hover:text-mint"
              }`}
            >
              {item.label}
            </button>
          );
        })}
      </div>

      <p className="mt-5 max-w-2xl text-caption text-foreground/60">{metric.note}</p>

      <div className="mt-8 overflow-x-auto">
        <svg
          ref={svgRef}
          viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
          className="h-auto w-full min-w-[640px]"
          role="img"
          aria-label={`${metric.label} against atomic number for ${points.length} elements`}
        >
          <line
            x1={PADDING.left}
            y1={HEIGHT - PADDING.bottom}
            x2={WIDTH - PADDING.right}
            y2={HEIGHT - PADDING.bottom}
            stroke="rgba(255,255,255,0.15)"
          />
          <line
            x1={PADDING.left}
            y1={PADDING.top}
            x2={PADDING.left}
            y2={HEIGHT - PADDING.bottom}
            stroke="rgba(255,255,255,0.15)"
          />

          {[0, 0.5, 1].map((fraction) => {
            const value = min + (max - min) * (1 - fraction);
            const y = PADDING.top + (HEIGHT - PADDING.top - PADDING.bottom) * fraction;

            return (
              <g key={fraction}>
                <line
                  x1={PADDING.left}
                  y1={y}
                  x2={WIDTH - PADDING.right}
                  y2={y}
                  stroke="rgba(255,255,255,0.06)"
                  strokeDasharray="4 6"
                />
                <text x={6} y={y + 4} fill="rgba(234,241,255,0.45)" fontSize="11">
                  {formatNumber(value, 1)}
                </text>
              </g>
            );
          })}

          {[1, 20, 40, 60, 80, 100, 118].map((number) => {
            const x = PADDING.left + ((number - 1) / 117) * (WIDTH - PADDING.left - PADDING.right);

            return (
              <text
                key={number}
                x={x}
                y={HEIGHT - 12}
                fill="rgba(234,241,255,0.45)"
                fontSize="11"
                textAnchor="middle"
              >
                {number}
              </text>
            );
          })}

          {/* No <title> tooltips inside the SVG: React 19 treats a <title> as
              document metadata and lifts it out of the markup, which is what
              broke hydration here. The readout below the chart carries the
              same information instead. */}
          {points.map((point) => (
            <circle
              key={point.element.symbol}
              cx={point.x}
              cy={point.y}
              r={4}
              fill={colorFor(point.element.category)}
              fillOpacity={hovered?.element.symbol === point.element.symbol ? 1 : 0.85}
              onMouseEnter={() => setHovered({ element: point.element, value: point.value })}
              onMouseLeave={() => setHovered(null)}
            />
          ))}
        </svg>
      </div>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
        <p className="text-caption text-foreground/45" aria-live="polite">
          {hovered ? (
            <span className="text-foreground/85">
              {hovered.element.name} ({hovered.element.symbol}): {formatNumber(hovered.value, 1)}{" "}
              {metric.unit}
            </span>
          ) : (
            `${points.length} elements have a measured value for this property. Hover a dot for the exact number.`
          )}
        </p>
        <Link href="/elements" className="text-caption uppercase tracking-[0.2em] text-mint/80 hover:text-mint">
          Open the table →
        </Link>
      </div>
    </div>
  );
}
