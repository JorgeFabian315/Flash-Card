import { useState } from "react";
import { useVerbos } from "../storage/verbosStorage";
import type { CalificarType } from "../types/verb";

export const useFlashCard = () => {
  const [mostrar, setMostrar] = useState<boolean>(false);
  const { verbosDeseordenados, calificar } = useVerbos();

  const [siguiente, setSiguiente] = useState(false);
  const [indiceVerbo, setIndiceVerbo] = useState(0);
  const [calificacionSeleccionada, setCalificacionSeleccionada] =
    useState<CalificarType | null>(null);

  const onMostrarRespuestaClick = () => {
    setMostrar(true);
  };

  const onSiguienteClick = () => {
    // Primero voltear la carta al frente
    setMostrar(false);
    setSiguiente(false);
    setCalificacionSeleccionada(null);

    // Esperar a que termine la animación antes de cambiar el verbo
    setTimeout(() => {
      if (indiceVerbo < verbosDeseordenados.length - 1) {
        setIndiceVerbo(indiceVerbo + 1);
      }
    }, 600); // 600ms para dar tiempo a la animación (la animación es de 1s, pero con 600ms es suficiente)
  };

  const verboActual = verbosDeseordenados[indiceVerbo] || null;

  const onCalificarClick = (calificacion: CalificarType) => {
    if (!verboActual) return;

    calificar(calificacion, verboActual.id);
    setCalificacionSeleccionada(calificacion);
    setSiguiente(true);
  };

  const totalVerbos = verbosDeseordenados.length;

  return {
    mostrar,
    verboActual,
    indiceVerbo,
    totalVerbos,
    verbos: verbosDeseordenados,
    siguiente,
    calificacionSeleccionada,
    onMostrarRespuestaClick,
    onCalificarClick,
    onSiguienteClick,
  };
};
