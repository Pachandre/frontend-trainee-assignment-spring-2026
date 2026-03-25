import { httpClient } from "@/shared/api";
import type {
  AIItemData,
  ImproveDescriptionResponse,
  SuggestPriceResponse,
} from "../model/types";

export async function improveDescription(data: AIItemData) {
  const { data: result } = await httpClient.post<ImproveDescriptionResponse>(
    "/ai/improve-description",
    data,
  );
  return result;
}

export async function suggestPrice(data: AIItemData) {
  const { data: result } = await httpClient.post<SuggestPriceResponse>(
    "/ai/suggest-price",
    data,
  );
  return result;
}
