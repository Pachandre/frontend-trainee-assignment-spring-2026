import { useSearchParams } from "react-router";
import type {
  AdsLayout,
  AdsSearchParams,
  SortColumn,
  SortDirection,
} from "../model/types";
import { useCallback, useMemo } from "react";
import { CATEGORIES } from "@/entities/ad";
import type { Category } from "@/entities/ad";
import { ADS_LAYOUTS, SORT_COLUMNS, SORT_DIRECTIONS } from "../model/constants";

export default function useAdsSearch() {
  const [searchParams, setSearchParams] = useSearchParams();

  const getQuery: () => string = useCallback(() => {
    const raw = searchParams.get("q");
    return raw ?? "";
  }, [searchParams]);

  const getCategories: () => Category[] = useCallback(() => {
    const raw = searchParams.get("c");
    if (raw !== null)
      return raw
        .split("|")
        .filter((v) => CATEGORIES.includes(v as Category)) as Category[];
    return [];
  }, [searchParams]);

  const getNeedsRevision: () => boolean = useCallback(() => {
    return searchParams.has("r");
  }, [searchParams]);

  const getSortColumn: () => SortColumn = useCallback(() => {
    const raw = searchParams.get("sc");
    if (SORT_COLUMNS.includes(raw as SortColumn)) return raw as SortColumn;
    return SORT_COLUMNS[0];
  }, [searchParams]);

  const getSortDirection: () => SortDirection = useCallback(() => {
    const raw = searchParams.get("sd");
    if (SORT_DIRECTIONS.includes(raw as SortDirection))
      return raw as SortDirection;
    return SORT_DIRECTIONS[0];
  }, [searchParams]);

  const getLayout: () => AdsLayout = useCallback(() => {
    const raw = searchParams.get("l");
    if (ADS_LAYOUTS.includes(raw as AdsLayout)) return raw as AdsLayout;
    return ADS_LAYOUTS[0];
  }, [searchParams]);

  const getLimit: () => number = useCallback(() => {
    const raw = searchParams.get("pl");
    if (raw === null) return 10;
    const num = parseInt(raw, 10);
    return isNaN(num) ? 10 : Math.max(10, num);
  }, [searchParams]);

  const getPage = useCallback((): number => {
    const raw = searchParams.get("p");
    if (!raw) return 1;
    const num = parseInt(raw, 10);
    return isNaN(num) ? 1 : Math.max(1, num);
  }, [searchParams]);

  const params: AdsSearchParams = useMemo(
    () => ({
      query: getQuery(),
      categories: getCategories(),
      needsRevision: getNeedsRevision(),
      sortColumn: getSortColumn(),
      sortDirection: getSortDirection(),
      layout: getLayout(),
      limit: getLimit(),
      page: getPage(),
    }),
    [
      getQuery,
      getCategories,
      getNeedsRevision,
      getSortColumn,
      getSortDirection,
      getLayout,
      getLimit,
      getPage,
    ],
  );

  const setParams = useCallback(
    (next: Partial<AdsSearchParams>) => {
      const newParams = new URLSearchParams(searchParams);

      const setOrDelete = (key: string, value: string | null | undefined) => {
        if (value === null || value === undefined || value === "") {
          newParams.delete(key);
        } else {
          newParams.set(key, String(value));
        }
      };
      if (next.query !== undefined) setOrDelete("q", next.query || null);

      if (next.categories !== undefined) {
        const value = next.categories.length ? next.categories.join("|") : null;
        setOrDelete("c", value);
      }

      if (next.needsRevision !== undefined) {
        if (next.needsRevision) {
          newParams.set("r", "");
        } else {
          newParams.delete("r");
        }
      }

      if (next.sortColumn !== undefined)
        setOrDelete("sc", next.sortColumn || null);

      if (next.sortDirection !== undefined)
        setOrDelete("sd", next.sortDirection || null);

      if (next.layout !== undefined) setOrDelete("l", next.layout || null);

      if (next.limit !== undefined)
        setOrDelete("pl", next.limit ? String(next.limit) : null);

      if (next.page !== undefined)
        setOrDelete("p", next.page ? String(next.page) : null);

      setSearchParams(newParams, { replace: true });
    },
    [searchParams, setSearchParams],
  );

  return [params, setParams] as const;
}
