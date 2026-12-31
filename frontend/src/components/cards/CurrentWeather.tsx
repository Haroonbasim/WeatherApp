import { useSuspenseQuery } from "@tanstack/react-query";
import { getWeather } from "../../api";
import type { Coords } from "../../types";
import Card from "./Card";
import WeatherIcon from "../WeatherIcon";

type Props = {
  coords: Coords;
};

export default function CurrentWeather({ coords }: Props) {
  const { data } = useSuspenseQuery({
    queryKey: ["weather", coords],
    queryFn: () => getWeather({ lat: coords.lat, lon: coords.lon }),
  });

  const localTime = new Intl.DateTimeFormat("en-US", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
    timeZone: data.timezone,
  }).format(new Date(data.current.dt * 1000));

  return (
    <Card
      title="Current Weather"
      className="md:pb-11"
      childrenClassName="flex flex-col items-center gap-6 2xl:justify-between"
    >
      <div className="flex flex-col items-center gap-2">
        <h2 className="text-center text-6xl font-semibold">
          {Math.round(data.current.temp)}°C
        </h2>
        <WeatherIcon src={data.current.weather[0].icon} className="size-14" />
        <h3 className="text-xl capitalize">
          {data.current.weather[0].description}
        </h3>
      </div>

      <div className="flex flex-col gap-2">
        <p className="text-center text-xl">Local Time:</p>
        <h3 className="text-4xl font-semibold">{localTime}</h3>
      </div>

      <div className="flex w-full justify-between">
        <div className="flex flex-col items-center gap-2">
          <p className="text-gray-400">Feels Like</p>
          <p className="text-2xl font-bold">
            {Math.round(data.current.feels_like)}°C
          </p>
        </div>

        <div className="flex flex-col items-center gap-2">
          <p className="text-gray-400">Humidity</p>
          <p className="text-2xl font-bold">{data.current.humidity}%</p>
        </div>

        <div className="flex flex-col items-center gap-2">
          <p className="text-gray-400">Wind</p>
          <p className="text-2xl font-bold">{data.current.wind_speed} m/s</p>
        </div>
      </div>
    </Card>
  );
}