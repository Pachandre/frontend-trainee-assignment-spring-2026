import { httpClient } from "@/shared/api";
import type {
  Ad,
  AdsListResponse,
  AdUpdatePayload,
  AdsListQuery,
  AdExtra,
} from "../model/types";

export async function fetchAds(params: AdsListQuery): Promise<AdsListResponse> {
  const queryParams: Omit<AdsListQuery, "categories"> & {
    categories?: string;
  } = {
    ...params,
    categories: undefined,
  };
  if (params.categories && params.categories.length) {
    queryParams.categories = params.categories.join(",");
  }

  Object.keys(queryParams).forEach((key) => {
    if (queryParams[key as keyof typeof queryParams] === undefined) {
      delete queryParams[key as keyof typeof queryParams];
    }
  });
  const { data } = await httpClient.get<AdsListResponse>("/items", {
    params: queryParams,
  });
  return data;
}

export async function fetchAd(id: string): Promise<AdExtra> {
  const { data } = await httpClient.get<AdExtra>(`/items/${id}`);
  return data;
}

export async function updateAd(
  id: string,
  payload: AdUpdatePayload,
): Promise<Ad> {
  const { data } = await httpClient.put<{ item: Ad }>(`/items/${id}`, payload);
  return data.item;
}
