import { MapContainer, Marker, TileLayer, useMap, useMapEvents } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import { icon } from "leaflet";
import pin from "leaflet/dist/images/marker-icon.png";
import pinRetina from "leaflet/dist/images/marker-icon-2x.png";
import shadow from "leaflet/dist/images/marker-shadow.png";
import type { Coords } from "../types";
import { useTheme } from "./ThemeProvider";
import { useEffect } from "react";
import { MaptilerLayer, MapStyle } from "@maptiler/leaflet-maptilersdk";
const API_KEY = import.meta.env.VITE_API_KEY;

const locationPin = icon({
  iconUrl: pin,
  iconRetinaUrl: pinRetina,
  shadowUrl: shadow,
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  shadowSize: [41, 41],
});

type Props = {
  coords: Coords;
  onMapClick: (lat: number, lon: number) => void;
  mapType: string;
};

export default function Map({ coords, onMapClick, mapType }: Props) {
  const { lat, lon } = coords;
  return (
    <MapContainer
      center={[lat, lon]}
      zoom={5}
      style={{ width: "100%", height: "100%" }}
    >
      <MapClick onMapClick={onMapClick} coords={coords} />
      <MapTileLayer />
      <TileLayer
        opacity={0.7}
        url={`https://tile.openweathermap.org/map/${mapType}/{z}/{x}/{y}.png?appid=${API_KEY}`}
      />
      <Marker position={[lat, lon]} icon={locationPin} alt="Selected location" />
    </MapContainer>
  );
}

function MapClick({
  onMapClick,
  coords,
}: {
  onMapClick: (lat: number, lon: number) => void;
  coords: Coords;
}) {
  const map = useMapEvents({
    click({ latlng }) {
      onMapClick(latlng.lat, latlng.lng);
    },
  });

  useEffect(() => {
    map.panTo([coords.lat, coords.lon]);
  }, [map, coords.lat, coords.lon]);

  useEffect(() => {
    const observer = new ResizeObserver(() => map.invalidateSize({ animate: false }));
    observer.observe(map.getContainer());
    return () => observer.disconnect();
  }, [map]);

  return null;
}
function MapTileLayer() {
  const map = useMap()
  const { theme } = useTheme()

  useEffect(() => {
    const tileLayer = new MaptilerLayer({
      style: theme === "dark" ? MapStyle.BASIC.DARK : MapStyle.BASIC.LIGHT,
      apiKey: "oPTiSSZXFevWtCz7T8pM",
    })

    tileLayer.addTo(map)

    return () => {
      map.removeLayer(tileLayer)
    }
  }, [map, theme])

  return null
}
