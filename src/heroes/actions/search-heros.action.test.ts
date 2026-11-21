import { beforeEach, describe, expect, test } from "vitest";
import AxiosMockAdapter from "axios-mock-adapter";
import { heroApi } from "../api/hero.api";
import { searchHerosAction } from "./search-heros.action";

describe("searchHerosAction", () => {
  const heroesApiMock = new AxiosMockAdapter(heroApi);
  const BASE_URL = import.meta.env.VITE_API_URL;

  beforeEach(() => {
    heroesApiMock.reset();
  });

  const options = {
    name: "",
    team: "",
    category: "",
    universe: "",
    status: "",
    strength: 0,
  };

  const responseSearch = [
    {
      id: "2",
      name: "Bruce Wayne",
      slug: "bruce-wayne",
      alias: "Batman",
      powers: [],
      description:
        "El Caballero Oscuro de Ciudad Gótica, que utiliza el miedo como arma contra el crimen y la corrupción.",
      strength: 6,
      intelligence: 10,
      speed: 6,
      durability: 7,
      team: "Liga de la Justicia",
      image: `2.jpeg`,
      firstAppearance: "1939",
      status: "Active",
      category: "Hero",
      universe: "DC",
    },
  ];

  test("should return an empty array when no parameters are passed", async () => {
    const result = await searchHerosAction(options);
    expect(result).toEqual([]);
  });

  test("should return an object with values ​​when the name is not provided via query params", async () => {
    const options = {
      name: "batman",
      team: "",
      category: "",
      universe: "",
      status: "",
      strength: 0,
    };

    heroesApiMock.onGet(`/search`).reply(200, responseSearch);
    heroesApiMock.resetHistory();

    const result = await searchHerosAction(options);
    expect(result).toStrictEqual([
      {
        ...responseSearch[0],
        image: `${BASE_URL}/images/2.jpeg`,
      },
    ]);
  });

  test("should return the query params", async () => {
    const options = {
      name: "batman",
      team: "",
      category: "Hero",
      universe: "",
      status: "",
      strength: 0,
    };

    heroesApiMock.onGet(`/search`).reply(200, responseSearch);
    heroesApiMock.resetHistory();

    await searchHerosAction(options);
    const params = heroesApiMock.history.get[0].params;
    expect(params).toEqual(options);
  });
});
