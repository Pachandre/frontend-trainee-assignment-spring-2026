import { Alert, Layout, Skeleton, Typography } from "antd";
import useToken from "antd/es/theme/useToken";
import {
  useAds,
  useAdsSearch,
  AdsSearchBar,
  AdsSidebar,
  AdsPagination,
} from "@/features/ads-list";
import { AdCard, AdCardLoading } from "@/entities/ad";
import "./AdsList.css";

const { Title, Text } = Typography;

export default function AdsList() {
  const [, token] = useToken();
  const [search] = useAdsSearch();
  const { isLoading, isError, failureReason, data } = useAds();

  return (
    <Layout
      style={{ backgroundColor: token.colorBgLayout }}
      className="lay-ads-list"
      id="layout"
    >
      <header>
        <Title level={3} style={{ marginBottom: 0 }}>
          Мои объявления
        </Title>
        {isError ? (
          <></>
        ) : isLoading || data === undefined ? (
          <Skeleton.Input size="small" />
        ) : (
          <Text style={{ color: token.colorTextDescription }}>
            {data?.total} объявления
          </Text>
        )}
      </header>
      <AdsSearchBar />
      <div id="ads-view" style={{ height: "100%" }}>
        <AdsSidebar />
        <main id="main">
          <div id="ads" className={search.layout === "list" ? "list" : "grid"}>
            {isError ? (
              <Alert
                type="error"
                title="Ошибка загрузки объявлений"
                description={failureReason?.message}
                showIcon
                style={{ position: "absolute" }}
              />
            ) : isLoading || data === undefined ? (
              Array.from({ length: 10 }, (_, idx) => `key${idx}`).map((i) => (
                <AdCardLoading key={i} />
              ))
            ) : (
              data.items.map((item) => <AdCard key={item.id} ad={item} />)
            )}
          </div>
          {!isLoading && data !== undefined && (
            <AdsPagination total={data.total} />
          )}
        </main>
      </div>
    </Layout>
  );
}
