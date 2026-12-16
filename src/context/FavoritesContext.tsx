import React, { createContext, useContext, useEffect, useState } from 'react';
import { ListingItem } from '../constants/mainInfo';
import { useAuth } from './AuthContext';
import { getFlowerItem, getFlowerItemStats, listFavoriteIds, setFavorite } from '../firebase/database';
import { toListingItem } from '../utils/listings';
import { reportError } from '../utils/crashReporting';

type FavoritesContextValue = {
  favorites: ListingItem[];
  isFavorite: (id: string) => boolean;
  toggleFavorite: (listing: ListingItem) => void;
};

const FavoritesContext = createContext<FavoritesContextValue | null>(null);

export function FavoritesProvider({ children }: { children: React.ReactNode }) {
  const { user } = useAuth();
  const [favorites, setFavorites] = useState<ListingItem[]>([]);

  useEffect(() => {
    if (!user) {
      setFavorites([]);
      return;
    }

    let cancelled = false;

    (async () => {
      const ids = await listFavoriteIds(user.uid);

      const items = await Promise.all(
        ids.map(async id => {
          const [item, stats] = await Promise.all([getFlowerItem(id), getFlowerItemStats(id)]);
          return item ? toListingItem(item, stats) : null;
        }),
      );

      if (!cancelled) {
        setFavorites(items.filter((item): item is ListingItem => item !== null));
      }
    })().catch(error => reportError(error, 'Loading favorites failed'));

    return () => {
      cancelled = true;
    };
  }, [user]);

  function isFavorite(id: string) {
    return favorites.some(item => item.id === id);
  }

  function toggleFavorite(listing: ListingItem) {
    const nowFavorite = !isFavorite(listing.id);
    setFavorites(current => (nowFavorite ? [...current, listing] : current.filter(item => item.id !== listing.id)));
    if (user) setFavorite(user.uid, listing.id, nowFavorite).catch(error => reportError(error, 'Saving the favorite failed'));
  }

  return <FavoritesContext.Provider value={{ favorites, isFavorite, toggleFavorite }}>{children}</FavoritesContext.Provider>;
}

export function useFavorites() {
  const context = useContext(FavoritesContext);
  if (!context) {
    throw new Error('useFavorites must be used inside FavoritesProvider');
  }
  return context;
}
