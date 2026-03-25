import { useMutation } from "@tanstack/react-query";
import type { AIItemData } from "./types";
import { suggestPrice } from "../api/api";

export default function useSuggestPrice() {
  return useMutation({
    mutationFn: (data: AIItemData) => suggestPrice(data),
  });
}
