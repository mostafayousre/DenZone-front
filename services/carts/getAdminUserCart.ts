import { useCallback, useState } from "react";
import AxiosInstance from "@/lib/AxiosInstance";
import { AdminUserCartDto } from "@/types/cart";

function useGetAdminUserCart() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [cart, setCart] = useState<AdminUserCartDto | null>(null);

  const getAdminUserCart = useCallback(async (userId: string) => {
    if (!userId) return null;
    setLoading(true);
    setError(null);
    try {
      const response = await AxiosInstance.get<AdminUserCartDto>(
        `/api/Carts/admin/user/${encodeURIComponent(userId)}`
      );
      if (response.status !== 200) {
        throw new Error("Failed to fetch user cart");
      }
      setCart(response.data);
      return response.data;
    } catch (err: any) {
      const message = err?.response?.data?.message || err?.message || "Failed to fetch user cart";
      setError(message);
      return null;
    } finally {
      setLoading(false);
    }
  }, []);

  return { loading, error, cart, getAdminUserCart };
}

export default useGetAdminUserCart;
