import { useMutation } from "@tanstack/react-query";
import type { AIItemData } from "./types";
import { improveDescription } from "../api/api";

export default function useImproveDescription() {
  return useMutation({
    mutationFn: (data: AIItemData) => improveDescription(data),
  });
}
