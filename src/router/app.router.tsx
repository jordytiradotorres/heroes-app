// oxlint-disable react/only-export-components
import { lazy, Suspense } from "react";
import { createHashRouter, Navigate } from "react-router";
import { HomePage } from "@/heroes/pages/home/HomePage.tsx";
import { HeroPage } from "@/heroes/pages/hero/HeroPage.tsx";
import { AdminPage } from "@/admin/pages/AdminPage.tsx";
import { HeroesLayout } from "@/heroes/layouts/HeroesLayout.tsx";

const SearchPage = lazy(() => import("@/heroes/pages/search/SearchPage.tsx"));
const AdminLayout = lazy(() => import("@/admin/layouts/AdminLayout.tsx"));

// export const appRouter = createBrowserRouter([
export const appRouter = createHashRouter([
  {
    path: "/",
    Component: HeroesLayout,
    children: [
      {
        index: true,
        Component: HomePage,
      },
      {
        path: "heroes/:idSlug",
        Component: HeroPage,
      },
      {
        path: "search",
        Component: SearchPage,
      },
      {
        path: "*",
        element: <Navigate to="/" />,
      },
    ],
  },
  {
    path: "/admin",
    element: (
      <Suspense fallback={<h1>Cargando...</h1>}>
        <AdminLayout />
      </Suspense>
    ),
    children: [
      {
        index: true,
        Component: AdminPage,
      },
    ],
  },
]);
