import { verbos } from "../assets/data";
import type { verb } from "../types/verb";

export const fetchVerbosService = (): verb[] => {
  return verbos;
};
