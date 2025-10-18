import { BrowserRouter, Route, Routes } from "react-router-dom";
import {
  Layout,
  NotFound,
  FlashCard,
  Home,
  Configuraciones,
  Cuenta,
} from "../pages";

export const PageRouter = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="configuraciones" element={<Configuraciones />} />
          <Route path="cuenta" element={<Cuenta />} />
          <Route path="flashcard" element={<FlashCard />} />
        </Route>

        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
};
