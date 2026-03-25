import { DotIcon } from "@/shared/ui/icons/DotIcon";
import { Tag } from "antd";

export default function AdRevisionBadge() {
  return (
    <Tag
      color="orange"
      className="revision"
      style={{ display: "inline-flex", alignItems: "center", gap: "4px" }}
    >
      <DotIcon />
      <span>Требует доработок</span>
    </Tag>
  );
}
