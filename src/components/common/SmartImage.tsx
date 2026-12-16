import React, { useEffect, useState } from 'react';
import { ActivityIndicator, Image, StyleSheet, View } from 'react-native';
import type { ImageResizeMode, ImageStyle, StyleProp } from 'react-native';
import { getImageUrl } from '../../firebase/storage';
import { ImageSource } from '../../utils/styles';

type SmartImageProps = {
  source: ImageSource;
  style?: StyleProp<ImageStyle>;
  resizeMode?: ImageResizeMode;
};

export function SmartImage({ source, style, resizeMode = 'cover' }: SmartImageProps) {
  const [url, setUrl] = useState<string | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    if (typeof source === 'number') {
      return;
    }

    setUrl(null);
    setFailed(false);

    getImageUrl(source)
      .then(setUrl)
      .catch(error => {
        console.error(`SmartImage: could not load "${source}"`, error);
        setFailed(true);
      });
  }, [source]);

  if (typeof source === 'number') {
    return <Image source={source} style={style} resizeMode={resizeMode} />;
  }

  if (failed || !url) {
    return <View style={[style, styles.placeholder]}>{!failed && <ActivityIndicator size="small" color="#9095A0" />}</View>;
  }

  return <Image source={{ uri: url }} style={style} resizeMode={resizeMode} />;
}

const styles = StyleSheet.create({
  placeholder: {
    backgroundColor: '#F3F4F6',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
