import { create } from "zustand";
import type { verb, CalificarType } from "../types/verb";
import { fetchVerbosService } from "../services/fetchVerbosService";
import { deseordenarArreglo } from "../helpers/deseordenarArreglo";

interface State {
  verbos: verb[];
}

// CalificarType now comes from types/verb.ts to keep a single source of truth

interface Action {
  calificar: (calificacion: CalificarType, id: number) => void;
  fetchVerbos: () => void;
}

export const verbosStorage = create<State & Action>((set, get) => ({
  verbos: [],
  calificar: (calificacion: CalificarType, id: number) => {
    // Obtener los verbos actuales
    const { verbos } = get();

    // Hacer una copia de los verbos para no mutar el estado directamente
    const copiaVerbos = [...verbos];

    // Buscar el verbo por su ID
    const verboIndex = copiaVerbos.findIndex((verbo) => verbo.id === id);

    if (verboIndex === -1) return;

    // Obtener el verbo a modificar
    const verboModificar = copiaVerbos[verboIndex];

    // Actualizar la calificación del verbo
    copiaVerbos[verboIndex] = {
      ...verboModificar,
      calificacion: calificacion,
    };

    // Actualizar el estado con la copia modificada y avanzar al siguiente verbo
    set(() => ({
      verbos: copiaVerbos,
    }));
  },

  fetchVerbos: () => {
    const data = fetchVerbosService();

    set(() => ({
      verbos: data,
    }));
  },
}));

export const useVerbos = () => {
  const verbos = verbosStorage((state) => state.verbos);
  const fetchVerbos = verbosStorage((state) => state.fetchVerbos);
  const calificar = verbosStorage((state) => state.calificar);

  if (verbos.length === 0) {
    fetchVerbos();
  }

  const verbosDeseordenados = deseordenarArreglo(verbos);

  return {
    verbosDeseordenados,
    fetchVerbos,
    calificar,
  };
};
