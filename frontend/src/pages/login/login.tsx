import { Navigate, Outlet } from "react-router-dom";

import { useUsuario } from "@/contexts/usuario-context";
import Head from "@/helpers/head";

import PaginaFooter from "../dashboard/pagina-footer";

export function Login() {
  const { login } = useUsuario();

  if (login) {
    return <Navigate to={"/perfil"} />;
  }
  return (
    <>
      <Head title="Autenticação" />
      <Outlet />
      <PaginaFooter />
    </>
  );
}
