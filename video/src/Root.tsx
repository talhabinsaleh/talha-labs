import React from "react";
import { Composition } from "remotion";
import { Explainer, SCENES } from "./Explainer";
import { videos } from "./config";

const ById: React.FC<{ id: string }> = ({ id }) => <Explainer c={videos[id]} />;

export const Root: React.FC = () => (
  <>
    {Object.keys(videos).map((id) => (
      <Composition key={id} id={id} component={ById} durationInFrames={SCENES.total} fps={30} width={1280} height={720} defaultProps={{ id }} />
    ))}
  </>
);
