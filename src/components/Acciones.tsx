import type { CalificarType } from "../types/verb";
import { FaXmark, FaCheck } from "react-icons/fa6";
import { getButtonClass } from "../helpers/buttonClass";

interface Props {
  onSiguiente?: () => void;
  siguiente: boolean;
  onCalificar: (calificacion: CalificarType, boton: HTMLButtonElement) => void;
  calificacionSeleccionada?: CalificarType | null | undefined;
}

export const Acciones = ({
  onSiguiente,
  siguiente,
  onCalificar,
  calificacionSeleccionada,
}: Props) => {
  return (
    <>
      <div className="flex gap-2 justify-center">
        <button
          className={getButtonClass("MAL", calificacionSeleccionada)}
          onClick={(e) => onCalificar("MAL", e.currentTarget)}
          data-color="#DA0011"
          disabled={siguiente}
        >
          <FaXmark />
        </button>

        <button
          className={getButtonClass("BIEN", calificacionSeleccionada)}
          onClick={(e) => onCalificar("BIEN", e.currentTarget)}
          data-color="#288330"
          disabled={siguiente}
        >
          <FaCheck />
        </button>
      </div>

      {siguiente && <BotonSiguiente onSiguiente={onSiguiente} />}
    </>
  );
};

const BotonSiguiente = ({ onSiguiente }: { onSiguiente?: () => void }) => {
  return (
    <button
      className=" w-max py-1 rounded-md text-[0.8rem] transition-all duration-300 border-2 px-6 border-blue-600 text-blue-600 justify-self-center hover:bg-blue-600 hover:text-white mt-4"
      onClick={onSiguiente}
    >
      Siguiente
    </button>
  );
};
