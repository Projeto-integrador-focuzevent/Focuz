import {
  IconCreditCard,
  IconListDetails,
  IconSettings,
} from "@tabler/icons-react";
import { CalendarPlus, House, User } from "lucide-react";
import * as React from "react";

import { NavMain } from "@/components/nav-main";
import { NavSecondary } from "@/components/nav-secondary";
import { NavUser } from "@/components/nav-user";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";
import { useUsuario } from "@/contexts/usuario-context";

import { BotaoLoginCadastro } from "./botao-login-cadastro";
import { LogoFocuz } from "./logo-focuz";

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  const { login } = useUsuario();
  const { data } = useUsuario();

  const dataApp = {
    navMain: [
      {
        title: "Home",
        url: "/",
        icon: House,
      },
      {
        title: "Eventos",
        url: "/eventos",
        icon: IconListDetails,
      },
    ],
    navSecondary: [
      {
        title: "Meus Impulsos",
        url: "/perfil/historico/impulsos",
        icon: IconCreditCard,
      },
      {
        title: "Configurações",
        url: "/perfil/config",
        icon: IconSettings,
      },
      {
        title: "Meus Eventos",
        url: `/perfil/eventos/${data?.id}`,
        icon: CalendarPlus,
      },
      {
        title: "Meu perfil",
        url: "/perfil",
        icon: User,
      },
    ],
  };

  return (
    <Sidebar collapsible="offcanvas" {...props}>
      <SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton
              asChild
              className="data-[slot=sidebar-menu-button]:p-1.5!"
            >
              <LogoFocuz />
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>
      <SidebarContent>
        <NavMain items={dataApp.navMain} />
        {/* <NavDocuments items={data.documents} /> */}

        {login && (
          <NavSecondary items={dataApp.navSecondary} className="mt-auto" />
        )}
      </SidebarContent>
      <SidebarFooter>
        {login ? <NavUser /> : <BotaoLoginCadastro />}
      </SidebarFooter>
    </Sidebar>
  );
}
