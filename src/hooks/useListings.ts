import { getAuth } from '@react-native-firebase/auth';
import { useCallback, useEffect, useState } from 'react';
import { listFlowerItemStats, listSellerFlowerItems, setFlowerItemStatus } from '../firebase/database';
import { ListingItem } from '../constants/mainInfo';
import { toListingItem } from '../utils/listings';

export type FilterTab = 'all' | 'active' | 'inactive';

export const useListings = () => {
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState<FilterTab>('all');
  const [listings, setListings] = useState<ListingItem[]>([]);
  const [loading, setLoading] = useState(true);

  const load = useCallback(async () => {
    const sellerId = getAuth().currentUser?.uid;

    if (!sellerId) {
      setListings([]);
      setLoading(false);
      return;
    }

    setLoading(true);
    const [items, statsById] = await Promise.all([listSellerFlowerItems(sellerId), listFlowerItemStats()]);
    setListings(items.map(item => toListingItem(item, statsById[item.id])));
    setLoading(false);
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const toggleListing = useCallback(
    async (id: string) => {
      const current = listings.find(listing => listing.id === id);
      if (!current) {
        return;
      }

      const nextStatus = current.status === 'active' ? 'paused' : 'active';
      setListings(prev =>
        prev.map(listing => (listing.id === id ? { ...listing, status: nextStatus, isEnabled: nextStatus === 'active' } : listing)),
      );
      await setFlowerItemStatus(id, nextStatus);
    },
    [listings],
  );

  const filtered = listings.filter(listing => {
    const matchesSearch = listing.title.toLowerCase().includes(search.toLowerCase());
    const matchesFilter =
      filter === 'all' || (filter === 'active' && listing.status === 'active') || (filter === 'inactive' && listing.status === 'paused');
    return matchesSearch && matchesFilter;
  });

  return { search, setSearch, filter, setFilter, toggleListing, filtered, loading };
};
