import { Outlet } from "react-router-dom";
import { Header } from "../../components/Header";

export const Layout = () => {
  return (
    <div className="grid grid-rows-[auto_1fr] h-[100svh] overflow-hidden">
      <Header />
      <main className="flex flex-col bg-[#EEEEEE]">
        <Outlet />
      </main>
    </div>
  );
};
