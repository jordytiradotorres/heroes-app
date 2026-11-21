import { heroApi } from "@/heroes/api/hero.api.ts";
import type { SummaryInformationResponse } from "@/heroes/types/get-heroes-summary-information.response.ts";

export const getSummaryAction =
  async (): Promise<SummaryInformationResponse> => {
    const { data } = await heroApi.get<SummaryInformationResponse>("/summary");
    return data;
  };
