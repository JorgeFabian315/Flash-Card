import { useVerbos } from "../storage/verbosStorage";

export const usePorcentaje = () => {
  const { verbosDeseordenados: verbos } = useVerbos();

  const verbosBien = verbos.filter(
    (v) => v.calificacion === "BIEN" || v.calificacion === "FACIL"
  ).length;
  const totalVerbos = verbos.length;
  const porcentajeBien = totalVerbos > 0 ? (verbosBien / totalVerbos) * 100 : 0;

  return {
    totalVerbos,
    porcentajeBien,
    verbosBien,
  };
};
