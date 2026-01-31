import { Composition } from "remotion";
import { ClawcastPromo } from "./ClawcastPromo";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="ClawcastPromo"
        component={ClawcastPromo}
        durationInFrames={450}
        fps={30}
        width={1920}
        height={1080}
      />
    </>
  );
};
