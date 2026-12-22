import { type CSSProperties, type ReactNode, memo, useEffect, useRef, useState } from "react";
import stanfordBlockS from "../assets/stanford-block-s.png";
import teclSplat from "../assets/tecl-splat.png";
import dgpLogo from "../assets/dgp-logo.png";
import uoftLogo from "../assets/uoft-logo.png";
import { COLORS as HIKER_COLORS, HEAD, WALK, type Pixel } from "./Header/hikerSprite";

const UofTLogo = () => (
  <img src={uoftLogo} alt="University of Toronto" className="inline-block h-[1em] align-[-0.2em]" />
);

// Dates are fractional years: year + (month - 1) / 12
const ym = (year: number, month: number) => year + (month - 1) / 12;

// Today, so ongoing placements always run up to the current date
const today = new Date();
const NOW = ym(today.getFullYear(), today.getMonth() + 1) + (today.getDate() - 1) / 365;

const START = 2020;
// The axis ends at the first year mark after today
const END = Math.ceil(NOW);

type Placement = {
  label: string;
  short: ReactNode;
  where: string;
  with: string;
  start: number;
  end: number;
  dates: string;
  color: string;
  emblem?: () => JSX.Element;
  advisor?: { name: string; href: string };
};

// Autodesk "A" mark, traced from the brand emblem
const AutodeskEmblem = () => (
  <svg viewBox="0 0 919 626" className="inline-block h-[0.9em] w-auto align-[-0.1em] mr-0.5" fill="currentColor">
    <path d="M561 0H897Q919 0 919 21V626H568V521Q568 488 592 473L869 309Q880 300 877 290Q873 277 860 277H567L4 626H0V347Z" />
  </svg>
);

// Stanford wordmark
const StanfordWordmark = () => (
  <svg viewBox="-1 0 642 135" className="inline-block h-[0.9em] w-auto align-[-0.1em]" fill="#8c1515" aria-label="Stanford">
      <path d="M349.92 13.927c5.189-8.984 15.638-13.72 25.76-13.81 9.236-.597 19.685.94 26.156 8.242-3.29 4.339-6.435 8.767-9.725 13.105-3.67-4.211-6.688-10.14-12.617-11.334-5.839-1.807-13.177 1.23-14.696 7.484-2.459 9.924-.976 20.299-1.338 30.422h18.962v11.298h-18.98c0 17.028 0 34.055-.018 51.083-.072 4.826.705 9.598 1.609 14.334 4.338 2.006 9.02 3.037 13.81 3.127-.018 1.175-.036 3.543-.054 4.736-15.51-1.012-31.037-1.32-46.528-.018 0-.994.036-2.983.036-3.977 4.898-.868 10.972-3.145 11.17-9.038 1.899-20.01.615-40.165.995-60.247-3.778 0-7.556 0-11.334-.018.018-1.7.054-3.416.072-5.115 3.832-1.772 7.574-3.742 11.261-5.767 0-11.605-.687-24.15 5.46-34.507zM629.5.099c-10.031 2.313-20.19 4.265-30.493 4.717-.109.94-.308 2.82-.399 3.76 3.832 1.156 10.087.85 10.358 6.2 1.537 10.847.452 21.853.76 32.77-14.768-2.53-31.272-2.367-43.834 6.834-13.756 9.634-18.474 27.603-17.1 43.619.777 12.418 6.994 25.162 18.256 31.217 13.412 7.375 30.567 5.856 43.13-2.64.09 2.513.144 5.025.162 7.538 9.725-2.476 19.668-3.868 29.664-4.447v-4.339c-14.167-2.413-10.25-8.969-11.244-20.117.018-35.031-.525-70.081.74-105.11zM592.75 56.59c5.982-.064 12.066 1.847 16.977 5.182.018 18.853-.037 37.706.035 56.56-10.52 4.826-24.746 4.482-32.989-4.447-7.067-7.556-8.26-18.618-7.628-28.488.705-8.984 2.587-19.251 10.431-24.82 3.93-2.696 8.521-3.94 13.173-3.989zM33.207 11.613c11.912-.723 23.86.054 35.646 1.717-.705 8.387-.633 16.829.018 25.216-1.14 0-3.417.018-4.555.018-.904-5.242-1.844-11.605-7.43-13.937-8.279-3.489-17.968-3.832-26.554-1.338-11.225 3.326-13.069 19.847-4.718 27.06 10.448 9.147 23.246 15.13 33.947 24.005 16.756 13.34 14.57 44.395-5.314 53.74-16.738 7.737-36.387 5.785-53.668.922.108-8.31-.199-16.62-.579-24.92 1.247-.018 3.76-.072 5.025-.09.886 5.224 1.7 11.64 6.996 14.334 9.471 5.314 21.69 5.748 31.525 1.175 12.274-6.779 10.014-26.373-1.465-32.971-9.96-7.67-21.402-13.34-30.603-22C1.283 55.072.018 38.478 6.58 26.638c5.368-9.436 16.196-14.153 26.626-15.021zM103.9 29.382c.94.054 2.838.144 3.778.198-.018 6.309-.018 12.6-.018 18.908h28.922v10.846H107.66c.109 15.184-.235 30.386.163 45.588.398 5.785.56 12.997 5.965 16.54 6.815 4.05 14.967 1.519 21.782-1.138 2.097 5.133-3.235 8.007-6.941 10.14-8.695 4.212-19.305 4.664-28.289 1.158-7.682-2.875-11.388-11.28-11.786-18.98-.922-17.751 0-35.537.145-53.306H77.4l-.055-3.543C89.62 51.165 97.898 40.59 103.9 29.383zm77.4 16.238c-13.031-.133-26.174 6.34-30.361 19.426 1.138.65 3.452 1.933 4.609 2.584 5.007-8.84 16.702-13.376 25.92-8.278 7.23 3.29 7.846 12.128 7.702 19.052-11.37 3.651-23.138 6.526-33.875 11.877-12.87 6.797-14.533 26.065-5.314 36.495 10.864 9.96 28.994 8.35 39.73-1.067 3.272 6.47 11.009 8.948 17.75 7.05 5.875-1.14 9.761-6.037 13.612-10.177-.67-.76-2.024-2.296-2.693-3.074-2.422.615-5.152 2.53-7.52.67-3.073-2.116-2.694-6.364-2.91-9.635.216-14.027.993-28.09.252-42.134-.361-7.267-3.615-14.697-10.05-18.511-5.027-2.79-10.928-4.216-16.852-4.277zm7.67 43.738c.072 9.453 0 18.907.073 28.36-6.056 2.694-13.25 5.189-19.631 2.098-7.809-4.158-7.483-16.593-1.03-21.817 6.2-4.266 13.556-6.273 20.588-8.641z" />
      <path d="M430.43 45.976c-9.525.108-19.36 2.476-26.807 8.676-11.081 8.966-15.888 23.788-15.4 37.706-.055 11.912 3.65 24.62 13.033 32.538 11.08 9.653 27.186 10.61 40.978 7.736 14.55-3.2 25.487-15.943 28.578-30.223 3.326-14.822 1.934-32.048-8.261-44.014-7.845-9.182-20.407-12.654-32.12-12.419zm.127 10.117c5.12.1 10.185 2.202 13.466 6.278 5.947 7.284 7.538 17.082 7.972 26.228.072 9.96-1.193 20.714-7.466 28.848-6.163 7.971-19.449 8.857-26.553 1.68-5.44-5.042-7.466-12.543-8.695-19.593-1.283-9.363-.957-19.107 1.99-28.127 2.06-6.037 6.072-12.147 12.435-14.208a19.221 19.221 0 016.852-1.108zM227.87 51.724c10.106-.163 20.355-1.211 29.682-5.387.325 2.404.578 4.808.777 7.248 10.719-7.013 24.565-9.743 36.839-5.404 8.785 2.946 14.93 11.55 15.708 20.66 1.807 17.336-.814 34.906 1.5 52.205.253 5.44 6.11 6.67 10.358 7.556.018 1.012.018 3.036.036 4.049-14.352-1.14-43.093-.055-43.093-.055l-.054-4.098s10.367-2.915 11.026-5.898c2.368-12.87 1.808-26.174 1.681-39.243-.47-7.809-.271-17.57-7.736-22.324-8.008-4.61-17.823-2.476-26.011.506.054 16.92 0 33.856 0 50.776.235 4.52-.09 9.671 2.856 13.43 2.476 1.718 5.585 2.025 8.423 2.82.018 1.013.036 3.055.036 4.085-14.154-.921-28.343-1.518-42.479-.018 0-1.012.036-3.018.036-4.013 4.302-.994 9.978-2.35 10.791-7.555 1.97-12.472.452-25.216.922-37.797-.18-7.177.615-14.443-.65-21.53-.995-4.844-6.906-4.573-10.63-5.53 0-1.121-.018-3.363-.018-4.484zm252.59-.38c10.124-.145 20.246-1.519 29.863-4.754l.27 7.447c9.726-7.827 24.386-9.815 34.743-2.06l-10.8 16.483c-5.043-7.772-15.274-9.652-23.354-5.694 0 0-.054 34.218.054 51.318.416 3.814-.18 8.767 3.398 11.261 3.453 2.025 7.646 1.916 11.496 2.53 0 1.176-.018 3.562-.018 4.737-15.527-1.049-31.09-1.266-46.618-.036l-.003-4.7c5.005-.854 10.216-2.585 10.975-5.568 2.151-7.357 1.103-15.148 1.32-22.722-.217-12.057.434-24.132-.29-36.17-.054-5.856-6.688-6.38-10.99-7.23.008-1.66-.029-3.365-.035-4.844z" />
  </svg>
);

// MIT logo bars
const MitLogo = () => (
  <svg viewBox="0 0 321 166" className="inline-block h-[0.9em] w-auto align-[-0.1em]" aria-label="MIT">
    <g stroke="#A31F34" strokeWidth={35}>
      <path d="M17.5 0v166m57-166v113m57-113v166m57-166v33m58 20v113" />
      <path stroke="#8A8B8C" d="M188.5 53v113" />
      <path strokeWidth={33} d="M229 16.5h92" />
    </g>
  </svg>
);

// MIT Vis Group logo: "v" in red, "i" in yellow, "s" in gray blocks
const MitVisLogo = () => (
  <svg viewBox="306 336 145 81" className="inline-block h-[1.05em] w-auto align-[-0.15em] mx-0.5" aria-label="Vis">
    <g fill="#B94700">
      <path d="M306.799,397.896c0,1.027,0.833,1.86,1.86,1.86h13.954c1.027,0,1.86-0.833,1.86-1.86v-30.698c0-1.027-0.833-1.86-1.86-1.86h-13.954c-1.027,0-1.86,0.833-1.86,1.860V397.896z" />
      <path d="M323.543,414.64c0,1.027,0.833,1.86,1.86,1.86h13.954c1.028,0,1.86-0.833,1.86-1.86v-13.954c0-1.027-0.833-1.859-1.86-1.859h-13.954c-1.027,0-1.86,0.832-1.86,1.859V414.64z" />
      <path d="M340.287,397.896c0,1.027,0.833,1.86,1.86,1.86h13.954c1.028,0,1.86-0.833,1.86-1.86v-30.698c0-1.027-0.833-1.86-1.86-1.86h-13.954c-1.027,0-1.86,0.833-1.86,1.86V397.896z" />
    </g>
    <g fill="#F0B323">
      <path d="M369.589,414.64c0,1.027,0.833,1.86,1.861,1.86h13.953c1.027,0,1.86-0.833,1.86-1.86v-47.442c0-1.027-0.833-1.86-1.86-1.86H371.45c-1.028,0-1.861,0.833-1.861,1.86V414.64z" />
      <path d="M370.055,352.314c0,1.028,0.833,1.86,1.86,1.86h13.953c1.028,0,1.861-0.833,1.861-1.86V338.36c0-1.027-0.833-1.86-1.861-1.86h-13.953c-1.027,0-1.86,0.833-1.86,1.86V352.314z" />
    </g>
    <g fill="#898D8D">
      <path d="M398.892,376.965c0,1.028,0.833,1.861,1.86,1.861h47.442c1.027,0,1.86-0.833,1.86-1.861v-9.767c0-1.027-0.833-1.86-1.86-1.86h-47.442c-1.027,0-1.86,0.833-1.86,1.86V376.965z" />
      <path d="M417.729,395.803c0,1.027,0.833,1.859,1.86,1.859h9.768c1.027,0,1.86-0.832,1.86-1.859v-9.768c0-1.027-0.833-1.861-1.86-1.861h-9.768c-1.027,0-1.86,0.834-1.86,1.861V395.803z" />
      <path d="M436.566,406.268c0,1.027,0.833,1.86,1.86,1.86h9.768c1.027,0,1.86-0.833,1.86-1.86v-7.675c0-1.027-0.833-1.86-1.860-1.86h-9.768c-1.027,0-1.86,0.833-1.86,1.86V406.268z" />
      <path d="M398.892,383.244c0,1.027,0.833,1.86,1.86,1.86h9.768c1.027,0,1.86-0.833,1.86-1.86v-5.582c0-1.027-0.833-1.86-1.86-1.86h-9.768c-1.027,0-1.86,0.833-1.86,1.86V383.244z" />
      <path d="M398.892,414.64c0,1.027,0.833,1.86,1.86,1.86h47.442c1.027,0,1.86-0.833,1.86-1.86v-9.768c0-1.027-0.833-1.86-1.86-1.86h-47.442c-1.027,0-1.86,0.833-1.86,1.86V414.64z" />
    </g>
  </svg>
);

const PLACEMENTS: Placement[] = [
  {
    label: "Toronto Early Cognition Lab",
    advisor: { name: "Dr. Jessica Sommerville", href: "https://www.tecl.ca/team" },
    short: (
      <>
        <img src={teclSplat} alt="" className="inline-block h-[0.9em] align-[-0.1em] mr-1" />
        Toronto Early Cognition Lab · <UofTLogo />
      </>
    ),
    where: "University of Toronto",
    with: "Dr. Jessica Sommerville",
    start: ym(2020, 6),
    end: ym(2023, 5),
    dates: "Jun 2020 – May 2023",
    color: "#a16207",
  },
  {
    label: "DGP Visualization Group",
    advisor: { name: "Dr. Fanny Chevalier", href: "https://www.dgp.toronto.edu/" },
    short: (
      <>
        <img src={dgpLogo} alt="DGP" className="inline-block h-[1em] align-[-0.25em] mr-1" />
        Vis Group · <UofTLogo />
      </>
    ),
    where: "University of Toronto",
    with: "Dr. Fanny Chevalier",
    start: ym(2020, 9),
    end: ym(2023, 4),
    dates: "Sept 2020 – Apr 2023",
    color: "#1e40af",
  },
  {
    label: "Cognitive Tools Lab",
    advisor: { name: "Dr. Judy Fan", href: "https://cogtoolslab.github.io/people.html" },
    short: (
      <>
        Cognitive Tools Lab · <img src={stanfordBlockS} alt="" className="inline-block h-[0.9em] align-[-0.1em] mr-1" />
        <StanfordWordmark />
      </>
    ),
    where: "Stanford University",
    with: "Dr. Judith Fan",
    start: ym(2023, 8),
    end: ym(2025, 7),
    dates: "Aug 2023 – Jul 2025",
    color: "#713f12",
  },
  {
    label: "MIT Visualization Group",
    advisor: { name: "Dr. Arvind Satyanarayan", href: "https://vis.csail.mit.edu/" },
    short: (
      <>
        <MitVisLogo /> Group · <MitLogo />
      </>
    ),
    where: "MIT CSAIL",
    with: "PhD",
    start: ym(2025, 9),
    end: NOW,
    dates: "Sept 2025 – present",
    color: "#991b1b",
  },
  {
    label: "Autodesk Research",
    short: "Autodesk",
    where: "Autodesk",
    with: "Bon Adriel Aseniero",
    start: ym(2026, 5),
    end: ym(2026, 8),
    dates: "May 2026 – Aug 2026",
    color: "#0f766e",
    emblem: AutodeskEmblem,
  },
];

type Pub = {
  label: string;
  venue: string;
  date: number;
  kind: "paper" | "workshop";
  // id of the matching card in Research Escapades, when there is one
  card?: string;
};

const PUBS: Pub[] = [
  {
    label: "Designing resource allocation tools to promote fair allocation",
    venue: "CHI 2023",
    date: ym(2023, 4),
    kind: "paper",
    card: "resource-allocation-2023",
  },
  {
    label: "RiskFix: Supporting expert validation of predictive timeseries models",
    venue: "EuroVis 2023 Short Papers",
    date: ym(2023, 6),
    kind: "paper",
  },
  {
    label: "Evaluating human and machine understanding of data visualizations",
    venue: "CogSci 2024",
    date: ym(2024, 7),
    kind: "paper",
    card: "human-machine-2024",
  },
  {
    label: "COGGRAPH: Building bridges between cognitive science and computer graphics",
    venue: "CogSci 2024 Workshop",
    date: ym(2024, 7),
    kind: "workshop",
    card: "coggraph-2024",
  },
  {
    label: "Nightingale Workshop: Advancing the science of data and visualization literacy",
    venue: "Workshop",
    date: ym(2025, 7),
    kind: "workshop",
    card: "nightingale-2025",
  },
  {
    label: "iModEst: disentangling -omic impacts on gene expression variation",
    venue: "NAR Genomics and Bioinformatics 2025",
    date: ym(2025, 2),
    kind: "paper",
  },
  {
    label: "Evaluating convergence between two data visualization literacy assessments",
    venue: "Cognitive Research: Principles and Implications 2025",
    date: ym(2025, 3),
    kind: "paper",
    card: "literacy-assessments-2025",
  },
  {
    label: "Measuring and predicting variation in the difficulty of questions about data visualizations",
    venue: "CogSci 2025",
    date: ym(2025, 7),
    kind: "paper",
    card: "question-difficulty-2025",
  },
  {
    label: "Minds in the Making: Cognitive science and design thinking",
    venue: "CogSci 2025 Workshop",
    date: ym(2025, 7),
    kind: "workshop",
    card: "minds-in-the-making-2025",
  },
  {
    label: "Human-centered evaluation of data visualization understanding in vision-language models",
    venue: "Scientific Reports 2026",
    date: ym(2026, 6), // TODO: confirm month
    kind: "paper",
    card: "vlm-evaluation-2026",
  },
  {
    label: "Unconventional communication: making meaning across modalities",
    venue: "CogSci 2026 Workshop",
    date: ym(2026, 7),
    kind: "workshop",
    card: "unconventional-comm-2026",
  },
];

// Sizes are designed for a full-width (768px) timeline and shrink on narrow screens
const FULL_W = 768;
const sizes = (width: number) => {
  const s = Math.min(1, Math.max(0.5, width / FULL_W));
  const advFont = Math.max(10, 13 * s);
  const labelFont = Math.max(12, 20 * s);
  const advH = Math.round(advFont * 1.5);
  const labelH = Math.round(labelFont * 1.3);
  return {
    advFont,
    labelFont,
    advH,
    labelH,
    stripeH: advH + labelH + 6,
    stripeGap: Math.round(8 * s),
    dot: Math.max(18, Math.round(32 * s)),
    dotGap: Math.max(2, Math.round(4 * s)),
    hikerPx: Math.max(1.75, 3.25 * s),
  };
};

// Mini clipped paper stack (the Research Escapades card), 15 x 20
// Mini taped drafting sheet (the workshop card), 15 x 20
const WorkshopIcon = ({ className, size }: { className?: string; size: number }) => (
  <svg viewBox="0 0 15 20" height={size} className={className} style={{ overflow: "visible" }} aria-hidden="true">
    <rect x="1" y="1.5" width="13" height="17" fill="#f6f4ec" stroke="#78716c" strokeWidth={0.7} />
    <g stroke="#466ea0" strokeOpacity={0.35} strokeWidth={0.4}>
      <path d="M1 6.5h13M1 11.5h13M1 16.5h13M5.5 1.5v17M10 1.5v17" />
    </g>
    <rect x="2.5" y="3" width="10" height="14" fill="none" stroke="#3c4450" strokeWidth={0.7} />
    <path d="M2.5 7h10" stroke="#3c4450" strokeWidth={0.6} />
    <rect x="4.5" y="11" width="6" height="3" fill="none" stroke="#991b1b" strokeWidth={0.8} transform="rotate(-8 7.5 12.5)" />
    <path d="M-0.5 3.5l3.2-2.2 1 1.3-3.2 2.2zM15.5 3.5l-3.2-2.2-1 1.3 3.2 2.2z" fill="#e8dcb4" fillOpacity={0.9} />
  </svg>
);

const PaperIcon = ({ className, style, size }: { className?: string; style?: CSSProperties; size: number }) => (
  <svg viewBox="0 0 15 20" height={size} className={className} style={{ overflow: "visible", ...style }} aria-hidden="true">
    <g stroke="#78716c" strokeWidth={0.7} strokeLinejoin="round">
      <rect x="1.5" y="1.5" width="11" height="15" fill="#ebe8dc" transform="rotate(7 1.5 1.5)" />
      <rect x="1.5" y="1.5" width="11" height="15" fill="#f5f3ea" transform="rotate(3.5 1.5 1.5)" />
      <rect x="1.5" y="1.5" width="11" height="15" fill="#fdfdf8" />
    </g>
    <g stroke="#991b1b" strokeWidth={1} strokeLinecap="round">
      <path d="M4.5 5.5h5.5M4 8.5h7M4 11h7M4 13.5h4.5" />
    </g>
    <path d="M1 5.5V1.8a1.3 1.3 0 0 1 2.6 0V8" fill="none" stroke="#6b7280" strokeWidth={0.9} strokeLinecap="round" transform="translate(-0.2 0.2)" />
  </svg>
);

// Pixel me, the same hiker as the header road: 16 x 20, facing right, feet on the last row
const HIKER_COLS = 16;
const HIKER_ROWS = 20;
const toPixels = (lines: string[], top: number): Pixel[] =>
  lines.flatMap((line, y) => [...line].map((c, x): Pixel => [x, y + top, c]));
const HIKER_FRAMES = WALK.map((f) => {
  const bob = f.bob ? 1 : 0;
  return [...toPixels(HEAD, bob), ...toPixels(f.torso, 8 + bob), ...toPixels(f.legs, 15), ...f.extra];
});
// Seconds per walk frame
const FRAME_DUR = 0.12;
// Timeline years per second of walking
const WALK_SPEED = 1.1;
const FADE = 0.25;

// Pixelated underline: a checkered row of pixels over a solid row
const UNDERLINE_H = 6;
const underline = (color: string) => ({
  height: UNDERLINE_H,
  background: `linear-gradient(${color}, ${color}) bottom / 100% 3px no-repeat, repeating-linear-gradient(90deg, ${color} 0 3px, transparent 3px 6px) top / 100% 3px no-repeat`,
});

const Hiker = memo(function Hiker({ frame, px }: { frame: number; px: number }) {
  return (
    <svg
      width={HIKER_COLS * px}
      height={HIKER_ROWS * px}
      shapeRendering="crispEdges"
      className="block"
      aria-hidden="true"
    >
      {HIKER_FRAMES[frame].map(([x, y, c], i) =>
        HIKER_COLORS[c] ? (
          <rect key={i} x={x * px} y={y * px} width={px + 0.05} height={px + 0.05} fill={HIKER_COLORS[c]} />
        ) : null
      )}
    </svg>
  );
});

// Axis runs newest-first: END on the left, START on the right
const pct = (t: number) => ((END - t) / (END - START)) * 100;

// Greedy lane packing so overlapping placements stack
function assignLanes(items: Placement[]) {
  const laneEnds: number[] = [];
  return items.map((p) => {
    let lane = laneEnds.findIndex((end) => end <= p.start);
    if (lane === -1) lane = laneEnds.length;
    laneEnds[lane] = p.end;
    return lane;
  });
}

// Stack publications that land close together below the axis
function assignStacks(items: Pub[]) {
  const sorted = items.map((p, i) => ({ p, i })).sort((a, b) => a.p.date - b.p.date);
  const stacks = new Array(items.length).fill(0);
  let anchor = -Infinity;
  let level = 0;
  for (const { p, i } of sorted) {
    if (p.date - anchor < 0.3) {
      level += 1;
    } else {
      anchor = p.date;
      level = 0;
    }
    stacks[i] = level;
  }
  return stacks;
}

type Hover =
  | { type: "placement"; index: number }
  | { type: "pub"; index: number }
  | null;

const scrollToCard = (id: string) => {
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  document.getElementById(id)?.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "start" });
};

function Timeline() {
  const [hover, setHover] = useState<Hover>(null);
  // Clock in timeline years, running backward from the present: I start
  // walking once the timeline scrolls into view
  const [t, setT] = useState(END);
  const ref = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(FULL_W);

  useEffect(() => {
    if (!ref.current) return;
    const ro = new ResizeObserver(([entry]) => setWidth(entry.contentRect.width));
    ro.observe(ref.current);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setT(START - FADE);
      return;
    }
    let raf = 0;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        io.disconnect();
        const t0 = performance.now();
        const tick = (ms: number) => {
          const next = NOW - ((ms - t0) / 1000) * WALK_SPEED;
          setT(Math.max(next, START - FADE));
          if (next > START - FADE) raf = requestAnimationFrame(tick);
        };
        raf = requestAnimationFrame(tick);
      },
      { threshold: 0.4 }
    );
    if (ref.current) io.observe(ref.current);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, []);

  const sz = sizes(width);
  const lanes = assignLanes(PLACEMENTS);
  const laneCount = Math.max(...lanes) + 1;
  const stripesH = laneCount * (sz.stripeH + sz.stripeGap);
  const stacks = assignStacks(PUBS);
  const maxStack = Math.max(...stacks);
  const axisY = stripesH + 12;
  const dotsH = (maxStack + 1) * (sz.dot + sz.dotGap);
  const totalH = axisY + dotsH + 32;

  // I walk along the axis from the present back to my first placement, then fade out
  const firstStart = Math.min(...PLACEMENTS.map((p) => p.start));
  const hikerOpacity = t > NOW ? 0 : Math.min(1, Math.max(0, 1 - (firstStart - t) / FADE));
  const hikerFrame = Math.floor(Math.max(0, NOW - t) / WALK_SPEED / FRAME_DUR) % HIKER_FRAMES.length;

  const years = Array.from({ length: END - START + 1 }, (_, i) => START + i);

  let tip: { style: CSSProperties; title: string; lines: string[]; color: string } | null =
    null;
  if (hover?.type === "placement") {
    const p = PLACEMENTS[hover.index];
    tip = {
      style: {
        left: `${Math.min(Math.max(pct((p.start + p.end) / 2), 15), 85)}%`,
        top: totalH + 2,
        transform: "translateX(-50%)",
        maxWidth: "min(22rem, 90vw)",
      },
      title: p.label,
      lines: [p.where, p.with, p.dates],
      color: p.color,
    };
  } else if (hover?.type === "pub") {
    const p = PUBS[hover.index];
    // Beside the icon, on whichever side has more room
    const x = pct(p.date);
    const onRight = x < 50;
    const room = onRight ? 100 - x : x;
    // Half the icon at its hovered (1.5x) size, plus a gap
    const offset = ((sz.dot * 15) / 20 / 2) * 1.5 + 8;
    tip = {
      style: {
        [onRight ? "left" : "right"]: `calc(${onRight ? x : 100 - x}% + ${offset}px)`,
        top: axisY + stacks[hover.index] * (sz.dot + sz.dotGap),
        transform: "translateY(-50%)",
        maxWidth: `min(22rem, calc(${room}% - ${offset}px))`,
      },
      title: p.label,
      lines: [p.venue],
      color: p.kind === "paper" ? "#991b1b" : "#374151",
    };
  }

  return (
    <div ref={ref} className="mt-8 mb-4 select-none">
      <div className="flex flex-wrap items-center gap-x-4 gap-y-1 mb-3 text-sm text-gray-600">
        <span className="flex items-center gap-1">
          <span className="inline-block w-8" style={underline("#6b7280")} />
          placement
        </span>
        <span className="flex items-center gap-1">
          <PaperIcon size={sz.dot} />
          paper
        </span>
        <span className="flex items-center gap-1">
          <WorkshopIcon size={sz.dot} />
          workshop
        </span>
      </div>
      <div className="relative mx-2" style={{ height: totalH }}>
        {PLACEMENTS.map((p, i) => {
          const active = hover?.type === "placement" && hover.index === i;
          const head = Math.min(Math.max(t, p.start), p.end);
          const top = lanes[i] * (sz.stripeH + sz.stripeGap);
          // The whole sign links to the lab or advisor website, when there is one
          const Sign = p.advisor ? "a" : "div";
          const link = p.advisor && { href: p.advisor.href, target: "_blank", rel: "noreferrer" };
          return (
            <Sign
              key={p.label}
              {...link}
              className="absolute block overflow-hidden cursor-pointer transition-opacity"
              style={{
                left: `${pct(p.end)}%`,
                width: `${pct(p.start) - pct(p.end)}%`,
                top,
                height: sz.stripeH,
                color: p.color,
                opacity: hover && !active ? 0.35 : 1,
              }}
              onMouseEnter={() => setHover({ type: "placement", index: i })}
              onMouseLeave={() => setHover(null)}
              onClick={() => setHover({ type: "placement", index: i })}
            >
              {/* The underline is always there; only the sign above it gets revealed */}
              <div
                style={{
                  // Reveal from the end (left) toward the start (right) as I walk past
                  clipPath: `inset(0 ${((head - p.start) / (p.end - p.start)) * 100}% 0 0)`,
                }}
              >
                <div
                  className="px-1 whitespace-nowrap overflow-hidden text-ellipsis"
                  style={{ fontSize: sz.advFont, height: sz.advH, lineHeight: `${sz.advH}px` }}
                >
                  {p.advisor && (
                    <span className="underline decoration-dotted underline-offset-2">
                      {p.advisor.name}'s
                    </span>
                  )}
                </div>
                <div
                  className="px-1 font-medium whitespace-nowrap overflow-hidden text-ellipsis"
                  style={{ fontSize: sz.labelFont, lineHeight: `${sz.labelH}px` }}
                >
                  {p.emblem && <p.emblem />}
                  {p.short}
                </div>
              </div>
              <div style={underline(p.color)} />
            </Sign>
          );
        })}

        <div
          className="absolute left-0 right-0 bg-gray-400"
          style={{ top: axisY, height: 1 }}
        />
        {years.map((y) => (
          <div
            key={y}
            className="absolute text-xs sm:text-sm text-gray-500 -translate-x-1/2"
            style={{ left: `${pct(y)}%`, top: axisY + dotsH + 6 }}
          >
            <div
              className="absolute left-1/2 bg-gray-300"
              style={{ width: 1, height: dotsH + 6, top: -(dotsH + 6) }}
            />
            {y}
          </div>
        ))}

        {PUBS.map((p, i) => {
          const active = hover?.type === "pub" && hover.index === i;
          // Icons jump down to the matching card, when there is one
          const Icon = p.card ? "a" : "div";
          return (
            <Icon
              key={p.label}
              {...(p.card && { href: `#${p.card}`, "aria-label": p.label })}
              className={
                "absolute block -translate-x-1/2 transition-transform " +
                (p.card ? "cursor-pointer" : "cursor-default") +
                (active ? " scale-150" : "")
              }
              style={{
                left: `${pct(p.date)}%`,
                top: axisY - sz.dot / 2 + stacks[i] * (sz.dot + sz.dotGap),
                width: (sz.dot * 15) / 20,
                height: sz.dot,
              }}
              onMouseEnter={() => setHover({ type: "pub", index: i })}
              onMouseLeave={() => setHover(null)}
              onClick={(e) => {
                setHover({ type: "pub", index: i });
                if (!p.card || e.metaKey || e.ctrlKey || e.shiftKey) return;
                e.preventDefault();
                scrollToCard(p.card);
              }}
            >
              {p.kind === "paper" ? <PaperIcon className="block" size={sz.dot} /> : <WorkshopIcon className="block" size={sz.dot} />}
            </Icon>
          );
        })}

        {hikerOpacity > 0 && (
          <div
            className="absolute z-[1] pointer-events-none"
            style={{
              left: `${pct(t)}%`,
              top: axisY - HIKER_ROWS * sz.hikerPx,
              opacity: hikerOpacity,
            }}
          >
            <Hiker frame={hikerFrame} px={sz.hikerPx} />
          </div>
        )}

        {tip && (
          <div
            className="absolute z-10 px-3 py-2 text-xs sm:text-sm bg-gray-100 rounded pointer-events-none w-max"
            style={tip.style}
          >
            <div className="font-semibold" style={{ color: tip.color }}>
              {tip.title}
            </div>
            {tip.lines.map((l) => (
              <div key={l} className="text-gray-700">
                {l}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default Timeline;
