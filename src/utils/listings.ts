import type { FlowerItem, FlowerItemStats, WithId } from '../firebase/types';
import { ListingItem } from '../constants/mainInfo';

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
