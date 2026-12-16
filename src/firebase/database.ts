import { equalTo, get, getDatabase, orderByChild, push, query, ref, remove, set } from '@react-native-firebase/database';
import type { DataSnapshot } from '@react-native-firebase/database';
import type {
  Address,
  Customer,
  FlowerItem,
  FlowerItemStats,
  Order,
  OrderStatus,
  Review,
  Seller,
  UserProfile,
  UserRole,
  WithId,
} from './types';

export const paths = {
  user: (uid: string) => `users/${uid}`,
  customer: (uid: string) => `customers/${uid}`,
  address: (uid: string, addressId: string) => `customers/${uid}/addresses/${addressId}`,
  seller: (uid: string) => `sellers/${uid}`,
  sellerProfile: (uid: string) => `sellers/${uid}/profile`,
  flowerItems: 'flowerItems',
  flowerItem: (itemId: string) => `flowerItems/${itemId}`,
  flowerItemStatsRoot: 'flowerItemStats',
  flowerItemStats: (itemId: string) => `flowerItemStats/${itemId}`,
  reviews: (itemId: string) => `reviews/${itemId}`,
  orders: 'orders',
  order: (orderId: string) => `orders/${orderId}`,
  favorites: (uid: string) => `favorites/${uid}`,
  favorite: (uid: string, itemId: string) => `favorites/${uid}/${itemId}`,
};

function snapshotToArray<T>(snapshot: DataSnapshot): WithId<T>[] {
  const result: WithId<T>[] = [];

  snapshot.forEach(child => {
    const value = child.val() as T;
    result.push({ id: child.key as string, ...value });
  });

  return result;
}

export async function getUserProfile(uid: string): Promise<UserProfile | null> {
  const snapshot = await get(ref(getDatabase(), paths.user(uid)));

  if (!snapshot.exists()) {
    return null;
  }

  return snapshot.val() as UserProfile;
}

export async function createUserProfile(uid: string, profile: Omit<UserProfile, 'createdAt'>): Promise<void> {
  const newProfile = { ...profile, createdAt: new Date().toISOString() };
  await set(ref(getDatabase(), paths.user(uid)), newProfile);
}

export async function setUserRole(uid: string, role: UserRole): Promise<void> {
  await set(ref(getDatabase(), `${paths.user(uid)}/role`), role);
}

export async function getCustomer(uid: string): Promise<Customer | null> {
  const snapshot = await get(ref(getDatabase(), paths.customer(uid)));

  if (!snapshot.exists()) {
    return null;
  }

  return snapshot.val() as Customer;
}

export async function saveAddress(uid: string, addressId: string, address: Address): Promise<void> {
  await set(ref(getDatabase(), paths.address(uid, addressId)), address);
}

export async function getSeller(uid: string): Promise<Seller | null> {
  const snapshot = await get(ref(getDatabase(), paths.seller(uid)));

  if (!snapshot.exists()) {
    return null;
  }

  return snapshot.val() as Seller;
}

export async function saveSellerProfile(uid: string, profile: Seller['profile']): Promise<void> {
  await set(ref(getDatabase(), paths.sellerProfile(uid)), profile);
}

export async function listFlowerItems(): Promise<WithId<FlowerItem>[]> {
  const snapshot = await get(ref(getDatabase(), paths.flowerItems));
  return snapshotToArray<FlowerItem>(snapshot);
}

export async function listSellerFlowerItems(sellerId: string): Promise<WithId<FlowerItem>[]> {
  const itemsRef = ref(getDatabase(), paths.flowerItems);
  const sellerItemsQuery = query(itemsRef, orderByChild('sellerId'), equalTo(sellerId));
  const snapshot = await get(sellerItemsQuery);
  return snapshotToArray<FlowerItem>(snapshot);
}

export async function getFlowerItem(itemId: string): Promise<WithId<FlowerItem> | null> {
  const snapshot = await get(ref(getDatabase(), paths.flowerItem(itemId)));

  if (!snapshot.exists()) {
    return null;
  }

  const item = snapshot.val() as FlowerItem;
  return { id: itemId, ...item };
}

export async function getFlowerItemStats(itemId: string): Promise<FlowerItemStats | null> {
  const snapshot = await get(ref(getDatabase(), paths.flowerItemStats(itemId)));

  if (!snapshot.exists()) {
    return null;
  }

  return snapshot.val() as FlowerItemStats;
}

export async function listFlowerItemStats(): Promise<Record<string, FlowerItemStats>> {
  const snapshot = await get(ref(getDatabase(), paths.flowerItemStatsRoot));

  if (!snapshot.exists()) {
    return {};
  }

  return snapshot.val() as Record<string, FlowerItemStats>;
}

export function newFlowerItemId(): string {
  return push(ref(getDatabase(), paths.flowerItems)).key as string;
}

export async function createFlowerItem(itemId: string, item: Omit<FlowerItem, 'createdAt'>): Promise<void> {
  await set(ref(getDatabase(), paths.flowerItem(itemId)), { ...item, createdAt: new Date().toISOString() });
}

export async function setFlowerItemStatus(itemId: string, status: FlowerItem['status']): Promise<void> {
  await set(ref(getDatabase(), `${paths.flowerItem(itemId)}/status`), status);
}

export async function deleteFlowerItem(itemId: string): Promise<void> {
  await remove(ref(getDatabase(), paths.flowerItem(itemId)));
}

export async function listReviews(itemId: string): Promise<WithId<Review>[]> {
  const snapshot = await get(ref(getDatabase(), paths.reviews(itemId)));
  return snapshotToArray<Review>(snapshot);
}

export async function addReview(itemId: string, review: Omit<Review, 'createdAt'>): Promise<string> {
  const reviewsRef = ref(getDatabase(), paths.reviews(itemId));
  const newReviewRef = push(reviewsRef);

  await set(newReviewRef, { ...review, createdAt: new Date().toISOString() });

  return newReviewRef.key as string;
}

export async function listFavoriteIds(uid: string): Promise<string[]> {
  const snapshot = await get(ref(getDatabase(), paths.favorites(uid)));

  if (!snapshot.exists()) {
    return [];
  }

  const favoritesMap = snapshot.val() as Record<string, true>;
  return Object.keys(favoritesMap);
}

export async function setFavorite(uid: string, itemId: string, isFavorite: boolean): Promise<void> {
  const favoriteRef = ref(getDatabase(), paths.favorite(uid, itemId));

  if (isFavorite) {
    await set(favoriteRef, true);
  } else {
    await remove(favoriteRef);
  }
}

export async function createOrder(order: Omit<Order, 'status' | 'createdAt'>): Promise<string> {
  const ordersRef = ref(getDatabase(), paths.orders);
  const newOrderRef = push(ordersRef);

  await set(newOrderRef, { ...order, status: 'new', createdAt: new Date().toISOString() });

  return newOrderRef.key as string;
}

export async function listCustomerOrders(customerId: string): Promise<WithId<Order>[]> {
  const ordersRef = ref(getDatabase(), paths.orders);
  const customerOrdersQuery = query(ordersRef, orderByChild('customerId'), equalTo(customerId));
  const snapshot = await get(customerOrdersQuery);
  return snapshotToArray<Order>(snapshot);
}

export async function listSellerOrders(sellerId: string): Promise<WithId<Order>[]> {
  const ordersRef = ref(getDatabase(), paths.orders);
  const sellerOrdersQuery = query(ordersRef, orderByChild('sellerId'), equalTo(sellerId));
  const snapshot = await get(sellerOrdersQuery);
  return snapshotToArray<Order>(snapshot);
}

export async function setOrderStatus(orderId: string, status: OrderStatus): Promise<void> {
  await set(ref(getDatabase(), `${paths.order(orderId)}/status`), status);
}
