export function obterIniciais(nome?: string) {
  if (!nome) return "U";
  return nome
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);
}
