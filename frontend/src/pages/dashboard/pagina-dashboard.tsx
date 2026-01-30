import { Outlet } from "react-router-dom";

import { AppSidebar } from "@/components/app-sidebar";
import { SiteHeader } from "@/components/site-header";
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar";
import { GerenciadorScroll } from "@/helpers/gerenciador-scroll";

import PaginaFooter from "./pagina-footer";

export default function PaginaDashboard() {
  return (
    <SidebarProvider
      style={
        {
          "--sidebar-width": "calc(var(--spacing) * 72)",
          "--header-height": "calc(var(--spacing) * 12)",
        } as React.CSSProperties
      }
    >
      <AppSidebar variant="inset" />
      <SidebarInset>
        <SiteHeader />
        <div className=" md:p-6 flex flex-col flex-1 h-screen p-4">
          <div className=" flex flex-col min-h-screen">
            <div className="mb-25">
              <GerenciadorScroll />
              <Outlet />
            </div>

            <div className=" mt-auto">
              <PaginaFooter />
            </div>
          </div>
        </div>
      </SidebarInset>
    </SidebarProvider>
  );
}
