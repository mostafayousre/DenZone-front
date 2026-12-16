import { useCallback, useState } from "react";
import AxiosInstance from "@/lib/AxiosInstance";
import { ArticleDetailDto, ArticleMutationPayload } from "@/types/article";
import { buildArticleFormData, extractApiError } from "./articleFormData";

function useUpdateArticle() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const updateArticle = useCallback(
    async (
      id: string,
      payload: ArticleMutationPayload
    ): Promise<{ success: boolean; data?: ArticleDetailDto; error?: string }> => {
      setLoading(true);
      setError(null);
      try {
        const formData = buildArticleFormData(payload);
        const response = await AxiosInstance.put<ArticleDetailDto>(`/api/Articles/${encodeURIComponent(id)}`, formData, {
          headers: { "Content-Type": "multipart/form-data" },
        });
        if (response.status !== 200 && response.status !== 204) {
          throw new Error("Failed to update article");
        }
        return { success: true, data: response.data };
      } catch (err: any) {
        const message = extractApiError(err, "Failed to update article");
        setError(message);
        return { success: false, error: message };
      } finally {
        setLoading(false);
      }
    },
    []
  );

  return { loading, error, updateArticle };
}

export default useUpdateArticle;
