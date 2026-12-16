import { PRIMARY_ICON_COLOR } from '../../constants/colors';
import React from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { Store, Truck } from 'lucide-react-native';
import { DeliveryMode, deliveryMethodLabels } from '../../constants/mainInfo';
import { Typography } from '../common/Typography';

type DeliveryModeTabsProps = {
  mode: DeliveryMode;
  onChange: (mode: DeliveryMode) => void;
};

const MUTED_COLOR = '#565E6C';

export function DeliveryModeTabs({ mode, onChange }: DeliveryModeTabsProps) {
  const tabs = [
    { key: 'delivery' as const, Icon: Truck, label: deliveryMethodLabels.delivery, hint: deliveryMethodLabels.deliveryHint },
    { key: 'pickup' as const, Icon: Store, label: deliveryMethodLabels.pickup, hint: deliveryMethodLabels.pickupHint },
  ];

  return (
    <View style={styles.container}>
      {tabs.map(({ key, Icon, label, hint }) => {
        const selected = mode === key;
        return (
          <Pressable
            key={key}
            accessibilityRole="button"
            accessibilityState={{ selected }}
            style={[styles.tab, selected && styles.selectedTab]}
            onPress={() => onChange(key)}
          >
            <Icon size={22} color={selected ? PRIMARY_ICON_COLOR : MUTED_COLOR} />
            <Typography variant="body2Bold" color={selected ? PRIMARY_ICON_COLOR : MUTED_COLOR}>
              {label}
            </Typography>
            <Typography variant="meta">{hint}</Typography>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    marginHorizontal: 16,
    marginTop: 16,
    padding: 6,
    borderRadius: 16,
    backgroundColor: '#F3F4F6',
  },
  tab: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 14,
    gap: 4,
    borderRadius: 12,
  },
  selectedTab: {
    backgroundColor: '#FFFFFF',
    shadowColor: '#171A1F',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.09,
    shadowRadius: 5,
    elevation: 3,
  },
});
