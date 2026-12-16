import { useCallback, useState } from "react";
import AxiosInstance from "@/lib/AxiosInstance";
import { TagDto } from "@/types/article";
import { extractApiError } from "./articleFormData";

function useGetArticleTags() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [tags, setTags] = useState<TagDto[]>([]);

  const getArticleTags = useCallback(async (search?: string, onlyWithPublishedArticles: boolean = false) => {
    setLoading(true);
    setError(null);
    try {
      const params: Record<string, any> = { onlyWithPublishedArticles };
      if (search) params.search = search;

      const response = await AxiosInstance.get<TagDto[]>("/api/Articles/tags", { params });
      if (response.status !== 200) {
        throw new Error("Failed to fetch article tags");
      }
      const list = Array.isArray(response.data) ? response.data : [];
      setTags(list);
      return list;
    } catch (err: any) {
      setError(extractApiError(err, "Failed to fetch article tags"));
      return [];
    } finally {
      setLoading(false);
    }
  }, []);

  return { loading, error, tags, getArticleTags };
}

export default useGetArticleTags;
