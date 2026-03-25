import { Radio } from "antd";
import { AppstoreOutlined, BarsOutlined } from "@ant-design/icons";
import useAdsSearch from "../model/use-ads-search";
import { ADS_LAYOUTS } from "../model/constants";

export function AdsLayoutToggle() {
  const [search, setSearch] = useAdsSearch();

  return (
    <Radio.Group
      optionType="button"
      value={search.layout}
      onChange={(e) =>
        setSearch({
          layout: ADS_LAYOUTS.includes(e.target.value)
            ? e.target.value
            : "grid",
        })
      }
      options={[
        { value: "grid", label: <AppstoreOutlined /> },
        { value: "list", label: <BarsOutlined /> },
      ]}
    />
  );
}
