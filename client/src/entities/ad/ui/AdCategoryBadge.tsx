import { Tag } from "antd";
import { CATEGORY_LABELS } from "../model/constants";
import type { Category } from "../model/types";
import useToken from "antd/es/theme/useToken";

export default function AdCategoryBadge({ category }: { category: Category }) {
  const [, token] = useToken();
  return (
    <Tag
      variant="outlined"
      className="category"
      style={{ background: token.colorBgContainer }}
    >
      {CATEGORY_LABELS[category]}
    </Tag>
  );
}
