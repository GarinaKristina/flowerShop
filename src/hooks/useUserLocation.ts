import { useEffect, useState } from 'react';
import { type Coordinates, getCurrentCoordinates } from '../utils/location';

export function useUserLocation(): Coordinates | null {
  const [coordinates, setCoordinates] = useState<Coordinates | null>(null);

  useEffect(() => {
    let cancelled = false;

    getCurrentCoordinates()
      .then(result => {
        if (!cancelled) {
          setCoordinates(result);
        }
      })
      .catch(() => {
        console.log('No location');
      });

    return () => {
      cancelled = true;
    };
  }, []);

  return coordinates;
}
