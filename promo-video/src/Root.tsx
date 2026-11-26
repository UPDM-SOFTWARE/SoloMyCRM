import React from "react";
import { Composition, Folder } from "remotion";
import { ToolkitShowcase } from "./lab/ToolkitShowcase";
import { FPS, HEIGHT, WIDTH } from "./theme";

export const RemotionRoot: React.FC = () => {
  return (
    <Folder name="Herramientas-Visuales">
      <Composition
        id="ToolkitShowcase"
        component={ToolkitShowcase}
        durationInFrames={300}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
    </Folder>
  );
};
