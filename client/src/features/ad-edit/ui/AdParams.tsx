import {
  CONDITION_LABELS,
  CONDITIONS,
  ELECTRONICS_TYPE_LABELS,
  ELECTRONICS_TYPES,
  REALESTATE_TYPE_LABELS,
  REALESTATE_TYPES,
  TRANSMISSION_LABELS,
  TRANSMISSIONS,
  AUTO_PARAMS_LABELS,
  ELECTRONICS_PARAMS_LABELS,
  REALESTATE_PARAMS_LABELS,
  type AdUpdatePayload,
  type AutoItemParams,
  type Category,
  type ElectronicsItemParams,
  type RealEstateItemParams,
} from "@/entities/ad";
import { Form, Input, InputNumber, Select } from "antd";
import type { ReactElement } from "react";

function Auto() {
  const item = <K extends keyof AutoItemParams>(
    key: K,
    child: ReactElement,
  ) => {
    return (
      <Form.Item<AdUpdatePayload>
        name={["params", key]}
        label={AUTO_PARAMS_LABELS[key]}
      >
        {child}
      </Form.Item>
    );
  };
  return (
    <>
      {item("brand", <Input placeholder={AUTO_PARAMS_LABELS["brand"]} />)}
      {item("model", <Input placeholder={AUTO_PARAMS_LABELS["model"]} />)}
      {item(
        "yearOfManufacture",
        <InputNumber
          placeholder={AUTO_PARAMS_LABELS["yearOfManufacture"]}
          min={1900}
          max={new Date().getFullYear()}
          style={{ width: "100%" }}
        />,
      )}
      {item(
        "transmission",
        <Select
          placeholder={AUTO_PARAMS_LABELS["transmission"]}
          allowClear
          options={TRANSMISSIONS.map((t) => ({
            value: t,
            label: TRANSMISSION_LABELS[t],
          }))}
        />,
      )}
    </>
  );
}
function RealEstate() {
  const item = <K extends keyof RealEstateItemParams>(
    key: K,
    child: ReactElement,
  ) => (
    <Form.Item<AdUpdatePayload>
      name={["params", key]}
      label={REALESTATE_PARAMS_LABELS[key]}
    >
      {child}
    </Form.Item>
  );
  return (
    <>
      {item(
        "type",
        <Select
          allowClear
          placeholder={REALESTATE_PARAMS_LABELS["type"]}
          options={REALESTATE_TYPES.map((t) => ({
            value: t,
            label: REALESTATE_TYPE_LABELS[t],
          }))}
        />,
      )}
      {item(
        "address",
        <Input placeholder={REALESTATE_PARAMS_LABELS["address"]} />,
      )}
      {item(
        "floor",
        <InputNumber
          placeholder={REALESTATE_PARAMS_LABELS["floor"]}
          style={{ width: "100%" }}
          precision={0}
        />,
      )}
      {item(
        "area",
        <InputNumber
          placeholder={REALESTATE_PARAMS_LABELS["area"]}
          style={{ width: "100%" }}
          precision={2}
          suffix="м²"
        />,
      )}
    </>
  );
}
function Electronics() {
  const item = <K extends keyof ElectronicsItemParams>(
    key: K,
    child: ReactElement,
  ) => (
    <Form.Item<AdUpdatePayload>
      name={["params", key]}
      label={ELECTRONICS_PARAMS_LABELS[key]}
    >
      {child}
    </Form.Item>
  );
  return (
    <>
      {item(
        "type",
        <Select
          allowClear
          placeholder={ELECTRONICS_PARAMS_LABELS["type"]}
          options={ELECTRONICS_TYPES.map((t) => ({
            value: t,
            label: ELECTRONICS_TYPE_LABELS[t],
          }))}
        />,
      )}
      {item(
        "brand",
        <Input placeholder={ELECTRONICS_PARAMS_LABELS["brand"]} />,
      )}
      {item(
        "model",
        <Input placeholder={ELECTRONICS_PARAMS_LABELS["model"]} />,
      )}
      {item(
        "condition",
        <Select
          placeholder={ELECTRONICS_PARAMS_LABELS["condition"]}
          allowClear
          options={CONDITIONS.map((t) => ({
            value: t,
            label: CONDITION_LABELS[t],
          }))}
        />,
      )}
      {item(
        "color",
        <Input placeholder={ELECTRONICS_PARAMS_LABELS["color"]} />,
      )}
    </>
  );
}

export default function AdParams({ category }: { category: Category }) {
  return category === "auto" ? (
    <Auto />
  ) : category === "electronics" ? (
    <Electronics />
  ) : (
    <RealEstate />
  );
}
