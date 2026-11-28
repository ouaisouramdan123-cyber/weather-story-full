import { useVideoConfig, useCurrentFrame } from "remotion";
import * as THREE from "three";
import { Canvas, useFrame, useThree } from "@remotion/three";
import { story, worldAt, actorsAt, fxAt, camAt, dofAt, focusAt } from "./story";

const FPS = 30;
const TOTAL = story.TOTAL;

export const WeatherShort = () => {
  const { fps, width, height } = useVideoConfig();
  const frame = useCurrentFrame();

  return (
    <Canvas
      camera={{ position: [0, 0, 0] }}
      style={{ width, height }}
      gl={{ alpha: false, antialias: true, preserveDrawingBuffer: false }}
    >
      <WeatherWorld frame={frame} />
      <WeatherCharacters frame={frame} />
      <WeatherEffects frame={frame} />
      <WeatherCamera frame={frame} />
    </Canvas>
  );
};

const WeatherWorld = ({ frame }: { frame: number }) => {
  const { scene } = useThree();
  const world = worldAt(frame);

  useFrame(() => {
    // World objects would be added/updated here
  });

  return <group />;
};

const WeatherCharacters = ({ frame }: { frame: number }) => {
  return <group />;
};

const WeatherEffects = ({ frame }: { frame: number }) => {
  return <group />;
};

const WeatherCamera = ({ frame }: { frame: number }) => {
  const { camera } = useThree();
  const cam = story.camAt(1, frame);
  const dof = story.dofAt(frame);

  useFrame(() => {
    camera.position.set(...cam.pos);
    camera.lookAt(...cam.look);
    camera.fov = cam.fov;
    camera.rotation.z = cam.roll;
    camera.updateProjectionMatrix();
  });

  return <group />;
};