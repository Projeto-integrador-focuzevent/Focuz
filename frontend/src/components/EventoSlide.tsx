import Autoplay from "embla-carousel-autoplay";
import React from "react";

import type { Evento } from "@/@types/eventos";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { EventoCard } from "@/pages/eventos/evento-card";

import { Card } from "./ui/card";

interface EventoSlideProps {
  eventos: Evento[];
  titulo: string;
  intervalo?: number;
  autoplay?: boolean;
  mostrarControles?: boolean;
  className?: string;
}

const EventoSlide = ({
  eventos,
  titulo,
  intervalo = 5000,
  autoplay = true,
  mostrarControles = true,
  className = "",
}: EventoSlideProps) => {
  const pluginAutoplay = React.useRef(
    Autoplay({
      delay: intervalo,
      stopOnInteraction: true,
      stopOnMouseEnter: true,
    })
  );

  if (!eventos || eventos.length === 0) {
    return null;
  }

  const obterClasseColunas = () => {
    if (eventos.length === 1) return "basis-full";
    if (eventos.length === 2) return "basis-full sm:basis-1/2";
    return "basis-full sm:basis-1/2 lg:basis-1/3 2xl:basis-1/4";
  };

  const deveExibirControles = mostrarControles && eventos.length > 1;

  return (
    <Card className={`w-full p-2 bg-muted ${className}`}>
      <h2 className="dark:text-gray-100 sm:text-xl md:text-2xl mb-6 text-lg font-semibold text-gray-900">
        {titulo}
      </h2>

      <Carousel
        className="w-full"
        opts={{
          align: "start",
          loop: eventos.length > 3,
          skipSnaps: false,
          dragFree: false,
        }}
        plugins={autoplay ? [pluginAutoplay.current] : []}
      >
        <CarouselContent className="md:-ml-4 -ml-2">
          {eventos.map((evento) => (
            <CarouselItem
              key={evento.id}
              className={`pl-2 md:pl-4 ${obterClasseColunas()}`}
            >
              <div className="group hover:-translate-y-1 relative h-full transition-all duration-300">
                <EventoCard evento={evento} size="md" />

                <div className="-z-10 bg-linear-to-b from-transparent to-black/5 blur-xl group-hover:opacity-100 absolute inset-0 transition-opacity duration-300 rounded-lg opacity-0" />
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>

        {deveExibirControles && (
          <>
            <CarouselPrevious className="md:flex hover:scale-110 left-0 hidden transition-transform -translate-x-1/2" />
            <CarouselNext className="md:flex hover:scale-110 right-0 hidden transition-transform translate-x-1/2" />
          </>
        )}
      </Carousel>

      {eventos.length > 1 && (
        <div className="mt-4 text-center">
          <p className="dark:text-gray-400 text-sm text-gray-500">
            {eventos.length} {eventos.length === 1 ? "evento" : "eventos"}{" "}
            disponíveis
          </p>
        </div>
      )}
    </Card>
  );
};

export default EventoSlide;
