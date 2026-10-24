import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { LANDMARKS, LandmarkSprite } from "./Landmarks";
import { COLORS, HEAD, IDLE, WALK, type Frame, type Pixel } from "./hikerSprite";

const PX = 1.5;
const SPEED = 40; // px per second
const PAUSE = 0.9; // seconds per stop, kept under 1s
const STOPS = [0.3, 0.65]; // fractions of the road where the hiker stops to wave
const START = 3; // seconds, once the logo animation has finished

function rows(lines: string[], top: number): Pixel[] {
  return lines.flatMap((line, y) => [...line].map((c, x) => [x, y + top, c] as Pixel));
}

function Sprite({ frame }: { frame: Frame }) {
  const b = frame.bob ? 1 : 0;
  const pixels = [...rows(HEAD, b), ...rows(frame.torso, 8 + b), ...rows(frame.legs, 15), ...frame.extra];
  return (
    <>
      {pixels.map(([x, y, c], i) =>
        COLORS[c] ? <rect key={i} x={x * PX} y={y * PX} width={PX} height={PX} fill={COLORS[c]} /> : null
      )}
    </>
  );
}

// Shows each frame in turn by toggling display.
function Cycle({ frames, frameDur }: { frames: Frame[]; frameDur: number }) {
  const n = frames.length;
  const keyTimes = frames.map((_, i) => i / n).join(";");
  return (
    <>
      {frames.map((f, i) => (
        <g key={i} display={i === 0 ? "inline" : "none"}>
          <Sprite frame={f} />
          <animate
            attributeName="display"
            values={frames.map((_, j) => (j === i ? "inline" : "none")).join(";")}
            keyTimes={keyTimes}
            dur={`${n * frameDur}s`}
            calcMode="discrete"
            repeatCount="indefinite"
          />
        </g>
      ))}
    </>
  );
}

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

function roadPoints(w: number, h: number, wide: boolean): [number, number][] {
  if (!wide) {
    return hills(-20, w + 20, h * 0.8, h * 0.55);
  }
  // Wind through the empty space on either side, dipping under the centered logo.
  const bottom = h - 14;
  const gap = 220;
  const left = w / 2 - gap;
  if (left < 80) {
    return hills(-20, w + 20, bottom, bottom - 10);
  }
  const side = hills(-20, left, h * 0.72, h * 0.4);
  const mirrored = side.map(([x, y]) => [w - x, y] as [number, number]).reverse();
  return [...side, [w / 2 - gap / 2, bottom], [w / 2 + gap / 2, bottom], ...mirrored];
}

// Where the landmarks stand: either side of the logo when wide, spread across the road otherwise.
function landmarkXs(w: number, wide: boolean) {
  const spread = (x0: number, x1: number, n: number) =>
    Array.from({ length: n }, (_, i) => x0 + ((x1 - x0) * i) / Math.max(1, n - 1));
  const n = LANDMARKS.length;
  if (!wide) {
    return spread(16, w - 16, n);
  }
  const nLeft = Math.ceil(n / 2);
  return [...spread(28, w / 2 - 232, nLeft), ...spread(w / 2 + 232, w - 28, n - nLeft)];
}

function HikerRoad({ className, wide }: { className: string; wide: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const pathRef = useRef<SVGPathElement>(null);
  const [size, setSize] = useState({ w: 0, h: 0 });
  const [len, setLen] = useState(0);
  const [samples, setSamples] = useState<[number, number][]>([]);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ro = new ResizeObserver(([e]) =>
      setSize({ w: Math.round(e.contentRect.width), h: Math.round(e.contentRect.height) })
    );
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const { w, h } = size;
  const lmPx = wide ? (w >= 1100 ? 2 : 1.5) : 1;
  const d = w > 0 && h > 0 ? smoothPath(roadPoints(w, h, wide)) : "";

  useLayoutEffect(() => {
    const path = pathRef.current;
    const total = path ? path.getTotalLength() : 0;
    setLen(total);
    const pts: [number, number][] = [];
    for (let l = 0; path && l <= total; l += 4) {
      const p = path.getPointAtLength(l);
      pts.push([p.x, p.y]);
    }
    setSamples(pts);
  }, [d]);

  // Point on the road's top edge at x, and the road's slope there in degrees.
  const roadAt = (x: number) => {
    const i = samples.reduce((best, p, j) => (Math.abs(p[0] - x) < Math.abs(samples[best][0] - x) ? j : best), 0);
    const a = samples[Math.max(0, i - 1)];
    const b = samples[Math.min(samples.length - 1, i + 1)];
    const dx = b[0] - a[0];
    const dy = b[1] - a[1];
    const l = Math.hypot(dx, dy) || 1;
    const [px, py] = samples[i];
    return { x: px + (dy / l) * 5, y: py - (dx / l) * 5, angle: (Math.atan2(dy, dx) * 180) / Math.PI };
  };

  // Walk along the road, stopping for PAUSE seconds at each of STOPS.
  const walk = len / SPEED;
  const dur = walk + PAUSE * STOPS.length;
  const keyPoints = [0];
  const keyTimes = [0];
  const idle = ["none"];
  STOPS.forEach((s, i) => {
    const arrive = s * walk + i * PAUSE;
    keyPoints.push(s, s);
    keyTimes.push(arrive / dur, (arrive + PAUSE) / dur);
    idle.push("inline", "none");
  });
  keyPoints.push(1);
  keyTimes.push(1);
  const switchTimes = keyTimes.slice(0, -1).join(";");
  const walking = idle.map((v) => (v === "inline" ? "none" : "inline"));

  return (
    <div ref={ref} className={className} aria-hidden="true">
      {d && (
        <svg width={w} height={h} className="block overflow-visible">
          {samples.length > 0 && (
            <g shapeRendering="crispEdges">
              {landmarkXs(w, wide).map((x, i) => {
                const lm = LANDMARKS[i];
                const at = roadAt(x);
                return <LandmarkSprite key={lm.name} landmark={lm} x={at.x} y={at.y} angle={at.angle} px={lmPx} />;
              })}
            </g>
          )}
          <path ref={pathRef} d={d} fill="none" stroke="#78716c" strokeWidth="12" />
          <path d={d} fill="none" stroke="#a8a29e" strokeWidth="9" />
          <path d={d} fill="none" stroke="#fafaf9" strokeWidth="1.5" strokeDasharray="6 6" />
          {len > 0 && (
            <g key={d} opacity="0" shapeRendering="crispEdges">
              <animate attributeName="opacity" from="0" to="1" begin={`${START}s`} dur="0.4s" fill="freeze" />
              <animateMotion
                dur={`${dur}s`}
                begin={`${START}s`}
                repeatCount="indefinite"
                path={d}
                calcMode="linear"
                keyPoints={keyPoints.join(";")}
                keyTimes={keyTimes.join(";")}
              />
              <g transform={`translate(${-7 * PX}, ${-20 * PX + 2})`}>
                <g>
                  <Cycle frames={WALK} frameDur={0.12} />
                  <animate attributeName="display" values={walking.join(";")} keyTimes={switchTimes} dur={`${dur}s`} begin={`${START}s`} calcMode="discrete" repeatCount="indefinite" />
                </g>
                <g display="none">
                  <Cycle frames={IDLE} frameDur={0.22} />
                  <animate attributeName="display" values={idle.join(";")} keyTimes={switchTimes} dur={`${dur}s`} begin={`${START}s`} calcMode="discrete" repeatCount="indefinite" />
                </g>
              </g>
            </g>
          )}
        </svg>
      )}
    </div>
  );
}

export default HikerRoad;
