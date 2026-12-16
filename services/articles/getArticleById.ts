import { useCallback, useState } from "react";
import AxiosInstance from "@/lib/AxiosInstance";
import { ArticleDetailDto } from "@/types/article";
import { extractApiError } from "./articleFormData";

function useGetArticleById() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [article, setArticle] = useState<ArticleDetailDto | null>(null);

  const getArticleById = useCallback(async (id: string, trackView: boolean = false) => {
    if (!id) return null;
    setLoading(true);
    setError(null);
    try {
      const response = await AxiosInstance.get<ArticleDetailDto>(`/api/Articles/${encodeURIComponent(id)}`, {
        params: { trackView },
      });
      if (response.status !== 200) {
        throw new Error("Failed to fetch article");
      }
      setArticle(response.data);
      return response.data;
    } catch (err: any) {
      setError(extractApiError(err, "Failed to fetch article"));
      return null;
    } finally {
      setLoading(false);
    }
  }, []);

  return { loading, error, article, getArticleById };
}

export default useGetArticleById;
