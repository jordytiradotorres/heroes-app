import { heroApi } from "../api/hero.api";
import type { Hero } from "../types/hero.interfaces";

export interface Options {
  name?: string;
  team?: string;
  category?: string;
  universe?: string;
  status?: string;
  strength?: number;
}

const BASE_URL = import.meta.env.VITE_API_URL;

export const searchHerosAction = async (options: Options): Promise<Hero[]> => {
  const { name, team, category, universe, status, strength } = options;
  if (!name && !team && !category && !universe && !status && !strength) {
    return [];
  }

  const { data } = await heroApi.get<Hero[]>(`/search`, {
    params: {
      name,
      team,
      category,
      universe,
      status,
      strength,
    },
  });

  return data.map((hero: Hero) => ({
    ...hero,
    image: `${BASE_URL}/images/${hero.image}`,
  }));
};
