import { Eye, EyeOff } from "lucide-react";
import { useState } from "react";

import { Field, FieldLabel } from "./ui/field";
import { Input } from "./ui/input";

interface IInputMostrarSenha extends React.ComponentProps<"input"> {
  label?: string;
  id: string;
  className?: string;
}

export function InputMostrarSenha({
  id,
  label,
  className,
  ...props
}: IInputMostrarSenha) {
  const [mostrarSenha, setMostrarSenha] = useState(false);

  return (
    <Field>
      <FieldLabel htmlFor={id}>{label}</FieldLabel>
      <div className="relative">
        <Input
          id={id}
          type={mostrarSenha ? "text" : "password"}
          className={`pr-10 ${className ?? ""}`}
          {...props}
        />

        <button
          type="button"
          onClick={() => setMostrarSenha((prev) => !prev)}
          className="right-2 top-1/2 text-muted-foreground hover:text-foreground absolute -translate-y-1/2"
        >
          {mostrarSenha ? <EyeOff size={18} /> : <Eye size={18} />}
        </button>
      </div>
    </Field>
  );
}
