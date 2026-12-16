import { useCallback, useState } from "react";
import AxiosInstance from "@/lib/AxiosInstance";
import { ArticleListItemDto, GetArticlesParams, PagedArticlesDto } from "@/types/article";
import { extractApiError } from "./articleFormData";

function useGetAllArticles() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [articles, setArticles] = useState<ArticleListItemDto[]>([]);
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [totalCount, setTotalCount] = useState(0);
  const [totalPages, setTotalPages] = useState(0);
  const [hasNextPage, setHasNextPage] = useState(false);
  const [hasPreviousPage, setHasPreviousPage] = useState(false);

  const getAllArticles = useCallback(async (params: GetArticlesParams = {}) => {
    setLoading(true);
    setError(null);
    try {
      const query: Record<string, any> = {};
      if (params.Search) query.Search = params.Search;
      if (params.Tag) query.Tag = params.Tag;
      if (params.Category) query.Category = params.Category;
      if (params.IncludeUnpublished !== undefined) query.IncludeUnpublished = params.IncludeUnpublished;
      if (params.Page !== undefined) query.Page = params.Page;
      if (params.PageSize !== undefined) query.PageSize = params.PageSize;

      const response = await AxiosInstance.get<PagedArticlesDto>("/api/Articles", { params: query });
      if (response.status !== 200) {
        throw new Error("Failed to fetch articles");
      }

      const data = response.data;
      setArticles(Array.isArray(data?.items) ? data.items : []);
      setPage(data?.page ?? params.Page ?? 1);
      setPageSize(data?.pageSize ?? params.PageSize ?? 10);
      setTotalCount(data?.totalCount ?? 0);
      setTotalPages(data?.totalPages ?? 0);
      setHasNextPage(Boolean(data?.hasNextPage));
      setHasPreviousPage(Boolean(data?.hasPreviousPage));
      return data;
    } catch (err: any) {
      setError(extractApiError(err, "Failed to fetch articles"));
      return null;
    } finally {
      setLoading(false);
    }
  }, []);

  return {
    loading,
    error,
    articles,
    page,
    pageSize,
    totalCount,
    totalPages,
    hasNextPage,
    hasPreviousPage,
    getAllArticles,
  };
}

export default useGetAllArticles;
