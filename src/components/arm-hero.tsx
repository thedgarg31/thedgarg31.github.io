"use client";

import dynamic from "next/dynamic";
import { useSyncExternalStore } from "react";

const ArmScene = dynamic(() => import("./arm-scene"), { ssr: false });

let webglCache: boolean | undefined;
function webglAvailable() {
  if (webglCache !== undefined) return webglCache;
  webglCache = detectWebgl();
  return webglCache;
}
function detectWebgl() {
  try {
    const c = document.createElement("canvas");
    return !!(c.getContext("webgl2") || c.getContext("webgl"));
  } catch {
    return false;
  }
}

/** Static schematic shown before the scene loads, and when WebGL is unavailable. */
function Fallback() {
  return (
    <svg viewBox="0 0 400 400" className="absolute inset-0 size-full text-fg-muted" role="img" aria-label="Schematic of a robot arm reaching toward a target">
      <g fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
        <path d="M40 330 H360" opacity=".3" />
        <rect x="120" y="300" width="70" height="30" opacity=".8" />
        <path d="M155 300 V250 L260 170 L320 215" />
        <circle cx="155" cy="250" r="9" stroke="var(--accent)" />
        <circle cx="260" cy="170" r="8" stroke="var(--accent)" />
        <rect x="318" y="228" width="26" height="26" stroke="var(--accent)" transform="rotate(12 331 241)" />
      </g>
    </svg>
  );
}

type Mode = "loading" | "static" | "live" | "still";
const subscribe = () => () => {};
const clientMode = (): Mode => {
  if (!webglAvailable()) return "static";
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "still" : "live";
};
const serverMode = (): Mode => "loading";

export function ArmHero() {
  const mode = useSyncExternalStore(subscribe, clientMode, serverMode);

  return (
    <div className="relative aspect-square w-full overflow-hidden rounded-2xl border border-border bg-bg-elevated">
      {(mode === "loading" || mode === "static") && <Fallback />}
      {(mode === "live" || mode === "still") && <ArmScene reducedMotion={mode === "still"} />}
      <p className="absolute bottom-3 left-4 right-4 font-mono text-[11px] leading-snug text-fg-subtle">
        Schematic: perceive a 3D point, solve the arm pose. Not the real Kassow arm.
      </p>
    </div>
  );
}
