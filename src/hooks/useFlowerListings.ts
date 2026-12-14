import { useEffect, useState } from 'react';
import { listFlowerItemStats, listFlowerItems } from '../firebase/database';
import { ListingItem } from '../constants/mainInfo';
import { matchesFilters, toListingItem } from '../utils/listings';
import type { BouquetFilters } from './useBouquetFilters';

export function useFlowerListings(enabled = true, filters?: BouquetFilters) {
  const [listings, setListings] = useState<ListingItem[]>([]);
  const [loading, setLoading] = useState(enabled);

  useEffect(() => {
    if (!enabled) {
      return;
    }

    let cancelled = false;
    setLoading(true);

    (async () => {
      const [items, statsById] = await Promise.all([listFlowerItems(), listFlowerItemStats()]);

      if (cancelled) {
        return;
      }

      const activeItems = items.filter(item => item.status === 'active');
      const matchingItems = filters ? activeItems.filter(item => matchesFilters(item, filters)) : activeItems;

      setListings(matchingItems.map(item => toListingItem(item, statsById[item.id])));
      setLoading(false);
    })();

    return () => {
      cancelled = true;
    };
  }, [enabled, filters]);

  return { listings, loading };
}
