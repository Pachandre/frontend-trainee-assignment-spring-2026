import {
  CONDITION_LABELS,
  ELECTRONICS_TYPE_LABELS,
  REALESTATE_TYPE_LABELS,
  TRANSMISSION_LABELS,
  type Ad,
  type AutoItemParams,
  type ElectronicsItemParams,
  type RealEstateItemParams,
} from "@/entities/ad";
import { Typography } from "antd";
import useToken from "antd/es/theme/useToken";
import "./AdParams.css";
import {
  AUTO_PARAMS_LABELS,
  ELECTRONICS_PARAMS_LABELS,
  REALESTATE_PARAMS_LABELS,
} from "@/entities/ad";

type Item = {
  key: string;
  label: string;
  value: string;
};

function item<T extends Record<string, unknown>, K extends keyof T & string>(
  key: K,
  label: string,
  value: string,
): Item {
  return {
    key,
    label,
    value,
  };
}

function autoParams(params: AutoItemParams): Item[] {
  const items: Item[] = [];
  const put = <K extends keyof typeof params>(
    key: K,
    setter: (val: (typeof params)[K]) => string,
  ) => {
    if (params[key] !== undefined && params[key] !== null)
      items.push(item(key, AUTO_PARAMS_LABELS[key], setter(params[key])));
  };
  put("brand", (v) => v ?? "—");
  put("model", (v) => v ?? "—");
  put("yearOfManufacture", (v) => v?.toString() ?? "—");
  put("transmission", (v) => (v === undefined ? "—" : TRANSMISSION_LABELS[v]));
  put("mileage", (v) => (v === undefined ? "—" : `${v} км`));
  put("enginePower", (v) => (v === undefined ? "—" : `${v} л.с.`));

  return items;
}

function realEstateParams(params: RealEstateItemParams): Item[] {
  const items: Item[] = [];
  const put = <K extends keyof typeof params>(
    key: K,
    setter: (val: (typeof params)[K]) => string,
  ) => {
    if (params[key] !== undefined && params[key] !== null)
      items.push(item(key, REALESTATE_PARAMS_LABELS[key], setter(params[key])));
  };
  put("type", (v) => (v === undefined ? "—" : REALESTATE_TYPE_LABELS[v]));
  put("address", (v) => v ?? "—");
  put("area", (v) => (v === undefined ? "—" : `${v} м²`));
  put("floor", (v) => v?.toString() ?? "—");
  return items;
}

function electroncsParams(params: ElectronicsItemParams): Item[] {
  const items: Item[] = [];
  const put = <K extends keyof typeof params>(
    key: K,
    setter: (val: (typeof params)[K]) => string,
  ) => {
    if (params[key] !== undefined && params[key] !== null)
      items.push(
        item(key, ELECTRONICS_PARAMS_LABELS[key], setter(params[key])),
      );
  };
  put("type", (v) => (v === undefined ? "—" : ELECTRONICS_TYPE_LABELS[v]));
  put("brand", (v) => v ?? "—");
  put("model", (v) => v ?? "—");
  put("color", (v) => v ?? "—");
  put("condition", (v) => (v === undefined ? "—" : CONDITION_LABELS[v]));
  return items;
}

const { Text, Title } = Typography;

export default function AdParamsList({ ad }: { ad: Ad }) {
  const [, token] = useToken();
  const items =
    ad.category === "auto"
      ? autoParams(ad.params)
      : ad.category === "electronics"
        ? electroncsParams(ad.params)
        : realEstateParams(ad.params);
  if (items.length === 0) return <></>;
  return (
    <div className="params">
      <Title level={4}>Характеристики</Title>
      <table>
        <tbody>
          {items.map((item) => (
            <tr key={item.key} className="row">
              <td>
                <Text style={{ color: token.colorTextDescription }}>
                  {item.label}
                </Text>
              </td>
              <td>
                <Text>{item.value}</Text>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
