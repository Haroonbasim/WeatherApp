import { useSuspenseQuery } from "@tanstack/react-query";
import { getWeather } from "../../api";
import type { Coords } from "../../types";
import Card from "./Card";

import Arrow from "/src/assets/arrow.svg?react";
import cloudy from "/src/assets/cloudy.svg?react";
import pressure from "/src/assets/pressure.svg?react";
import sunrise from "/src/assets/sunrise.svg?react";
import sunset from "/src/assets/sunset.svg?react";
import UV from "/src/assets/UV.svg?react";
import Wind from "/src/assets/Wind.svg?react";

type Props = {
  coords: Coords;
};

export default function AdditionalInfo({ coords }: Props) {
  const { data } = useSuspenseQuery({
    queryKey: ["weather", coords],
    queryFn: () => getWeather({ lat: coords.lat, lon: coords.lon }),
  });

  return (
    <Card
      title="Additional Weather Info"
      childrenClassName="grid grid-cols-1 md:grid-cols-2 gap-8"
    >
      {rows.map(({ label, value, Icon }) => (
        <div className="flex justify-between" key={value}>
          <div className="flex gap-4">
            <span className="text-gray-500">{label}</span>
            <Icon className="size-8 rounded-full bg-gray-100 p-1 dark:invert" />
          </div>
          <span>
            <FormatComponent value={value} number={data.current[value]} />
          </span>
        </div>
      ))}
    </Card>
  );
}

function FormatComponent({ value, number }: { value: string; number: number }) {
  if (value === "sunrise" || value === "sunset") {
    return new Date(number * 1000).toLocaleTimeString(undefined, {
      hour: "numeric",
      minute: "2-digit",
      hour12: true,
    });
  }

  if (value === "wind_deg") {
    return (
      <Arrow
        className="size-8 rounded-full bg-gray-100 p-1 dark:invert"
        style={{ transform: `rotate(${number}deg)` }}
      />
    );
  }

  return number;
}

const rows = [
  {
    label: "Cloudiness (%)",
    value: "clouds",
    Icon: cloudy,
  },
  {
    label: "UV Index",
    value: "uvi",
    Icon: UV,
  },
  {
    label: "Wind Direction",
    value: "wind_deg",
    Icon: Wind,
  },
  {
    label: "Pressure (hPa)",
    value: "pressure",
    Icon: pressure,
  },
  {
    label: "Sunrise",
    value: "sunrise",
    Icon: sunrise,
  },
  {
    label: "Sunset",
    value: "sunset",
    Icon: sunset,
  },
] as const;