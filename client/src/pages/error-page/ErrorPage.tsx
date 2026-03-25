import { Alert, Layout } from "antd";
import useToken from "antd/es/theme/useToken";

export default function ErrorPage() {
  const [, token] = useToken();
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
        title="Ошибка"
        description="Страница не существует"
        showIcon
      />
    </Layout>
  );
}
