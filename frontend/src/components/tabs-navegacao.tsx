// components/tabs-navegacao.tsx
import { useLocation } from "react-router-dom";
import { NavLink } from "react-router-dom";

import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";

interface AbaConfig {
  valor: string;
  rotaAtiva: string | string[];
  para: string;
  label: string;
  mostrar?: boolean;
}

interface TabsNavegacaoProps {
  abas: AbaConfig[];
  className?: string;
  tabsListClassName?: string;
}

export function TabsNavegacao({
  abas,
  className,
  tabsListClassName,
}: TabsNavegacaoProps) {
  const localizacao = useLocation();

  const obterAbaAtiva = () => {
    // Ordena as abas por comprimento da rota (mais específicas primeiro)
    const abasOrdenadas = [...abas].sort((a, b) => {
      const rotaA = Array.isArray(a.rotaAtiva) ? a.rotaAtiva[0] : a.rotaAtiva;
      const rotaB = Array.isArray(b.rotaAtiva) ? b.rotaAtiva[0] : b.rotaAtiva;
      return rotaB.length - rotaA.length;
    });

    for (const aba of abasOrdenadas) {
      const rotas = Array.isArray(aba.rotaAtiva)
        ? aba.rotaAtiva
        : [aba.rotaAtiva];

      for (const rota of rotas) {
        // Verifica se a rota atual começa com a rota da aba
        if (localizacao.pathname.startsWith(rota)) {
          return aba.valor;
        }
      }
    }
    return abas[0]?.valor;
  };

  return (
    <Tabs value={obterAbaAtiva()} className={className}>
      <TabsList
        className={`flex flex-wrap h-auto gap-2 ${tabsListClassName || ""}`}
      >
        {abas
          .filter((aba) => aba.mostrar !== false)
          .map((aba) => (
            <TabsTrigger key={aba.valor} value={aba.valor} asChild>
              <NavLink to={aba.para}>{aba.label}</NavLink>
            </TabsTrigger>
          ))}
      </TabsList>
    </Tabs>
  );
}
