import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { RouterProvider } from "react-router-dom";
import { router } from "./routes";
import "./style.css";

const rootElement = document.getElementById("root");

if (!rootElement) {
  throw new Error("Элемент с id 'root' не найден. Проверьте ваш index.html");
}

createRoot(rootElement).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>
);