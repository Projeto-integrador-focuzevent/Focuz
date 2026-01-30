import { useEffect } from "react";
import { useLocation, useNavigationType } from "react-router-dom";

export function GerenciadorScroll() {
  const localizacao = useLocation();
  const tipoNavegacao = useNavigationType();

  useEffect(() => {
    if (tipoNavegacao === "POP") {
      return;
    }

    if (localizacao.state?.manterScroll) {
      return;
    }
    window.scrollTo({ top: 0 });
  }, [localizacao.pathname, localizacao, tipoNavegacao]);

  return null;
}
