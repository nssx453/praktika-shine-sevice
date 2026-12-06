import { createBrowserRouter } from "react-router-dom";
import App from "./App";
import Home from "./pages/Home";
import Services from "./pages/Services";
import ServiceDetail from "./pages/ServiceDetail";
import Reviews from "./pages/Reviews";
import Contacts from "./pages/Contacts";
import Admin from "./pages/Admin";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: App,
    children: [
      {
        index: true,
        Component: Home,
      },
      {
        path: "services",
        Component: Services,
      },
      {
        path: "services/:id",
        Component: ServiceDetail,
      },
      {
        path: "reviews",
        Component: Reviews,
      },
      {
        path: "contacts",
        Component: Contacts,
      },
      {
        path: "admin",
        Component: Admin
      },
      {
        path: "*",
        element: "404 Страница не найдена"
      }
    ],
  },
]);