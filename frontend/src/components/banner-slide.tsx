import Autoplay from "embla-carousel-autoplay";
import React from "react";
import { Link } from "react-router-dom";

import type { EventoImpulsionado } from "@/@types/eventos";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

interface PropriedadesBannerSlide {
  eventos: EventoImpulsionado[];
  autoplay?: boolean;
  intervalo?: number;
  mostrarControles?: boolean;
  proporcaoAspecto?: "video" | "largo" | "quadrado";
  className?: string;
}

const BannerSlide = ({
  eventos,
  autoplay = true,
  intervalo = 8000,
  mostrarControles = false,
  proporcaoAspecto = "largo",
  className = "",
}: PropriedadesBannerSlide) => {
  const classesProporcoesAspecto = {
    video: "aspect-video",
    largo: "aspect-[15/9] md:aspect-[25/9]",
    quadrado: "aspect-square",
  };

  const pluginAutoplay = React.useMemo(() => {
    if (!autoplay) return undefined;

    return Autoplay({
      delay: intervalo,
      stopOnInteraction: false,
      stopOnMouseEnter: false,
    });
  }, [autoplay, intervalo]);

  if (!eventos || eventos.length === 0) {
    return null;
  }

  return (
    <Carousel
      opts={{
        loop: true,
        align: "center",
      }}
      plugins={pluginAutoplay ? [pluginAutoplay] : []}
      className={`w-full mx-auto ${className}`}
    >
      <CarouselContent className="md:-ml-4 -ml-2">
        {eventos.map((evento, indice) => (
          <CarouselItem key={evento.id} className="md:pl-4 pl-2">
            <Link to={`/eventos/impulsionado/unico/${evento.id}`}>
              <div
                className={`relative w-full overflow-hidden rounded-2xl md:rounded-3xl ${classesProporcoesAspecto[proporcaoAspecto]} group`}
              >
                <img
                  src={evento.banner_url}
                  alt={evento.evento.titulo || `Banner ${indice + 1}`}
                  className="group-hover:scale-105 object-cover w-full h-full transition-transform duration-700 ease-out"
                  loading={indice === 0 ? "eager" : "lazy"}
                />

                <div className="bg-linear-to-t from-black/20 to-transparent group-hover:opacity-100 absolute inset-0 transition-opacity duration-300 opacity-0" />
              </div>
            </Link>
          </CarouselItem>
        ))}
      </CarouselContent>

      {mostrarControles && eventos.length > 1 && (
        <>
          <CarouselPrevious className="left-4 md:flex hidden" />
          <CarouselNext className="right-4 md:flex hidden" />
        </>
      )}
    </Carousel>
  );
};

export default BannerSlide;
