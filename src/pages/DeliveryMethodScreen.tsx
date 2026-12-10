import { PRIMARY_ICON_COLOR } from '../constants/colors';
import React, { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { Info, Plus } from 'lucide-react-native';
import { ActionButton } from '../components/common/ActionButton';
import { layoutStyles, Typography } from '../components/common/Typography';
import { AddressCard } from '../components/delivery/AddressCard';
import { DeliveryModeTabs } from '../components/delivery/DeliveryModeTabs';
import { DeliveryMode, deliveryAddressesDemoData, deliveryMethodLabels } from '../constants/mainInfo';
import { pages } from '../constants/navigation';
import { useCart } from '../context/CartContext';
import { useAppNavigation } from '../hooks/useAppNavigation';

export function DeliveryMethod() {
  const navigation = useAppNavigation();
  const { deliveryCost } = useCart();
  const [mode, setMode] = useState<DeliveryMode>('delivery');
  const [selectedId, setSelectedId] = useState(() => (deliveryAddressesDemoData.find(a => a.isDefault) ?? deliveryAddressesDemoData[0]).id);

  return (
    <View style={layoutStyles.screen}>
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        <View style={styles.headingRow}>
          <View>
            <Typography variant="eyebrow" color={PRIMARY_ICON_COLOR}>
              {deliveryMethodLabels.checkoutFlow.toUpperCase()}
            </Typography>
            <Typography variant="h4">{deliveryMethodLabels.heading}</Typography>
          </View>
          <View style={styles.progress}>
            <View style={[styles.progressStep, styles.progressStepActive]} />
            <View style={styles.progressStep} />
            <View style={styles.progressStep} />
          </View>
        </View>

        <DeliveryModeTabs mode={mode} onChange={setMode} />

        {mode === 'delivery' && (
          <>
            <View style={styles.sectionRow}>
              <Typography variant="fieldLabel">{deliveryMethodLabels.selectAddress}</Typography>
              <Pressable style={styles.addNew} hitSlop={8}>
                <Plus size={14} color={PRIMARY_ICON_COLOR} />
                <Typography variant="linkSmall">{deliveryMethodLabels.addNew}</Typography>
              </Pressable>
            </View>

            {deliveryAddressesDemoData.map(address => (
              <AddressCard key={address.id} address={address} selected={address.id === selectedId} onSelect={setSelectedId} />
            ))}

            <View style={styles.note}>
              <Info size={16} color={PRIMARY_ICON_COLOR} />
              <View style={styles.noteText}>
                <Typography variant="labelSmall">{deliveryMethodLabels.deliveryNote}</Typography>
                <Typography variant="caption">{deliveryMethodLabels.deliveryNoteText}</Typography>
              </View>
            </View>
          </>
        )}
      </ScrollView>

      <View style={styles.footer}>
        <View style={styles.footerRow}>
          <View>
            <Typography variant="caption">{deliveryMethodLabels.estimatedDelivery}</Typography>
            <Typography variant="body1Bold">{deliveryMethodLabels.estimatedDeliveryValue}</Typography>
          </View>
          <View style={styles.fee}>
            <Typography variant="caption">{deliveryMethodLabels.deliveryFee}</Typography>
            <Typography variant="h5" color={PRIMARY_ICON_COLOR}>
              ${deliveryCost}
            </Typography>
          </View>
        </View>
        <ActionButton
          label={deliveryMethodLabels.continueToPayment}
          style={styles.continueButton}
          onPress={() => navigation.navigate(pages.Payment)}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  scroll: {
    paddingBottom: 24,
  },
  headingRow: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    marginHorizontal: 16,
    marginTop: 16,
  },
  progress: {
    flexDirection: 'row',
    gap: 6,
    marginBottom: 8,
  },
  progressStep: {
    width: 28,
    height: 5,
    borderRadius: 3,
    backgroundColor: '#E5E7EB',
  },
  progressStepActive: {
    backgroundColor: PRIMARY_ICON_COLOR,
  },
  sectionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginHorizontal: 16,
    marginTop: 24,
  },
  addNew: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  note: {
    flexDirection: 'row',
    gap: 10,
    marginHorizontal: 16,
    marginTop: 20,
    padding: 14,
    borderRadius: 12,
    backgroundColor: '#F0F1FD',
    borderWidth: 1,
    borderColor: '#E1E3FA',
  },
  noteText: {
    flex: 1,
    gap: 2,
  },
  footer: {
    paddingHorizontal: 16,
    paddingTop: 12,
    paddingBottom: 24,
    borderTopWidth: 1,
    borderTopColor: '#F0F0F5',
    backgroundColor: '#FFFFFF',
  },
  footerRow: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
  },
  fee: {
    alignItems: 'flex-end',
  },
  continueButton: {
    height: 52,
    marginTop: 12,
  },
});
