import { MemoryRouter } from "react-router";
import { describe, test, expect, vi, beforeEach } from "vitest";
import { HomePage } from "./HomePage";
import { fireEvent, render, screen } from "@testing-library/react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { usePaginatedHero } from "@/heroes/hooks/usePaginatedHero";
import { FavoriteHeroProvider } from "@/heroes/context/FavoriteHeroContext";

const queryClient = new QueryClient();

vi.mock("@/heroes/hooks/usePaginatedHero");

const mockUsePaginationHero = vi.mocked(usePaginatedHero);

mockUsePaginationHero.mockReturnValue({
  data: [],
  isLoading: false,
  isError: false,
  isSuccess: true,
} as unknown as ReturnType<typeof usePaginatedHero>);

const renderHomePage = (initialEntries: string[] = ["/"]) => {
  return render(
    <MemoryRouter initialEntries={initialEntries}>
      <FavoriteHeroProvider>
        <QueryClientProvider client={queryClient}>
          <HomePage />
        </QueryClientProvider>
      </FavoriteHeroProvider>
    </MemoryRouter>,
  );
};

describe("HomePage", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  test("should render HomePage with default values", () => {
    const { container } = renderHomePage();

    expect(container).toMatchSnapshot();
  });

  test("should call usePaginationHero with default values", () => {
    renderHomePage();
    expect(mockUsePaginationHero).toHaveBeenCalledWith(1, 6, "all");
  });

  test("should call usePaginationHero with query params", () => {
    renderHomePage(["/?page=2&limit=10&category=villains"]);
    expect(mockUsePaginationHero).toHaveBeenCalledWith(2, 10, "villains");
  });

  test("should call usePagination with default page and same limit on tab clicked", () => {
    renderHomePage(["/?tab=favorites&page=2&limit=10"]);

    const [, , , villainsTab] = screen.getAllByRole("tab");
    fireEvent.click(villainsTab);

    expect(mockUsePaginationHero).toHaveBeenCalledWith(1, 10, "villain");
  });
});
