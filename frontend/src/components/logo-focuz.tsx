import { Link } from "react-router-dom";

import focuzLogo from "../assets/img/logo-focuz-gg.png";

export function LogoFocuz() {
  return (
    <Link to={"/"} className=" flex items-center gap-0">
      <img src={focuzLogo} alt="" className="h-9" />
      <span className="text-base font-semibold">Focuz</span>
    </Link>
  );
}
