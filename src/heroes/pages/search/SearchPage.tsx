import {CustomJumbotron} from "@/components/custom/CustomJumbotron.tsx";
import {HeroStats} from "@/heroes/components/HeroStats.tsx";
import {SearchControl} from "@/heroes/pages/search/ui/SearchControl.tsx";
import {CustomBreadcrumbs} from "@/components/custom/CustomBreadcrumbs.tsx";

const SearchPage = () => {
  return (
    <>
      <CustomJumbotron
        title="Búsqueda de SuperHéroes"
        description="Descubre, explira y administra super héroes y villanos"
      />
      <CustomBreadcrumbs currentPage="Buscar super heroes"/>
      <HeroStats/>
      <SearchControl/>
    </>
  )
}

export default SearchPage
