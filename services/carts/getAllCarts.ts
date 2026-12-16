import { useCallback, useState } from "react";
import AxiosInstance from "@/lib/AxiosInstance";
import { AdminUserCartDto, GetAllCartsParams, PagedAdminCartsDto } from "@/types/cart";

function useGetAllCarts() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [carts, setCarts] = useState<AdminUserCartDto[]>([]);
  const [totalCount, setTotalCount] = useState(0);
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(20);
  const [totalPages, setTotalPages] = useState(0);

  const getAllCarts = useCallback(async (params: GetAllCartsParams = {}) => {
    setLoading(true);
    setError(null);
    try {
      const query: Record<string, any> = {};
      if (params.search) query.search = params.search;
      if (params.userId) query.userId = params.userId;
      if (params.productId) query.productId = params.productId;
      if (params.onlyNonEmpty !== undefined) query.onlyNonEmpty = params.onlyNonEmpty;
      if (params.page !== undefined) query.page = params.page;
      if (params.pageSize !== undefined) query.pageSize = params.pageSize;

      const response = await AxiosInstance.get<PagedAdminCartsDto>("/api/Carts/all", { params: query });
      if (response.status !== 200) {
        throw new Error("Failed to fetch carts");
      }

      const data = response.data;
      setCarts(Array.isArray(data?.items) ? data.items : []);
      setTotalCount(data?.totalCount ?? 0);
      setPage(data?.page ?? params.page ?? 1);
      setPageSize(data?.pageSize ?? params.pageSize ?? 20);
      setTotalPages(data?.totalPages ?? 0);
      return data;
    } catch (err: any) {
      const message = err?.response?.data?.message || err?.message || "Failed to fetch carts";
      setError(message);
      return null;
    } finally {
      setLoading(false);
    }
  }, []);

  return {
    loading,
    error,
    carts,
    totalCount,
    page,
    pageSize,
    totalPages,
    getAllCarts,
  };
}

export default useGetAllCarts;
