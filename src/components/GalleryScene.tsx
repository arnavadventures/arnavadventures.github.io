import { memo, useEffect, useLayoutEffect, useRef, useState } from "react";
import { COLORS as HIKER_COLORS, HEAD, WALK, type Frame, type Pixel } from "./Header/hikerSprite";

// A winding road: I hike along it and meet researchers who are out for a stroll.
// When I reach someone we stop and they say hi; clicking anyone makes them say hi too.

function rows(lines: string[], top = 0): Pixel[] {
  return lines.flatMap((line, y) => [...line].map((c, x) => [x, y + top, c] as Pixel));
}

const Pixels = memo(function Pixels({ pixels, colors, px }: { pixels: Pixel[]; colors: Record<string, string>; px: number }) {
  return (
    <g shapeRendering="crispEdges">
      {pixels.map(([cx, cy, c], i) =>
        colors[c] ? <rect key={i} x={cx * px} y={cy * px} width={px + 0.05} height={px + 0.05} fill={colors[c]} /> : null
      )}
    </g>
  );
});

// A Gather-style name pill centered under someone's feet.
function NameTag({ x, y, name, color = "#1f2937" }: { x: number; y: number; name: string; color?: string }) {
  const w = name.length * 2.4 + 4;
  return (
    <g className="gs-tag">
      <rect x={x - w / 2} y={y - 3.6} width={w} height={5} rx={2.5} fill={color} opacity="0.75" />
      <text x={x} y={y} fontSize="4" textAnchor="middle" fill="white" fontFamily="monospace">
        {name}
      </text>
    </g>
  );
}

const PX = 1.3;
// Screen pixels per scene unit, so sprites come out 1.5px per pixel, same as the header hiker.
const SCALE = 1.5 / PX;
const SPRITE_H = 20 * PX;

const SKIN_LIGHT = "#e8b894";
const SKIN_TAN = "#b07a4f";
const HAIR = "#1c1917";

// ---- Me, the header hiker, 16 x 20, facing right ----

const hiker = (f: Frame) => {
  const b = f.bob ? 1 : 0;
  return [...rows(HEAD, b), ...rows(f.torso, 8 + b), ...rows(f.legs, 15), ...f.extra];
};

// ---- The visitors, 12 x 20, facing the viewer ----

const LEGS_IDLE = ["...LL..LL...", "...LL..LL...", "...LL..LL...", "..KKK..KKK.."];

interface Person {
  id: string;
  name: string;
  field: string;
  says: string;
  color?: string;
  colors: Record<string, string>;
  idle: Pixel[];
  walk?: Pixel[][]; // stride, pass, stride, pass
  wave?: Pixel[][];
  offsetX: number; // sprite column that sits over the feet
}

// Visitors stand still and wave their right hand (viewer's right) up and out.
function visitor(p: Omit<Person, "idle" | "wave" | "offsetX"> & { grid: string[] }): Person {
  const sleeve = p.grid[12][10];
  const body = [...rows(p.grid), ...rows(LEGS_IDLE, 16)];
  const lowered = body.filter(([x, y]) => !(x === 11 && (y === 12 || y === 13)));
  const up: Pixel[] = [[11, 11, sleeve], [11, 10, sleeve], [11, 9, "S"], [11, 8, "S"]];
  const out: Pixel[] = [[11, 11, sleeve], [12, 10, sleeve], [12, 9, "S"], [13, 8, "S"]];
  return { ...p, idle: body, wave: [[...lowered, ...up], [...lowered, ...out]], offsetX: 6 };
}

const PEOPLE: Person[] = [
  {
    id: "arnav",
    name: "Arnav",
    field: "multi-modal communication",
    says: "Out for a hike! Say hi to my friends.",
    color: "#b91c1c",
    colors: HIKER_COLORS,
    idle: hiker(WALK[1]),
    walk: WALK.map(hiker),
    offsetX: 7,
  },
  visitor({
    id: "judith",
    name: "Judith E. Fan",
    field: "sketching & visual abstraction",
    says: "Hi! Want to sketch it out together?",
    grid: [
      "...HHHHHH...",
      "..HHHHHHHH..",
      ".HHHHHHHHHH.",
      ".HHHSSSSSHH.",
      ".HHSSSSSSSH.",
      ".HSSESSESSH.",
      ".HSSSSSSSSH.",
      ".HSSSMMSSSH.",
      ".HHSSSSSSHH.",
      ".HH.SSSS.HH.",
      ".HHTTSSTTHH.",
      ".TTTTTTTTTT.",
      "STTTTTTTTTTS",
      "STTTTTTTTTTS",
      "..TTTTTTTT..",
      "..TTTTTTTT..",
    ],
    colors: { H: HAIR, S: SKIN_LIGHT, E: HAIR, M: "#9f4a3c", T: "#0f766e", L: "#292524", K: "#1c1917" },
  }),
  visitor({
    id: "arvind",
    name: "Arvind Satyanarayan",
    field: "grammars of interactive graphics",
    says: "Hey! What's the spec for this room?",
    grid: [
      "............",
      "...HHHHHH...",
      "..HHHHHHHH..",
      "..HHSSSSHH..",
      ".SSSSSSSSSS.",
      "..SSESSESS..",
      "..SSSSSSSS..",
      "..BSSMMSSB..",
      "..BBBBBBBB..",
      "...BBBBBB...",
      "..TTTSSTTT..",
      ".TTTTWWTTTT.",
      "STTTTTTTTTTS",
      "STTTTWWTTTTS",
      "..TTTTTTTT..",
      "..TTTTWWTT..",
    ],
    colors: { H: HAIR, S: SKIN_TAN, E: HAIR, M: "#5b2d1a", B: "#2a211c", T: "#1d4ed8", W: "#e0e7ff", L: "#44403c", K: "#1c1917" },
  }),
  visitor({
    id: "lio",
    name: "Lio Wong",
    field: "probabilistic programs & language",
    says: "(observe greeting) (query hello?)",
    grid: [
      "...H.HH.H...",
      "..HHHHHHHH..",
      ".HHHHHHHHHH.",
      ".HHHHHHHHHH.",
      "HHSSSSHHHSHH",
      ".HGGGSSGGGH.",
      ".HGEGGGGEGH.",
      ".HGGGSSGGGH.",
      ".HSSSSSSSSO.",
      "H.HSSMMSSH.H",
      "....SSSS....",
      "..WWWSSWWW..",
      "SwWWWWWWWWwS",
      "SwWWWWWWWWwS",
      "..wWWWWWWw..",
      "..wWWWWWWw..",
    ],
    colors: { H: "#1a1614", S: SKIN_LIGHT, G: "#4a2e22", E: HAIR, M: "#b06a5a", O: "#d4a52c", W: "#f5f5f4", w: "#d6d3d1", L: "#334155", K: "#1c1917" },
  }),
  visitor({
    id: "sarah",
    name: "Sarah A. Wu",
    field: "causal & counterfactual judgment",
    says: "Hello! Would we have met if you hadn't clicked?",
    grid: [
      "...HHHHHH...",
      "..HhHHHHHH..",
      ".HhHHHHHHHH.",
      ".HHHHSSSSHH.",
      ".HHSSSSSSSH.",
      ".HHSESSSESH.",
      ".HHpSSSSpSHO",
      ".HHSSWWSSSH.",
      ".HhHSSSSSHh.",
      "HhHH.FF.HhHH",
      "HHHFFFFFFHhH",
      "HhFFfFFgFFHH",
      "SHFgFFFFfFHS",
      "SFFFFfFFFgFS",
      "..FgFFFFfF..",
      "..FFFFgFFF..",
    ],
    colors: { H: "#2a1a12", h: "#5a3a24", S: SKIN_LIGHT, E: HAIR, p: "#e9a092", W: "#ffffff", O: "#c08a2e", F: "#1c1a24", f: "#e8dcc0", g: "#6b7a5a", L: "#292524", K: "#1c1917" },
  }),
  visitor({
    id: "junyi",
    name: "Junyi Chu",
    field: "play & creative thought",
    says: "Hi! Want to make a game of this hike?",
    grid: [
      "..AAAFFAAA..",
      "..HHHHHHHH..",
      ".HHHHHHHHHH.",
      ".HHHHHSSSHH.",
      ".HHSSSSSSSH.",
      ".HHSESSSESH.",
      ".HHSSSSSSSH.",
      ".HHSSMMSSSH.",
      ".HHHSSSSSHH.",
      ".HHH.SS.HHH.",
      ".HHGGGGGGHH.",
      "HHGGGGGGGGHH",
      "SHGGGGGGGGGS",
      "SGGkGGGGkGGS",
      "..GGGGGGGG..",
      "..GkGGGGkG..",
    ],
    colors: { H: "#141210", A: "#3f3f46", F: "#c9a227", S: SKIN_LIGHT, E: HAIR, M: "#c27466", G: "#9ca3af", k: "#c4c9d0", L: "#334155", K: "#1c1917" },
  }),
  visitor({
    id: "kushin",
    name: "Kushin Mukherjee",
    field: "visual concepts & communication",
    says: "Hi! How would you draw this hike?",
    grid: [
      "..HH.HHHH...",
      ".HHHHHHHHHH.",
      ".HHHHHHHHHH.",
      ".HHSSSSSSHH.",
      "..SSSSSSSS..",
      "..GGGSSGGG..",
      "..GEGGGGEG..",
      "..SSSSSSSS..",
      "..SbSMMSbS..",
      "...bbbbbb...",
      "....SSSS....",
      "..TTDDDDTT..",
      "STTTTDDTTTTS",
      "STTTTTTTTTTS",
      "..TTTTTTTT..",
      "..TTTTTTTT..",
    ],
    colors: { H: "#141210", S: "#a06c48", G: "#111111", E: HAIR, M: "#6b3a2a", b: "#4a3324", T: "#0e7490", D: "#1c1917", L: "#292524", K: "#1c1917" },
  }),
  visitor({
    id: "matt",
    name: "Matthew Caren",
    field: "vocal imitation & sound",
    says: "Hey! What does this hike sound like?",
    grid: [
      "...HHHHHH...",
      "..HHHHHHHHH.",
      ".HHHHHHHHHH.",
      ".HHSSSSHHHH.",
      ".HSSSSSSSSH.",
      ".HSSESSESSH.",
      "..SSSSSSSS..",
      "..SSSMMSSS..",
      "...SSSSSS...",
      "....SSSS....",
      "..NWWTTWWN..",
      "NNNNWTTWNNNN",
      "SNNNWTTWNNNS",
      "SNNNNTTNNNNS",
      "..NNNNNNNN..",
      "..NNNNNNNN..",
    ],
    colors: { H: "#2a1d16", S: SKIN_LIGHT, E: HAIR, M: "#a85a4a", N: "#1e2a4a", W: "#f8fafc", T: "#172554", L: "#1e293b", K: "#1c1917" },
  }),
  visitor({
    id: "erik",
    name: "Erik Brockbank",
    field: "social cognition & games",
    says: "Hey! Rock, paper, scissors?",
    grid: [
      "...HHHHHH...",
      "..HHHHHHHH..",
      ".HHHHHHHHHH.",
      ".HHSSSSSSHH.",
      ".HSSSSSSSSH.",
      "..SESSSSES..",
      "..SSSSSSSS..",
      "..SbbWWbbS..",
      "..SbbbbbbS..",
      "...SSSSSS...",
      "....SSSS....",
      "..VVDDDDVV..",
      "SVVVDDDDVVVS",
      "SVVVDDDDVVVS",
      "..VVDDDDVV..",
      "..VVVVVVVV..",
    ],
    colors: { H: "#5b3a24", S: "#dda27a", E: HAIR, W: "#ffffff", b: "#b98263", V: "#18181b", D: "#4a1d2a", L: "#292524", K: "#1c1917" },
  }),
  visitor({
    id: "jessica",
    name: "Jessica Sommerville",
    field: "infant social & moral cognition",
    says: "Hi! What would a baby make of this?",
    grid: [
      "...YYYYYY...",
      "..YYYYYYYY..",
      ".YYYYYYYYYY.",
      ".YYySSSSSYY.",
      ".YYSSSSSSYY.",
      ".YYSESSESYY.",
      ".YYSSSSSSYY.",
      ".YYSSWWSSYY.",
      ".YYYSSSSYYY.",
      ".YYY.SS.YYY.",
      ".YYMMSSMMYY.",
      "YYMMMMMMMMYY",
      "SMMMMMMMMMMS",
      "SMMMMMMMMMMS",
      "..MMMMMMMM..",
      "..MMMMMMMM..",
    ],
    colors: { Y: "#e3c27a", y: "#c9a35a", S: SKIN_LIGHT, E: "#3b82c4", W: "#ffffff", M: "#d4a017", L: "#44403c", K: "#1c1917" },
  }),
  visitor({
    id: "fanny",
    name: "Fanny Chevalier",
    field: "data visualization & HCI",
    says: "Bonjour! Shall we chart this route?",
    grid: [
      "...FFFFFF...",
      "..FFFFfFFF..",
      ".FFFFfFFFFF.",
      ".FFSSSSSSFF.",
      ".FSSSSSSSSF.",
      ".FGGGSSGGGF.",
      ".FGEGGGGEGF.",
      ".FSSSSSSSSF.",
      ".FFSSMMSSFF.",
      ".FFFSSSSFFF.",
      "FFF.SSSS.FFF",
      "..SDSSSSDS..",
      "SSDDDDDDDDSS",
      "SSDDDDDDDDSS",
      "..DDDDDDDD..",
      "..DDDDDDDD..",
    ],
    colors: { F: "#a57b45", f: "#c9a265", S: SKIN_LIGHT, G: "#6b6b6b", E: "#5b7f6e", M: "#c0786b", D: "#1c1917", L: "#334155", K: "#1c1917" },
  }),
  visitor({
    id: "kartik",
    name: "Kartik Chandra",
    field: "graphics & theory of mind",
    says: "Hi! Crocs count as hiking boots, right?",
    grid: [
      ".H.HH.HH.H..",
      "HHHHHHHHHHH.",
      "HHHHHHHHHHHH",
      "HHHSHSSHSHHH",
      ".HSSSSSSSSH.",
      ".HSESSSESSH.",
      "..SSSSSSSS..",
      "..SSSSSSSS..",
      "..sSSSMMSs..",
      "...ssssss...",
      "....SSSS....",
      "..RCCCCCCR..",
      "SBBBBBBBBBBS",
      "SRRRRRRRRRRS",
      "..BBBBBBBB..",
      "..RRRRRRRR..",
    ],
    colors: { H: "#141210", S: "#a8704a", s: "#8e5e3e", E: HAIR, M: "#6b3a2a", R: "#8b2e3a", B: "#7d7f9e", C: "#6e1d1d", L: "#1e2a44", K: "#f26522" },
  }),
];

// ---- The road ----

const H = 140;
const STEP = 2; // spacing of road samples
// Same pace as the header hiker: 40 screen px per second, 0.12s per walk frame.
const ME_SPEED = 40 / SCALE; // units per second
const FRAME_MS = 120;
const NEAR = 36; // how close I get before someone starts waving
const TICK = 40; // ms

// Smooth path through points (Catmull-Rom converted to cubic beziers).
function smoothPath(pts: [number, number][]) {
  let d = `M${pts[0][0]},${pts[0][1]}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[i - 1] ?? pts[i];
    const p1 = pts[i];
    const p2 = pts[i + 1];
    const p3 = pts[i + 2] ?? p2;
    const c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6];
    const c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
    d += ` C${c1[0]},${c1[1]} ${c2[0]},${c2[1]} ${p2[0]},${p2[1]}`;
  }
  return d;
}

// Hills between two x positions, alternating between two heights.
function hills(x0: number, x1: number, a: number, b: number): [number, number][] {
  const n = Math.max(1, Math.round((x1 - x0) / 160));
  return Array.from({ length: n + 1 }, (_, i) => [x0 + ((x1 - x0) * i) / n, i % 2 === 0 ? a : b]);
}

// Deterministic noise in [0, 1) so the scenery doesn't reshuffle on every render.
function rand(i: number) {
  const x = Math.sin(i * 12.9898) * 43758.5453;
  return x - Math.floor(x);
}

const lerp = (a: [number, number], b: [number, number], t: number): [number, number] => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];

// A jagged range of peaks; returns the outline plus each peak's snowcap.
function range(W: number, spacing: number, top: number, spread: number, base: number, seed: number) {
  const outline: [number, number][] = [[-20, base]];
  const caps: [number, number][][] = [];
  const n = Math.ceil((W + 40) / spacing);
  for (let k = 0; k <= n; k++) {
    const peak: [number, number] = [-20 + k * spacing + rand(seed + k) * spacing * 0.4, top + rand(seed + k + 50) * spread];
    const valley: [number, number] = [peak[0] + spacing * (0.45 + rand(seed + k + 99) * 0.2), base - 12 - rand(seed + k + 7) * 10];
    const prev = outline[outline.length - 1];
    caps.push([peak, lerp(peak, prev, 0.25), [peak[0] - 1, peak[1] + (base - peak[1]) * 0.16], [peak[0] + 2, peak[1] + (base - peak[1]) * 0.2], lerp(peak, valley, 0.28)]);
    outline.push(peak, valley);
  }
  outline.push([W + 20, base], [W + 20, H], [-20, H]);
  return { outline: outline.map((p) => p.join(",")).join(" "), caps: caps.map((c) => c.map((p) => p.join(",")).join(" ")) };
}

function Pine({ x, y, s }: { x: number; y: number; s: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x="-1" y="-4" width="2" height="4" fill="#57361f" />
      <polygon points="-6,-4 6,-4 0,-11" fill="#14532d" />
      <polygon points="-5,-8 5,-8 0,-15" fill="#166534" />
      <polygon points="-3.5,-12 3.5,-12 0,-19" fill="#15803d" />
    </g>
  );
}

function Cloud({ y, dur, delay, W }: { y: number; dur: number; delay: number; W: number }) {
  return (
    <g fill="white" opacity="0.9">
      <rect x="0" y={y} width="24" height="5" />
      <rect x="5" y={y - 4} width="12" height="4" />
      <rect x="12" y={y - 6} width="7" height="3" />
      <animateTransform attributeName="transform" type="translate" from="-40 0" to={`${W + 10} 0`} dur={`${dur}s`} begin={`${-delay}s`} repeatCount="indefinite" />
    </g>
  );
}

// Sky, sun, drifting clouds, snowy peaks, a pine forest and a meadow for the road to wind through.
const Scenery = memo(function Scenery({ W }: { W: number }) {
  const far = range(W, 70, 10, 18, 62, 1);
  const near = range(W, 110, 30, 14, 66, 200);
  const trees = Array.from({ length: Math.ceil(W / 9) }, (_, i) => i).filter((i) => rand(i + 300) > 0.25);
  const flowers = Array.from({ length: Math.ceil(W / 12) }, (_, i) => [rand(i + 500) * W, 76 + rand(i + 600) * (H - 78), i] as const);
  return (
    <g shapeRendering="crispEdges">
      <defs>
        <linearGradient id="gs-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#9fd3ef" />
          <stop offset="1" stopColor="#e8f5fb" />
        </linearGradient>
      </defs>
      <rect width={W} height={H} fill="url(#gs-sky)" />
      <rect x={W - 46} y="10" width="12" height="12" fill="#fde047" />
      <rect x={W - 48} y="12" width="16" height="8" fill="#fde047" />
      <Cloud y={18} dur={140} delay={20} W={W} />
      <Cloud y={30} dur={200} delay={120} W={W} />
      <Cloud y={12} dur={170} delay={80} W={W} />
      <polygon points={far.outline} fill="#a7b6cb" />
      {far.caps.map((c, i) => (
        <polygon key={i} points={c} fill="#f8fafc" />
      ))}
      <polygon points={near.outline} fill="#7d8fa8" />
      {trees.map((i) => (
        <Pine key={i} x={i * 9 + rand(i) * 6} y={70 + rand(i + 40) * 3} s={0.7 + rand(i + 80) * 0.4} />
      ))}
      <path d={`${smoothPath(hills(-20, W + 20, 68, 64))} L${W + 20},${H} L-20,${H} Z`} fill="#8fbf6a" />
      <path d={`${smoothPath(hills(-20, W + 20, 92, 82))} L${W + 20},${H} L-20,${H} Z`} fill="#9ccb76" />
      {flowers.map(([x, y, i]) => (
        <rect key={i} x={x} y={y} width="1.5" height="1.5" fill={["#fef08a", "#fda4af", "#ffffff", "#c4b5fd"][i % 4]} />
      ))}
    </g>
  );
});

// Shuffle the visitors on each page load so they line up in a new order; I stay first.
for (let i = PEOPLE.length - 1; i > 1; i--) {
  const j = 1 + Math.floor(Math.random() * i);
  [PEOPLE[i], PEOPLE[j]] = [PEOPLE[j], PEOPLE[i]];
}

// Where each visitor stands, spread evenly along the road (my entry is unused).
const SPOTS = PEOPLE.map((_, i) => (i ? 0.06 + (0.88 * (i - 1)) / (PEOPLE.length - 2) : 0));

// A speech bubble whose tail reaches down to `tail`.
function Bubble({ x, y, w, h, tail, children }: { x: number; y: number; w: number; h: number; tail: [number, number]; children: React.ReactNode }) {
  const tx = Math.min(Math.max(tail[0], x + 6), x + w - 6);
  return (
    <g className="gs-pop" style={{ transformOrigin: `${tail[0]}px ${tail[1]}px` }}>
      <polygon points={`${tx - 4},${y + h - 1} ${tx + 4},${y + h - 1} ${tail[0]},${tail[1]}`} fill="white" stroke="#1f2937" strokeWidth="1" />
      <foreignObject x={x} y={y} width={w} height={h}>
        <div
          style={{ fontSize: 6, lineHeight: 1.25, height: "100%" }}
          className="flex items-center justify-center px-1 font-mono text-center text-gray-800 bg-white border border-gray-800 rounded"
        >
          {children}
        </div>
      </foreignObject>
      <rect x={tx - 3.5} y={y + h - 1.2} width={7} height={1.6} fill="white" />
    </g>
  );
}

function GalleryScene() {
  const [, setTick] = useState(0);
  const [width, setWidth] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const pathRef = useRef<SVGPathElement>(null);
  const samples = useRef<[number, number][]>([]);
  const me = useRef({ s: 0 });
  // Who was clicked and until when.
  const talk = useRef<{ id: string; until: number } | null>(null);

  const W = width ? width / SCALE : 480;
  const d = smoothPath(hills(-20, W + 20, H * 0.85, H * 0.6));

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ro = new ResizeObserver(([e]) => setWidth(Math.round(e.contentRect.width)));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  useLayoutEffect(() => {
    const path = pathRef.current;
    if (!path) return;
    const total = path.getTotalLength();
    const pts: [number, number][] = [];
    for (let l = 0; l <= total; l += STEP) {
      const p = path.getPointAtLength(l);
      pts.push([p.x, p.y]);
    }
    samples.current = pts;
    me.current.s = Math.min(me.current.s, total);
    setTick((n) => n + 1);
  }, [d]);

  useEffect(() => {
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;
    let last = Date.now();
    const t = setInterval(() => {
      const now = Date.now();
      const dt = Math.min(now - last, 200) / 1000;
      last = now;
      const len = (samples.current.length - 1) * STEP;
      if (len <= 0) return;
      const m = me.current;
      m.s += ME_SPEED * dt;
      // Start over from the left once I've walked off the right edge.
      if (m.s > len) m.s = 0;
      setTick((n) => n + 1);
    }, TICK);
    return () => clearInterval(t);
  }, []);

  const say = (id: string) => {
    talk.current = { id, until: Date.now() + 5000 };
    setTick((n) => n + 1);
    setTimeout(() => setTick((n) => n + 1), 5100);
  };

  const pts = samples.current;
  const len = (pts.length - 1) * STEP;
  // Point `lift` units above the road's centerline at distance s, like the header's roadAt.
  const at = (s: number, lift: number): [number, number] => {
    const i = Math.min(Math.max(Math.round(s / STEP), 0), pts.length - 1);
    const a = pts[Math.max(0, i - 1)];
    const b = pts[Math.min(pts.length - 1, i + 1)];
    const dx = b[0] - a[0];
    const dy = b[1] - a[1];
    const l = Math.hypot(dx, dy) || 1;
    return [pts[i][0] + (dy / l) * lift, pts[i][1] - (dx / l) * lift];
  };
  const now = Date.now();
  const speaking = talk.current && talk.current.until > now ? talk.current.id : null;
  const waveFrame = Math.floor(now / 220) % 2;

  // Visitors stand on the far edge of the road; I walk along it, in front of them.
  const placed =
    pts.length > 0
      ? PEOPLE.map((p, i) => {
          const s = i ? SPOTS[i] * len : me.current.s;
          const [x, y] = at(s, i ? 6 : 2);
          return { p, x, y, near: i > 0 && Math.abs(s - me.current.s) < NEAR };
        })
      : [];
  const order = [...placed.slice(1).sort((a, b) => a.y - b.y), ...placed.slice(0, 1)];
  const speaker = placed.find(({ p }) => p.id === speaking);

  return (
    <div ref={ref} className="w-full">
      <style>{`
        .gs-person { cursor: pointer; outline: none; }
        .gs-person:hover .gs-tag rect, .gs-person:focus-visible .gs-tag rect, .gs-hop .gs-tag rect { opacity: 1; }
        .gs-hop .gs-body { animation: gs-hop 0.5s steps(3) 2; }
        @keyframes gs-hop { 50% { transform: translateY(-3px); } }
        .gs-pop { animation: gs-pop 180ms ease-out; }
        @keyframes gs-pop { from { transform: scale(0.6); opacity: 0; } }
        @media (prefers-reduced-motion: reduce) {
          .gs-pop, .gs-hop .gs-body { animation: none; }
        }
      `}</style>
      <svg width={width || "100%"} height={H * SCALE} viewBox={`0 0 ${W} ${H}`} className="block rounded-md select-none" role="group" aria-label="Pixel-art road where Arnav hikes along and fellow researchers wave as Arnav passes. Click someone to say hi.">
        <Scenery W={W} />
        {/* the header's road, with stroke widths set in screen pixels */}
        <path ref={pathRef} d={d} fill="none" stroke="#78716c" strokeWidth={12 / SCALE} />
        <path d={d} fill="none" stroke="#a8a29e" strokeWidth={9 / SCALE} />
        <path d={d} fill="none" stroke="#fafaf9" strokeWidth={1.5 / SCALE} strokeDasharray={`${6 / SCALE} ${6 / SCALE}`} />

        {order.map(({ p, x, y, near }) => {
          const pixels = p.walk ? p.walk[Math.floor(now / FRAME_MS) % 4] : near || speaking === p.id ? p.wave![waveFrame] : p.idle;
          return (
            <g
              key={p.id}
              className={`gs-person ${speaking === p.id ? "gs-hop" : ""}`}
              role="button"
              tabIndex={0}
              aria-label={`${p.name}, ${p.field}`}
              onClick={() => say(p.id)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  say(p.id);
                }
              }}
            >
              <title>{`${p.name}: ${p.field}`}</title>
              <g transform={`translate(${x}, ${y})`}>
                <g className="gs-body">
                  <g transform={`translate(${-p.offsetX * PX}, ${-SPRITE_H})`}>
                    <rect width={16 * PX} height={SPRITE_H} fill="transparent" />
                    <Pixels pixels={pixels} colors={p.colors} px={PX} />
                  </g>
                </g>
              </g>
              {p.walk ? null : <NameTag x={x} y={y - SPRITE_H - 3} name={p.name.split(" ")[0]} color={p.color} />}
            </g>
          );
        })}
        {speaker && (() => {
          const headY = speaker.y - SPRITE_H - 2;
          const bw = 90;
          const bh = 22;
          const bx = Math.min(Math.max(speaker.x - bw / 2, 2), W - bw - 2);
          return (
            <Bubble key={speaker.p.id} x={bx} y={headY - bh - 6} w={bw} h={bh} tail={[speaker.x, headY]}>
              {speaker.p.says}
            </Bubble>
          );
        })()}
      </svg>
      <p className="mt-1 text-xs text-center text-gray-500">Click someone to say hi.</p>
    </div>
  );
}

export default GalleryScene;
