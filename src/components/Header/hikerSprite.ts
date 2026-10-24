// Pixel hiker pieces shared by the header road and the gallery road scene. Facing right, 16 cols wide.
export const HEAD = [
  "....H.HH.H......",
  "...HHHHHHHH.....",
  "..HHHHHHHHHH....",
  "..HHHHSSSHSS....",
  "..HHHSSSSESS....",
  "..HHHSSSSSSSS...",
  "..HHHSSSSSS.....",
  "..HH.SSSSS......",
];

export const TORSO_WAVE = [
  "..HHRRRRR.......",
  ".BBRRRRRRRR.....",
  ".BBRRRRRRR......",
  ".BBRRRRRR.......",
  ".BBRRRRRR.......",
  "...RRRRRR.......",
  "...PPPPPP.......",
];

export const LEGS_STAND = [
  "....PPPP........",
  "....PPPP........",
  "....PP.PP.......",
  "....PP.PP.......",
  "...KKK.KKK......",
];

export const COLORS: Record<string, string> = {
  H: "#1c1917", // curly hair + mullet
  E: "#1c1917", // eye
  S: "#a0673a", // skin
  R: "#b91c1c", // shirt
  B: "#4d5b2a", // backpack
  P: "#1e3a8a", // pants
  K: "#44403c", // boots
  W: "#92400e", // walking stick
};

// Walk and wave frames. Feet sit on row 19.
export const TORSO_FWD = [
  "..HHRRRRR.......",
  ".BBRRRRRRR......",
  ".BBRRRRRRRRRS...",
  ".BBRRRRRR.......",
  ".BBRRRRRR.......",
  "...RRRRRR.......",
  "...PPPPPP.......",
];
export const TORSO_MID = [
  "..HHRRRRR.......",
  ".BBRRRRRRR......",
  ".BBRRRRRRRR.....",
  ".BBRRRRRRRRS....",
  ".BBRRRRRR.......",
  "...RRRRRR.......",
  "...PPPPPP.......",
];
export const LEGS_STRIDE = [
  "...PP..PP.......",
  "..PP....PP......",
  "..PP....PP......",
  ".PP......PP.....",
  ".KK......KKK....",
];
export const LEGS_PASS = [
  "....PPPP........",
  "....PPPP........",
  "....PP.PP.......",
  "....PP..PP......",
  "....KK...KK.....",
];
export const LEGS_TOEOFF = [
  "...PP..PP.......",
  "..PP....PP......",
  ".PP......PP.....",
  ".P........PP....",
  "KK........KKK...",
];

export type Pixel = [x: number, y: number, c: string];
export const stick = (x: number, top: number): Pixel[] =>
  Array.from({ length: 20 - top }, (_, i) => [x, top + i, "W"]);

export interface Frame {
  bob?: boolean;
  torso: string[];
  legs: string[];
  extra: Pixel[];
}
export const WALK: Frame[] = [
  { torso: TORSO_FWD, legs: LEGS_STRIDE, extra: stick(13, 6) },
  { torso: TORSO_MID, legs: LEGS_PASS, extra: stick(12, 7), bob: true },
  { torso: TORSO_FWD, legs: LEGS_TOEOFF, extra: stick(13, 6) },
  { torso: TORSO_MID, legs: LEGS_PASS, extra: stick(12, 7), bob: true },
];
export const WAVE_ARM_UP: Pixel[] = [[11, 8, "R"], [12, 8, "R"], [12, 7, "R"], [13, 7, "R"], [13, 6, "S"], [13, 5, "S"], [14, 5, "S"], [14, 4, "S"]];
export const WAVE_ARM_OUT: Pixel[] = [[11, 9, "R"], [12, 9, "R"], [12, 8, "R"], [13, 8, "R"], [14, 7, "S"], [14, 6, "S"], [15, 6, "S"], [15, 5, "S"]];
export const IDLE: Frame[] = [
  { torso: TORSO_WAVE, legs: LEGS_STAND, extra: [...stick(15, 8), ...WAVE_ARM_UP] },
  { torso: TORSO_WAVE, legs: LEGS_STAND, extra: [...stick(15, 8), ...WAVE_ARM_OUT] },
];
