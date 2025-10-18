import type { verb } from "../types/verb";

interface Props {
  verboActual: verb;
  flipped?: boolean; // controla el estado de volteo desde el padre
}

const cardFace =
  "w-[100%] h-[100%] absolute overflow-hidden duration-100 rounded-lg backface-hidden  shadow-lg";

export const Card = ({ verboActual, flipped = false }: Props) => {
  return (
    <>
      <div className="w-[300px] h-[400px] perspective-[1000px]">
        <div
          className={`w-[100%] h-[100%] relative transform-3d transition-transform duration-1000 ${
            flipped ? "rotate-y-180" : ""
          }`}
        >
          {/* front */}
          <CardFrontContent verboActual={verboActual} />

          {/* back */}
          <CardBackContent verboActual={verboActual} />
        </div>
      </div>
    </>
  );
};

const CardBackContent = ({ verboActual }: { verboActual?: verb }) => {
  const verboActualUpper = verboActual?.base.toUpperCase() || "";
  const verboActualTraduccion = verboActual?.traduccion.toUpperCase() || "";

  return (
    <>
      <div className={`${cardFace} rotate-y-180 `}>
        <h2 className="text-2xl font-semibold text-center py-8 bg-gradient-to-br from-blue-400 via-blue-500 to-indigo-600 text-white rounded-sm mb-2">
          {verboActualUpper} - {verboActualTraduccion}
        </h2>

        <div className="py-3 px-4 grid gap-2 text-lg">
          <p>
            Pasado: <strong>{verboActual?.pasadoSimple}</strong>
          </p>
          <p>
            Participio: <strong>{verboActual?.pasadoParticipio}</strong>
          </p>
          <p>
            Frase: <strong>{verboActual?.ejemplo}</strong>
          </p>
          <p>
            Traducción: <strong>{verboActual?.ejemploTraduccion}</strong>
          </p>
        </div>
      </div>
    </>
  );
};

const CardFrontContent = ({ verboActual }: { verboActual?: verb }) => {
  return (
    <>
      <div
        className={`${cardFace} bg-gradient-to-br from-blue-400 via-blue-500 to-indigo-600 flex items-center justify-center font-semibold`}
      >
        <h2 className="text-2xl font-bold text-white">
          {verboActual?.base.toUpperCase()}
        </h2>
      </div>
    </>
  );
};
