import { PRIMARY_ICON_COLOR } from '../constants/colors';
import React, { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, TextInput, View } from 'react-native';
import { ChevronRight, Info, Plus, ShieldCheck } from 'lucide-react-native';
import { layoutStyles, Typography } from '../components/common/Typography';
import { PaymentMethodCard } from '../components/payment/PaymentMethodCard';
import { PaymentOrderSummary } from '../components/payment/PaymentOrderSummary';
import { TAX_RATE, paymentLabels, paymentMethodsDemoData } from '../constants/mainInfo';
import { pages } from '../constants/navigation';
import { useCart } from '../context/CartContext';
import { useAppNavigation } from '../hooks/useAppNavigation';

export function Payment() {
  const navigation = useAppNavigation();
  const { items, subtotal, deliveryCost, clear } = useCart();
  const [selectedId, setSelectedId] = useState(paymentMethodsDemoData[0].id);
  const [promo, setPromo] = useState('');

  const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);
  const tax = subtotal * TAX_RATE;
  const total = subtotal + deliveryCost + tax;

  const placeOrder = () => {
    const orderId = `BM-${Math.floor(10000 + Math.random() * 90000)}`;
    const itemTitles = items.map(item => item.title);
    clear();
    navigation.reset({ index: 0, routes: [{ name: pages.OrderPlaced, params: { orderId, itemTitles } }] });
  };

  return (
    <View style={layoutStyles.screen}>
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false} keyboardShouldPersistTaps="handled">
        <View style={styles.progress}>
          <View style={styles.progressStep} />
          <View style={styles.progressStep} />
          <View style={[styles.progressStep, styles.progressStepActive]} />
        </View>

        <View style={styles.headingRow}>
          <Typography variant="h5">{paymentLabels.heading}</Typography>
          <View style={styles.secureTag}>
            <Typography variant="tag" color={PRIMARY_ICON_COLOR}>
              {paymentLabels.secure}
            </Typography>
          </View>
        </View>

        {paymentMethodsDemoData.map(method => (
          <PaymentMethodCard key={method.id} method={method} selected={method.id === selectedId} onSelect={setSelectedId} />
        ))}

        <Pressable accessibilityRole="button" style={styles.addCard}>
          <Plus size={18} color="#565E6C" />
          <Typography variant="body2Bold" color="#565E6C">
            {paymentLabels.addNewCard}
          </Typography>
        </Pressable>

        <PaymentOrderSummary itemCount={itemCount} subtotal={subtotal} deliveryCost={deliveryCost} tax={tax} total={total} />

        <View style={styles.securityNote}>
          <ShieldCheck size={18} color="#1C9A7C" />
          <Typography variant="caption" style={styles.securityText}>
            {paymentLabels.securityNote}
          </Typography>
        </View>

        <View style={styles.promo}>
          <Info size={16} color="#565E6C" />
          <TextInput
            style={styles.promoInput}
            placeholder={paymentLabels.promoPlaceholder}
            placeholderTextColor="#9095A0"
            value={promo}
            onChangeText={setPromo}
            autoCapitalize="characters"
          />
          <Pressable hitSlop={8}>
            <Typography variant="tag" color={PRIMARY_ICON_COLOR}>
              {paymentLabels.apply}
            </Typography>
          </Pressable>
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <Pressable accessibilityRole="button" onPress={placeOrder} style={({ pressed }) => [styles.placeOrder, pressed && styles.pressed]}>
          <Typography variant="button" color="#FFFFFF">
            {paymentLabels.placeOrder}
          </Typography>
          <View style={styles.placeOrderTotal}>
            <Typography variant="button" color="#FFFFFF">
              ${total.toFixed(2)}
            </Typography>
            <ChevronRight size={18} color="#FFFFFF" />
          </View>
        </Pressable>
        <Typography variant="caption2" style={styles.terms}>
          {paymentLabels.terms.toUpperCase()}
        </Typography>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  scroll: {
    paddingBottom: 24,
  },
  progress: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 8,
    marginTop: 16,
  },
  progressStep: {
    width: 32,
    height: 5,
    borderRadius: 3,
    backgroundColor: '#E1E3FA',
  },
  progressStepActive: {
    width: 48,
    backgroundColor: PRIMARY_ICON_COLOR,
  },
  headingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginHorizontal: 16,
    marginTop: 20,
  },
  secureTag: {
    paddingHorizontal: 12,
    paddingVertical: 3,
    borderRadius: 12,
    backgroundColor: '#F0F1FD',
    borderWidth: 1,
    borderColor: '#E1E3FA',
  },
  addCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    height: 56,
    marginHorizontal: 16,
    marginTop: 12,
    borderRadius: 16,
    borderWidth: 1.5,
    borderColor: '#565E6C',
    backgroundColor: '#FFFFFF',
  },
  securityNote: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginHorizontal: 16,
    marginTop: 16,
    padding: 14,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#D3F5EC',
    backgroundColor: '#F6FCFA',
  },
  securityText: {
    flex: 1,
  },
  promo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    height: 48,
    marginHorizontal: 16,
    marginTop: 16,
    paddingHorizontal: 14,
    borderRadius: 24,
    borderWidth: 1,
    borderColor: '#DEE1E6',
  },
  promoInput: {
    flex: 1,
    fontFamily: 'Inter',
    fontSize: 14,
    color: '#171A1F',
  },
  footer: {
    paddingHorizontal: 16,
    paddingTop: 12,
    paddingBottom: 20,
    borderTopWidth: 1,
    borderTopColor: '#F0F0F5',
    backgroundColor: '#FFFFFF',
  },
  placeOrder: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    height: 56,
    paddingHorizontal: 20,
    borderRadius: 16,
    backgroundColor: PRIMARY_ICON_COLOR,
  },
  pressed: {
    opacity: 0.7,
  },
  placeOrderTotal: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  terms: {
    marginTop: 10,
    textAlign: 'center',
    color: '#9095A0',
  },
});
