import { PRIMARY_ICON_COLOR } from '../../constants/colors';
import React from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { Apple, Aperture, Circle, CircleCheck, CreditCard } from 'lucide-react-native';
import { PaymentMethodItem, PaymentMethodType } from '../../constants/mainInfo';
import { Typography } from '../common/Typography';

type PaymentMethodCardProps = {
  method: PaymentMethodItem;
  selected: boolean;
  onSelect: (id: string) => void;
};

const ICONS: Record<PaymentMethodType, typeof Apple> = {
  apple: Apple,
  google: Aperture,
  card: CreditCard,
};

export function PaymentMethodCard({ method, selected, onSelect }: PaymentMethodCardProps) {
  const Icon = ICONS[method.type];

  return (
    <Pressable
      accessibilityRole="radio"
      accessibilityState={{ selected }}
      style={[styles.card, selected && styles.selectedCard]}
      onPress={() => onSelect(method.id)}
    >
      <View style={[styles.iconBadge, selected && styles.selectedIconBadge]}>
        <Icon size={22} color={selected ? PRIMARY_ICON_COLOR : '#565E6C'} />
      </View>
      <View style={styles.texts}>
        <Typography variant="subtitle1">{method.title}</Typography>
        <Typography variant="body2">{method.subtitle}</Typography>
      </View>
      {selected ? <CircleCheck size={26} color={PRIMARY_ICON_COLOR} /> : <Circle size={26} color="#BCC1CA" />}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    marginHorizontal: 16,
    marginTop: 12,
    padding: 16,
    borderRadius: 16,
    borderWidth: 1.5,
    borderColor: '#DEE1E6',
    backgroundColor: '#FFFFFF',
  },
  selectedCard: {
    borderColor: PRIMARY_ICON_COLOR,
    backgroundColor: '#F0F1FD',
  },
  iconBadge: {
    width: 48,
    height: 48,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#F3F4F6',
  },
  selectedIconBadge: {
    backgroundColor: '#E1E3FA',
  },
  texts: {
    flex: 1,
  },
});
