import type {Hero} from "@/heroes/types/hero.interfaces.ts";

export interface SummaryInformationResponse {
  totalHeroes: number;
  strongestHero: Hero;
  smartestHero: Hero;
  heroCount: number;
  villainCount: number;
}
