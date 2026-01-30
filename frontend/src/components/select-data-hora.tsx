import { ptBR } from "date-fns/locale";
import React from "react";

import { Calendar } from "@/components/ui/calendar";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

interface SelectDataHoraProps {
  onChange: (dataCompleta: Date | null) => void;
}

const SelectDataHora: React.FC<SelectDataHoraProps> = ({ onChange }) => {
  const [data, setData] = React.useState<Date | undefined>(new Date());
  const [horario, setHorario] = React.useState<string>("");

  const todosHorarios = React.useMemo(() => {
    const horarios: string[] = [];
    for (let h = 0; h < 24; h++) {
      for (let m = 0; m < 60; m += 15) {
        const hora = String(h).padStart(2, "0");
        const minuto = String(m).padStart(2, "0");
        horarios.push(`${hora}:${minuto}`);
      }
    }
    return horarios;
  }, []);

  const horariosDisponiveis = React.useMemo(() => {
    if (!data) return todosHorarios;

    const hoje = new Date();
    hoje.setHours(0, 0, 0, 0);

    const dataEscolhida = new Date(data);
    dataEscolhida.setHours(0, 0, 0, 0);

    if (dataEscolhida.getTime() !== hoje.getTime()) return todosHorarios;

    const agora = new Date();
    agora.setMinutes(agora.getMinutes() + 15);

    let proxBlocoMinutos = Math.ceil(agora.getMinutes() / 15) * 15;
    let hora = agora.getHours();

    if (proxBlocoMinutos === 60) {
      proxBlocoMinutos = 0;
      hora += 1;
    }

    const horaLimite = `${String(hora).padStart(2, "0")}:${String(
      proxBlocoMinutos
    ).padStart(2, "0")}`;

    return todosHorarios.filter((h) => h >= horaLimite);
  }, [data, todosHorarios]);

  const combinarDataHora = React.useCallback((d: Date, hStr: string) => {
    const [h, m] = hStr.split(":").map(Number);
    const novaData = new Date(d);
    novaData.setHours(h, m, 0, 0);
    return novaData;
  }, []);

  React.useEffect(() => {
    if (data && horario) {
      const dataCompleta = combinarDataHora(data, horario);
      if (onChange) onChange(dataCompleta); // <-- envia para o pai
    } else {
      if (onChange) onChange(null); // se não houver data/hora selecionada
    }
  }, [data, horario, combinarDataHora, onChange]);

  return (
    <div className="min-h-90 flex gap-3">
      <Calendar
        mode="single"
        selected={data}
        onSelect={setData}
        className=" border rounded-lg"
        locale={ptBR}
        disabled={(dataAtual) => {
          const hoje = new Date();
          hoje.setHours(0, 0, 0, 0);
          return dataAtual < hoje;
        }}
      />

      <div className="flex flex-col w-64 gap-2 mt-4">
        <label>Escolha um horário:</label>
        <Select value={horario} onValueChange={setHorario}>
          <SelectTrigger>
            <SelectValue placeholder="Selecione o horário" />
          </SelectTrigger>
          <SelectContent>
            {horariosDisponiveis.map((hora) => (
              <SelectItem key={hora} value={hora}>
                {hora}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
    </div>
  );
};

export default SelectDataHora;
