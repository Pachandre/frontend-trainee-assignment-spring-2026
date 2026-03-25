import type {
  AutoItemParams,
  Category,
  CategoryParamsMap,
  Condition,
  ElectronicsItemParams,
  ElectronicsType,
  RealEstateItemParams,
  RealEstateType,
  Transmission,
} from "./types";

export const CATEGORIES: Category[] = ["auto", "electronics", "real_estate"];
export const CATEGORY_LABELS: Record<Category, string> = {
  auto: "Транспорт",
  real_estate: "Недвижимость",
  electronics: "Электроника",
};
export const TRANSMISSIONS: Transmission[] = ["automatic", "manual"];
export const TRANSMISSION_LABELS: Record<Transmission, string> = {
  automatic: "Автоматическая",
  manual: "Механическая",
};
export const REALESTATE_TYPES: RealEstateType[] = ["flat", "house", "room"];
export const REALESTATE_TYPE_LABELS: Record<RealEstateType, string> = {
  flat: "Квартира",
  house: "Дом",
  room: "Комната",
};
export const ELECTRONICS_TYPES: ElectronicsType[] = ["laptop", "phone", "misc"];
export const ELECTRONICS_TYPE_LABELS: Record<ElectronicsType, string> = {
  laptop: "Ноутбук",
  phone: "Смартфон",
  misc: "Другое",
};
export const CONDITIONS: Condition[] = ["new", "used"];
export const CONDITION_LABELS: Record<Condition, string> = {
  new: "Новое",
  used: "Б/У",
};

export const AUTO_PARAMS_LABELS: Record<keyof AutoItemParams, string> = {
  brand: "Бренд",
  model: "Модель",
  yearOfManufacture: "Год выпуска",
  transmission: "Коробка передач",
  mileage: "Пробег",
  enginePower: "Мощность двигателя",
};
export const REALESTATE_PARAMS_LABELS: Record<
  keyof RealEstateItemParams,
  string
> = {
  type: "Тип",
  address: "Адрес",
  area: "Площадь",
  floor: "Этаж",
};
export const ELECTRONICS_PARAMS_LABELS: Record<
  keyof ElectronicsItemParams,
  string
> = {
  type: "Тип",
  brand: "Бренд",
  model: "Модель",
  condition: "Состояние",
  color: "Цвет",
};
export const ITEM_PARAMS_LABELS: {
  [K in Category]: Record<keyof CategoryParamsMap[K], string>;
} = {
  auto: AUTO_PARAMS_LABELS,
  real_estate: REALESTATE_PARAMS_LABELS,
  electronics: ELECTRONICS_PARAMS_LABELS,
};

export const AUTO_PARAMS: (keyof AutoItemParams)[] = [
  "brand",
  "model",
  "enginePower",
  "transmission",
  "yearOfManufacture",
  "mileage",
];
export const REALESTATE_PARAMS: (keyof RealEstateItemParams)[] = [
  "type",
  "address",
  "area",
  "floor",
];
export const ELECTRONICS_PARAMS: (keyof ElectronicsItemParams)[] = [
  "type",
  "brand",
  "model",
  "condition",
  "color",
];
export const ITEM_PARAMS: { [K in Category]: (keyof CategoryParamsMap[K])[] } =
  {
    auto: AUTO_PARAMS,
    real_estate: REALESTATE_PARAMS,
    electronics: ELECTRONICS_PARAMS,
  };
