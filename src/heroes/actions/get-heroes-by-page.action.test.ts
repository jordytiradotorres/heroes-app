import { describe, test, expect, beforeEach } from "vitest";
import AxiosMockAdapter from "axios-mock-adapter";
import { getHeroesByPageAction } from "./get-heroes-by-page.action";
import { heroApi } from "../api/hero.api";

describe("getHeroesByPageAction", () => {
  const heroesApiMock = new AxiosMockAdapter(heroApi);
  const BASE_URL = import.meta.env.VITE_API_URL;

  beforeEach(() => {
    heroesApiMock.reset();
  });

  test("should return default heroes", async () => {
    heroesApiMock.onGet("/").reply(200, {
      total: 20,
      pages: 2,
      heroes: [{ image: "1.jpg" }, { image: "2.jpg" }],
    });

    const result = await getHeroesByPageAction(1);
    expect(result).toStrictEqual({
      total: 20,
      pages: 2,
      heroes: [
        { image: `${BASE_URL}/images/1.jpg` },
        { image: `${BASE_URL}/images/2.jpg` },
      ],
    });
  });

  test("should return the correct héroes when page is not a number", async () => {
    const responseObject = {
      total: 10,
      pages: 1,
      heroes: [],
    };
    heroesApiMock.onGet("/").reply(200, responseObject);
    heroesApiMock.resetHistory();

    await getHeroesByPageAction("abc" as unknown as number);
    const params = heroesApiMock.history.get[0].params;
    expect(params).toStrictEqual({ limit: 6, offset: 0, category: "all" });
  });

  test("should return the correct héroes when page is string number", async () => {
    const responseObject = {
      total: 10,
      pages: 1,
      heroes: [],
    };
    heroesApiMock.onGet("/").reply(200, responseObject);
    heroesApiMock.resetHistory();

    await getHeroesByPageAction("5" as unknown as number);
    const params = heroesApiMock.history.get[0].params;
    expect(params).toStrictEqual({ limit: 6, offset: 24, category: "all" });
  });

  test("should call the api with correct params", async () => {
    const responseObject = {
      total: 10,
      pages: 1,
      heroes: [],
    };
    heroesApiMock.onGet("/").reply(200, responseObject);
    heroesApiMock.resetHistory();

    await getHeroesByPageAction(5, 10, "heores");
    const params = heroesApiMock.history.get[0].params;
    expect(params).toStrictEqual({ limit: 10, offset: 40, category: "heores" });
  });
});
