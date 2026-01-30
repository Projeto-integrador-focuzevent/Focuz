import { Calendar, Clock, MapPin, Navigation } from "lucide-react";
import React from "react";
import { useParams } from "react-router-dom";

import { MapaEventoUnico } from "@/components/mapas/mapa-evento-unico";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { useEventoUnico } from "@/domains/eventos/hooks/use-evento-unico";
import { buscarEnderecoPorCoordenadas } from "@/services/reverseGeocoding";

export function PaginaMapaEventoUnico() {
  const { eventoId } = useParams();
  const { evento } = useEventoUnico({ eventoId: eventoId || "" });
  const [enderecoTexto, setEnderecoTexto] = React.useState<string | null>(null);
  const [endereco, setEndereco] = React.useState<any>(null);

  React.useEffect(() => {
    if (!evento) return;
    buscarEnderecoPorCoordenadas(+evento.latitude, +evento.longitude)
      .then((result) => {
        setEnderecoTexto(result.enderecoCompleto ?? null);
        setEndereco(result);
      })
      .catch(() => {
        setEnderecoTexto(null);
        setEndereco(null);
      });
  }, [evento]);

  if (!evento) return null;

  const formatarData = (data: string) => {
    return new Date(data).toLocaleDateString("pt-BR", {
      day: "2-digit",
      month: "long",
      year: "numeric",
    });
  };

  const formatarHora = (data: string) => {
    return new Date(data).toLocaleTimeString("pt-BR", {
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const abrirNoGoogleMaps = () => {
    const url = `https://www.google.com/maps/search/?api=1&query=${evento.latitude},${evento.longitude}`;
    window.open(url, "_blank");
  };

  return (
    <div className="max-w-7xl container px-4 py-8 mx-auto">
      <div className="space-y-6">
        <div className="space-y-2">
          <h1 className="text-2xl font-bold tracking-tight">
            Localização do Evento
          </h1>
          <p className="text-muted-foreground">
            Veja onde o evento acontecerá e obtenha direções
          </p>
        </div>
        <div className="lg:grid-cols-3 grid grid-cols-1 gap-6">
          <div className="lg:col-span-2">
            <Card className=" justify-center h-full p-0">
              <CardContent className="h-125 lg:h-full rounded-2xl flex items-center justify-center p-0">
                <MapaEventoUnico
                  centro={{
                    latitude: +evento.latitude,
                    longitude: +evento.longitude,
                  }}
                />
              </CardContent>
            </Card>
          </div>

          <div className="space-y-4">
            <Card className="card-hover">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <MapPin className="text-primary w-5 h-5" />
                  Endereço
                </CardTitle>
                <CardDescription>Local do evento</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {endereco ? (
                  <div className="space-y-2 text-sm">
                    {endereco.rua && (
                      <p>
                        <span className="font-medium">Rua: </span>
                        {endereco.rua}
                        {endereco.numero && `, ${endereco.numero}`}
                      </p>
                    )}
                    {endereco.numero && (
                      <p>
                        <span className="font-medium">Numero: </span>
                        {endereco.numero}
                        {endereco.numero && `, ${endereco.numero}`}
                      </p>
                    )}
                    {endereco.bairro && (
                      <p>
                        <span className="font-medium">Bairro: </span>
                        {endereco.bairro}
                      </p>
                    )}
                    {endereco.cidade && (
                      <p>
                        <span className="font-medium">Cidade: </span>
                        {endereco.cidade}
                      </p>
                    )}
                    {endereco.estado && (
                      <p>
                        <span className="font-medium">Estado: </span>
                        {endereco.estado}
                      </p>
                    )}
                    {endereco.cep && (
                      <p>
                        <span className="font-medium">CEP: </span>
                        {endereco.cep}
                      </p>
                    )}
                  </div>
                ) : enderecoTexto ? (
                  <p className="text-sm">{enderecoTexto}</p>
                ) : (
                  <p className="text-muted-foreground text-sm">
                    Carregando endereço...
                  </p>
                )}

                <Separator />

                <button
                  onClick={abrirNoGoogleMaps}
                  className="bg-primary text-primary-foreground hover:bg-primary/90 flex items-center justify-center w-full gap-2 px-4 py-2 transition-colors rounded-md"
                >
                  <Navigation className="w-4 h-4" />
                  Abrir no Google Maps
                </button>

                <div className="bg-muted/50 p-3 rounded-lg">
                  <p className="text-muted-foreground text-xs">
                    <span className="font-medium">Coordenadas:</span>
                    <br />
                    {(+evento.latitude).toFixed(6)},{" "}
                    {(+evento.longitude).toFixed(6)}
                  </p>
                </div>
              </CardContent>
            </Card>

            <Card className="card-hover">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Calendar className="text-primary w-5 h-5" />
                  Data e Horário
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="space-y-1">
                  <p className="text-muted-foreground text-xs font-medium">
                    INÍCIO
                  </p>
                  <div className="flex items-center gap-2 text-sm">
                    <Calendar className="text-muted-foreground w-4 h-4" />
                    <span>{formatarData(evento.data_hora_inicio)}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <Clock className="text-muted-foreground w-4 h-4" />
                    <span>{formatarHora(evento.data_hora_inicio)}</span>
                  </div>
                </div>

                <Separator />

                <div className="space-y-1">
                  <p className="text-muted-foreground text-xs font-medium">
                    TÉRMINO
                  </p>
                  <div className="flex items-center gap-2 text-sm">
                    <Calendar className="text-muted-foreground w-4 h-4" />
                    <span>{formatarData(evento.data_hora_fim)}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <Clock className="text-muted-foreground w-4 h-4" />
                    <span>{formatarHora(evento.data_hora_fim)}</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="card-hover">
              <CardContent className="pt-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-muted-foreground mb-1 text-xs font-medium">
                      CATEGORIA
                    </p>
                    <p className="text-sm font-medium">
                      {evento.categoriaEvento?.titulo || "Não especificado"}
                    </p>
                  </div>
                  {evento.is_evento_pago && (
                    <div className="bg-green-500/10 px-3 py-1 rounded-full">
                      <span className="text-xs font-medium text-green-700">
                        Pago
                      </span>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
