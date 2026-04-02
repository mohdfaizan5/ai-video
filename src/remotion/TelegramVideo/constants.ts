export const TELEGRAM_COLORS = {
  primary: "#FE750A", // primary orange
  bgDark: "#080808", // dark bg
  bgLight: "#E2E2E2", // light bg
  white: "#FFFFFF",
};

export const TELEGRAM_FPS = 30;
export const TELEGRAM_WIDTH = 1920;
export const TELEGRAM_HEIGHT = 1080;
// We've extended the outro duration to a large number of frames (800) so the video 
// lasts until the audio ends naturally. (Total frames: ~1400 / ~45 seconds)
export const TELEGRAM_DURATION_IN_FRAMES = 50 + 70 + 45 + 40 + 68 + 80 + 100 + 60 + 800; 
