import { useQuery } from "@tanstack/react-query";
import { fetchAd } from "@/entities/ad";
import { useParams } from "react-router";

export const useAd = () => {
  const { id } = useParams<{ id: string }>();

  return useQuery({
    queryKey: ["ad", id],
    queryFn: () => {
      if (id === undefined) throw new Error("Ad ID is missing");
      return fetchAd(id);
    },
    enabled: !!id,
  });
};
