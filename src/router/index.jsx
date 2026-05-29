// src/router/index.jsx
import { createBrowserRouter, Outlet } from "react-router-dom";
import { FavoritesProvider } from "../context/FavoritesContext";
import Header from "../components/Header";
import SearchPage from "../pages/SearchPage";
import CategoryPage from "../pages/CategoryPage";
import DetailPage from "../pages/DetailPage";
import FavoritesPage from "../pages/FavoritesPage";

const Layout = () => (
  <FavoritesProvider>
    <Header />
    <Outlet />
  </FavoritesProvider>
);

export const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      { index: true, element: <SearchPage /> },
      { path: "search", element: <SearchPage /> },
      { path: "category/:slug", element: <CategoryPage /> },
      { path: "book/:id", element: <DetailPage /> },
      { path: "favorites", element: <FavoritesPage /> },
    ],
  },
]);