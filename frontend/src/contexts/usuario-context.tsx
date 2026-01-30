import { AxiosError } from "axios";
import React from "react";
import { useNavigate } from "react-router-dom";

import type { Usuario } from "@/@types/usuario";
import { api } from "@/services/api";

interface IUsuarioContexto {
  data: Usuario | null;
  error: string | null;
  loading: boolean;
  login: boolean | null;
  usuarioLogin({
    email,
    senha,
  }: {
    email: string;
    senha: string;
  }): Promise<void>;
  usuarioLogout(): void;
  buscarUsuario(): Promise<void>;
}

const usuarioContexto = React.createContext<IUsuarioContexto | null>(null);

export function useUsuario() {
  const contexto = React.useContext(usuarioContexto);

  if (!contexto)
    throw new Error("useUsuario precisa estar dentro do usuarioProvider");
  return contexto;
}

export function UsuarioProvider({ children }: React.PropsWithChildren) {
  const [data, setData] = React.useState<Usuario | null>(null);
  const [error, setError] = React.useState<string | null>(null);
  const [loading, setLoading] = React.useState<boolean>(false);
  const [login, setLogin] = React.useState<boolean | null>(null);

  const navigate = useNavigate();

  async function buscarUsuario() {
    const response = await api.get<Usuario>("/usuarios/me");
    setData(response.data);
    setLogin(true);
  }

  async function usuarioLogin({
    email,
    senha,
  }: {
    email: string;
    senha: string;
  }) {
    try {
      setLoading(true);
      const response = await api.post<{ token: string }>("/auth/login", {
        email,
        senha,
      });
      window.localStorage.setItem("token", response.data.token);
      navigate("/perfil");
      buscarUsuario();
      setLogin(true);
    } catch (err) {
      setLogin(false);
      if (err instanceof AxiosError) {
        setError(err.response?.data.error);
      }
    } finally {
      setLoading(false);
    }
  }

  function usuarioLogout() {
    setData(null);
    setLogin(false);
    setError(null);
    setLoading(false);
    window.localStorage.removeItem("token");
  }

  React.useEffect(() => {
    const controller = new AbortController();
    async function autoLogin() {
      const token = window.localStorage.getItem("token");

      if (token) {
        try {
          await api.get("/usuarios/me", { signal: controller.signal });
          await buscarUsuario();
        } catch (err) {
          if (err instanceof AxiosError) {
            if (err.code !== "ERR_CANCELED") {
              usuarioLogout();
            }
          } else {
            usuarioLogout();
          }
        } finally {
          setLoading(false);
        }
      } else {
        setLogin(false);
      }
    }

    autoLogin();

    return () => {
      controller.abort();
    };
  }, []);

  return (
    <usuarioContexto.Provider
      value={{
        usuarioLogin,
        data,
        error,
        loading,
        login,
        usuarioLogout,
        buscarUsuario,
      }}
    >
      {children}
    </usuarioContexto.Provider>
  );
}
