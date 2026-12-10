import { useEffect, useState } from 'react';
import { listFlowerItemStats, listFlowerItems } from '../firebase/database';
import { ListingItem } from '../constants/mainInfo';
import { toListingItem } from '../utils/listings';

export function useFlowerListings(enabled = true) {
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

      setListings(items.filter(item => item.status === 'active').map(item => toListingItem(item, statsById[item.id])));
      setLoading(false);
    })();

    return () => {
      cancelled = true;
    };
  }, [enabled]);

  return { listings, loading };
}
