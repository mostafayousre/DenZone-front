import { useCallback, useState } from "react";
import AxiosInstance from "@/lib/AxiosInstance";
import { ArticleListItemDto } from "@/types/article";
import { extractApiError } from "./articleFormData";

function useGetLatestArticles() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [latestArticles, setLatestArticles] = useState<ArticleListItemDto[]>([]);

  const getLatestArticles = useCallback(async (count: number = 3) => {
    setLoading(true);
    setError(null);
    try {
      const response = await AxiosInstance.get<ArticleListItemDto[]>("/api/Articles/latest", {
        params: { count },
      });
      if (response.status !== 200) {
        throw new Error("Failed to fetch latest articles");
      }
      const list = Array.isArray(response.data) ? response.data : [];
      setLatestArticles(list);
      return list;
    } catch (err: any) {
      setError(extractApiError(err, "Failed to fetch latest articles"));
      return [];
    } finally {
      setLoading(false);
    }
  }, []);

  return { loading, error, latestArticles, getLatestArticles };
}

export default useGetLatestArticles;
