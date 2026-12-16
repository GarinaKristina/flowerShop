import Geolocation from '@react-native-community/geolocation';
import { Platform } from 'react-native';

export type Coordinates = {
  latitude: number;
  longitude: number;
};

const EARTH_RADIUS_KM = 6371;

Geolocation.setRNConfiguration({ skipPermissionRequests: false, authorizationLevel: 'whenInUse' });

export function getCurrentCoordinates(): Promise<Coordinates> {
  if (Platform.OS !== 'ios') {
    // The Android runtime permission and manifest entries are not set up yet.
    return Promise.reject(new Error('Location is only supported on iOS for now.'));
  }

  return new Promise((resolve, reject) => {
    Geolocation.getCurrentPosition(
      position => resolve({ latitude: position.coords.latitude, longitude: position.coords.longitude }),
      error => reject(new Error(`Could not get the current location (code ${error.code}).`)),
      { timeout: 15000, maximumAge: 60000 },
    );
  });
}

const toRadians = (degrees: number) => (degrees * Math.PI) / 180;

export function distanceKm(from: Coordinates, to: Coordinates): number {
  const dLat = toRadians(to.latitude - from.latitude);
  const dLon = toRadians(to.longitude - from.longitude);
  const a = Math.sin(dLat / 2) ** 2 + Math.cos(toRadians(from.latitude)) * Math.cos(toRadians(to.latitude)) * Math.sin(dLon / 2) ** 2;

  return 2 * EARTH_RADIUS_KM * Math.asin(Math.sqrt(a));
}
