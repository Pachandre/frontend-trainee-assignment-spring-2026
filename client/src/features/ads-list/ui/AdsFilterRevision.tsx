import { Switch } from "antd";

import useAdsSearch from "../model/use-ads-search";
import useToken from "antd/es/theme/useToken";

export default function AdsFilterRevision() {
  const [{ needsRevision }, setSearch] = useAdsSearch();
  const [, token] = useToken();
  return (
    <div
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
      }}
    >
      <span style={{ fontWeight: "bold", color: token.colorText, whiteSpace: "wrap" }}>
        Только требующие доработок
      </span>
      <Switch
        checked={needsRevision}
        onChange={(val) => setSearch({ needsRevision: val, page: 1 })}
      />
    </div>
  );
}
