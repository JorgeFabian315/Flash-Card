import { useNavigate } from "react-router-dom";
import { Hero } from "../components/Hero";
import { usePorcentaje } from "../hooks/useBarraPorcentaje";

interface Props {}

export const Home = ({}: Props) => {
  const navigate = useNavigate();

  const { totalVerbos, verbosBien, porcentajeBien } = usePorcentaje();

  const handleClick = () => {
    navigate("/flashcard");
  };

  return (
    <>
      <Hero />

      <section className="grid p-4 gap-4 md:flex">
        <article
          className="bg-gradient-to-br from-blue-400 via-blue-500 to-indigo-600 rounded-lg h-[150px] md:w-[350px] cursor-pointer  p-4 flex flex-col justify-between"
          onClick={handleClick}
        >
          <div>
            <h2 className="text-white text-lg font-semibold">
              Verbos en inglés
            </h2>
            <p className="text-white/80 text-sm mt-1">
              {verbosBien} de {totalVerbos} dominados
            </p>
          </div>

          {/* Barra de progreso */}
          <div className="w-full">
            <div className="flex justify-between text-white text-xs mb-1">
              <span>Progreso</span>
              <span>{porcentajeBien.toFixed(0)}%</span>
            </div>
            <div className="w-full bg-white/30 rounded-full h-3 overflow-hidden">
              <div
                className="bg-white h-full rounded-full transition-all duration-500 ease-out"
                style={{ width: `${porcentajeBien}%` }}
              />
            </div>
          </div>
        </article>
      </section>
    </>
  );
};
