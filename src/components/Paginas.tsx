interface Props {
  indiceVerbo: number;
  totalVerbos: number;
}

export const Paginas = ({ indiceVerbo, totalVerbos }: Props) => {
  return (
    <p className="font-bold text-lg justify-self-center">
      {indiceVerbo + 1} / {totalVerbos}
    </p>
  );
};
