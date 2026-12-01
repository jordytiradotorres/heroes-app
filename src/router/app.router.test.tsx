import { describe, test, expect, vi } from "vitest";
import { appRouter } from "./app.router";
import { render, screen } from "@testing-library/react";
import {
  createMemoryRouter,
  Outlet,
  RouterProvider,
  useParams,
} from "react-router";

vi.mock("@/heroes/layouts/HeroesLayout", () => ({
  HeroesLayout: () => (
    <div data-testid="heroes-layout">
      <Outlet />
    </div>
  ),
}));

vi.mock("@/admin/layouts/AdminLayout", () => ({
  default: () => (
    <div data-testid="admin-layout">
      <Outlet />
    </div>
  ),
}));

vi.mock("@/heroes/pages/home/HomePage", () => ({
  HomePage: () => <div data-testid="home-page"></div>,
}));

vi.mock("@/heroes/pages/hero/HeroPage", () => ({
  HeroPage: () => {
    const { idSlug = "" } = useParams();
    return <div data-testid="hero-page">HomePage - {idSlug}</div>;
  },
}));

vi.mock("@/heroes/pages/search/SearchPage", () => ({
  default: () => <div data-testid="search-page"></div>,
}));

vi.mock("@/admin/pages/AdminPage", () => ({
  AdminPage: () => <div data-testid="admin-page"></div>,
}));

const getPath = (path: string) => {
  return createMemoryRouter(appRouter.routes, {
    initialEntries: [path],
  });
};

describe("appRouter", () => {
  test("should be configured as expected", () => {
    expect(appRouter.routes).toMatchSnapshot();
  });

  test("should render home page at root path", () => {
    const router = getPath("/");
    render(<RouterProvider router={router} />);

    expect(screen.getByTestId("home-page")).toBeDefined();
  });

  test("should render home page at /heroes/:idSlug path", () => {
    const router = getPath("/heroes/superman");
    render(<RouterProvider router={router} />);

    expect(screen.getByTestId("hero-page").innerHTML).toContain("superman");
  });

  test("should render home page at /search path", async () => {
    const router = getPath("/search");

    render(<RouterProvider router={router} />);
    expect(await screen.findByTestId("search-page")).toBeDefined();
  });

  test("should redirect to home page for unknown routes", async () => {
    const router = getPath("/otra-pagina-rara");

    render(<RouterProvider router={router} />);
    expect(screen.getByTestId("home-page")).toBeDefined();
  });

  test("should render admin page at root path", async () => {
    const router = getPath("/admin");
    render(<RouterProvider router={router} />);

    expect(await screen.findByTestId("admin-layout")).toBeDefined();
  });

  test("should render admin page at root path", async () => {
    const router = getPath("/admin");
    render(<RouterProvider router={router} />);

    expect(screen.getByTestId("admin-page")).toBeDefined();
  });
});
