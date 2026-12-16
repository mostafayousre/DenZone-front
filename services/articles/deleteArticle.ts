import { useCallback, useState } from "react";
import AxiosInstance from "@/lib/AxiosInstance";
import { extractApiError } from "./articleFormData";

function useDeleteArticle() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const deleteArticle = useCallback(async (id: string): Promise<{ success: boolean; error?: string }> => {
    setLoading(true);
    setError(null);
    try {
      const response = await AxiosInstance.delete(`/api/Articles/${encodeURIComponent(id)}`);
      if (response.status !== 200 && response.status !== 204) {
        throw new Error("Failed to delete article");
      }
      return { success: true };
    } catch (err: any) {
      const message = extractApiError(err, "Failed to delete article");
      setError(message);
      return { success: false, error: message };
    } finally {
      setLoading(false);
    }
  }, []);

  return { loading, error, deleteArticle };
}

export default useDeleteArticle;
