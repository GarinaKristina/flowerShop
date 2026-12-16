import { PRIMARY_ICON_COLOR } from '../../constants/colors';
import React from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { Briefcase, CircleCheck, House, Pencil } from 'lucide-react-native';
import { DeliveryAddress, deliveryMethodLabels } from '../../constants/mainInfo';
import { Divider } from '../common/Divider';
import { Typography } from '../common/Typography';

type AddressCardProps = {
  address: DeliveryAddress;
  selected: boolean;
  onSelect: (id: string) => void;
};

export function AddressCard({ address, selected, onSelect }: AddressCardProps) {
  const Icon = address.type === 'home' ? House : Briefcase;

  return (
    <Pressable
      accessibilityRole="radio"
      accessibilityState={{ selected }}
      style={[styles.card, selected && styles.selectedCard]}
      onPress={() => onSelect(address.id)}
    >
      <View style={styles.header}>
        <View style={[styles.iconBadge, selected && styles.selectedIconBadge]}>
          <Icon size={18} color={selected ? PRIMARY_ICON_COLOR : '#565E6C'} />
        </View>
        <Typography variant="subtitle1">{address.label}</Typography>
        {address.isDefault && (
          <View style={styles.defaultTag}>
            <Typography variant="tagSmall" color="#D9668A">
              {deliveryMethodLabels.defaultTag}
            </Typography>
          </View>
        )}
        <View style={styles.spacer} />
        {selected && <CircleCheck size={22} color={PRIMARY_ICON_COLOR} />}
      </View>

      <Typography variant="body2Medium" style={styles.address}>
        {address.address}
      </Typography>

      <Divider />

      <View style={styles.footer}>
        <Typography variant="caption">{address.phone}</Typography>
        <Pressable style={styles.editButton} hitSlop={8}>
          <Pencil size={13} color={PRIMARY_ICON_COLOR} />
          <Typography variant="linkSmall">{deliveryMethodLabels.edit}</Typography>
        </Pressable>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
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
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  iconBadge: {
    width: 36,
    height: 36,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#F3F4F6',
  },
  selectedIconBadge: {
    backgroundColor: '#E1E3FA',
  },
  defaultTag: {
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 10,
    backgroundColor: '#FDEFF4',
  },
  spacer: {
    flex: 1,
  },
  address: {
    marginTop: 14,
    marginBottom: 12,
  },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 12,
  },
  editButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
});
