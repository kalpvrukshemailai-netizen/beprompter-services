// Bento Grid from 000h by Cojeev — MIT licence — docs, variants and the full library: https://cojeev.com/ui/docs/bento-grid/
"use client";

import * as React from "react";
import { type ClassValue, clsx } from "clsx";
import { motion } from "motion/react";
import { twMerge } from "tailwind-merge";

// ---- registry/cojeev/lib/utils.ts (inlined) ----
function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// ---- registry/cojeev/lib/bento-layout.ts (inlined) ----
/** A complete rectangular partition. Coordinates and dimensions are integer cells. */
type BentoTile = {
  id: string;
  x: number;
  y: number;
  width: number;
  height: number;
  label: string;
};
type BentoLayout = {
  columns: number;
  rows: number;
  tiles: BentoTile[];
  seed: number;
};
type BentoVariant = "classic" | "interlock";
type BentoTemplate = "Editorial" | "Dashboard" | "Gallery" | "Showcase";
const bentoTemplates: BentoTemplate[] = [
  "Editorial",
  "Dashboard",
  "Gallery",
  "Showcase",
];
const defaults = [
  "Make room for ideas",
  "In progress",
  "A little perspective",
  "Things worth keeping",
  "Next chapter",
  "Stay curious",
].map((label, i) => ({ id: `tile-${i + 1}`, label }));

function validateBento(layout: BentoLayout): string | null {
  if (
    ![layout.columns, layout.rows].every(
      (n) => Number.isInteger(n) && n >= 2 && n <= 8,
    ) ||
    !Number.isSafeInteger(layout.seed)
  )
    return "Use 2–8 whole rows and columns, with an integer seed.";
  const cells = new Set<string>(),
    ids = new Set<string>();
  for (const tile of layout.tiles) {
    if (!tile.id || ids.has(tile.id) || typeof tile.label !== "string")
      return "Every tile needs a unique identity and text label.";
    ids.add(tile.id);
    if (
      ![tile.x, tile.y, tile.width, tile.height].every(Number.isInteger) ||
      tile.x < 0 ||
      tile.y < 0 ||
      tile.width < 1 ||
      tile.height < 1 ||
      tile.x + tile.width > layout.columns ||
      tile.y + tile.height > layout.rows
    )
      return "Tiles must stay inside the grid and occupy at least one cell.";
    for (let y = tile.y; y < tile.y + tile.height; y++)
      for (let x = tile.x; x < tile.x + tile.width; x++) {
        const cell = `${x},${y}`;
        if (cells.has(cell)) return "Tiles cannot overlap.";
        cells.add(cell);
      }
  }
  return cells.size === layout.columns * layout.rows
    ? null
    : "Tiles must cover the whole grid.";
}

function random(seed: number) {
  let value = seed >>> 0;
  return () => {
    value = (Math.imul(value, 1664525) + 1013904223) >>> 0;
    return value / 4294967296;
  };
}

function generateBento(
  columns = 6,
  rows = 4,
  seed = 17,
  content: Pick<BentoTile, "id" | "label">[] = defaults,
  template: BentoTemplate = "Editorial",
): BentoLayout {
  if (
    ![columns, rows].every((n) => Number.isInteger(n) && n >= 2 && n <= 8) ||
    !Number.isSafeInteger(seed)
  )
    throw new Error("Use 2–8 whole rows and columns.");
  if (!content.length || content.length > columns * rows)
    throw new Error(
      "This grid cannot retain every tile. Increase its dimensions.",
    );
  const next = random(seed + bentoTemplates.indexOf(template) * 7919);
  const rectangles = [{ x: 0, y: 0, width: columns, height: rows }];
  while (rectangles.length < content.length) {
    const candidates = rectangles
      .map((tile, index) => ({
        tile,
        index,
        score:
          tile.width *
          tile.height *
          (template === "Gallery" ? 1 : 0.65 + next() * 0.7),
      }))
      .filter(({ tile }) => tile.width > 1 || tile.height > 1)
      .sort((a, b) => b.score - a.score);
    const { tile, index } = candidates[0];
    const vertical =
      tile.height === 1 ||
      (tile.width > 1 &&
        (template === "Dashboard"
          ? tile.width >= tile.height
          : next() < tile.width / (tile.width + tile.height)));
    const length = vertical ? tile.width : tile.height;
    const cut =
      template === "Gallery"
        ? Math.floor(length / 2)
        : 1 + Math.floor(next() * (length - 1));
    rectangles.splice(
      index,
      1,
      ...(vertical
        ? [
            { ...tile, width: cut },
            { ...tile, x: tile.x + cut, width: tile.width - cut },
          ]
        : [
            { ...tile, height: cut },
            { ...tile, y: tile.y + cut, height: tile.height - cut },
          ]),
    );
  }
  rectangles.sort((a, b) => a.y - b.y || a.x - b.x);
  const layout = {
    columns,
    rows,
    seed,
    tiles: rectangles.map((tile, i) => ({
      ...tile,
      id: content[i].id,
      label: content[i].label,
    })),
  };
  const error = validateBento(layout);
  if (error) throw new Error(error);
  return layout;
}

type Point = [number, number];
/** Canonical unit cubic. Reverse traversal reuses the exact same controls. */
function bentoEdge(
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  seed: number,
  outer: boolean,
): [Point, Point, Point, Point] {
  if (x1 > x2 || y1 > y2) {
    const points = bentoEdge(x2, y2, x1, y1, seed, outer);
    return [points[3], points[2], points[1], points[0]];
  }
  const dx = x2 - x1,
    dy = y2 - y1,
    amplitude = outer
      ? 0
      : (random(seed + x1 * 73856093 + y1 * 19349663 + (dx ? 83492791 : 0))() -
          0.5) *
        0.42;
  return [
    [x1, y1],
    [x1 + dx / 3 + dy * amplitude, y1 + dy / 3 + dx * amplitude],
    [x1 + (dx * 2) / 3 + dy * amplitude, y1 + (dy * 2) / 3 + dx * amplitude],
    [x2, y2],
  ];
}

function bentoTilePath(tile: BentoTile, layout: BentoLayout): string {
  const { x, y, width: w, height: h } = tile;
  let path = `M ${x} ${y}`;
  const append = (a: number, b: number, c: number, d: number) => {
    const p = bentoEdge(
      a,
      b,
      c,
      d,
      layout.seed,
      (a === c && (a === 0 || a === layout.columns)) ||
        (b === d && (b === 0 || b === layout.rows)),
    );
    path += ` C ${p[1].join(" ")} ${p[2].join(" ")} ${p[3].join(" ")}`;
  };
  for (let i = 0; i < w; i++) append(x + i, y, x + i + 1, y);
  for (let i = 0; i < h; i++) append(x + w, y + i, x + w, y + i + 1);
  for (let i = w; i > 0; i--) append(x + i, y + h, x + i - 1, y + h);
  for (let i = h; i > 0; i--) append(x, y + i, x, y + i - 1);
  return path + " Z";
}

// ---- registry/cojeev/motion/settings.ts (inlined) ----
const RUNTIME = {
  cfg: {
    rest: false,
    reach: true,
    merge: true,
    hold: true,
    jiggleOn: true,
    press: true,
    echo: false,
    dots: 0,
    grain: 0.08,
    sheen: 0.6,
    curve: 1.2,
    lobeK: 130,
    lobeZ: 1,
    mergeZ: 0.8,
    arcK: 40,
    holdK: 80,
    pressK: 170,
    jiggle: 0.35,
    jiggleDecay: 1.6,
    restSpeed: 1,
    drift: 1,
    quality: 2.5,
  },
  tier: {
    pill: { amp: 0, reach: 3, inside: 1.2, press: 0.02 },
    tile: { amp: 0, reach: 2.4, inside: 1, press: 0.02 },
    nav: { amp: 0, reach: 1.2, inside: 0.5, press: 0.008 },
    card: { amp: 0, reach: 1, inside: 0.4, press: 0.004 },
    blob: { amp: 0.006, reach: 3, inside: 1.2, press: 0.03 },
  },
};
const factoryTiers = {
  pill: {
    amp: 0.008,
    reach: 4,
    inside: 2,
    sig: 24,
    R: 80,
    press: 0.03,
    lobes: 0,
    depth: 0,
    asym: 0,
    spread: 0.55,
  },
  tile: {
    amp: 0.008,
    reach: 3.5,
    inside: 1.6,
    sig: 18,
    R: 64,
    press: 0.035,
    lobes: 0,
    depth: 0,
    asym: 0,
    spread: 0.55,
  },
  nav: {
    amp: 0.0006,
    reach: 3,
    inside: 1.2,
    sig: 24,
    R: 64,
    press: 0.01,
    lobes: 0,
    depth: 0,
    asym: 0,
    spread: 0.55,
  },
  card: {
    amp: 0.0003,
    reach: 2.5,
    inside: 0.9,
    sig: 44,
    R: 56,
    press: 0.004,
    lobes: 0,
    depth: 0,
    asym: 0,
    spread: 0.55,
  },
  blob: {
    amp: 0.012,
    reach: 4,
    inside: 1.8,
    sig: 22,
    R: 64,
    press: 0.05,
    lobes: 0,
    depth: 0,
    asym: 0,
    spread: 0.55,
  },
  spinner: {
    amp: 0.14,
    reach: 0,
    inside: 0,
    sig: 1,
    R: 0,
    press: 0,
    lobes: 0,
    depth: 0,
    asym: 0,
    spread: 0.55,
  },
};
const factoryCfg = {
  quality: 2.5,
  grain: 0.12,
  sheen: 1,
  curve: 1,
  lobeK: 90,
  lobeZ: 0.9,
  mergeZ: 0.62,
  arcK: 26,
  holdK: 55,
  pressK: 140,
  jiggle: 0.45,
  jiggleDecay: 1.35,
  restSpeed: 1,
  drift: 1,
  rest: true,
  reach: true,
  merge: true,
  hold: true,
  jiggleOn: true,
  press: true,
  echo: false,
  echoOff: 6,
  echoScale: 1.04,
  dots: 0,
};
type MorphConfig = typeof factoryCfg;
type TierName = keyof typeof factoryTiers;
type Tier = typeof factoryTiers.pill;
type ProductCategory = "buttons" | "icons" | "pills" | "cards" | "skeleton";
type Category = ProductCategory | "nav" | "inputs" | "controls" | "surfaces";
type MotionSettings = {
  v: 3;
  mode: "off" | "subtle";
  cats: Record<Category, boolean>;
};
type MorphProfile = { cfg: MorphConfig; TIER: Record<TierName, Tier> };
type FlowVariant =
  | "glide"
  | "stretch"
  | "jelly"
  | "comet"
  | "drop"
  | "rubber"
  | "pebble"
  | "ripple"
  | "halo"
  | "off";
type FlowSettings = {
  variant: FlowVariant;
  hover: boolean;
  speed: number;
  intensity: number;
  hoverStrength: number;
};
type SettingsSnapshot = Readonly<{
  motion: MotionSettings;
  flow: FlowSettings;
  profile: MorphProfile;
  authored: boolean;
}>;
const MOTION_KEY = "v-motion";
const MORPH_KEY = "v-morph-cfg-v3";
const FLOW_KEY = "v-flow-v1";
const PRODUCT_CATEGORIES: readonly ProductCategory[] = [
  "buttons",
  "icons",
  "pills",
  "cards",
  "skeleton",
];
const FLOW_DEFAULTS: Readonly<FlowSettings> = Object.freeze({
  variant: "glide",
  hover: true,
  speed: 1,
  intensity: 1,
  hoverStrength: 1,
});
const FLOW_CHARACTERS: Record<
  FlowVariant,
  { label: string; duration: number; ease: string; land: string; glow?: string }
> = {
  glide: {
    label: "Glide",
    duration: 0.24,
    ease: "cubic-bezier(.2,.8,.2,1)",
    land: "none",
  },
  stretch: {
    label: "Stretch",
    duration: 0.3,
    ease: "cubic-bezier(.3,1.15,.4,1)",
    land: "vf-land",
  },
  jelly: {
    label: "Jelly",
    duration: 0.5,
    ease: "cubic-bezier(.3,1.3,.45,1)",
    land: "vf-jellyx",
  },
  comet: {
    label: "Comet",
    duration: 0.34,
    ease: "cubic-bezier(.2,.8,.2,1)",
    land: "vf-land",
  },
  drop: {
    label: "Ink drop",
    duration: 0.3,
    ease: "cubic-bezier(.3,1.25,.4,1)",
    land: "vf-bloom",
  },
  rubber: {
    label: "Rubber",
    duration: 0.36,
    ease: "cubic-bezier(.3,1.3,.4,1)",
    land: "vf-land",
  },
  pebble: {
    label: "Pebble",
    duration: 0.46,
    ease: "cubic-bezier(.32,1.25,.42,1)",
    land: "vf-lean",
  },
  ripple: {
    label: "Ripple",
    duration: 0.36,
    ease: "cubic-bezier(.2,.8,.2,1)",
    land: "vf-land",
    glow: "vf-ring",
  },
  halo: {
    label: "Halo",
    duration: 0.4,
    ease: "cubic-bezier(.3,1.2,.4,1)",
    land: "vf-land",
    glow: "vf-glow",
  },
  off: { label: "Off", duration: 0, ease: "linear", land: "none" },
};
const defaultSettings: MotionSettings = {
  v: 3,
  mode: "subtle",
  cats: {
    buttons: true,
    icons: true,
    pills: true,
    cards: false,
    skeleton: true,
    nav: false,
    inputs: false,
    controls: false,
    surfaces: false,
  },
};
function runtime(): MorphProfile {
  const TIER = structuredClone(factoryTiers);
  for (const name of Object.keys(
    RUNTIME.tier,
  ) as (keyof typeof RUNTIME.tier)[])
    Object.assign(TIER[name], RUNTIME.tier[name]);
  return { cfg: { ...factoryCfg, ...RUNTIME.cfg }, TIER };
}
function immutable<T>(value: T): T {
  if (value && typeof value === "object") {
    Object.values(value).forEach(immutable);
    Object.freeze(value);
  }
  return value;
}
const serverSnapshot: SettingsSnapshot = immutable({
  motion: structuredClone(defaultSettings),
  flow: { ...FLOW_DEFAULTS },
  profile: runtime(),
  authored: false,
});
let settings = structuredClone(defaultSettings),
  profile = runtime(),
  flow = { ...FLOW_DEFAULTS },
  authored = false,
  loaded = false;
let snapshot = serverSnapshot;
const listeners = new Set<() => void>();
let releaseEvents: undefined | (() => void),
  dispatching = false;
function storage() {
  try {
    return typeof window === "undefined" ? null : window.localStorage;
  } catch {
    return null;
  }
}
function parse(key: string): unknown {
  try {
    return JSON.parse(storage()?.getItem(key) || "null");
  } catch {
    return null;
  }
}
function record(value: unknown): value is Record<string, unknown> {
  return !!value && typeof value === "object" && !Array.isArray(value);
}
function mergeProfile(
  value: unknown,
  base: MorphProfile,
  strict = false,
): MorphProfile {
  if (!record(value) || (!record(value.cfg) && !record(value.TIER)))
    throw new Error("Profile must contain a cfg or TIER object.");
  const next = structuredClone(base);
  if (record(value.cfg))
    for (const key of Object.keys(next.cfg) as (keyof MorphConfig)[]) {
      const v = value.cfg[key];
      if (v === undefined) continue;
      if (
        typeof v !== typeof next.cfg[key] ||
        (typeof v === "number" && !Number.isFinite(v))
      ) {
        if (strict)
          throw new Error(
            `Invalid cfg.${key}: expected a finite ${typeof next.cfg[key]}.`,
          );
        continue;
      }
      Object.assign(next.cfg, { [key]: v });
    }
  if (record(value.TIER))
    for (const name of Object.keys(next.TIER) as TierName[]) {
      const saved = value.TIER[name];
      if (!record(saved)) continue;
      for (const key of Object.keys(next.TIER[name]) as (keyof Tier)[]) {
        const v = saved[key];
        if (v === undefined) continue;
        if (typeof v !== "number" || !Number.isFinite(v)) {
          if (strict)
            throw new Error(
              `Invalid TIER.${name}.${key}: expected a finite number.`,
            );
          continue;
        }
        next.TIER[name][key] = v;
      }
    }
  return next;
}
function normalizeFlow(value: unknown): FlowSettings {
  const v = record(value) ? value : {},
    number = (key: string, fallback: number, min: number) =>
      typeof v[key] === "number" && Number.isFinite(v[key])
        ? Math.max(min, v[key] as number)
        : fallback;
  return {
    variant:
      typeof v.variant === "string" &&
      Object.prototype.hasOwnProperty.call(FLOW_CHARACTERS, v.variant)
        ? (v.variant as FlowVariant)
        : "glide",
    hover: typeof v.hover === "boolean" ? v.hover : true,
    speed: number("speed", 1, 0.25),
    intensity: number("intensity", 1, 0),
    hoverStrength: number("hoverStrength", 1, 0),
  };
}
function flowToken(name: string, fallback: string, el?: Element) {
  try {
    return (
      getComputedStyle(el ?? document.documentElement)
        .getPropertyValue(name)
        .trim() || fallback
    );
  } catch {
    return fallback;
  }
}
function flowTokenMs(name: string, fallback: number, el?: Element) {
  const v = flowToken(name, "", el),
    n = parseFloat(v);
  return Number.isFinite(n) ? n * (v.endsWith("ms") ? 1 : 1000) : fallback;
}
function applyFlowSettings() {
  if (typeof document === "undefined") return;
  const h = document.documentElement,
    variant = settings.mode === "off" ? "off" : flow.variant,
    c = FLOW_CHARACTERS[variant],
    hover = flow.hover ? "on" : "off";
  const values: Record<string, string> = {
    "--flow-speed": String(flow.speed),
    "--flow-intensity": String(flow.intensity),
    "--flow-hover": String(flow.hoverStrength),
    "--flow-ease": variant === "off" ? c.ease : flowToken("--e-flow-" + variant, c.ease),
    "--flow-dur":
      (
        (variant === "off"
          ? 0
          : flowTokenMs("--t-flow-" + variant, c.duration * 1000)) /
        1000 /
        flow.speed
      ).toFixed(3) + "s",
    "--flow-land": c.land,
    "--flow-glow": c.glow || "none",
  };
  if (h.dataset.flow !== variant) h.dataset.flow = variant;
  if (h.dataset.flowHover !== hover) h.dataset.flowHover = hover;
  for (const [name, value] of Object.entries(values))
    if (h.style.getPropertyValue(name) !== value) h.style.setProperty(name, value);
}
function publish() {
  const next = { motion: settings, flow, profile, authored };
  if (JSON.stringify(next) === JSON.stringify(snapshot)) {
    applyFlowSettings();
    return;
  }
  snapshot = immutable(structuredClone(next));
  applyFlowSettings();
  listeners.forEach((fn) => fn());
}
function loadMotionSettings() {
  if (loaded || typeof window === "undefined") return;
  loaded = true;
  settings = structuredClone(defaultSettings);
  profile = runtime();
  flow = { ...FLOW_DEFAULTS };
  authored = false;
  const raw = parse(MOTION_KEY);
  if (record(raw)) {
    if (raw.mode === "off" || raw.mode === "subtle") settings.mode = raw.mode;
    if (raw.v === 3 && record(raw.cats))
      for (const key of PRODUCT_CATEGORIES)
        if (typeof raw.cats[key] === "boolean") settings.cats[key] = raw.cats[key];
  }
  flow = normalizeFlow(parse(FLOW_KEY));
  const saved = parse(MORPH_KEY);
  if (saved)
    try {
      profile = mergeProfile(saved, {
        cfg: { ...factoryCfg },
        TIER: structuredClone(factoryTiers),
      });
      authored = true;
    } catch {
      /* Corrupt saved data keeps a usable runtime. */
    }
  try {
    for (const key of [
      "v-alive-settings",
      "v-morph-cfg",
      "v-morph-cfg-v2",
      "v-motion-cfg",
    ])
      storage()?.removeItem(key);
  } catch {
    /* ignore */
  }
  publish();
}
function reloadMotionSettings() {
  loaded = false;
  loadMotionSettings();
}
function acquireEvents() {
  if (releaseEvents || typeof window === "undefined") return;
  const onStorage = (event: StorageEvent) => {
    if (
      event.key === null ||
      [MOTION_KEY, MORPH_KEY, FLOW_KEY].includes(event.key)
    )
      reloadMotionSettings();
  };
  const onEngine = () => {
    if (!dispatching) reloadMotionSettings();
  };
  window.addEventListener("storage", onStorage);
  window.addEventListener("v-motion-change", onEngine);
  window.addEventListener("v-flow", onEngine);
  releaseEvents = () => {
    window.removeEventListener("storage", onStorage);
    window.removeEventListener("v-motion-change", onEngine);
    window.removeEventListener("v-flow", onEngine);
    releaseEvents = undefined;
  };
}
function subscribeSettings(fn: () => void) {
  loadMotionSettings();
  listeners.add(fn);
  acquireEvents();
  return () => {
    listeners.delete(fn);
    if (!listeners.size) releaseEvents?.();
  };
}
function getSettingsSnapshot() {
  loadMotionSettings();
  return snapshot;
}
function getServerSettingsSnapshot() {
  return serverSnapshot;
}

// ---- registry/cojeev/motion/use-motion-visibility.ts (inlined) ----
function subscribePreferences(listener: () => void) {
  const media = window.matchMedia("(prefers-reduced-motion: reduce)");
  media.addEventListener("change", listener);
  document.addEventListener("visibilitychange", listener);
  return () => {
    media.removeEventListener("change", listener);
    document.removeEventListener("visibilitychange", listener);
  };
}
function readPreferences() {
  return (
    document.visibilityState === "visible" &&
    !window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}
/** A shared stillness boundary for optional landing-page effects. */
function useMotionVisibility(
  ref: React.RefObject<Element | null>,
  mountedElement?: Element | null,
) {
  const { motion, flow } = React.useSyncExternalStore(
    subscribeSettings,
    getSettingsSnapshot,
    getServerSettingsSnapshot,
  );
  const permitted = React.useSyncExternalStore(
    subscribePreferences,
    readPreferences,
    () => false,
  );
  const [inView, setInView] = React.useState(false);
  React.useEffect(() => {
    const element = mountedElement ?? ref.current;
    if (!element) {
      setInView(false);
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.1 },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, [ref, mountedElement]);
  return {
    enabled: permitted && motion.mode !== "off" && flow.variant !== "off",
    inView,
  };
}

// ---- registry/cojeev/motion/refs.ts (inlined) ----
/** Callback refs may return their own teardown; object refs are mutable commit targets. */
function assignMotionRef<T>(
  ref: React.Ref<T> | undefined,
  value: T | null,
): () => void {
  if (typeof ref === "function") {
    const cleanup = ref(value);
    return () => {
      if (typeof cleanup === "function") cleanup();
      else ref(null);
    };
  }
  if (ref && "current" in ref) {
    (ref as React.MutableRefObject<T | null>).current = value;
  }
  return () => {
    if (ref && "current" in ref) {
      (ref as React.MutableRefObject<T | null>).current = null;
    }
  };
}

// ---- registry/cojeev/ui/bento-grid.tsx ----
export type BentoGridProps = React.ComponentPropsWithoutRef<"div"> & {
  layout: BentoLayout;
  variant?: BentoVariant;
  colorOffset?: number;
  renderTile?: (tile: BentoTile, index: number) => React.ReactNode;
};

const BentoGridInner = React.forwardRef<HTMLDivElement, BentoGridProps>(
  function BentoGridImpl(
    {
      layout,
      variant = "classic",
      colorOffset = 0,
      renderTile,
      className,
      style,
      ...props
    },
    ref,
  ) {
    const host = React.useRef<HTMLDivElement | null>(null),
      { enabled, inView } = useMotionVisibility(host);
    const attach = React.useCallback(
      (node: HTMLDivElement | null) => {
        host.current = node;
        return assignMotionRef(ref, node);
      },
      [ref],
    );

    const geometry = layout.tiles
      .map((t) => `${t.x},${t.y},${t.width},${t.height}`)
      .join(";");
    const error = validateBento(layout);
    if (error)
      return (
        <div
          {...props}
          ref={attach}
          role="alert"
          className={className}
          style={style}
        >
          {error}
        </div>
      );

    return (
      <div
        {...props}
        ref={attach}
        data-slot="bento-grid"
        data-variant={variant}
        className={cn("v-bento", className)}
        style={
          {
            "--bento-columns": layout.columns,
            "--bento-rows": layout.rows,
            ...style,
          } as React.CSSProperties
        }
      >
        {variant === "interlock" && (
          <svg
            className="v-bento__paint"
            viewBox={`0 0 ${layout.columns} ${layout.rows}`}
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <g key={geometry}>
              {layout.tiles.map((tile, i) => (
                <motion.path
                  key={`${tile.x},${tile.y}`}
                  className={`v-bento__color-${(i + colorOffset) % 6}`}
                  initial={false}
                  animate={{ d: bentoTilePath(tile, layout) }}
                  transition={{ duration: enabled && inView ? 0.3 : 0 }}
                  vectorEffect="non-scaling-stroke"
                />
              ))}
            </g>
          </svg>
        )}
        {layout.tiles.map((tile, i) => (
          <div
            key={tile.id}
            data-bento-tile={tile.id}
            className={`v-bento__tile v-bento__color-${(i + colorOffset) % 6}`}
            style={{
              gridColumn: `${tile.x + 1} / span ${tile.width}`,
              gridRow: `${tile.y + 1} / span ${tile.height}`,
            }}
          >
            {renderTile ? (
              renderTile(tile, i)
            ) : (
              <>
                <span className="v-bento__number">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="v-bento__label">{tile.label}</span>
              </>
            )}
          </div>
        ))}
      </div>
    );
  },
);

export const BentoGrid = React.forwardRef<HTMLDivElement, BentoGridProps>(
  function BentoGrid(props, ref) {
    ensureCojeevStyles();
    return <BentoGridInner {...props} ref={ref} />;
  },
);

export { type BentoLayout, type BentoTile, type BentoVariant, generateBento };

// ---- Styles (Injected once into document.head for React 18+ compatibility) ----
const COJEEV_STYLE_ID = "000h-bento-grid";

function ensureCojeevStyles() {
  if (typeof document === "undefined") return;
  if (document.getElementById(COJEEV_STYLE_ID)) return;
  const styleEl = document.createElement("style");
  styleEl.id = COJEEV_STYLE_ID;
  styleEl.textContent = COJEEV_CSS;
  document.head.appendChild(styleEl);
}

const COJEEV_CSS = `/* Bento Grid — styles for 000h by Cojeev (MIT). */
@font-face {
  font-family: 'Bricolage Grotesque';
  font-style: normal;
  font-weight: 200 800;
  font-stretch: 75% 100%;
  font-display: swap;
  src: url(https://cdn.21st.dev/assets/mirror/9f/9fee080fcc2d2e0ea8c7ce2a58abaa8ba1f40c6e603643327cd5eb6f07db06a8.woff2) format('woff2');
  unicode-range: U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD;
}
@font-face {
  font-family: 'DM Sans';
  font-style: normal;
  font-weight: 100 1000;
  font-display: swap;
  src: url(https://cdn.21st.dev/assets/mirror/aa/aa530716b0d351866af7dbfa3eee4120fb36f2d071baff8c234185141865c7ff.woff2) format('woff2');
  unicode-range: U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD;
}

:root {
  --v-pink:#F0A4CC;--v-olive:#A8BC75;--v-blue:#95BAE8;--v-yellow:#F1D369;
  --v-canvas:#F8F6F1;--v-paper:#FFFFFF;--v-beige:#EEE9E1;--v-beige-2:#f3efe8;
  --v-ink:#26282d;--v-structure:#14171B;--on-structure:#F9FAFC;
  --v-ink-soft:#464951;--v-on-ink:#F8F6F1;
  --v-text:#26282d;--v-text-2:#464951;--v-text-3:#52565e;
  --v-brand:#845c73;--v-border:#b4b0ab;--v-edge:#706e6d;
  --v-on-accent:#14171B;
  --font-display:"Bricolage Grotesque",ui-sans-serif,system-ui,sans-serif;
  --font-text:"DM Sans",ui-sans-serif,system-ui,-apple-system,"Segoe UI",sans-serif;
  --fs-section:26px;--fs-body:15px;--fs-meta:12px;--fs-caps:11px;
  --lh-body:1.45;
  --fw-body:400;--fw-medium:500;
  --s-3:12px;--s-4:16px;--s-6:24px;--s-7:28px;--s-8:32px;
  --r-sm:8px;--r-card:20px;--r-sheet:28px;
}

:where([data-slot="bento-grid"]) *,
:where([data-slot="bento-grid"]) { box-sizing:border-box; }

.v-bento {
  position: relative;
  isolation: isolate;
  display: grid;
  grid-template-columns: repeat(var(--bento-columns), minmax(0, 1fr));
  grid-template-rows: repeat(var(--bento-rows), minmax(105px, 1fr));
  gap: var(--s-3);
  width: 100%;
  min-width: 0;
  color: var(--v-on-accent);
  container-type: inline-size;
}
.v-bento__tile {
  position: relative;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: var(--s-4);
  padding: var(--s-7);
  min-width: 0;
  overflow-wrap: anywhere;
  border-radius: var(--r-card);
  background: var(--bento-fill);
  color: var(--v-on-accent);
}
.v-bento__tile:has(> .v-bento__label) {
  container-type: inline-size;
}
.v-bento__color-0 {
  --bento-fill: var(--v-pink);
}
.v-bento__color-1 {
  --bento-fill: var(--v-blue);
}
.v-bento__color-2 {
  --bento-fill: var(--v-yellow);
}
.v-bento__color-3 {
  --bento-fill: var(--v-olive);
}
.v-bento__color-4 {
  --bento-fill: var(--v-beige);
  color: var(--v-text);
}
.v-bento__color-5 {
  --bento-fill: var(--v-blue);
}
.v-bento__number {
  font-size: var(--fs-caps);
  letter-spacing: 0.09em;
  line-height: 1.4;
  opacity: 0.65;
}
.v-bento__label {
  font-family: var(--font-display, inherit);
  font-size: clamp(16px, 12cqi, 30px);
  font-weight: var(--fw-medium);
  line-height: 1.15;
  letter-spacing: -0.025em;
  max-width: 18ch;
}
.v-bento__paint {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  overflow: visible;
  pointer-events: none;
  z-index: -1;
}
.v-bento__paint path {
  fill: var(--bento-fill);
  stroke: var(--v-canvas);
  stroke-width: 8;
  stroke-linejoin: round;
}
.v-bento[data-variant="interlock"] {
  gap: 0;
}
.v-bento[data-variant="interlock"] > .v-bento__tile {
  background: transparent;
  border-radius: 0;
  padding: var(--s-8);
}
@media (max-width: 768px) {
  .v-bento[data-variant="interlock"] {
    gap: var(--s-3);
  }
  .v-bento {
    display: flex;
    flex-direction: column;
    gap: var(--s-3);
  }
  .v-bento__tile,
  .v-bento[data-variant="interlock"] > .v-bento__tile {
    min-height: 165px;
    padding: var(--s-6);
    background: var(--bento-fill);
    border-radius: var(--r-card);
  }
  .v-bento__paint {
    display: none;
  }
  .v-bento__label {
    font-size: var(--fs-section);
  }
  .v-bento[data-variant="interlock"] > .v-bento__tile {
    border-radius: var(--r-sheet) var(--r-card) var(--r-sheet) var(--r-card);
  }
}
`;
