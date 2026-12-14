import React from 'react';
import { StyleSheet, useWindowDimensions, View } from 'react-native';
import { ListingItem } from '../../constants/mainInfo';
import { useFlowerListings } from '../../hooks/useFlowerListings';
import type { BouquetFilters } from '../../hooks/useBouquetFilters';
import { ListingCard } from './ListingCard';

const HORIZONTAL_PADDING = 16;
const COLUMN_GAP = 16;
const COLUMNS = 2;

type ListingsGridProps = {
  listings?: ListingItem[];
  filters?: BouquetFilters;
};

export function ListingsGrid({ listings, filters }: ListingsGridProps) {
  const { width } = useWindowDimensions();
  const cardSize = (width - HORIZONTAL_PADDING * 2 - COLUMN_GAP * (COLUMNS - 1)) / COLUMNS;
  const { listings: fetchedListings } = useFlowerListings(listings === undefined, filters);
  const data = listings ?? fetchedListings;

  return (
    <View style={styles.grid}>
      {data.map(listing => (
        <ListingCard key={listing.id} listing={listing} style={{ width: cardSize }} imageStyle={{ width: cardSize, height: cardSize }} />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    columnGap: COLUMN_GAP,
    rowGap: 20,
    marginTop: 12,
    paddingHorizontal: HORIZONTAL_PADDING,
  },
});
