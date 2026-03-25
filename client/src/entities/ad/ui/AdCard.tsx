import { Typography, Skeleton } from "antd";
import useToken from "antd/es/theme/useToken";
import { useLocation, useNavigate } from "react-router";

import type { AdSummary } from "../model/types";
import AdRevisionBadge from "./AdRevisionBadge";
import AdCategoryBadge from "./AdCategoryBadge";

const { Text } = Typography;

export function AdCardLoading() {
  const [, token] = useToken();
  return (
    <div className="card">
      <div className="cover-container">
        <Skeleton.Image
          active
          style={{ height: "100%", width: "100%" }}
          className="cover"
        />
      </div>
      <div className="info" style={{ backgroundColor: token.colorBgContainer }}>
        <Skeleton active paragraph={{ rows: 2 }} title={false} />
      </div>
    </div>
  );
}

export function AdCard({ ad }: { ad: AdSummary }) {
  const navigate = useNavigate();
  const location = useLocation();
  const [, token] = useToken();

  const openCard = () => {
    navigate(`/ads/${ad.id}`, { state: { search: location.search } });
  };

  return (
    <div
      className="card"
      onClick={openCard}
      style={{
        borderRadius: token.borderRadius,
        backgroundColor: token.colorBgContainer,
        borderWidth: "1px",
        borderStyle: "solid",
        borderColor: token.colorBorderSecondary,
      }}
    >
      <div className="cover-container">
        <Skeleton.Image
          style={{ height: "100%", width: "100%" }}
          className="cover"
        />
      </div>
      <AdCategoryBadge category={ad.category} />
      <div className="info">
        <Text ellipsis style={{ margin: "8px 0 4px" }} title={ad.title}>
          {ad.title}
        </Text>
        <Text strong style={{ color: token.colorTextDescription }}>
          {ad.price.toString()} ₽
        </Text>
        {ad.needsRevision && (
          <div style={{ marginTop: 8 }}>
            <AdRevisionBadge />
          </div>
        )}
      </div>
    </div>
  );
}
