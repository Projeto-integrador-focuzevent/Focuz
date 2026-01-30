import React from "react";
import { useLocation } from "react-router-dom";

import { Separator } from "@/components/ui/separator";
import { SidebarTrigger } from "@/components/ui/sidebar";

import { ModeToggle } from "./mode-toggle";

export function SiteHeader() {
  const [titulo, setTitulo] = React.useState("Nova Pagina");
  const location = useLocation();

  React.useEffect(() => {
    if (location.pathname === "/") {
      setTitulo("Home");
    } else if (location.pathname.includes("/eventos")) {
      setTitulo("Eventos");
    } else if (location.pathname.includes("/perfil")) {
      setTitulo("Perfil");
    }
  }, [location]);

  return (
    <header className="flex h-(--header-height) shrink-0 items-center gap-2 border-b transition-[width,height] ease-linear group-has-data-[collapsible=icon]/sidebar-wrapper:h-(--header-height)">
      <div className="lg:gap-2 lg:px-6 flex items-center w-full gap-1 px-4">
        <SidebarTrigger className="-ml-1" />
        <Separator
          orientation="vertical"
          className="mx-2 data-[orientation=vertical]:h-4"
        />
        <h1 className="text-base font-medium">{titulo}</h1>
        <div className="flex items-center gap-2 ml-auto">
          <ModeToggle />
        </div>
      </div>
    </header>
  );
}
