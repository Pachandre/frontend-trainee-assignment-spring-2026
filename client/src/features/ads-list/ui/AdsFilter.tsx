import { Divider, Space } from "antd";

import AdsFilterCategories from "../ui/AdsFilterCategories";
import AdsFilterRevision from "./AdsFilterRevision";
import useToken from "antd/es/theme/useToken";

export default function AdsFilter() {
  const [, token] = useToken();
  return (
    <div
      id="filters"
      style={{
        background: token.colorBgContainer,
        borderRadius: token.borderRadius,
      }}
    >
      <h2 style={{ marginTop: "0", color: token.colorTextHeading }}>Фильтры</h2>
      <Space orientation="vertical" size="small" style={{ width: "100%" }}>
        <AdsFilterCategories />
        <Divider style={{ margin: "8px 0" }} />
        <AdsFilterRevision />
      </Space>
    </div>
  );
}
