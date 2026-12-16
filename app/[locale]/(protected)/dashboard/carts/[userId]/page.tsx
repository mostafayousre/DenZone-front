"use client";

import { useEffect } from "react";
import { useParams } from "next/navigation";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { ArrowLeft, Loader2, ShoppingBag, User } from "lucide-react";
import { useRouter } from "@/i18n/routing";
import useGetAdminUserCart from "@/services/carts/getAdminUserCart";

export default function AdminUserCartDetailPage() {
  const params = useParams();
  const userId = params?.userId as string;
  const router = useRouter();

  const { cart, loading, error, getAdminUserCart } = useGetAdminUserCart();

  useEffect(() => {
    if (userId) {
      getAdminUserCart(userId);
    }
  }, [userId, getAdminUserCart]);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-[60vh]">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    );
  }

  if (error || !cart) {
    return (
      <div className="space-y-4 text-center py-12">
        <p className="text-destructive">{error || "Cart not found"}</p>
        <Button variant="outline" onClick={() => router.push("/dashboard/carts")}>
          Back to Carts
        </Button>
      </div>
    );
  }

  const items = cart.items || [];

  return (
    <div className="space-y-6 max-w-6xl mx-auto pb-10">
      <div className="flex items-center gap-3">
        <Button
          variant="ghost"
          size="icon"
          onClick={() => router.push("/dashboard/carts")}
          className="rounded-full"
        >
          <ArrowLeft className="w-5 h-5" />
        </Button>
        <div>
          <h1 className="text-2xl font-bold flex items-center gap-2">
            <ShoppingBag className="w-6 h-6 text-primary" />
            Cart Details #{cart.cartId}
          </h1>
          <p className="text-sm text-muted-foreground">
            {cart.user?.fullName || cart.user?.userName || cart.userId}
          </p>
        </div>
      </div>

      {/* User & Summary */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-base font-semibold flex items-center gap-2">
              <User className="w-4 h-4 text-primary" />
              Customer Information
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-1.5 text-sm">
            <div>
              <span className="font-medium">Name:</span>{" "}
              {cart.user?.fullName || cart.user?.userName || "-"}
            </div>
            <div>
              <span className="font-medium">Email:</span> {cart.user?.email || "-"}
            </div>
            <div>
              <span className="font-medium">Phone:</span> {cart.user?.phoneNumber || "-"}
            </div>
            <div className="pt-1">
              <Badge color={cart.user?.isActive ? "success" : "secondary"}>
                {cart.user?.isActive ? "Active" : "Inactive"}
              </Badge>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-base font-semibold">Cart Summary</CardTitle>
          </CardHeader>
          <CardContent className="space-y-1.5 text-sm">
            <div>
              <span className="font-medium">Items Count:</span> {cart.itemsCount}
            </div>
            <div>
              <span className="font-medium">Total Quantity:</span> {cart.totalQuantity}
            </div>
            <div>
              <span className="font-medium">Total Amount:</span>{" "}
              <span className="font-bold text-primary">
                {Number(cart.totalAmountCart || 0).toFixed(2)}
              </span>
            </div>
            <div className="flex flex-wrap gap-1.5 pt-1">
              <Badge color={cart.isAvailableNow ? "success" : "secondary"}>
                {cart.isAvailableNow ? "Available Now" : "Unavailable"}
              </Badge>
              {cart.isFlashSale && <Badge color="warning">Flash Sale</Badge>}
              {cart.hasHomeOffer && <Badge color="info">Home Offer</Badge>}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Items Table */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base font-semibold">Cart Items ({items.length})</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="border border-default-200 rounded-lg overflow-hidden">
            <Table>
              <TableHeader className="bg-default-200">
                <TableRow>
                  <TableHead>Product</TableHead>
                  <TableHead>Provider / Inventory</TableHead>
                  <TableHead>Quantity</TableHead>
                  <TableHead>Unit Price</TableHead>
                  <TableHead>Total</TableHead>
                  <TableHead>Availability</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {items.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={6} className="h-24 text-center text-muted-foreground">
                      This cart is empty.
                    </TableCell>
                  </TableRow>
                ) : (
                  items.map((item) => (
                    <TableRow key={item.id}>
                      <TableCell>
                        <div className="font-medium">
                          {item.product?.name || item.product?.arabicName || item.productId}
                        </div>
                        {item.product?.arabicName && item.product?.name && (
                          <div className="text-xs text-muted-foreground">{item.product.arabicName}</div>
                        )}
                      </TableCell>
                      <TableCell>
                        {item.inventoryUser?.fullName || item.inventoryUser?.userName || item.inventoryUserId}
                      </TableCell>
                      <TableCell>{item.quantity}</TableCell>
                      <TableCell>
                        {item.productPrice?.salesPrice !== undefined
                          ? Number(item.productPrice.salesPrice).toFixed(2)
                          : "-"}
                        {item.oldPrice != null && (
                          <span className="text-xs text-muted-foreground line-through ms-2">
                            {Number(item.oldPrice).toFixed(2)}
                          </span>
                        )}
                      </TableCell>
                      <TableCell className="font-semibold">
                        {item.totalAmount !== null && item.totalAmount !== undefined
                          ? Number(item.totalAmount).toFixed(2)
                          : "-"}
                      </TableCell>
                      <TableCell>
                        <div className="flex flex-wrap gap-1">
                          <Badge color={item.isAvailableNow ? "success" : "secondary"}>
                            {item.isAvailableNow ? "Available" : "Unavailable"}
                          </Badge>
                          {item.hasHomeOffer && <Badge color="info">Home Offer</Badge>}
                        </div>
                      </TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
