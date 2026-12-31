// Variable de entorno CODIGOS, por ejemplo: GAMEBACK:10,AMIGO:5
export function descuento(codigo) {
  const c = String(codigo || "").trim().toUpperCase();
  for (const par of (process.env.CODIGOS || "").split(",")) {
    const [n, v] = par.split(":");
    if (c && n.trim().toUpperCase() === c && +v > 0 && +v < 100) return +v;
  }
  return 0;
}
