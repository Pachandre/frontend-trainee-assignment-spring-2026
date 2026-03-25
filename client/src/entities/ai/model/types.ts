import type { Ad } from "@/entities/ad";

export type AIItemData = Omit<Ad, "id" | "updatedAt" | "createdAt">;

export type ImproveDescriptionResponse = {
  description: string;
};

export type SuggestPriceResponse = {
  about: string;
  price: number;
};
