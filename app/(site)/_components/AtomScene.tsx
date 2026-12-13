"use client";

import dynamic from "next/dynamic";
import type { ChemicalElement } from "../data/elements";

// Three.js rides in its own chunk so the text and the table paint first.
const AtomCanvas = dynamic(() => import("./AtomCanvas"), {
  ssr: false,
  loading: () => (
    <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(142,240,192,0.08),transparent_60%)]" />
  ),
});

export default function AtomScene(props: {
  element: ChemicalElement;
  className?: string;
  scrollLinked?: boolean;
}) {
  return <AtomCanvas {...props} />;
}
