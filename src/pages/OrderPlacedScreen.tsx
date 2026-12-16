import { PRIMARY_ICON_COLOR, SUCCESS_COLOR } from '../constants/colors';
import React from 'react';
import { Pressable, ScrollView, Share, StyleSheet, View } from 'react-native';
import { ArrowRight, Calendar, Check, ExternalLink, House, Package, Share2, ShoppingBag } from 'lucide-react-native';
import { ActionButton } from '../components/common/ActionButton';
import { layoutStyles, Typography } from '../components/common/Typography';
import { orderPlacedLabels } from '../constants/mainInfo';
import { pages } from '../constants/navigation';
import { useAppNavigation } from '../hooks/useAppNavigation';
import { useAppNavRoute } from '../hooks/useAppNavRoute';

export function OrderPlaced() {
  const navigation = useAppNavigation();
  const { params } = useAppNavRoute<typeof pages.OrderPlaced>();
  const { orderId, itemTitles } = params;

  const goHome = () => navigation.reset({ index: 0, routes: [{ name: pages.BuyerHome }] });
  const shareOrder = () => Share.share({ message: `${orderLabel(orderId)} - ${orderPlacedLabels.title}` });

  return (
    <View style={layoutStyles.screen}>
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        <View style={styles.checkCircle}>
          <Check size={36} color="#171A1F" strokeWidth={2.5} />
        </View>
        <Typography variant="display" style={styles.title}>
          {orderPlacedLabels.title}
        </Typography>
        <Typography variant="bodyLarge" style={styles.subtitle}>
          {orderPlacedLabels.subtitle}
        </Typography>

        <View style={styles.card}>
          <View style={styles.cardHeader}>
            <Package size={16} color="#565E6C" />
            <Typography variant="body2Medium" style={styles.orderNumber}>
              {orderLabel(orderId)}
            </Typography>
            <View style={styles.confirmedTag}>
              <Typography variant="tag" color="#1C9A7C">
                {orderPlacedLabels.confirmed}
              </Typography>
            </View>
          </View>

          <View style={styles.infoBox}>
            <View style={styles.infoIcon}>
              <Calendar size={18} color={PRIMARY_ICON_COLOR} />
            </View>
            <View style={styles.infoText}>
              <Typography variant="eyebrow">{orderPlacedLabels.estimatedDelivery.toUpperCase()}</Typography>
              <Typography variant="body2Bold">{orderPlacedLabels.estimatedDeliveryValue}</Typography>
              <Typography variant="caption">{orderPlacedLabels.deliveryType}</Typography>
            </View>
          </View>

          <View style={styles.infoBox}>
            <View style={styles.infoIcon}>
              <ShoppingBag size={18} color={PRIMARY_ICON_COLOR} />
            </View>
            <View style={styles.infoText}>
              <Typography variant="eyebrow">{orderPlacedLabels.items.toUpperCase()}</Typography>
              <Typography variant="body2Bold">
                {itemTitles.length} {itemTitles.length === 1 ? 'Item' : 'Items'}
              </Typography>
              <Typography variant="caption">{itemTitles.join(', ')}</Typography>
            </View>
          </View>

          <Pressable style={styles.viewOrder} hitSlop={8}>
            <Typography variant="link">{orderPlacedLabels.viewFullOrder}</Typography>
            <ExternalLink size={14} color={PRIMARY_ICON_COLOR} />
          </Pressable>
        </View>

        <ActionButton label={orderPlacedLabels.trackOrder} icon={<ArrowRight size={18} color="#FFFFFF" />} style={styles.trackButton} />
        <View style={styles.secondaryRow}>
          <ActionButton
            label={orderPlacedLabels.home}
            variant="outlined"
            icon={<House size={18} color="#171A1F" />}
            style={styles.secondaryButton}
            onPress={goHome}
          />
          <ActionButton
            label={orderPlacedLabels.share}
            variant="outlined"
            icon={<Share2 size={18} color="#171A1F" />}
            style={styles.secondaryButton}
            onPress={shareOrder}
          />
        </View>

        <Typography variant="caption" style={styles.footnote}>
          {orderPlacedLabels.confirmationEmail} <Typography variant="linkSmall">{orderPlacedLabels.contactSupport}</Typography>
        </Typography>
      </ScrollView>
    </View>
  );
}

const orderLabel = (orderId: string) => `${orderPlacedLabels.orderNumber} #${orderId}`;

const styles = StyleSheet.create({
  scroll: {
    paddingTop: 80,
    paddingBottom: 32,
  },
  checkCircle: {
    width: 104,
    height: 104,
    alignSelf: 'center',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 52,
    backgroundColor: SUCCESS_COLOR,
    shadowColor: SUCCESS_COLOR,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.4,
    shadowRadius: 16,
    elevation: 8,
  },
  title: {
    marginTop: 32,
    textAlign: 'center',
  },
  subtitle: {
    marginTop: 12,
    marginHorizontal: 40,
    textAlign: 'center',
  },
  card: {
    marginHorizontal: 24,
    marginTop: 48,
    padding: 20,
    borderRadius: 16,
    backgroundColor: '#FFFFFF',
    shadowColor: '#171A1F',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.12,
    shadowRadius: 12,
    elevation: 4,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  orderNumber: {
    flex: 1,
  },
  confirmedTag: {
    paddingHorizontal: 10,
    paddingVertical: 3,
    borderRadius: 12,
    backgroundColor: '#D3F5EC',
  },
  infoBox: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 16,
    padding: 14,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#F0F0F5',
    backgroundColor: '#FAFAFB',
  },
  infoIcon: {
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 10,
    backgroundColor: '#FFFFFF',
    shadowColor: '#171A1F',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 2,
  },
  infoText: {
    flex: 1,
    gap: 2,
  },
  viewOrder: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    marginTop: 20,
  },
  trackButton: {
    height: 52,
    marginHorizontal: 24,
    marginTop: 24,
  },
  secondaryRow: {
    flexDirection: 'row',
    gap: 12,
    marginHorizontal: 24,
    marginTop: 12,
  },
  secondaryButton: {
    flex: 1,
  },
  footnote: {
    marginTop: 24,
    marginHorizontal: 40,
    textAlign: 'center',
    lineHeight: 20,
  },
});
