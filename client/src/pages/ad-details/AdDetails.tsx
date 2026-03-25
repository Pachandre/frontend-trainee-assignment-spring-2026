import { Alert, Button, Divider, Layout, Skeleton, Typography } from "antd";
import { Outlet, useNavigate } from "react-router";
import { EditOutlined } from "@ant-design/icons";
import useToken from "antd/es/theme/useToken";
import {
  useAd,
  AdReturnButton,
  AdParamsList,
  AdDescription,
  AdRevisionBanner,
} from "@/features/ad-details";
import "./AdDetails.css";

const { Title, Text } = Typography;

export default function AdDetails() {
  const { isFetching, isLoading, isError, failureReason, data: ad } = useAd();
  const [, token] = useToken();
  const navigate = useNavigate();
  const formatter = Intl.DateTimeFormat("ru-RU", {
    day: "numeric",
    month: "long",
    hour: "2-digit",
    minute: "2-digit",
  });

  const edit = () => navigate("edit");

  if (isError)
    return (
      <Layout
        style={{
          backgroundColor: token.colorBgLayout,
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
        }}
        id="layout"
      >
        <Alert
          type="error"
          title="Ошибка загрузки объявления"
          description={failureReason?.message}
          showIcon
        />
      </Layout>
    );

  return (
    <Layout
      style={{ backgroundColor: token.colorBgLayout }}
      className="lay-ads-details"
      id="layout"
    >
      <Outlet />
      {isLoading || isFetching || ad == undefined ? (
        <>
          <header id="header">
            <AdReturnButton />
            <div className="row">
              <Skeleton.Input active size="large" />
              <Title id="price" level={2}>
                <Skeleton.Input active size="medium" />
              </Title>
            </div>
            <div className="row">
              <Skeleton.Input />
              <div className="info">
                <Skeleton.Input active />
                <Skeleton.Input active />
              </div>
            </div>
          </header>
          <Divider />

          <div className="image-row">
            <Skeleton.Image
              style={{ height: "100%", width: "480px" }}
              className="cover"
            />
            <Skeleton paragraph={{ rows: 5 }} />
          </div>

          <Skeleton paragraph={{ rows: 3 }} />
        </>
      ) : (
        <>
          <header id="header">
            <AdReturnButton />
            <div className="row">
              <div
                style={{ display: "flex", alignItems: "center", gap: "16px" }}
              >
                <Title id="title">{ad.title}</Title>
              </div>
              {/* <Title id="title">{ad.title}</Title> */}
              <Title id="price" level={2}>
                {ad.price === null ? "не указана" : ad.price.toString() + " ₽"}
              </Title>
            </div>
            <div className="row">
              <Button
                iconPlacement="end"
                icon={<EditOutlined />}
                type="primary"
                id="edit"
                onClick={edit}
              >
                Редактировать
              </Button>
              <div className="info">
                <Text style={{ color: token.colorTextDescription }}>
                  Опубликовано: {formatter.format(new Date(ad.createdAt))}
                </Text>
                {ad.updatedAt !== ad.createdAt && (
                  <Text style={{ color: token.colorTextDescription }}>
                    Отредактировано: {formatter.format(new Date(ad.updatedAt))}
                  </Text>
                )}
              </div>
            </div>
          </header>

          <Divider />

          <div className="image-row">
            <Skeleton.Image
              style={{ height: "100%", width: "100%" }}
              className="cover"
            />
            <div className="right">
              {ad.needsRevision && <AdRevisionBanner ad={ad} />}
              <AdParamsList ad={ad} />
            </div>
          </div>

          <AdDescription ad={ad} />
        </>
      )}
    </Layout>
  );
}
