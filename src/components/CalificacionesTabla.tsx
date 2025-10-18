import { useVerbos } from "../storage/verbosStorage";

type CalificacionKey = "mal" | "dificil" | "bien" | "facil";

const isCalificacionKey = (s: string): s is CalificacionKey =>
  ["mal", "dificil", "bien", "facil"].includes(s);

export const CalificacionesTabla = () => {
  const { verbosDeseordenados: verbos } = useVerbos();
  const calificacion: Record<CalificacionKey, number> = {
    mal: 0,
    dificil: 0,
    bien: 0,
    facil: 0,
  };

  verbos.forEach((verbo) => {
    if (!verbo || !verbo.calificacion) return;

    const key = verbo.calificacion.toLowerCase();

    if (!isCalificacionKey(key)) return;

    calificacion[key] += 1;
  });

  return (
    <>
      <table className="table-auto text-[0.8rem] text-center">
        <thead>
          <tr>
            <th className="border border-[color] px-2">Mal</th>

            <th className="border border-[color] px-2">Bien</th>
          </tr>
        </thead>

        <tbody>
          <tr>
            <td className="border border-[color] px-2">{calificacion.mal}</td>

            <td className="border border-[color] px-2">{calificacion.bien}</td>
          </tr>
        </tbody>
      </table>
    </>
  );
};
