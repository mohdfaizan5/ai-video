import React from "react";
import { loadFont } from "@remotion/fonts";
import { staticFile } from "remotion";

void Promise.all([
  loadFont({
    family: "CabinetGrotesk",
    url: staticFile("fonts/CabinetGrotesk/CabinetGrotesk-Regular.woff2"),
    weight: "400",
  }),
  loadFont({
    family: "CabinetGrotesk",
    url: staticFile("fonts/CabinetGrotesk/CabinetGrotesk-Medium.woff2"),
    weight: "500",
  }),
  loadFont({
    family: "CabinetGrotesk",
    url: staticFile("fonts/CabinetGrotesk/CabinetGrotesk-Bold.woff2"),
    weight: "700",
  }),
  loadFont({
    family: "Satoshi",
    url: staticFile("fonts/Satoshi/Satoshi-Regular.woff2"),
    weight: "400",
  }),
  loadFont({
    family: "Satoshi",
    url: staticFile("fonts/Satoshi/Satoshi-Medium.woff2"),
    weight: "500",
  }),
  loadFont({
    family: "Satoshi",
    url: staticFile("fonts/Satoshi/Satoshi-Bold.woff2"),
    weight: "700",
  }),
]);

interface FontLoaderProps {
  children: React.ReactNode;
}

export const FontLoader: React.FC<FontLoaderProps> = ({ children }) => {
  return <>{children}</>;
};
