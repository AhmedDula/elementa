import type { ElementCategory } from "@/app/(site)/data/elements";

// One hue per family, chosen to stay distinguishable on a dark canvas and to
// keep the same meaning everywhere: table tiles, atom scenes and trend lines.
export const CATEGORY_COLORS: Record<ElementCategory, { hex: string; label: string }> = {
  alkali: { hex: "#f97362", label: "Alkali metal" },
  alkaline: { hex: "#f5a97f", label: "Alkaline earth" },
  transition: { hex: "#7dd3fc", label: "Transition metal" },
  "post-transition": { hex: "#93c5fd", label: "Post-transition metal" },
  metalloid: { hex: "#a3e635", label: "Metalloid" },
  nonmetal: { hex: "#8ef0c0", label: "Nonmetal" },
  halogen: { hex: "#5eead4", label: "Halogen" },
  noble: { hex: "#c4b5fd", label: "Noble gas" },
  lanthanide: { hex: "#f9a8d4", label: "Lanthanide" },
  actinide: { hex: "#f0abfc", label: "Actinide" },
  unknown: { hex: "#94a3b8", label: "Unknown" },
};

export const colorFor = (category: ElementCategory) =>
  CATEGORY_COLORS[category]?.hex ?? CATEGORY_COLORS.unknown.hex;

export const formatNumber = (value: number | null, digits = 2) =>
  value === null || value === undefined
    ? "—"
    : value
        .toFixed(digits)
        .replace(/(\.\d*?)0+$/, "$1")
        .replace(/\.$/, "");

// Gases are quoted in g/cm³ too, which puts hydrogen at 0.00009: keep the
// exponent rather than rounding a real measurement down to nothing.
export const formatDensity = (value: number | null) => {
  if (value === null || value === undefined) return "—";
  if (value === 0) return "0";
  if (Math.abs(value) < 0.001) return value.toExponential(2);
  return formatNumber(value, 3);
};
