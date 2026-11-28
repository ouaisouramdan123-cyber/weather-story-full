import { Composition } from "remotion";
import { WeatherShort } from "./videos/weather-story/WeatherShort";

export const Root = () => {
  return (
    <Composition
      id="WeatherShort"
      component={WeatherShort}
      durationInFrames={1674}
      fps={30}
      width={1080}
      height={1920}
    />
  );
};