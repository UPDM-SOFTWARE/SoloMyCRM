import React from "react";
import { Composition, Folder } from "remotion";
import { AD_TOTAL_FRAMES, SoloMyCRMAd } from "./ad/SoloMyCRMAd";
import { AD_FPS } from "./ad/AdFramework";
import { HEIGHT, WIDTH } from "./theme";

export const RemotionRoot: React.FC = () => {
  return (
    <Folder name="SoloMyCRM-Ads">
      <Composition
        id="SoloMyCRM-Ad-Web"
        component={SoloMyCRMAd}
        durationInFrames={AD_TOTAL_FRAMES}
        fps={AD_FPS}
        width={WIDTH}
        height={HEIGHT}
      />
    </Folder>
  );
};
