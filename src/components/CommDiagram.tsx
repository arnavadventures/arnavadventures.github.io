import { useState } from "react";

type PartId =
  | "resources"
  | "social"
  | "sender"
  | "encode"
  | "chart"
  | "decode"
  | "receiver"
  | "feedback";

const STEPS: { id: PartId; title: string; text: string }[] = [
  {
    id: "resources",
    title: "Communicative resources",
    text: "The sender can draw on many resources: charts, 3D scenes, math, text, sketches, graphs, and gestures. Each is chosen by weighing its utility against its cost.",
  },
  {
    id: "social",
    title: "Social reasoning",
    text: "Choices are shaped by priors and context, theory of mind about the receiver, and shared conventions such as norms and iconicity.",
  },
  {
    id: "sender",
    title: "Sender",
    text: "The sender has messages in mind (message1, message2) and combines resources with social reasoning to express them.",
  },
  {
    id: "encode",
    title: "Makes a chart",
    text: "The sender makes a chart, using resources such as visualization operators.",
  },
  {
    id: "chart",
    title: "The chart",
    text: "The chart encodes dips across energy sources in '08 and '21.",
  },
  {
    id: "decode",
    title: "Reads the chart",
    text: "The receiver links dip1 to the housing crash and dip2 to COVID-19. Both are economic crises, so energy usage dips during crises.",
  },
  {
    id: "receiver",
    title: "Receiver",
    text: "The receiver combines each message with their personal knowledge to form a new message.",
  },
  {
    id: "feedback",
    title: "Closing the loop",
    text: "What the receiver understands feeds back into the sender's social reasoning about priors, minds, and conventions.",
  },
];

const RESOURCE_LABELS: Record<string, string> = {
  res_chart: "data visualization",
  res_room: "3D scene",
  res_math: "math notation",
  res_text: "written text",
  res_sketch: "sketch",
  res_graph: "graph",
  res_gesture: "gesture",
};

const RED = "#e00000";
const BLUE = "#1a1aff";
const LABEL_BLUE = "#4a86e8";
const GRAY = "#808080";

// Bumpy closed outline around an ellipse, drawn as outward-bulging arcs.
function cloud(cx: number, cy: number, rx: number, ry: number, n: number) {
  const pts = Array.from({ length: n }, (_, i) => {
    const a = (2 * Math.PI * i) / n;
    return [cx + rx * Math.cos(a), cy + ry * Math.sin(a)];
  });
  let d = `M${pts[0][0].toFixed(1)},${pts[0][1].toFixed(1)}`;
  for (let i = 0; i < n; i++) {
    const [x0, y0] = pts[i];
    const [x1, y1] = pts[(i + 1) % n];
    const r = Math.hypot(x1 - x0, y1 - y0) * 0.62;
    d += ` A${r.toFixed(1)},${r.toFixed(1)} 0 0 1 ${x1.toFixed(1)},${y1.toFixed(1)}`;
  }
  return d + "Z";
}

function Arrow(props: {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  color?: string;
  dashed?: boolean;
  head?: boolean;
}) {
  const { x1, y1, x2, y2, color = GRAY, dashed, head = true } = props;
  const marker =
    color === BLUE ? "url(#ah-blue)" : color === RED ? "url(#ah-red)" : "url(#ah-gray)";
  return (
    <line
      className={dashed ? "cd-dashed" : "cd-arrow"}
      x1={x1}
      y1={y1}
      x2={x2}
      y2={y2}
      stroke={color}
      strokeWidth={dashed ? 2 : 2.5}
      markerEnd={head ? marker : undefined}
    />
  );
}

function LabelBox(props: {
  x: number;
  y: number;
  w: number;
  h: number;
  fill: string;
  text: string;
  italic?: boolean;
  size?: number;
}) {
  const { x, y, w, h, fill, text, italic, size = 28 } = props;
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} fill={fill} />
      <text
        x={x + w / 2}
        y={y + h / 2 + size * 0.35}
        textAnchor="middle"
        fill="white"
        fontSize={size}
        fontFamily="Georgia, serif"
        fontStyle={italic ? "italic" : undefined}
      >
        {text}
      </text>
    </g>
  );
}

function Img(props: { name: string; x: number; y: number; w: number; h: number; flip?: boolean }) {
  const { name, x, y, w, h, flip } = props;
  return (
    <image
      transform={flip ? `translate(${2 * x + w},0) scale(-1,1)` : undefined}
      href={`/diagram/${name}.jpg`}
      x={x}
      y={y}
      width={w}
      height={h}
      preserveAspectRatio="xMidYMid meet"
    />
  );
}

const sans = "Helvetica Neue, Helvetica, Arial, sans-serif";
const serif = "Georgia, serif";

function CommDiagram() {
  const [active, setActive] = useState<PartId | null>(null);
  const [resource, setResource] = useState<string | null>(null);

  const info = STEPS.find((s) => s.id === active);

  const part = (id: PartId) => ({
    className: `cd-part${active === id ? " cd-active" : ""}`,
    style: { opacity: active && active !== id ? 0.2 : 1 },
    onMouseEnter: () => setActive(id),
    onMouseLeave: () => setActive(null),
    onFocus: () => setActive(id),
    onBlur: () => setActive(null),
    // touch screens have no hover, so a tap selects the part instead
    onClick: () => setActive(id),
    tabIndex: 0,
    role: "button",
    "aria-label": STEPS.find((s) => s.id === id)?.title,
  });

  const resources: [string, number, number, number, number][] = [
    ["res_chart", 75, 355, 167, 140],
    ["res_room", 258, 365, 114, 102],
    ["res_math", 393, 366, 177, 44],
    ["res_text", 393, 420, 163, 50],
    ["res_sketch", 108, 503, 88, 85],
    ["res_graph", 218, 488, 128, 102],
    ["res_gesture", 398, 485, 66, 111],
  ];

  return (
    <div className="w-full mt-4">
      <style>{`
        .cd-part { cursor: pointer; transition: opacity 250ms ease; outline: none; }
        .cd-active .cd-arrow { stroke-dasharray: 8 6; animation: cd-flow 0.8s linear infinite; }
        .cd-dashed { stroke-dasharray: 10 8; }
        .cd-active .cd-dashed { animation: cd-flow 0.8s linear infinite; }
        @keyframes cd-flow { to { stroke-dashoffset: -14; } }
        .cd-res image { transition: transform 200ms ease; transform-box: fill-box; transform-origin: center; }
        .cd-res:hover image { transform: scale(1.12); }
        @media (prefers-reduced-motion: reduce) {
          .cd-active .cd-arrow, .cd-active .cd-dashed { animation: none; }
          .cd-res:hover image { transform: none; }
        }
      `}</style>
      <svg
        viewBox="0 262 1920 888"
        className="w-full h-auto select-none"
        onMouseLeave={() => {
          setActive(null);
          setResource(null);
        }}
        role="img"
        aria-label="Diagram of a sender who uses communicative resources and social reasoning to make a chart, and a receiver who reads the chart and combines it with personal knowledge to form a new message"
      >
        <defs>
          {[
            ["ah-gray", GRAY],
            ["ah-blue", BLUE],
            ["ah-red", RED],
          ].map(([id, c]) => (
            <marker
              key={id}
              id={id}
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="6"
              markerHeight="6"
              orient="auto-start-reverse"
            >
              <path d="M0,0 L10,5 L0,10 z" fill={c} />
            </marker>
          ))}
        </defs>
        <rect
          x="0"
          y="262"
          width="1920"
          height="818"
          fill="white"
          onClick={() => setActive(null)}
        />

        {/* communicative resources */}
        <g {...part("resources")}>
          <path
            d="M50,602 L50,382 L118,312 L516,312 L582,382 L582,602 Z"
            fill="white"
            stroke={RED}
            strokeWidth={2.5}
          />
          <LabelBox x={120} y={276} w={396} h={36} fill={RED} text="(communicative resources)" />
          <text x={315} y={340} textAnchor="middle" fill={RED} fontSize={26} fontStyle="italic" fontFamily={sans}>
            _choose given utility + cost_
          </text>
          {resources.map(([name, x, y, w, h]) => (
            <g
              key={name}
              className="cd-res"
              onMouseEnter={() => setResource(name)}
              onMouseLeave={() => setResource(null)}
            >
              <title>{RESOURCE_LABELS[name]}</title>
              <Img name={name} x={x} y={y} w={w} h={h} />
            </g>
          ))}
          <Arrow x1={580} y1={623} x2={620} y2={676} />
        </g>

        {/* social reasoning */}
        <g {...part("social")}>
          <path d={cloud(300, 885, 270, 170, 14)} fill="white" stroke={RED} strokeWidth={2.5} />
          <LabelBox x={175} y={658} w={253} h={34} fill={RED} text="(social reasoning)" />
          {[785, 862, 942].map((cy) => (
            <g key={cy}>
              <path d={cloud(165, cy - 8, 38, 22, 8)} fill="white" stroke={BLUE} strokeWidth={2} />
              <circle cx={150} cy={cy + 22} r={5} fill="white" stroke={BLUE} strokeWidth={2} />
            </g>
          ))}
          <LabelBox x={225} y={757} w={233} h={33} fill={LABEL_BLUE} text="_priors+context_" italic />
          <LabelBox x={226} y={838} w={224} h={32} fill={LABEL_BLUE} text="_theory of mind_" italic />
          <LabelBox x={226} y={912} w={198} h={32} fill={LABEL_BLUE} text="_conventions_" italic />
          <LabelBox x={226} y={950} w={250} h={33} fill={LABEL_BLUE} text="(norms, iconicity)" italic />
          <Arrow x1={568} y1={763} x2={617} y2={708} />
        </g>

        {/* sender and their messages */}
        <g {...part("sender")}>
          <path d={cloud(778, 410, 128, 75, 11)} fill="white" stroke={RED} strokeWidth={2.5} />
          <circle cx={733} cy={512} r={13} fill="white" stroke={RED} strokeWidth={2.5} />
          <circle cx={725} cy={530} r={8} fill="white" stroke={RED} strokeWidth={2.5} />
          <text x={785} y={392} textAnchor="middle" fill={RED} fontSize={24} fontWeight="bold" fontStyle="italic" fontFamily={sans}>
            message1
          </text>
          <text x={757} y={444} textAnchor="middle" fill={RED} fontSize={24} fontWeight="bold" fontStyle="italic" fontFamily={sans}>
            message2
          </text>
          <Img name="sender" x={635} y={560} w={178} h={180} />
          <text x={715} y={778} textAnchor="middle" fill={RED} fontSize={36} fontFamily={serif}>
            sender
          </text>
          <text x={715} y={812} textAnchor="middle" fill={RED} fontSize={24} fontFamily={serif}>
            (me)
          </text>
        </g>

        {/* encoding: uses resources to make the chart */}
        <g {...part("encode")}>
          <Arrow x1={818} y1={718} x2={852} y2={780} />
          <Img name="small_chart" x={820} y={788} w={160} h={115} />
          <text x={892} y={935} textAnchor="middle" fill={RED} fontSize={28} fontStyle="italic" fontFamily={sans}>
            uses resources
          </text>
          <text x={918} y={972} textAnchor="middle" fill={RED} fontSize={28} fontStyle="italic" fontFamily={sans}>
            (e.g. viz operators)
          </text>
          <Arrow x1={918} y1={778} x2={968} y2={722} />
          <text x={1028} y={662} textAnchor="middle" fill={RED} fontSize={34} fontStyle="italic" fontFamily={serif}>
            makes
          </text>
          <text x={1018} y={704} textAnchor="middle" fill={RED} fontSize={34} fontStyle="italic" fontFamily={serif}>
            chart
          </text>
        </g>

        {/* the chart */}
        <g {...part("chart")}>
          <text x={1255} y={396} textAnchor="middle" fill={RED} fontSize={24} fontFamily={sans}>
            encodes <tspan fontWeight="bold" fontStyle="italic">dips across</tspan>
          </text>
          <text x={1255} y={427} textAnchor="middle" fill={RED} fontSize={24} fontWeight="bold" fontStyle="italic" fontFamily={sans}>
            energy sources in ‘08 + ‘21
          </text>
          <Img name="energy_chart" x={1105} y={483} w={287} h={275} />
        </g>

        {/* decoding: reading the dips */}
        <g {...part("decode")}>
          <rect x={1205} y={483} width={55} height={290} fill="transparent" />
          <rect x={1340} y={483} width={50} height={290} fill="transparent" />
          {active === "decode" && (
            <>
              <rect x={1212} y={483} width={42} height={278} fill={BLUE} opacity={0.12} />
              <rect x={1346} y={483} width={40} height={278} fill={BLUE} opacity={0.12} />
            </>
          )}
          <text x={1225} y={795} textAnchor="middle" fill={BLUE} fontSize={22} fontStyle="italic" fontFamily={sans}>
            dip1
          </text>
          <text x={1363} y={795} textAnchor="middle" fill={BLUE} fontSize={22} fontStyle="italic" fontFamily={sans}>
            dip2
          </text>
          <Arrow x1={1221} y1={806} x2={1221} y2={840} color={BLUE} />
          <Arrow x1={1363} y1={806} x2={1363} y2={840} color={BLUE} />
          <text x={1220} y={869} textAnchor="middle" fill={BLUE} fontSize={25} fontStyle="italic" fontFamily={sans}>
            housing crash
          </text>
          <text x={1383} y={869} textAnchor="middle" fill={BLUE} fontSize={25} fontStyle="italic" fontFamily={sans}>
            covid-19
          </text>
          <Arrow x1={1230} y1={890} x2={1245} y2={915} color={BLUE} />
          <Arrow x1={1372} y1={890} x2={1358} y2={915} color={BLUE} />
          <text x={1333} y={945} textAnchor="middle" fill={BLUE} fontSize={25} fontStyle="italic" fontFamily={sans}>
            both are economic crisis
          </text>
          <Arrow x1={1321} y1={960} x2={1321} y2={992} color={BLUE} />
          <text x={1313} y={1009} textAnchor="middle" fill={BLUE} fontSize={22} fontWeight="bold" fontFamily={sans}>
            =&gt; energy usage
          </text>
          <text x={1313} y={1039} textAnchor="middle" fill={BLUE} fontSize={22} fontWeight="bold" fontFamily={sans}>
            dips during crisis
          </text>
          <text x={1468} y={657} textAnchor="middle" fill={BLUE} fontSize={34} fontStyle="italic" fontFamily={serif}>
            reads
          </text>
          <text x={1468} y={700} textAnchor="middle" fill={BLUE} fontSize={34} fontStyle="italic" fontFamily={serif}>
            chart
          </text>
        </g>

        {/* receiver and their inference */}
        <g {...part("receiver")}>
          <path d={cloud(1668, 410, 205, 125, 13)} fill="white" stroke={BLUE} strokeWidth={2.5} />
          <circle cx={1596} cy={560} r={22} fill="white" stroke={BLUE} strokeWidth={2.5} />
          <circle cx={1585} cy={580} r={12} fill="white" stroke={BLUE} strokeWidth={2.5} />
          <circle cx={1579} cy={594} r={7} fill="white" stroke={BLUE} strokeWidth={2.5} />
          <text x={1580} y={336} textAnchor="middle" fill={BLUE} fontSize={19} fontWeight="bold" fontStyle="italic" fontFamily={sans}>
            message1
          </text>
          <text x={1707} y={336} textAnchor="middle" fill={BLUE} fontSize={19} fontWeight="bold" fontStyle="italic" fontFamily={sans}>
            message2
          </text>
          <Arrow x1={1590} y1={348} x2={1568} y2={380} color="#333" head={false} />
          <Arrow x1={1688} y1={348} x2={1705} y2={380} color="#333" head={false} />
          <text x={1567} y={407} textAnchor="middle" fill={BLUE} fontSize={20} fontFamily={serif}>
            personal
          </text>
          <text x={1567} y={432} textAnchor="middle" fill={BLUE} fontSize={20} fontFamily={serif}>
            knowledge
          </text>
          <text x={1718} y={402} textAnchor="middle" fill={BLUE} fontSize={20} fontFamily={serif}>
            personal
          </text>
          <text x={1718} y={427} textAnchor="middle" fill={BLUE} fontSize={20} fontFamily={serif}>
            knowledge
          </text>
          <Arrow x1={1580} y1={442} x2={1597} y2={476} color="#333" head={false} />
          <Arrow x1={1710} y1={442} x2={1683} y2={476} color="#333" head={false} />
          <text x={1640} y={500} textAnchor="middle" fill={BLUE} fontSize={19} fontWeight="bold" fontFamily={sans}>
            new_message
          </text>
          <Img name="sender" x={1556} y={594} w={178} h={180} flip />
          <text x={1637} y={809} textAnchor="middle" fill={BLUE} fontSize={36} fontFamily={serif}>
            receiver
          </text>
          <text x={1637} y={843} textAnchor="middle" fill={BLUE} fontSize={24} fontFamily={serif}>
            (me flipped)
          </text>
        </g>

        {/* feedback loop back to social reasoning */}
        <g {...part("feedback")}>
          <polyline
            className="cd-dashed"
            points="1820,525 1820,1048 1432,1048"
            fill="none"
            stroke={LABEL_BLUE}
            strokeWidth={2}
            markerEnd="url(#ah-blue)"
          />
          <polyline
            className="cd-dashed"
            points="1190,1048 452,1048 452,1026"
            fill="none"
            stroke={LABEL_BLUE}
            strokeWidth={2}
            markerEnd="url(#ah-blue)"
          />
          {/* wide invisible strokes make the thin dashed loop easy to hover */}
          <polyline points="1820,525 1820,1048 1432,1048" fill="none" stroke="transparent" strokeWidth={24} />
          <polyline points="1190,1048 452,1048 452,1026" fill="none" stroke="transparent" strokeWidth={24} />
        </g>
      </svg>

      <div className="text-xs text-gray-200">
        <p className="min-h-[2.5rem] text-sm text-gray-600" aria-live="polite">
          {info ? (
            <>
              <span className="font-semibold text-gray-600">
                {info.title}
                {resource && active === "resources" ? ` (${RESOURCE_LABELS[resource]})` : ""}:
              </span>{" "}
              {info.text}
            </>
          ) : (
            ""
          )}
        </p>
      </div>
    </div>
  );
}

export default CommDiagram;
