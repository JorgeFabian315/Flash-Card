import { BiArrowBack } from "react-icons/bi";
import { NavLink } from "react-router-dom";

export const BotonRegresar = () => {
  return (
    <NavLink to="/" className="w-max text-white rounded ">
      <BiArrowBack size={30} className="color" />
    </NavLink>
  );
};
