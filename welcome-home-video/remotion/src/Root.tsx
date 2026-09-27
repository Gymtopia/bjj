import { Composition } from "remotion";
import { Main } from "./Main";
import { FPS, MAIN_DURATION } from "./timing";

export const Root: React.FC = () => (
  <Composition id="Main16x9" component={Main} durationInFrames={MAIN_DURATION} fps={FPS} width={1920} height={1080} />
);
