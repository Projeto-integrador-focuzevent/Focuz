// components/mapas/MapaEvento.tsx
import "leaflet/dist/leaflet.css";

import { MapPin } from "lucide-react";
import React from "react";
import { MapContainer, Marker, TileLayer, useMapEvents } from "react-leaflet";

import type { Coordenadas } from "@/@types/geo";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { buscarCoordenadasPorTexto } from "@/services/geocoding";
import { buscarEnderecoPorCoordenadas } from "@/services/reverseGeocoding";

import { CentralizarMapa } from "./centralizar-mapa";

// =====================
// Tipos
// =====================
type Props = {
  centro: Coordenadas;
  valor?: Coordenadas;
  aoSelecionar: (coords: Coordenadas) => void;
  estado: string;
  cidade: string;
};

// =====================
// Captura clique no mapa
// =====================
function CapturarClique({
  aoSelecionar,
}: {
  aoSelecionar: (c: Coordenadas) => void;
}) {
  useMapEvents({
    click(evento) {
      aoSelecionar({
        latitude: evento.latlng.lat,
        longitude: evento.latlng.lng,
      });
    },
  });

  return null;
}

// =====================
export function MapaEvento({
  centro,
  valor,
  aoSelecionar,
  estado,
  cidade,
}: Props) {
  const [posicao, setPosicao] = React.useState<Coordenadas | undefined>(valor);
  const [busca, setBusca] = React.useState("");
  const [aberto, setAberto] = React.useState(false);
  const [enderecoTexto, setEnderecoTexto] = React.useState<string | null>(null);

  // Sincroniza quando vem valor externo (ex: editar evento)
  React.useEffect(() => {
    setPosicao(valor);
  }, [valor]);

  React.useEffect(() => {
    if (!posicao) return;

    buscarEnderecoPorCoordenadas(posicao.latitude, posicao.longitude)
      .then((endereco) => {
        setEnderecoTexto(endereco.enderecoCompleto ?? null);
      })
      .catch(() => {
        setEnderecoTexto(null);
      });
  }, [posicao]);

  async function pesquisarEndereco() {
    if (!busca.trim()) return;

    console.log(busca);

    const coords = await buscarCoordenadasPorTexto(busca, cidade, estado);

    console.log(coords);
    if (!coords) return;

    setPosicao(coords);
    aoSelecionar(coords);
  }

  const formatarCoordenadas = (coords?: Coordenadas) => {
    if (!coords) return "Nenhuma localização selecionada";
    return `${coords.latitude.toFixed(6)}, ${coords.longitude.toFixed(6)}`;
  };

  return (
    <Dialog open={aberto} onOpenChange={setAberto}>
      <DialogTrigger asChild>
        <Button
          variant="outline"
          className=" justify-start w-full p-6 font-normal text-left"
          type="button"
        >
          <MapPin className="shrink-0 w-4 h-4 mr-2" />
          <div className="flex flex-col gap-0.5 overflow-hidden">
            <span className="text-sm font-medium">
              {posicao ? "Localização selecionada" : "Selecionar localização"}
            </span>
            <span className="text-muted-foreground text-xs truncate">
              {formatarCoordenadas(posicao)}
            </span>
          </div>
        </Button>
      </DialogTrigger>

      <DialogContent className="max-w-[95vw] md:max-w-[85vw] lg:max-w-[75vw] w-full h-[95vh] md:h-[90vh] flex flex-col p-0">
        <DialogHeader className="md:px-6 md:pt-6 md:pb-4 px-4 pt-4 pb-3">
          <DialogTitle className="md:text-xl text-lg">
            Selecionar Localização do Evento
          </DialogTitle>
          <DialogDescription className="md:text-sm text-xs">
            Clique no mapa para marcar a localização ou pesquise por endereço
          </DialogDescription>
        </DialogHeader>

        <div className="md:gap-4 md:px-6 md:pb-6 flex flex-col flex-1 gap-3 px-4 pb-4 overflow-hidden">
          {/* Campo de Pesquisa */}
          <div className="space-y-1.5 md:space-y-2">
            <Label htmlFor="busca-endereco" className="md:text-sm text-xs">
              Pesquisar Endereço
            </Label>
            <div className="flex gap-2">
              <Input
                id="busca-endereco"
                value={busca}
                onChange={(e) => setBusca(e.target.value)}
                placeholder={`Ex: ${cidade}, ${estado}`}
                className="flex-1 text-sm"
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    e.preventDefault();
                    pesquisarEndereco();
                  }
                }}
              />
              <Button
                type="button"
                onClick={pesquisarEndereco}
                className="md:px-4 px-3 text-sm"
              >
                Buscar
              </Button>
            </div>
          </div>

          {/* Mapa */}
          <div className="flex-1 min-h-0 overflow-hidden border rounded-lg">
            <MapContainer
              center={[centro.latitude, centro.longitude]}
              zoom={13}
              className="w-full h-full"
            >
              <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />

              <CapturarClique
                aoSelecionar={(coords) => {
                  setPosicao(coords);
                  aoSelecionar(coords);
                }}
              />

              {posicao && (
                <>
                  <Marker position={[posicao.latitude, posicao.longitude]} />
                  <CentralizarMapa posicao={posicao} />
                </>
              )}
            </MapContainer>
          </div>

          {/* Informações da Localização */}
          {posicao && (
            <div className="bg-muted/50 md:p-4 p-3 border rounded-lg">
              <div className="md:flex-row flex flex-col items-start gap-3">
                <div className="flex items-start flex-1 min-w-0 gap-3">
                  <MapPin className="h-4 w-4 md:h-5 md:w-5 text-primary mt-0.5 shrink-0" />
                  <div className="flex-1 min-w-0 space-y-1">
                    <p className="md:text-sm text-xs font-medium">
                      Localização Selecionada
                    </p>
                    <div className="flex flex-col gap-0.5 text-[10px] md:text-xs text-muted-foreground">
                      <span>Lat: {posicao.latitude.toFixed(6)}</span>
                      <span>Long: {posicao.longitude.toFixed(6)}</span>
                      <span>Endereço final: {enderecoTexto}</span>
                    </div>
                  </div>
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setAberto(false)}
                  className="md:w-auto md:text-sm w-full text-xs"
                >
                  Confirmar
                </Button>
              </div>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
