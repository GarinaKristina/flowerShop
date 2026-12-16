import { deleteObject, getDownloadURL, getStorage, putFile, ref } from '@react-native-firebase/storage';

const CONTENT_TYPES: Record<string, string> = {
  jpg: 'image/jpeg',
  jpeg: 'image/jpeg',
  png: 'image/png',
  webp: 'image/webp',
  heic: 'image/heic',
};

export const flowerImagePath = (sellerId: string, itemId: string, fileName: string) => `flowerItems/${sellerId}/${itemId}/${fileName}`;

function contentTypeOf(localUri: string): string {
  const extension = localUri.split('?')[0].split('.').pop()?.toLowerCase() ?? '';
  const contentType = CONTENT_TYPES[extension];
  if (!contentType) {
    throw new Error(`Unsupported image type: ".${extension}"`);
  }
  return contentType;
}

export async function uploadFlowerImage(sellerId: string, itemId: string, fileName: string, localUri: string): Promise<string> {
  const path = flowerImagePath(sellerId, itemId, fileName);
  await putFile(ref(getStorage(), path), localUri, { contentType: contentTypeOf(localUri) });
  return path;
}

export const getImageUrl = (path: string) => getDownloadURL(ref(getStorage(), path));

export const deleteImage = (path: string) => deleteObject(ref(getStorage(), path));
