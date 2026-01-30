import { Outlet } from "react-router-dom";

import { AvancarButton } from "@/components/avancar-button";
import { VoltarButton } from "@/components/voltar-button";
import Head from "@/helpers/head";

export function Eventos() {
  return (
    <div>
      <Head title="Eventos" />
      <div className="mb-7 flex gap-2">
        <VoltarButton />
        <AvancarButton />
      </div>
      <Outlet />
    </div>
  );
}
