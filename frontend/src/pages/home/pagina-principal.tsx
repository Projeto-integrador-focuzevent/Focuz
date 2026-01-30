import {
  Calendar,
  DollarSign,
  Eye,
  Search,
  TrendingUp,
  Zap,
} from "lucide-react";
import React from "react";
import { NavLink } from "react-router-dom";

import BannerSlide from "@/components/banner-slide";
import { SlideEvento } from "@/components/swiper/slide-evento";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useBuscarEventosImpulsionados } from "@/domains/eventos/hooks/use-buscar-eventos-impulsionados";
import { useEventos } from "@/domains/eventos/hooks/use-eventos";
import Head from "@/helpers/head";

import { PaginaPrincipalSkeleton } from "./pagina-principal-skeleton";

export function PaginaPrincipal() {
  const [temMais, setTemMais] = React.useState(false);

  const { data: eventosAgora, loading: loadingEventosAgora } = useEventos({
    pagina: 1,
    itemsPorPagina: 25,
    statusEvento: "agora",
    setTemMais,
  });

  const { data: eventosImpulsionados } = useBuscarEventosImpulsionados();

  const { data: eventosMaisAcessados, loading: loadingEventosMaisAcessados } =
    useEventos({
      pagina: 1,
      itemsPorPagina: 20,
      maisAcessados: true,
      statusEvento: "agoraFuturo",
      setTemMais,
    });

  const { data: eventosPagos, loading: loadingEventosPagos } = useEventos({
    pagina: 1,
    itemsPorPagina: 40,
    isPago: true,
    setTemMais,
  });

  const { data: eventosFuturos, loading: loadingEventosFuturos } = useEventos({
    pagina: 1,
    itemsPorPagina: 25,
    statusEvento: "futuro",
    setTemMais,
  });

  if (
    loadingEventosAgora ||
    loadingEventosMaisAcessados ||
    loadingEventosPagos ||
    loadingEventosFuturos
  ) {
    return <PaginaPrincipalSkeleton />;
  }

  return (
    <>
      <Head title="Home" />
      <div className="@container/main flex flex-1 flex-col gap-2">
        <div className="space-y-4">
          <div className="space-y-2">
            <h1 className="md:text-4xl text-3xl font-bold tracking-tight">
              Descubra Eventos
            </h1>
            <p className="text-muted-foreground md:text-lg text-base">
              Encontre os melhores eventos da sua região
            </p>
          </div>

          <NavLink to="/eventos" className="block">
            <div className="group relative">
              <Search className="left-4 top-1/2 text-muted-foreground group-hover:text-primary absolute z-10 w-5 h-5 transition-colors -translate-y-1/2 pointer-events-none" />
              <Input
                placeholder="Pesquise eventos na sua cidade..."
                className="h-14 hover:border-primary/50 focus-visible:border-primary focus-visible:ring-2 focus-visible:ring-primary pl-12 pr-4 text-base transition-all border-2 shadow-lg cursor-pointer"
                readOnly
              />
            </div>
          </NavLink>
        </div>

        {eventosImpulsionados && eventosImpulsionados.length > 0 && (
          <Card className=" overflow-hidden border-2">
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Zap className="text-primary w-5 h-5" />
                  <CardTitle>Eventos em Destaque</CardTitle>
                </div>
                <Badge variant="secondary" className="gap-1">
                  <TrendingUp className="w-3 h-3" />
                  Impulsionados
                </Badge>
              </div>
              <CardDescription>
                Eventos promovidos que estão acontecendo agora
              </CardDescription>
            </CardHeader>
            <CardContent className="p-0">
              <BannerSlide
                eventos={eventosImpulsionados}
                mostrarControles={true}
                autoplay={true}
                intervalo={5000}
                proporcaoAspecto="largo"
              />
            </CardContent>
          </Card>
        )}

        <div className="md:grid-cols-3 grid grid-cols-1 gap-4">
          <Card className="hover:scale-102 transition-transform duration-300">
            <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
              <CardTitle className="text-sm font-medium">
                Acontecendo Agora
              </CardTitle>
              <Calendar className="text-muted-foreground w-4 h-4" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {eventosAgora?.length || 0}
              </div>
              <p className="text-muted-foreground text-xs">eventos ao vivo</p>
            </CardContent>
          </Card>

          <Card className="hover:scale-102 transition-transform duration-300">
            <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
              <CardTitle className="text-sm font-medium">
                Mais Populares
              </CardTitle>
              <Eye className="text-muted-foreground w-4 h-4" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {eventosMaisAcessados?.length || 0}
              </div>
              <p className="text-muted-foreground text-xs">
                com mais visualizações
              </p>
            </CardContent>
          </Card>

          <Card className="hover:scale-102 transition-transform duration-300">
            <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
              <CardTitle className="text-sm font-medium">
                Eventos Premium
              </CardTitle>
              <DollarSign className="text-muted-foreground w-4 h-4" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {eventosPagos?.length || 0}
              </div>
              <p className="text-muted-foreground text-xs">
                eventos pagos disponíveis
              </p>
            </CardContent>
          </Card>
        </div>

        <Separator />

        <Tabs defaultValue="agora" className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="agora" className="gap-2">
              <Zap className="w-4 h-4" />
              <span className="sm:inline hidden">Agora</span>
            </TabsTrigger>
            <TabsTrigger value="populares" className="gap-2">
              <TrendingUp className="w-4 h-4" />
              <span className="sm:inline hidden">Populares</span>
            </TabsTrigger>
            <TabsTrigger value="pagos" className="gap-2">
              <DollarSign className="w-4 h-4" />
              <span className="sm:inline hidden">Premium</span>
            </TabsTrigger>
            <TabsTrigger value="proximos" className="gap-2">
              <Calendar className="w-4 h-4" />
              <span className="sm:inline hidden">Próximos</span>
            </TabsTrigger>
          </TabsList>

          <TabsContent value="agora" className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-semibold tracking-tight">
                  Eventos Acontecendo Agora
                </h2>
                <p className="text-muted-foreground text-sm">
                  Eventos ao vivo neste momento
                </p>
              </div>
              <Badge variant="outline" className="gap-1">
                <div className="animate-pulse w-2 h-2 bg-green-500 rounded-full" />
                Ao vivo
              </Badge>
            </div>
            <div className="relative">
              <SlideEvento eventos={eventosAgora} autoplay={true} />
            </div>
          </TabsContent>

          <TabsContent value="populares" className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-semibold tracking-tight">
                  Eventos Mais Acessados
                </h2>
                <p className="text-muted-foreground text-sm">
                  Os eventos com maior engajamento
                </p>
              </div>
              <Badge variant="outline" className="gap-1">
                <Eye className="w-3 h-3" />
                Top {eventosMaisAcessados?.length || 0}
              </Badge>
            </div>
            <div className="relative">
              <SlideEvento eventos={eventosMaisAcessados}  autoplay={true}/>
            </div>
          </TabsContent>

          <TabsContent value="pagos" className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-semibold tracking-tight">
                  Eventos Premium
                </h2>
                <p className="text-muted-foreground text-sm">
                  Experiências exclusivas que valem a pena
                </p>
              </div>
              <Badge
                variant="outline"
                className="bg-green-500/10 border-green-500/20 gap-1 text-green-700"
              >
                <DollarSign className="w-3 h-3" />
                Pagos
              </Badge>
            </div>
            <div className="relative">
              <SlideEvento eventos={eventosPagos} autoplay={true} />
            </div>
          </TabsContent>

          <TabsContent value="proximos" className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-semibold tracking-tight">
                  Próximos Eventos
                </h2>
                <p className="text-muted-foreground text-sm">
                  Planeje-se para os eventos futuros
                </p>
              </div>
              <Badge variant="outline" className="gap-1">
                <Calendar className="w-3 h-3" />
                Em breve
              </Badge>
            </div>
            <div className="relative">
              <SlideEvento eventos={eventosFuturos} autoplay={true} />
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </>
  );
}
