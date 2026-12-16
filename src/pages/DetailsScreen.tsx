import React, { useEffect, useState } from 'react';
import { ActivityIndicator, ScrollView, StyleSheet, Text, View } from 'react-native';
import { ShoppingBag } from 'lucide-react-native';
import { PRIMARY_ICON_COLOR } from '../constants/colors';
import { BouquetDetails, detailsLabels } from '../constants/mainInfo';
import { pages } from '../constants/navigation';
import { useAppNavigation } from '../hooks/useAppNavigation';
import { useCart } from '../context/CartContext';
import { useAppNavRoute } from '../hooks/useAppNavRoute';
import { useUserLocation } from '../hooks/useUserLocation';
import { getFlowerItem, getFlowerItemStats, getSeller, listReviews } from '../firebase/database';
import { toBouquetDetails } from '../utils/bouquetDetails';
import { distanceKm } from '../utils/location';
import { reportError } from '../utils/crashReporting';
import { ActionButton } from '../components/common/ActionButton';
import { ImageCarousel } from '../components/details/ImageCarousel';
import { BouquetSummary } from '../components/details/BouquetSummary';
import { DeliveryInfo } from '../components/details/DeliveryInfo';
import { FloristCard } from '../components/details/FloristCard';
import { FloristMap } from '../components/details/FloristMap';
import { VerifiedReviews } from '../components/details/VerifiedReviews';

async function loadBouquet(listingId?: string): Promise<BouquetDetails | null> {
  if (!listingId) {
    return null;
  }

  const item = await getFlowerItem(listingId);
  if (!item) {
    return null;
  }

  const [stats, seller, reviews] = await Promise.all([getFlowerItemStats(listingId), getSeller(item.sellerId), listReviews(listingId)]);

  return toBouquetDetails(item, stats, seller, reviews);
}

function useBouquet(listingId?: string) {
  const [bouquet, setBouquet] = useState<BouquetDetails | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);

    loadBouquet(listingId)
      .then(result => {
        if (!cancelled) {
          setBouquet(result);
        }
      })
      .catch(error => reportError(error, 'Loading the bouquet failed'))
      .finally(() => {
        if (!cancelled) {
          setLoading(false);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [listingId]);

  return { bouquet, loading };
}

export function Details() {
  const navigation = useAppNavigation();
  const { params } = useAppNavRoute<typeof pages.Details>();
  const { addItem } = useCart();
  const { bouquet, loading } = useBouquet(params?.listingId);
  const userLocation = useUserLocation();

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator color={PRIMARY_ICON_COLOR} />
      </View>
    );
  }

  if (!bouquet) {
    return (
      <View style={styles.loadingContainer}>
        <Text style={styles.notFoundText}>{detailsLabels.notFound}</Text>
      </View>
    );
  }

  const floristDistance = userLocation && bouquet.florist.location ? distanceKm(userLocation, bouquet.florist.location) : undefined;

  const handleAddToCart = () => {
    addItem({
      id: bouquet.id,
      title: bouquet.title,
      category: bouquet.category,
      unitPrice: bouquet.unitPrice,
      image: bouquet.images[0],
    });
    navigation.navigate(pages.Cart);
  };

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        <ImageCarousel images={bouquet.images} />
        <BouquetSummary bouquet={bouquet} />
        <DeliveryInfo bouquet={bouquet} />

        <View style={styles.about}>
          <Text style={styles.sectionTitle}>{detailsLabels.aboutThisBouquet}</Text>
          <Text style={styles.description}>{bouquet.description}</Text>
        </View>

        <FloristCard florist={bouquet.florist} />
        <FloristMap location={bouquet.florist.location} floristName={bouquet.florist.name} distanceKm={floristDistance} />
        <VerifiedReviews reviews={bouquet.reviews} />
      </ScrollView>

      <View style={styles.bottomBar}>
        <ActionButton
          label={detailsLabels.addToCart}
          variant="outlined"
          onPress={handleAddToCart}
          style={styles.actionButton}
          icon={<ShoppingBag size={18} color={PRIMARY_ICON_COLOR} />}
        />
        <ActionButton label={detailsLabels.buyNow} style={styles.actionButton} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  loadingContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FFFFFF',
  },
  notFoundText: {
    fontFamily: 'Inter',
    fontSize: 14,
    color: '#565E6C',
  },
  scroll: {
    paddingBottom: 24,
  },
  about: {
    paddingHorizontal: 16,
    marginTop: 24,
  },
  sectionTitle: {
    fontFamily: 'Archivo',
    fontSize: 16,
    lineHeight: 24,
    fontWeight: '700',
    color: '#171A1F',
  },
  description: {
    marginTop: 8,
    fontFamily: 'Inter',
    fontSize: 13,
    lineHeight: 21,
    color: '#565E6C',
  },
  bottomBar: {
    flexDirection: 'row',
    gap: 12,
    paddingHorizontal: 16,
    paddingTop: 12,
    paddingBottom: 24,
    borderTopWidth: 1,
    borderTopColor: '#EEEEEE',
    backgroundColor: '#FFFFFF',
  },
  actionButton: {
    flex: 1,
  },
});
