import "swiper/css";
import "swiper/css/navigation";
import "./slide-evento.css";

import { Autoplay, Navigation } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";

import type { Evento } from "@/@types/eventos";
import { useIsMobile } from "@/hooks/use-mobile";
import { EventoCard } from "@/pages/eventos/evento-card";

interface SlideEventoSProps {
  eventos: Evento[];
  autoplay?: boolean;
  delay?: number;
}

export function SlideEvento({
  eventos,
  autoplay = false,
  delay = 2500,
}: SlideEventoSProps) {
  const isMobile = useIsMobile();

  return (
    <Swiper
      slidesPerView="auto"
      centeredSlides={false}
      spaceBetween={30}
      grabCursor
      navigation={!isMobile}
      loop
      modules={[Navigation, Autoplay]}
      autoplay={
        autoplay
          ? {
              delay,
              disableOnInteraction: true,
            }
          : false
      }
      breakpoints={{
        0: { slidesPerView: 1 },
        480: { slidesPerView: 1.2 },
        640: { slidesPerView: 2 },
        980: { slidesPerView: 2.5 },
        1180: { slidesPerView: 3 },
        1500: { slidesPerView: 4 },
        1800: { slidesPerView: 5 },
        2000: { slidesPerView: 6 },
        2300: { slidesPerView: 7 },
        2500: { slidesPerView: 8 },
      }}
      className="mySwiper"
    >
      {eventos.map((evento) => (
        <SwiperSlide key={evento.id} className=" my-2">
          <EventoCard evento={evento} size="sm" />
        </SwiperSlide>
      ))}
    </Swiper>
  );
}
