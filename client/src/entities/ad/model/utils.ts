import { ITEM_PARAMS, ITEM_PARAMS_LABELS } from "./constants";
import type { Ad } from "./types";

export function getMissingFields(ad: Ad): string[] {
  const missing: string[] = [];

  if (ad.description || "" === "") missing.push("Описание");
  const keys = ITEM_PARAMS[ad.category] as (keyof (typeof ad)["params"])[];

  keys.forEach((key) => {
    if (
      ad.params[key] === undefined ||
      ad.params[key] === null ||
      ad.params[key] === ""
    )
      missing.push(ITEM_PARAMS_LABELS[ad.category][key]);
  });
  return missing;
}
