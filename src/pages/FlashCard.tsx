import { Acciones } from "../components/Acciones";
import { Card } from "../components/Card";
import { MostrarRespuesta } from "../components/MostrarRespuesta";
import { BotonRegresar } from "../components/BotonRegresar";
import { useFlashCard } from "../hooks/useFlashCard";
import { Paginas } from "../components/Paginas";
import { CalificacionesTabla } from "../components/CalificacionesTabla";

export const FlashCard = () => {
  const {
    mostrar,
    verboActual,
    indiceVerbo,
    totalVerbos,
    siguiente,
    calificacionSeleccionada,
    onMostrarRespuestaClick,
    onCalificarClick,
    onSiguienteClick,
  } = useFlashCard();

  return (
    <div className="p-2 grid gap-4 justify-items-center">
      <div className="w-[100%] flex justify-between p-2">
        <BotonRegresar />
        <CalificacionesTabla />
      </div>

      {verboActual && <Card verboActual={verboActual} flipped={mostrar} />}

      {verboActual && !mostrar && (
        <MostrarRespuesta onClick={() => onMostrarRespuestaClick()} />
      )}

      {mostrar && (
        <Acciones
          onSiguiente={() => onSiguienteClick()}
          siguiente={siguiente}
          onCalificar={onCalificarClick}
          calificacionSeleccionada={calificacionSeleccionada}
        />
      )}

      {verboActual && (
        <Paginas indiceVerbo={indiceVerbo} totalVerbos={totalVerbos} />
      )}
    </div>
  );
};
