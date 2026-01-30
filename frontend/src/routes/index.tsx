import { Route, Routes } from "react-router-dom";

import PaginaNotFound from "@/components/pagina-notfound";
import PaginaDashboard from "@/pages/dashboard/pagina-dashboard";
import { Eventos } from "@/pages/eventos/eventos";
import ImpulsionarEventos from "@/pages/eventos/impulsos/impulsionar-evento";
import { PaginaEditarImpulsoEvento } from "@/pages/eventos/impulsos/pagina-editar-impulso-evento";
import { PaginaCriarEvento } from "@/pages/eventos/pagina-criar-evento";
import { PaginaEditarEvento } from "@/pages/eventos/pagina-editar-evento";
import { PaginaEvento } from "@/pages/eventos/pagina-evento";
import { PaginaEventoImpulsionado } from "@/pages/eventos/pagina-evento-impulsionado";
import { PaginaEventoUnico } from "@/pages/eventos/pagina-evento-unico";
import { PaginaEventoUnicoImpulsionado } from "@/pages/eventos/pagina-evento-unico-impulsionado";
import { PaginaEventoPrincipal } from "@/pages/eventos/pagina-eventos-principal";
import { PaginaInfoEventoImpulsionado } from "@/pages/eventos/pagina-info-evento-impulsionado";
import { PaginaMapaEventoUnico } from "@/pages/eventos/pagina-mapa-evento-unico";
import { PaginaPrincipal } from "@/pages/home/pagina-principal";
import { Login } from "@/pages/login/login";
import PaginaLogin from "@/pages/login/pagina-login";
import { PaginaNovaSenha } from "@/pages/login/pagina-nova-senha";
import { PaginaRecuperarSenha } from "@/pages/login/pagina-recuperar-senha";
import PaginaSignup from "@/pages/login/pagina-signup";
import { PaginaOTP } from "@/pages/login/paginta-otp";
import { ConfigUsuario } from "@/pages/usuarios/config-usuario";
import { ConfigUsuarioConta } from "@/pages/usuarios/config-usuario-conta";
import { ConfigUsuarioPerfil } from "@/pages/usuarios/config-usuario-perfil";
import { EventosUsuarios } from "@/pages/usuarios/eventos-usuario";
import { PaginaHistoricoImpulso } from "@/pages/usuarios/pagina-historico-impulsos";
import { PerfilUsuario } from "@/pages/usuarios/perfil-usuario";
import { Usuarios } from "@/pages/usuarios/usuarios";

import { ProtectRoute } from "./guards/protect-routes";

export function AppRoutes() {
  return (
    <Routes>
      {/* Auth */}
      <Route path="/auth" element={<Login />}>
        <Route path="login" element={<PaginaLogin />} />
        <Route path="signup" element={<PaginaSignup />} />
        <Route path="recuperar" element={<PaginaRecuperarSenha />} />
        <Route path="recuperar/otp" element={<PaginaOTP />} />
        <Route path="recuperar/novasenha" element={<PaginaNovaSenha />} />
      </Route>

      {/* App */}
      <Route path="/" element={<PaginaDashboard />}>
        <Route index element={<PaginaPrincipal />} />

        {/* Perfil */}
        <Route
          path="perfil"
          element={
            <ProtectRoute>
              <Usuarios />
            </ProtectRoute>
          }
        >
          <Route index element={<PerfilUsuario />} />
          <Route path="eventos/:usuarioId" element={<EventosUsuarios />} />
          <Route path="config" element={<ConfigUsuario />}>
            <Route index element={<ConfigUsuarioPerfil />} />
            <Route path="conta" element={<ConfigUsuarioConta />} />
          </Route>
          <Route
            path="historico/impulsos"
            element={<PaginaHistoricoImpulso />}
          />
        </Route>

        {/* Eventos */}
        <Route path="eventos" element={<Eventos />}>
          <Route index element={<PaginaEventoPrincipal />} />
          <Route
            path="editar/:eventoId"
            element={
              <ProtectRoute>
                {" "}
                <PaginaEditarEvento />{" "}
              </ProtectRoute>
            }
          />
          <Route path=":eventoId" element={<PaginaEvento />}>
            <Route index element={<PaginaEventoUnico />} />
            <Route path="mapa" element={<PaginaMapaEventoUnico />} />
          </Route>

          <Route
            path="impulsionado/unico/:eventoImpulsoId"
            element={<PaginaEventoImpulsionado />}
          >
            <Route index element={<PaginaEventoUnicoImpulsionado />} />
            <Route
              path="evento/:eventoId/mapa"
              element={<PaginaMapaEventoUnico />}
            />
            <Route
              path="evento/:eventoId/info"
              element={
                <ProtectRoute>
                  <PaginaInfoEventoImpulsionado />
                </ProtectRoute>
              }
            />
          </Route>

          <Route
            path="criar"
            element={
              <ProtectRoute>
                <PaginaCriarEvento />
              </ProtectRoute>
            }
          />

          <Route
            path="impulsionar/:eventoId"
            element={
              <ProtectRoute>
                {" "}
                <ImpulsionarEventos />
              </ProtectRoute>
            }
          />
          <Route
            path="impulsionado/:impulsoEventoId"
            element={
              <ProtectRoute>
                {" "}
                <PaginaEditarImpulsoEvento />{" "}
              </ProtectRoute>
            }
          />
        </Route>

        {/* Not found */}
        <Route path="*" element={<PaginaNotFound />} />
      </Route>
    </Routes>
  );
}
