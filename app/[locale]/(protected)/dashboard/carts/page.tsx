"use client";

import { useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Loader2, Search, Eye, X, ChevronLeft, ChevronRight, ShoppingBag } from "lucide-react";
import { Link } from "@/i18n/routing";
import { useDebounce } from "use-debounce";
import useGetAllCarts from "@/services/carts/getAllCarts";

const PAGE_SIZE = 20;

export default function CartsPage() {
  const [search, setSearch] = useState("");
  const [debouncedSearch] = useDebounce(search, 400);
  const [onlyNonEmpty, setOnlyNonEmpty] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);

  const { carts, loading, error, totalCount, totalPages, getAllCarts } = useGetAllCarts();

  const fetchCarts = (pageToFetch: number) => {
    getAllCarts({
      search: debouncedSearch || undefined,
      onlyNonEmpty,
      page: pageToFetch,
      pageSize: PAGE_SIZE,
    });
  };

  useEffect(() => {
    setCurrentPage(1);
    fetchCarts(1);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [debouncedSearch, onlyNonEmpty]);

  const handlePageChange = (nextPage: number) => {
    setCurrentPage(nextPage);
    fetchCarts(nextPage);
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader className="pb-3 border-b border-default-200">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <CardTitle className="text-lg font-bold flex items-center gap-2">
              <ShoppingBag className="w-5 h-5 text-primary" />
              User Carts
            </CardTitle>

            <div className="flex flex-wrap items-center gap-4">
              <div className="relative w-full sm:w-64">
                <Search className="absolute start-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground pointer-events-none" />
                <Input
                  placeholder="Search by user, phone, email..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="ps-9 pe-8"
                />
                {search && (
                  <button
                    type="button"
                    onClick={() => setSearch("")}
                    className="absolute end-2.5 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>

              <div className="flex items-center gap-2">
                <Switch
                  id="only-non-empty"
                  checked={onlyNonEmpty}
                  onCheckedChange={setOnlyNonEmpty}
                />
                <Label htmlFor="only-non-empty" className="text-xs cursor-pointer">
                  Only Non-Empty
                </Label>
              </div>
            </div>
          </div>
        </CardHeader>

        <CardContent className="pt-5">
          {loading ? (
            <div className="flex items-center justify-center py-12">
              <Loader2 className="w-6 h-6 animate-spin" />
            </div>
          ) : error ? (
            <div className="text-center py-10 text-destructive text-sm">{error}</div>
          ) : (
            <div className="border border-default-200 rounded-lg overflow-hidden">
              <Table>
                <TableHeader className="bg-default-200">
                  <TableRow>
                    <TableHead>User</TableHead>
                    <TableHead>Phone</TableHead>
                    <TableHead>Items</TableHead>
                    <TableHead>Total Qty</TableHead>
                    <TableHead>Total Amount</TableHead>
                    <TableHead>Flags</TableHead>
                    <TableHead className="text-center">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {carts.length === 0 ? (
                    <TableRow>
                      <TableCell colSpan={7} className="h-24 text-center text-muted-foreground">
                        No carts found.
                      </TableCell>
                    </TableRow>
                  ) : (
                    carts.map((cart) => {
                      const targetUserId = cart.userId || cart.user?.id;
                      return (
                        <TableRow key={cart.cartId || targetUserId}>
                          <TableCell>
                            <div className="font-medium">
                              {cart.user?.fullName || cart.user?.userName || "Unknown User"}
                            </div>
                            {cart.user?.email && (
                              <div className="text-xs text-muted-foreground">{cart.user.email}</div>
                            )}
                          </TableCell>
                          <TableCell>{cart.user?.phoneNumber || "-"}</TableCell>
                          <TableCell>{cart.itemsCount}</TableCell>
                          <TableCell>{cart.totalQuantity}</TableCell>
                          <TableCell className="font-semibold">
                            {Number(cart.totalAmountCart || 0).toFixed(2)}
                          </TableCell>
                          <TableCell>
                            <div className="flex flex-wrap gap-1">
                              <Badge color={cart.isAvailableNow ? "success" : "secondary"}>
                                {cart.isAvailableNow ? "Available" : "Unavailable"}
                              </Badge>
                              {cart.isFlashSale && <Badge color="warning">Flash Sale</Badge>}
                              {cart.hasHomeOffer && <Badge color="info">Home Offer</Badge>}
                            </div>
                          </TableCell>
                          <TableCell className="text-center">
                            {targetUserId ? (
                              <Link
                                href={`/dashboard/carts/${targetUserId}`}
                                className="inline-flex items-center p-1.5 rounded-full bg-warning/20 text-warning hover:bg-warning hover:text-warning-foreground transition-colors"
                                title="View Cart Details"
                              >
                                <Eye className="w-4 h-4" />
                              </Link>
                            ) : (
                              "-"
                            )}
                          </TableCell>
                        </TableRow>
                      );
                    })
                  )}
                </TableBody>
              </Table>
            </div>
          )}

          <div className="flex items-center justify-between pt-4 text-sm text-muted-foreground">
            <span>
              Total: {totalCount} | Page {currentPage} of {Math.max(1, totalPages)}
            </span>
            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="sm"
                disabled={currentPage <= 1}
                onClick={() => handlePageChange(currentPage - 1)}
              >
                <ChevronLeft className="w-4 h-4" />
                Previous
              </Button>
              <Button
                variant="outline"
                size="sm"
                disabled={currentPage >= totalPages}
                onClick={() => handlePageChange(currentPage + 1)}
              >
                Next
                <ChevronRight className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
