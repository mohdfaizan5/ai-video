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
import { PocketFMAd } from "./pocketfm-ad/Main";
import { POCKETFM_DURATION_IN_FRAMES, POCKETFM_FPS, POCKETFM_HEIGHT, POCKETFM_WIDTH } from "./pocketfm-ad/constants";
import { PocketFMAd2 } from "./pocketfm-ad2/Main";
import { 
  POCKETFM_DURATION_IN_FRAMES as POCKETFM2_DURATION_IN_FRAMES, 
  POCKETFM_FPS as POCKETFM2_FPS, 
  POCKETFM_HEIGHT as POCKETFM2_HEIGHT, 
  POCKETFM_WIDTH as POCKETFM2_WIDTH 
} from "./pocketfm-ad2/constants";
import { ContentOSXIntroVideo1 } from "./ContentOSXIntroVideo1/Main";
import {
  CONTENT_OSX_DURATION_IN_FRAMES,
  CONTENT_OSX_FPS,
  CONTENT_OSX_HEIGHT,
  CONTENT_OSX_WIDTH,
} from "./ContentOSXIntroVideo1/constants";
import { MyStableCorpEventVideo1 } from "./MyStableCorpEventVideo1/Main";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id={"MyStableCorpEventVideo1"}
        component={MyStableCorpEventVideo1}
        durationInFrames={CONTENT_OSX_DURATION_IN_FRAMES}
        fps={CONTENT_OSX_FPS}
        width={CONTENT_OSX_WIDTH}
        height={CONTENT_OSX_HEIGHT}
      />
      <Composition
        id={"ContentOSXIntroVideo1"}
        component={ContentOSXIntroVideo1}
        durationInFrames={CONTENT_OSX_DURATION_IN_FRAMES}
        fps={CONTENT_OSX_FPS}
        width={CONTENT_OSX_WIDTH}
        height={CONTENT_OSX_HEIGHT}
      />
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
      <Composition
        id="PocketFMAd"
        component={PocketFMAd}
        durationInFrames={POCKETFM_DURATION_IN_FRAMES}
        fps={POCKETFM_FPS}
        width={POCKETFM_WIDTH}
        height={POCKETFM_HEIGHT}
        defaultProps={{
          fontFamily: "Manrope" as const,
        }}
        calculateMetadata={async () => {
          try {
            const duration = await getAudioDurationInSeconds(staticFile("yourstory.mp3"));
            const frames = Math.ceil(duration * POCKETFM_FPS);
            return {
              durationInFrames: frames,
            };
          } catch (err) {
            console.log("Audio load error, using default frames:", err);        
            return {
              durationInFrames: POCKETFM_DURATION_IN_FRAMES,
            };
          }
        }}
      />
      <Composition
        id="PocketFMAd2"
        component={PocketFMAd2}
        durationInFrames={POCKETFM2_DURATION_IN_FRAMES}
        fps={POCKETFM2_FPS}
        width={POCKETFM2_WIDTH}
        height={POCKETFM2_HEIGHT}
        calculateMetadata={async () => {
          try {
            const duration = await getAudioDurationInSeconds(staticFile("pocketfm-ad2-vo.mp3"));
            const frames = Math.ceil(duration * POCKETFM2_FPS);
            return {
              durationInFrames: frames,
            };
          } catch (err) {
            console.log("Audio load error, using default frames:", err);        
            return {
              durationInFrames: POCKETFM2_DURATION_IN_FRAMES,
            };
          }
        }}
      />
    </>
  );
};
