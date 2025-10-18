import { FaBookOpen } from "react-icons/fa";

export const Header = () => {
  return (
    <header className="py-5 px-4 flex items-center gap-3">
      <FaBookOpen className="text-2xl text-blue-600" />
      <h3 className="text-2xl text-blue-600 font-bold">Flashcards</h3>
    </header>
  );
};
