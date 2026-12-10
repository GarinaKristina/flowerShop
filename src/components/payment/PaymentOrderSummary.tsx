import { PRIMARY_ICON_COLOR } from '../../constants/colors';
import React from 'react';
import { StyleSheet, View } from 'react-native';
import { paymentLabels } from '../../constants/mainInfo';
import { Divider } from '../common/Divider';
import { Typography } from '../common/Typography';

type PaymentOrderSummaryProps = {
  itemCount: number;
  subtotal: number;
  deliveryCost: number;
  tax: number;
  total: number;
};

const money = (value: number) => `$${value}`;

export function PaymentOrderSummary({ itemCount, subtotal, deliveryCost, tax, total }: PaymentOrderSummaryProps) {
  return (
    <View style={styles.card}>
      <Typography variant="eyebrow" color="#171A1F" style={styles.title}>
        {paymentLabels.orderSummary.toUpperCase()}
      </Typography>

      <View style={styles.row}>
        <Typography variant="body2Medium">
          {paymentLabels.subtotal} ({itemCount} {itemCount === 1 ? 'item' : 'items'})
        </Typography>
        <Typography variant="body2Bold">{money(subtotal)}</Typography>
      </View>

      <View style={styles.row}>
        <Typography variant="body2Medium">{paymentLabels.deliveryFee}</Typography>
        {deliveryCost === 0 ? (
          <View style={styles.freeTag}>
            <Typography variant="tagSmall" color="#1C9A7C">
              {paymentLabels.free}
            </Typography>
          </View>
        ) : (
          <Typography variant="body2Bold">{money(deliveryCost)}</Typography>
        )}
      </View>

      <View style={styles.row}>
        <Typography variant="body2Medium">{paymentLabels.estimatedTax}</Typography>
        <Typography variant="body2Bold">{money(tax)}</Typography>
      </View>

      <Divider />

      <View style={[styles.row, styles.totalRow]}>
        <Typography variant="body1Bold">{paymentLabels.total}</Typography>
        <Typography variant="h5" color={PRIMARY_ICON_COLOR}>
          {money(total)}
        </Typography>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    marginHorizontal: 16,
    marginTop: 24,
    padding: 16,
    borderRadius: 16,
    backgroundColor: '#F8F8FE',
  },
  title: {
    marginBottom: 4,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 12,
  },
  totalRow: {
    marginTop: 16,
  },
  freeTag: {
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 6,
    backgroundColor: '#D3F5EC',
  },
});
