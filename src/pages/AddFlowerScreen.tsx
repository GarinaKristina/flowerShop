import React, { useState } from 'react';
import { Alert, ScrollView } from 'react-native';
import { getAuth } from '@react-native-firebase/auth';
import { layoutStyles } from '../components/common/Typography';
import { AddPhoto } from '../components/addFlower/AddPhoto';
import { BasicInformation } from '../components/addFlower/BasicInformation';
import { FloralDetails } from '../components/addFlower/FloralDetails';
import { DeliveryAndPickup } from '../components/addFlower/DeliveryAndPickup';
import { ListingActions } from '../components/addFlower/ListingActions';
import { demoData } from '../constants/mainInfo';
import { createFlowerItem, newFlowerItemId } from '../firebase/database';
import { uploadFlowerImage } from '../firebase/storage';
import { useAppNavigation } from '../hooks/useAppNavigation';
import { useFlowerPhotos } from '../hooks/useFlowerPhotos';
import { reportError } from '../utils/crashReporting';

const fileExtensionOf = (uri: string) => uri.split('?')[0].split('.').pop()?.toLowerCase() ?? '';

export function AddFlower() {
  const navigation = useAppNavigation();
  const { photos, freeSlots, addPhotos, removePhoto } = useFlowerPhotos();
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [price, setPrice] = useState('');
  const [stock, setStock] = useState('');
  const [homeDelivery, setHomeDelivery] = useState(true);
  const [inStorePickup, setInStorePickup] = useState(true);
  const [publishing, setPublishing] = useState(false);

  const publish = async () => {
    if (publishing) {
      return;
    }

    const sellerId = getAuth().currentUser?.uid;
    const priceValue = Number(price);
    const stockValue = Number(stock);

    if (!sellerId) {
      Alert.alert('Not signed in', 'Please wait a moment and try again.');
      return;
    }
    if (!title.trim()) {
      Alert.alert('Missing title', 'Enter a listing title.');
      return;
    }
    if (photos.length === 0) {
      Alert.alert('Missing photo', 'Add at least one photo.');
      return;
    }
    if (!(priceValue > 0)) {
      Alert.alert('Invalid price', 'Enter a price greater than 0.');
      return;
    }
    if (stock.trim() === '' || !Number.isInteger(stockValue) || stockValue < 0) {
      Alert.alert('Invalid stock', 'Enter a whole number, 0 or more.');
      return;
    }

    setPublishing(true);
    try {
      const itemId = newFlowerItemId();
      const images = await Promise.all(
        photos.map((uri, index) => uploadFlowerImage(sellerId, itemId, `${index + 1}.${fileExtensionOf(uri)}`, uri)),
      );

      await createFlowerItem(itemId, {
        sellerId,
        title: title.trim(),
        description: description.trim(),
        price: priceValue,
        stock: stockValue,
        status: 'active',
        flowerType: demoData.floralDetails.flowerType,
        color: demoData.floralDetails.colorPalette,
        freshnessLevel: demoData.floralDetails.freshness,
        homeDelivery,
        inStorePickup,
        images,
      });

      navigation.goBack();
    } catch (error) {
      reportError(error, 'Publishing the listing failed');
      Alert.alert('Could not publish', 'Something went wrong. Please try again.');
    } finally {
      setPublishing(false);
    }
  };

  return (
    <ScrollView style={layoutStyles.screen} showsVerticalScrollIndicator={false}>
      <AddPhoto photos={photos} freeSlots={freeSlots} addPhotos={addPhotos} removePhoto={removePhoto} />
      <BasicInformation
        title={title}
        onTitleChange={setTitle}
        description={description}
        onDescriptionChange={setDescription}
        price={price}
        onPriceChange={setPrice}
        stock={stock}
        onStockChange={setStock}
      />
      <FloralDetails />
      <DeliveryAndPickup
        homeDelivery={homeDelivery}
        onHomeDeliveryChange={setHomeDelivery}
        inStorePickup={inStorePickup}
        onInStorePickupChange={setInStorePickup}
      />
      <ListingActions onPublish={publish} />
    </ScrollView>
  );
}
