import type { FlowerItem, FlowerItemStats, WithId } from '../firebase/types';
import { ListingItem } from '../constants/mainInfo';
import type { BouquetFilters } from '../hooks/useBouquetFilters';

export function matchesFilters(item: WithId<FlowerItem>, filters: BouquetFilters): boolean {
  if (item.price > filters.maxPrice) return false;
  if (item.flowerType !== filters.flowerType) return false;
  if (item.color !== filters.color) return false;
  if (item.freshnessLevel !== filters.freshness) return false;
  if (filters.instant && !item.instantAvailability) return false;
  if (filters.delivery && !item.homeDelivery) return false;
  if (filters.pickup && !item.inStorePickup) return false;

  return true;
}

function formatCount(count: number): string {
  if (count >= 1000) {
    return `${(count / 1000).toFixed(1).replace(/\.0$/, '')}k`;
  }

  return `${count}`;
}

export function toListingItem(item: WithId<FlowerItem>, stats?: FlowerItemStats | null): ListingItem {
  return {
    id: item.id,
    title: item.title,
    price: `$${item.price.toFixed(2)}`,
    status: item.status,
    views: formatCount(stats?.views ?? 0),
    favorites: stats?.favorites ?? 0,
    isEnabled: item.status === 'active',
    image: item.images[0],
  };
}
