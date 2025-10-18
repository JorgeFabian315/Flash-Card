export type CalificarType = "FACIL" | "DIFICIL" | "BIEN" | "MAL";

export interface verb {
  id: number;
  base: string;
  pasadoSimple: string;
  pasadoParticipio: string;
  traduccion: string;
  ejemplo: string;
  ejemploTraduccion: string;
  calificacion: CalificarType | null;
}
