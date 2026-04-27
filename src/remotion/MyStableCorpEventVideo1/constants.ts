export const CONTENT_OSX_COLORS = {
  ink: "#060913",
  panel: "#0f1730",
  slate: "#202c4a",
  text: "#f5f8ff",
  muted: "#95a2c1",
  accent: "#2f86ff",
  accentSoft: "#8ec5ff",
  success: "#34d399",
} as const;


export const myStableCorpBrandColors = {
  primary: "#2E2AFF",
  background: "#F2F2F0",
  text: "#131211",
  card: "#FEFDFE"
}


export const CONTENT_OSX_FPS = 30;
export const CONTENT_OSX_WIDTH = 1920;
export const CONTENT_OSX_HEIGHT = 1080;

export const CONTENT_OSX_SCENE_FRAMES = {
  pain: 3 * CONTENT_OSX_FPS,
  shift: 2 * CONTENT_OSX_FPS,
  ingestion: 4 * CONTENT_OSX_FPS,
  brain: 3 * CONTENT_OSX_FPS,
  output: 4 * CONTENT_OSX_FPS,
  outro: 2 * CONTENT_OSX_FPS,
} as const;

export const CONTENT_OSX_DURATION_IN_FRAMES =
  CONTENT_OSX_SCENE_FRAMES.pain +
  CONTENT_OSX_SCENE_FRAMES.shift +
  CONTENT_OSX_SCENE_FRAMES.ingestion +
  CONTENT_OSX_SCENE_FRAMES.brain +
  CONTENT_OSX_SCENE_FRAMES.output +
  CONTENT_OSX_SCENE_FRAMES.outro;

export const TELEGRAM_COLORS = {
  primary: CONTENT_OSX_COLORS.accent,
  bgDark: CONTENT_OSX_COLORS.ink,
  bgLight: CONTENT_OSX_COLORS.text,
  white: "#ffffff",
} as const;

export const TELEGRAM_FPS = CONTENT_OSX_FPS;
export const TELEGRAM_WIDTH = CONTENT_OSX_WIDTH;
export const TELEGRAM_HEIGHT = CONTENT_OSX_HEIGHT;
export const TELEGRAM_DURATION_IN_FRAMES = CONTENT_OSX_DURATION_IN_FRAMES;
