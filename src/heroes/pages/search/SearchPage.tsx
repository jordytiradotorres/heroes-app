import { CustomJumbotron } from "@/components/custom/CustomJumbotron.tsx";
import { HeroStats } from "@/heroes/components/HeroStats.tsx";
import { SearchControl } from "@/heroes/pages/search/ui/SearchControl.tsx";
import { CustomBreadcrumbs } from "@/components/custom/CustomBreadcrumbs.tsx";
import { useQuery } from "@tanstack/react-query";
import { searchHerosAction } from "@/heroes/actions/search-heros.action";
import { HeroGrid } from "@/heroes/components/HeroGrid";
import { useSearchParams } from "react-router";

const SearchPage = () => {
  const [searchParams] = useSearchParams();
  const name = searchParams.get("name") ?? "";
  const strength = Number(searchParams.get("strength") ?? "0");

  const { data: heroes = [] } = useQuery({
    queryKey: [
      "search",
      {
        name,
        strength,
      },
    ],
    queryFn: () => searchHerosAction({ name, strength }),
    staleTime: 1000 * 60 * 5,
  });

  return (
    <>
      <CustomJumbotron
        title="Búsqueda de SuperHéroes"
        description="Descubre, explira y administra super héroes y villanos"
      />
      <CustomBreadcrumbs currentPage="Buscar super heroes" />
      <HeroStats />
      <SearchControl />
      <HeroGrid heroes={heroes} />
    </>
  );
};

export default SearchPage;
