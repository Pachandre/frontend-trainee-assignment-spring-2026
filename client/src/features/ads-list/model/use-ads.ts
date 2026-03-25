import { useQuery } from "@tanstack/react-query";

import { fetchAds, type AdsListQuery } from "@/entities/ad";
import useAdsSearch from "./use-ads-search";

export default function useAds() {
  const [search] = useAdsSearch();
  const skip = (search.page - 1) * search.limit;

  const queryParams: AdsListQuery = {
    q: search.query,
    categories: search.categories,
    needsRevision: search.needsRevision,
    sortColumn: search.sortColumn,
    sortDirection: search.sortDirection,
    skip,
    limit: search.limit,
  };

  return useQuery({
    queryKey: ["ads", queryParams],
    queryFn: () => fetchAds(queryParams),
  });
}
