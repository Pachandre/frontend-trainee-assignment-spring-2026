import type { Category } from "@/entities/ad";

export type SortColumn = "title" | "createdAt";
export type AdsLayout = "grid" | "list";
export type SortDirection = "desc" | "asc";
export type AdsSearchParams = {
  query: string;
  categories: Category[];
  needsRevision: boolean;
  sortColumn: SortColumn;
  sortDirection: SortDirection;
  layout: AdsLayout;
  limit: number;
  page: number;
};
