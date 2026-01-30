export function formartarData(data: string) {
  const dataBruta = new Date(data);
  return dataBruta.toLocaleDateString("pt-BR");
}


export function formatarDataHora(data: string) {
  const dataBruta = new Date(data);

  const dataFormatada = dataBruta.toLocaleDateString("pt-BR");
  const horaFormatada = dataBruta.toLocaleTimeString("pt-BR", {
    hour: "2-digit",
    minute: "2-digit",
  });

  return `${dataFormatada} às ${horaFormatada}`;
}
