export type Category = "auto" | "real_estate" | "electronics";
export type Transmission = "automatic" | "manual";
export type RealEstateType = "flat" | "house" | "room";
export type ElectronicsType = "phone" | "laptop" | "misc";
export type Condition = "new" | "used";

export type AutoItemParams = {
  brand?: string;
  model?: string;
  yearOfManufacture?: number;
  transmission?: Transmission;
  mileage?: number;
  enginePower?: number;
};

export type RealEstateItemParams = {
  type?: RealEstateType;
  address?: string;
  area?: number;
  floor?: number;
};

export type ElectronicsItemParams = {
  type?: ElectronicsType;
  brand?: string;
  model?: string;
  condition?: Condition;
  color?: string;
};

export type CategoryParamsMap = {
  auto: AutoItemParams;
  real_estate: RealEstateItemParams;
  electronics: ElectronicsItemParams;
};

export type Ad = {
  id: number;
  title: string;
  description?: string;
  price: number;
  createdAt: string;
  updatedAt: string;
} & (
  | {
      category: "auto";
      params: AutoItemParams;
    }
  | {
      category: "real_estate";
      params: RealEstateItemParams;
    }
  | {
      category: "electronics";
      params: ElectronicsItemParams;
    }
);

export type AdExtra = Ad & {
  needsRevision: boolean;
};

export type AdSummary = {
  id: number;
  category: Category;
  title: string;
  price: number;
  needsRevision: boolean;
};

export type AdsListResponse = {
  items: AdSummary[];
  total: number;
};

export type AdUpdatePayload = Omit<
  Ad,
  "id" | "createdAt" | "updatedAt" | "needsRevision"
>;

export type AdsListQuery = {
  q?: string;
  limit?: number;
  skip?: number;
  needsRevision?: boolean;
  categories?: Category[];
  sortColumn?: "title" | "createdAt";
  sortDirection?: "asc" | "desc";
};
