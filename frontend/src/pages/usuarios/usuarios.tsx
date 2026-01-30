import { Plus } from "lucide-react";
import { NavLink, Outlet } from "react-router-dom";

import { TabsNavegacao } from "@/components/tabs-navegacao";
import { Button } from "@/components/ui/button";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { useUsuario } from "@/contexts/usuario-context";
import Head from "@/helpers/head";
import { useIsMobile } from "@/hooks/use-mobile";

export function Usuarios() {
  const { data } = useUsuario();
  const isMobile = useIsMobile();

  const abas = [
    {
      valor: "meuperfil",
      rotaAtiva: "/perfil",
      para: "/perfil",
      label: "Meu Perfil",
      mostrar: !!data,
    },
    {
      valor: "meuseventos",
      rotaAtiva: "/perfil/eventos",
      para: `/perfil/eventos/${data?.id}`,
      label: "Meus Eventos",
      mostrar: !!data,
    },
    {
      valor: "configuracoes",
      rotaAtiva: "/perfil/config",
      para: "/perfil/config",
      label: "Configurações",
      mostrar: !!data,
    },
    {
      valor: "historico",
      rotaAtiva: "/perfil/historico/impulsos",
      para: "/perfil/historico/impulsos",
      label: "Meu Impulsos",
      mostrar: !!data,
    },
  ];

  return (
    <div>
      <Head title="Perfil" />
      <div className="flex items-center justify-between mb-4">
        <h2 className=" text-xl font-semibold">Perfil</h2>

        <div>
          <Tooltip>
            <TooltipTrigger asChild>
              <Button asChild>
                <NavLink to={"/eventos/criar"}>
                  <Plus /> {!isMobile && "Criar novo evento"}
                </NavLink>
              </Button>
            </TooltipTrigger>
            <TooltipContent>
              <p>Criar novo evento</p>
            </TooltipContent>
          </Tooltip>
        </div>
      </div>
      <TabsNavegacao
        abas={abas}
        className="md:mb-6 flex mb-4"
        tabsListClassName="!flex !flex-warap  !h-auto  "
      />
      <div>
        <Outlet />
      </div>
    </div>
  );
}
