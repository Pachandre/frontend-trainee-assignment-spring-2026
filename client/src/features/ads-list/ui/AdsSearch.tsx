import { Input } from "antd";
import { SearchOutlined } from "@ant-design/icons";
import useAdsSearch from "../model/use-ads-search";

export function AdsSearch() {
  const [search, setSearch] = useAdsSearch();

  return (
    <Input
      placeholder="Найти объявление..."
      style={{ flex: 1 }}
      value={search.query}
      onChange={(e) => setSearch({ query: e.target.value })}
      suffix={<SearchOutlined />}
      allowClear
    />
  );
};
