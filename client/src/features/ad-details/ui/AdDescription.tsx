import type { Ad } from "@/entities/ad";
import { Alert, Typography } from "antd";

const { Title, Text } = Typography;

export default function AdDescription({ ad }: { ad: Ad }) {
  const description = ad.description;

  return (
    <div id="description">
      <Title level={4}>Описание</Title>
      {description === undefined || description === "" ? (
        <Alert type="info" title="Отсутствует" />
      ) : (
        <Text>{description}</Text>
      )}
    </div>
  );
}
