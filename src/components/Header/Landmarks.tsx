// Small pixel-art landmarks that stand beside the hiker's road.
const COLORS: Record<string, string> = {
  D: "#4b5563", // dark grey
  G: "#9ca3af", // concrete / steel
  L: "#94a3b8", // slate
  s: "#cbd5e1", // silver
  S: "#64748b", // dark slate
  M: "#dc2626", // maple red
  T: "#78350f", // wood
  O: "#c2410c", // international orange
  K: "#1f2937", // tyres
  F: "#0f766e", // bike frame
  g: "#16a34a", // needles
  d: "#166534", // needle shadow
  N: "#d6d3d1", // limestone
  n: "#a8a29e", // limestone shadow
  C: "#d6b98c", // sandstone
  c: "#b08d57", // sandstone shadow
  R: "#b45309", // roof tile
  Y: "#ca8a04", // mosaic gold
  b: "#1d4ed8", // mosaic blue
  P: "#5f9e8f", // copper patina
};

export interface Landmark {
  name: string;
  rows: string[];
}

export const LANDMARKS: Landmark[] = [
  {
    name: "CN Tower",
    rows: [
      "....D....",
      "....D....",
      "....D....",
      "....D....",
      "....G....",
      "....G....",
      "...GGG...",
      "....G....",
      "....G....",
      "..DDDDD..",
      ".DGGGGGD.",
      "..DDDDD..",
      "...GGG...",
      "...GGG...",
      "...GGG...",
      "...GGG...",
      "..GGGGG..",
      "..GGGGG..",
      "..GG.GG..",
      "..GG.GG..",
      ".GGG.GGG.",
      ".GG...GG.",
      "GGG...GGG",
      "GG.....GG",
    ],
  },
  {
    name: "Convocation Hall",
    rows: [
      ".......P.......",
      ".....PPPPP.....",
      "...PPPPPPPPP...",
      "..PPPPPPPPPPP..",
      ".CCCCCCCCCCCCC.",
      ".CDCDCDCDCDCDC.",
      ".CCCCCCCCCCCCC.",
      "..NNNNNNNNNNN..",
      "..NDNDNDNDNDN..",
      "..NDNDNDNDNDN..",
      "CCNDNDNDNDNDNCC",
      "ccccccccccccccc",
    ],
  },
  {
    name: "Maple leaf",
    rows: [
      "....M....",
      ".M..M..M.",
      ".MMMMMMM.",
      "MMMMMMMMM",
      ".MMMMMMM.",
      "..MMMMM..",
      ".MM.M.MM.",
      "....M....",
      "....T....",
      "....T....",
      "....T....",
      "....T....",
      "....T....",
    ],
  },
  {
    name: "Science World",
    rows: [
      "....LSLSL....",
      "..LSLsLSLSL..",
      ".LsLSLsLSLsL.",
      ".SLsLSLsLSLS.",
      "LSLSLsLSLsLSL",
      "LsLSLSLsLSLsL",
      ".LSLsLSLSLsL.",
      ".SLSLsLSLsLS.",
      "..LsLSLsLSL..",
      "....LSLSL....",
      ".....DDD.....",
      "..DDDDDDDDD..",
    ],
  },
  {
    name: "Golden Gate Bridge",
    rows: [
      ".....OO........OO.....",
      ".....OO........OO.....",
      "....OOOO......OOOO....",
      "...O.OO.O....O.OO.O...",
      "..O..OO..O..O..OO..O..",
      ".O...OO...OO...OO...O.",
      "O....OO........OO....O",
      "OOOOOOOOOOOOOOOOOOOOOO",
      ".....OO........OO.....",
      ".....OO........OO.....",
      ".....OO........OO.....",
    ],
  },
  {
    name: "Bike",
    rows: [
      "..KK.....KK.",
      "...F.....F..",
      "...FFFFFFF..",
      ".KKKF..FKKK.",
      "K...KFFK...K",
      "K.KFKF.K.K.K",
      "K...K..K...K",
      ".KKK....KKK.",
    ],
  },
  {
    name: "Gateway Arch",
    rows: [
      ".....GGGGG.....",
      "....GG...GG....",
      "...GG.....GG...",
      "...G.......G...",
      "..GG.......GG..",
      "..G.........G..",
      "..G.........G..",
      ".GG.........GG.",
      ".G...........G.",
      ".G...........G.",
      ".G...........G.",
      "GG...........GG",
      "G.............G",
      "G.............G",
      "G.............G",
      "GG...........GG",
    ],
  },
  {
    name: "Conifer",
    rows: [
      "....g....",
      "...ggg...",
      "..ggdgg..",
      "...ggg...",
      "..ggggg..",
      ".ggdggdg.",
      "..ggggg..",
      ".ggggggg.",
      "ggdgggdgg",
      ".ggggggg.",
      "ggggdgggg",
      "....T....",
      "....T....",
    ],
  },
  {
    name: "MIT Great Dome",
    rows: [
      "........N........",
      "......NNNNN......",
      ".....NNNNNNN.....",
      "....NNNNNNNNN....",
      "....nnnnnnnnn....",
      "..NNNNNNNNNNNNN..",
      ".NNNNNNNNNNNNNNN.",
      ".nnnnnnnnnnnnnnn.",
      ".NDNDNDNDNDNDNDN.",
      ".NDNDNDNDNDNDNDN.",
      ".NDNDNDNDNDNDNDN.",
      "NNNNNNNNNNNNNNNNN",
      "nnnnnnnnnnnnnnnnn",
    ],
  },
  {
    name: "Stanford Memorial Church",
    rows: [
      "........c........",
      ".......RRR.......",
      "......RRRRR......",
      ".....RRRRRRR.....",
      "....RRRRRRRRR....",
      "...CYYYYYYYYYC...",
      "...CYYbYYYbYYC...",
      "...CYYYYYYYYYC...",
      "RRRCCCCCCCCCCCRRR",
      "CCCCCCCCCCCCCCCCC",
      "CCDCCDCCDCCDCCDCC",
      "CCDCCDCCDCCDCCDCC",
      "ccccccccccccccccc",
    ],
  },
];

// Draws a landmark with its bottom centre at (x, y), tilted by angle degrees so its base sits flush on the road.
export function LandmarkSprite({ landmark, x, y, angle, px }: { landmark: Landmark; x: number; y: number; angle: number; px: number }) {
  const { rows } = landmark;
  const w = rows[0].length * px;
  const h = rows.length * px;
  return (
    <g transform={`translate(${x}, ${y}) rotate(${angle}) translate(${-w / 2}, ${-h})`}>
      <title>{landmark.name}</title>
      {rows.flatMap((row, j) =>
        [...row].map((c, i) =>
          COLORS[c] ? <rect key={`${i}-${j}`} x={i * px} y={j * px} width={px} height={px} fill={COLORS[c]} /> : null
        )
      )}
    </g>
  );
}
