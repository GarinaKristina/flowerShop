import type { ListingStatus } from '../constants/mainInfo';

export const USER_ROLES = ['buyer', 'seller'] as const;
export type UserRole = (typeof USER_ROLES)[number];

export const ORDER_STATUSES = ['new', 'preparing', 'delivered', 'cancelled'] as const;
export type OrderStatus = (typeof ORDER_STATUSES)[number];

export type WithId<T> = T & { id: string };

export type UserProfile = {
  role: UserRole;
  firstName: string;
  lastName: string;
  email: string;
  dateOfBirth?: string;
  createdAt: string;
};

export type Address = {
  label: string;
  street: string;
  city: string;
  postalCode: string;
};

export type Customer = {
  addresses?: Record<string, Address>;
  walletBalance?: number;
};

export type SellerBadge = { label: string; tone: 'primary' | 'accent' };

export type SellerProfile = {
  shopName: string;
  city: string;
  location?: {
    latitude: number;
    longitude: number;
  };
};

export type SellerStats = {
  rating: number;
  reviewsCount: number;
  badges?: SellerBadge[];
};

export type Seller = {
  profile: SellerProfile;
  stats?: SellerStats;
};

export type FlowerItem = {
  sellerId: string;
  title: string;
  description: string;
  category?: string;
  price: number;
  stock: number;
  status: ListingStatus;
  flowerType: string;
  color: string;
  freshnessLevel: string;
  freshnessDays?: number;
  instantAvailability?: boolean;
  homeDelivery: boolean;
  inStorePickup: boolean;
  occasions?: string[];
  prepTimeMinutes?: { min: number; max: number };
  images: string[];
  createdAt: string;
};

export type FlowerItemStats = {
  views: number;
  favorites: number;
  rating: number;
  reviewsCount: number;
};

export type Review = {
  authorId: string;
  authorName: string;
  rating: number;
  text: string;
  createdAt: string;
};

export type OrderLine = {
  title: string;
  unitPrice: number;
  quantity: number;
};

export type Order = {
  customerId: string;
  customerName: string;
  deliveryAddress: Address;
  sellerId: string;
  items: Record<string, OrderLine>;
  note?: string;
  subtotal: number;
  deliveryCost: number;
  total: number;
  status: OrderStatus;
  createdAt: string;
};
