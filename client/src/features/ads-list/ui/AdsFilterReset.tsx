import { Button } from "antd";

import useAdsSearch from "../model/use-ads-search";
import useToken from "antd/es/theme/useToken";

export default function AdsFilterResest() {
  const [, setSearch] = useAdsSearch();
  const [, token] = useToken();

  return (
    <Button
      style={{
        border: "none",
        backgroundColor: token.colorBgContainer,
        color: token.colorTextDescription,
      }}
      onClick={() =>
        setSearch({
          categories: [],
          needsRevision: false,
        })
      }
    >
      Сбросить фильтры
    </Button>
  );
}
