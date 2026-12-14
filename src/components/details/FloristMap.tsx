import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import MapView, { Marker } from 'react-native-maps';
import { detailsLabels } from '../../constants/mainInfo';

type FloristMapProps = {
  location: { latitude: number; longitude: number } | undefined;
  floristName: string;
};

export function FloristMap({ location, floristName }: FloristMapProps) {
  if (!location) {
    return null;
  }

  return (
    <View style={styles.container}>
      <Text style={styles.sectionTitle}>{detailsLabels.location}</Text>
      <MapView
        style={styles.map}
        initialRegion={{
          latitude: location.latitude,
          longitude: location.longitude,
          latitudeDelta: 0.01,
          longitudeDelta: 0.01,
        }}
      >
        <Marker coordinate={location} title={floristName} />
      </MapView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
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
  map: {
    marginTop: 12,
    height: 160,
    borderRadius: 12,
  },
});
