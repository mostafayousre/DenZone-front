export interface AdminCartUserDto {
  id: string;
  fullName?: string | null;
  userName?: string | null;
  email?: string | null;
  phoneNumber?: string | null;
  profileImage?: string | null;
  isActive: boolean;
}

export interface ProductDtoCart {
  id: string;
  name?: string | null;
  preef?: string | null;
  description?: string | null;
  arabicName?: string | null;
  productImage?: string | null;
}

export interface UserDtoCart {
  id: string;
  fullName?: string | null;
  photo?: string | null;
  isActive?: boolean | null;
  userName?: string | null;
  minOrder?: number | null;
}

export interface CartProductPriceDto {
  id?: string;
  salesPrice?: number;
  purchasePrice?: number;
  discountRate?: number;
  stockQuantity?: number;
  maxQuantity?: number;
}

export interface CartItemDto {
  id: number;
  productId: string;
  product?: ProductDtoCart;
  quantity: number;
  totalAmount?: number | null;
  productPriceId: string;
  status: number;
  oldPrice?: number | null;
  hasHomeOffer: boolean;
  productPrice?: CartProductPriceDto;
  inventoryUserId: string;
  inventoryUser?: UserDtoCart;
  isAvailableNow: boolean;
}

export interface AdminUserCartDto {
  cartId: number;
  userId?: string | null;
  user?: AdminCartUserDto;
  itemsCount: number;
  totalQuantity: number;
  totalAmountCart: number;
  isAvailableNow: boolean;
  isFlashSale: boolean;
  hasHomeOffer: boolean;
  items?: CartItemDto[] | null;
}

export interface PagedAdminCartsDto {
  items?: AdminUserCartDto[] | null;
  totalCount: number;
  page: number;
  pageSize: number;
  totalPages: number;
}

export interface GetAllCartsParams {
  search?: string;
  userId?: string;
  productId?: string;
  onlyNonEmpty?: boolean;
  page?: number;
  pageSize?: number;
}
