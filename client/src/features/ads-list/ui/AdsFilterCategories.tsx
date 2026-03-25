import { Checkbox, Collapse, Space } from "antd";

import { CATEGORIES, CATEGORY_LABELS } from "@/entities/ad";
import useAdsSearch from "../model/use-ads-search";

export default function AdsFilterCategories() {
  const [{ categories }, setSearch] = useAdsSearch();

  return (
    <Collapse
      ghost
      expandIconPlacement="end"
      items={[
        {
          key: "categories",
          label: "Категория",
          children: (
            <Space orientation="vertical">
              <Checkbox.Group
                value={categories}
                onChange={(categories) =>
                  setSearch({
                    categories,
                  })
                }
                options={CATEGORIES.map((category) => ({
                  value: category,
                  label: CATEGORY_LABELS[category],
                }))}
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: "8px",
                }}
              />
            </Space>
          ),
        },
      ]}
    ></Collapse>
  );
}
