import {useState} from "react";
import {useQuery} from "@tanstack/react-query";
import {Tabs, TabsContent, TabsList, TabsTrigger} from "@/components/ui/tabs"
import {CustomJumbotron} from "@/components/custom/CustomJumbotron.tsx";
import {HeroStats} from "@/heroes/components/HeroStats.tsx";
import {HeroGrid} from "@/heroes/components/HeroGrid.tsx";
import {CustomPagination} from "@/components/custom/CustomPagination.tsx";
import {CustomBreadcrumbs} from "@/components/custom/CustomBreadcrumbs.tsx";
import {getHeroesByPageAction} from "@/heroes/actions/get-heroes-by-page.action.ts";

export const HomePage = () => {
  const [activeTab, setActiveTab] = useState<"all" | "favorites" | "heroes" | "villains">();

  const {data: heroesResponse} = useQuery({
    queryKey: ["heroes"],
    queryFn: () => getHeroesByPageAction(),
    staleTime: 1000 * 60 * 5 // 5 minutos
  })

  console.log(heroesResponse)

  return (
    <>
      <>
        <CustomJumbotron
          title="Universo de SuperHéroes"
          description="Descubre, explira y administra super héroes y villanos"
        />
        <CustomBreadcrumbs
          currentPage="Super heroes"
        />

        <HeroStats/>

        <Tabs value={activeTab} className="mb-8">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="all"
                         onClick={() => setActiveTab("all")}>
              All Characters (16)
            </TabsTrigger>
            <TabsTrigger value="favorites" className="flex items-center gap-2"
                         onClick={() => setActiveTab("favorites")}>
              Favoritos
            </TabsTrigger>
            <TabsTrigger value="heroes"
                         onClick={() => setActiveTab("all")}>
              Heroes (12)
            </TabsTrigger>
            <TabsTrigger value="villains"
                         onClick={() => setActiveTab("all")}>
              Villains (2)
            </TabsTrigger>
          </TabsList>
          <TabsContent value="all">
            <h1>Todos los personajes</h1>
            <HeroGrid heroes={heroesResponse?.heroes ?? []}/>
          </TabsContent>
          <TabsContent value="favorites">
            <h1>Favoritos</h1>
            <HeroGrid/>
          </TabsContent>
          <TabsContent value="heroes">
            <h1>Heroes</h1>
            <HeroGrid/>
          </TabsContent>
          <TabsContent value="villains">
            <h1>Villanos</h1>
            <HeroGrid/>
          </TabsContent>
        </Tabs>

        <CustomPagination totalPages={8}/>
      </>
    </>
  )
}
