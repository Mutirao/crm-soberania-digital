/** Celular brasileiro em E.164 (+55DDNNNNNNNNN), ou null se não parece um celular. */
export const normalizarCelular = (entrada: string): string | null => {
  const d = entrada.replace(/\D/g, "");
  if (/^55\d{10,11}$/.test(d)) return `+${d}`;
  if (/^\d{10,11}$/.test(d)) return `+55${d}`;
  return null;
};
