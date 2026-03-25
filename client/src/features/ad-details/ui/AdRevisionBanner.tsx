import { getMissingFields, type Ad } from "@/entities/ad";
import { Alert, Typography } from "antd";

const { Text } = Typography;

export default function AdRevisionBanner({ ad }: { ad: Ad }) {
  const fields = getMissingFields(ad);
  return (
    <Alert
      showIcon
      type="warning"
      title="Требуются доработки"
      description={
        <>
          <Text>У объявления не заполнены поля:</Text>
          <ul style={{ listStylePosition: "inside" }}>
            {fields.map((field, i) => (
              <li key={i}>{field}</li>
            ))}
          </ul>
        </>
      }
    />
  );
}
