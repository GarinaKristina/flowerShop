import React, { useState } from 'react';
import { Modal, NativeScrollEvent, NativeSyntheticEvent, Pressable, ScrollView, StyleSheet, useWindowDimensions, View } from 'react-native';
import { Maximize2, X } from 'lucide-react-native';
import { SmartImage } from '../common/SmartImage';
import { ImageSource } from '../../utils/styles';

type ImageCarouselProps = {
  images: ImageSource[];
};

const IMAGE_HEIGHT = 360;

export function ImageCarousel({ images }: ImageCarouselProps) {
  const { width, height } = useWindowDimensions();
  const [activeIndex, setActiveIndex] = useState(0);
  const [zoomVisible, setZoomVisible] = useState(false);

  const onScrollEnd = (event: NativeSyntheticEvent<NativeScrollEvent>) => {
    setActiveIndex(Math.round(event.nativeEvent.contentOffset.x / width));
  };

  return (
    <View>
      <ScrollView horizontal pagingEnabled showsHorizontalScrollIndicator={false} onMomentumScrollEnd={onScrollEnd}>
        {images.map((source, index) => (
          <SmartImage key={index} source={source} style={{ width, height: IMAGE_HEIGHT }} resizeMode="cover" />
        ))}
      </ScrollView>
      <Pressable style={styles.expandButton} onPress={() => setZoomVisible(true)} hitSlop={8}>
        <Maximize2 size={16} color="#FFFFFF" />
      </Pressable>
      <View style={styles.dots}>
        {images.map((_, index) => (
          <View key={index} style={[styles.dot, index === activeIndex && styles.activeDot]} />
        ))}
      </View>

      <Modal visible={zoomVisible} transparent animationType="fade" onRequestClose={() => setZoomVisible(false)}>
        <View style={styles.zoomContainer}>
          <Pressable style={styles.closeButton} onPress={() => setZoomVisible(false)} hitSlop={8}>
            <X size={22} color="#FFFFFF" />
          </Pressable>
          <ScrollView maximumZoomScale={3} minimumZoomScale={1} centerContent contentContainerStyle={styles.zoomContent}>
            <SmartImage source={images[activeIndex]} style={{ width, height }} resizeMode="contain" />
          </ScrollView>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  expandButton: {
    position: 'absolute',
    top: 16,
    right: 16,
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: 'rgba(0,0,0,0.35)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  dots: {
    position: 'absolute',
    bottom: 12,
    left: 0,
    right: 0,
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 6,
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: 'rgba(255,255,255,0.6)',
  },
  activeDot: {
    width: 18,
    backgroundColor: '#FFFFFF',
  },
  zoomContainer: {
    flex: 1,
    backgroundColor: '#000000',
  },
  zoomContent: {
    flexGrow: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  closeButton: {
    position: 'absolute',
    top: 48,
    right: 16,
    zIndex: 1,
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: 'rgba(0,0,0,0.5)',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
