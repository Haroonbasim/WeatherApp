import type { Dispatch, SetStateAction } from "react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../ui/select";

type Props = {
  location: string;
  setLocation:Dispatch<SetStateAction<string>>;
};

export default function LocationDropdown({ location, setLocation }: Props) {
  return (
    <Select value={location} onValueChange={(value) => setLocation(value)}>
      <SelectTrigger className="w-full xs:w-[180px]">
        <SelectValue placeholder="Locations" />
      </SelectTrigger>
      <SelectContent className="z-1001">
        {location === "Custom" && (
          <SelectItem value="Custom">Custom</SelectItem>
        )}
        {locations.map(city => (
          <SelectItem key={city} value={city}>
            {city}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}

const locations = [
  "Karachi",
  "Lahore",
  "Faisalabad",
  "Rawalpindi",
  "Gujranwala",
  "Multan",
  "Hyderabad",
  "Peshawar",
  "Quetta",
  "Islamabad",
  "Sargodha",
  "Sialkot",
  "Bahawalpur",
  "Jhang",
  "Sheikhupura",
  "Gujrat",
  "Sukkur",
  "Larkana",
  "Sahiwal",
  "Okara",
  "Rahim Yar Khan",
  "Kasur",
  "Dera Ghazi Khan",
  "Mardan",
  "Nawabshah",
  "Mingora",
  "Hafizabad",
  "Chiniot",
  "Jhelum",
  "Khanewal",
  "Sadiqabad",
  "Turbat",
  "Mirpur Khas",
  "Abbottabad",
  "Dera Ismail Khan",
  "Jacobabad",
  "Chakwal",
  "Khuzdar",
  "Gwadar",
  "Gilgit",
  "Skardu",
  "Muzaffarabad",
];
