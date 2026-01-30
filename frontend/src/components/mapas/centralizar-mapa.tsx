import React from "react";
import { useMapEvents } from "react-leaflet";

import type { Coordenadas } from "@/@types/geo";

export function CentralizarMapa({ posicao }: { posicao?: Coordenadas }) {
  const map = useMapEvents({});

  React.useEffect(() => {
    if (!posicao) return;

    map.setView([posicao.latitude, posicao.longitude], map.getZoom(), {
      animate: true,
    });
  }, [posicao, map]);

  return null;
}
