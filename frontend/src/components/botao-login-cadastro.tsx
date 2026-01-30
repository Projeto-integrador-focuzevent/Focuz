import { Link } from "react-router-dom";

import { Button } from "./ui/button";

export function BotaoLoginCadastro() {
  return (
    <div className="flex items-center justify-between">
      <Button>
        <Link to={"/auth/login"}>Login</Link>
      </Button>
      <Button variant="outline">
        <Link to={"/auth/signup"}>Cadastre-se</Link>
      </Button>
    </div>
  );
}
