interface Props {
  onClick?: () => void;
}

export const MostrarRespuesta = ({ onClick }: Props) => {
  return (
    <button
      className="w-max border-blue-600 border-2 font-bold py-2 px-4 rounded-md text-[0.8rem] text-blue-600 hover:bg-blue-600 hover:text-white duration-150 ease-in"
      onClick={onClick}
    >
      Mostrar respuesta
    </button>
  );
};
