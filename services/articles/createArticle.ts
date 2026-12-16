import { useCallback, useState } from "react";
import AxiosInstance from "@/lib/AxiosInstance";
import { ArticleDetailDto, ArticleMutationPayload } from "@/types/article";
import { buildArticleFormData, extractApiError } from "./articleFormData";

function useCreateArticle() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const createArticle = useCallback(
    async (payload: ArticleMutationPayload): Promise<{ success: boolean; data?: ArticleDetailDto; error?: string }> => {
      setLoading(true);
      setError(null);
      try {
        const formData = buildArticleFormData(payload);
        const response = await AxiosInstance.post<ArticleDetailDto>("/api/Articles", formData, {
          headers: { "Content-Type": "multipart/form-data" },
        });
        if (response.status !== 200 && response.status !== 201) {
          throw new Error("Failed to create article");
        }
        return { success: true, data: response.data };
      } catch (err: any) {
        const message = extractApiError(err, "Failed to create article");
        setError(message);
        return { success: false, error: message };
      } finally {
        setLoading(false);
      }
    },
    []
  );

  return { loading, error, createArticle };
}

export default useCreateArticle;
