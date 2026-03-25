import { Select } from "antd";
import type { SortColumn, SortDirection } from "../model/types";
import useAdsSearch from "../model/use-ads-search";
import { SORT_COLUMNS, SORT_DIRECTIONS } from "../model/constants";

const sortOptions: {
  value: `${SortColumn}-${SortDirection}`;
  label: string;
}[] = [
  { value: "createdAt-asc", label: "Сначала новые" },
  { value: "createdAt-desc", label: "Сначала старые" },
  { value: "title-asc", label: "По названию (А-Я)" },
  { value: "title-desc", label: "По названию (Я-А)" },
];

export function AdsSortSelect() {
  const [search, setSearch] = useAdsSearch();

  return (
    <Select
      style={{ width: 200 }}
      value={`${search.sortColumn}-${search.sortDirection}`}
      options={sortOptions}
      onChange={(val) => {
        const parts = val.split("-");
        const [col, dir] = parts;
        setSearch({
          sortColumn: SORT_COLUMNS.includes(col as SortColumn)
            ? (col as SortColumn)
            : "title",
          sortDirection: SORT_DIRECTIONS.includes(dir as SortDirection)
            ? (dir as SortDirection)
            : "asc",
        });
      }}
    />
  );
}
