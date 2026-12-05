import { use, useMemo } from "react";
import { useSearchParams } from "react-router";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { CustomJumbotron } from "@/components/custom/CustomJumbotron.tsx";
import { HeroStats } from "@/heroes/components/HeroStats.tsx";
import { HeroGrid } from "@/heroes/components/HeroGrid.tsx";
import { CustomPagination } from "@/components/custom/CustomPagination.tsx";
import { CustomBreadcrumbs } from "@/components/custom/CustomBreadcrumbs.tsx";
import { useHeroSummary } from "@/heroes/hooks/useHeroSummary.tsx";
import { usePaginatedHero } from "@/heroes/hooks/usePaginatedHero.tsx";
import { FavoriteHeroContext } from "@/heroes/context/FavoriteHeroContext";
import { LoadingHomePage } from "./LoadingHomePage";
import { LoadingTabs } from "./LoadingTabs";

export const HomePage = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const { favorites, favoriteCount } = use(FavoriteHeroContext);

  const activeTab = searchParams.get("tab") ?? "all";
  const page = searchParams.get("page") ?? "1";
  const limit = searchParams.get("limit") ?? "6";
  const category = searchParams.get("category") ?? "all";

  const selectedTab = useMemo(() => {
    const validTabs = ["all", "favorites", "heroes", "villains"];
    return validTabs.includes(activeTab) ? activeTab : "all";
  }, [activeTab]);

  const { data: heroesResponse, isLoading } = usePaginatedHero(
    +page,
    +limit,
    category,
  );
  const { data: summary } = useHeroSummary();

  return (
    <>
      <>
        <CustomJumbotron
          title="Universo de SuperHéroes"
          description="Descubre, explira y administra super héroes y villanos"
        />
        <CustomBreadcrumbs currentPage="Super heroes" />

        <HeroStats />

        <Tabs value={selectedTab} className="mb-8">
          {isLoading && !summary?.totalHeroes ? (
            <LoadingTabs />
          ) : (
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger
                value="all"
                onClick={() =>
                  setSearchParams((prev) => {
                    prev.set("tab", "all");
                    prev.set("category", "all");
                    return prev;
                  })
                }
              >
                All Characters ({summary?.totalHeroes})
              </TabsTrigger>
              <TabsTrigger
                value="favorites"
                className="flex items-center gap-2"
                onClick={() =>
                  setSearchParams((prev) => {
                    prev.set("tab", "favorites");
                    return prev;
                  })
                }
              >
                Favoritos ({favoriteCount})
              </TabsTrigger>
              <TabsTrigger
                value="heroes"
                onClick={() =>
                  setSearchParams((prev) => {
                    prev.set("tab", "heroes");
                    prev.set("page", "1");
                    prev.set("category", "hero");
                    return prev;
                  })
                }
              >
                Heroes ({summary?.heroCount})
              </TabsTrigger>
              <TabsTrigger
                value="villains"
                // onClick={() => setSearchParams("?tab=villains")}>
                onClick={() =>
                  setSearchParams((prev) => {
                    prev.set("tab", "villains");
                    prev.set("page", "1");
                    prev.set("category", "villain");
                    return prev;
                  })
                }
              >
                Villains ({summary?.villainCount})
              </TabsTrigger>
            </TabsList>
          )}
          <TabsContent value="all">
            {isLoading ? (
              <LoadingHomePage />
            ) : (
              <HeroGrid heroes={heroesResponse?.heroes ?? []} />
            )}
          </TabsContent>
          <TabsContent value="favorites">
            {isLoading ? (
              <LoadingHomePage />
            ) : (
              <HeroGrid heroes={favorites ?? []} />
            )}
          </TabsContent>
          <TabsContent value="heroes">
            {isLoading ? (
              <LoadingHomePage />
            ) : (
              <HeroGrid heroes={heroesResponse?.heroes ?? []} />
            )}
          </TabsContent>
          <TabsContent value="villains">
            {isLoading ? (
              <LoadingHomePage />
            ) : (
              <HeroGrid heroes={heroesResponse?.heroes ?? []} />
            )}
          </TabsContent>
        </Tabs>

        {selectedTab !== "favorites" && (
          <CustomPagination totalPages={heroesResponse?.pages ?? 1} />
        )}
      </>
    </>
  );
};
