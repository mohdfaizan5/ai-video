import { Composition, staticFile } from "remotion";
import { getAudioDurationInSeconds } from "@remotion/media-utils";
import {
  COMP_NAME,
  defaultMyCompProps,
  DURATION_IN_FRAMES,
  VIDEO_FPS,
  VIDEO_HEIGHT,
  VIDEO_WIDTH,
} from "../../types/constants";
import { Main } from "./MyComp/Main";
import { NextLogo } from "./MyComp/NextLogo";
import { TelegramVideo } from "./TelegramVideo/Main";
import { TELEGRAM_DURATION_IN_FRAMES, TELEGRAM_FPS, TELEGRAM_HEIGHT, TELEGRAM_WIDTH } from "./TelegramVideo/constants";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id={COMP_NAME}
        component={Main}
        durationInFrames={DURATION_IN_FRAMES}
        fps={VIDEO_FPS}
        width={VIDEO_WIDTH}
        height={VIDEO_HEIGHT}
        defaultProps={defaultMyCompProps}
      />
      <Composition
        id="NextLogo"
        component={NextLogo}
        durationInFrames={300}
        fps={30}
        width={140}
        height={140}
        defaultProps={{
          outProgress: 0,
        }}
      />
      <Composition
        id="TelegramVideo"
        component={TelegramVideo}
        durationInFrames={TELEGRAM_DURATION_IN_FRAMES}
        fps={TELEGRAM_FPS}
        width={TELEGRAM_WIDTH}
        height={TELEGRAM_HEIGHT}
        calculateMetadata={async () => {
          try {
            const duration = await getAudioDurationInSeconds(staticFile("bg-music.mp3"));
            const frames = Math.ceil(duration * TELEGRAM_FPS);
            return {
              durationInFrames: frames,
            };
          } catch (err) {
            console.log("Audio load error, using default frames:", err);
            return {
              durationInFrames: TELEGRAM_DURATION_IN_FRAMES,
            };
          }
        }}
      />
    </>
  );
};
