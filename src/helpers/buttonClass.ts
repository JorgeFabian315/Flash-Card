import type { CalificarType } from "../types/verb";

const classBtn =
  "w-max px-3 py-2 rounded-md text-[1rem] transition-all duration-300";

export const getButtonClass = (
  tipo: CalificarType,
  calificacionSeleccionada: CalificarType | null | undefined = undefined
) => {
  const isSelected = calificacionSeleccionada === tipo;
  const isOtherSelected =
    calificacionSeleccionada && calificacionSeleccionada !== tipo;

  if (isOtherSelected) {
    return `${classBtn} border-2 border-gray-300 text-gray-400 opacity-50 cursor-not-allowed`;
  }

  // Retornar clases específicas por tipo para que Tailwind las reconozca
  switch (tipo) {
    case "MAL":
      return isSelected
        ? `${classBtn} border-2 bg-red-600 border-red-600 text-white`
        : `${classBtn} border-2 border-red-600 text-red-600 hover:bg-red-600 hover:text-white`;
    case "DIFICIL":
      return isSelected
        ? `${classBtn} border-2 bg-[#F38700] border-[#F38700] text-white`
        : `${classBtn} border-2 border-[#F38700] text-[#F38700] hover:bg-[#F38700] hover:text-white`;
    case "BIEN":
      return isSelected
        ? `${classBtn} border-2 bg-green-700 border-green-700 text-white`
        : `${classBtn} border-2 border-green-700 text-green-700 hover:bg-green-700 hover:text-white`;
    case "FACIL":
      return isSelected
        ? `${classBtn} border-2 bg-sky-600 border-sky-600 text-white`
        : `${classBtn} border-2 border-sky-600 text-sky-600 hover:bg-sky-600 hover:text-white`;
    default:
      return classBtn;
  }
};
