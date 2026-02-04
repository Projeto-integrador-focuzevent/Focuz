import { MapContainer, Marker, TileLayer } from "react-leaflet";

import type { Coordenadas } from "@/@types/geo";

interface MapaEventoUnicoProps {
  centro: Coordenadas;
}

export function MapaEventoUnico({ centro }: MapaEventoUnicoProps) {
  return (
    <MapContainer
      center={[centro.latitude, centro.longitude]}
      zoom={90}
      className="rounded-2xl z-0 w-full h-full"
    >
      <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
      <Marker position={[centro.latitude, centro.longitude]} />
    </MapContainer>
  );
}
