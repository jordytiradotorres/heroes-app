import type {Hero} from "@/heroes/types/hero.interfaces.ts";

export interface HeroesResponse {
  total: number;
  pages: number;
  heroes: Hero[]
}

