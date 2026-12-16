import type { BouquetDetails, BouquetReview } from '../constants/mainInfo';
import type { FlowerItem, FlowerItemStats, Review, Seller, WithId } from '../firebase/types';

const DAY_MS = 24 * 60 * 60 * 1000;

function relativeTime(isoDate: string, now = Date.now()): string {
  const days = Math.floor((now - new Date(isoDate).getTime()) / DAY_MS);

  if (days < 1) return 'today';
  if (days === 1) return '1 day ago';
  if (days < 7) return `${days} days ago`;
  const weeks = Math.floor(days / 7);
  if (days < 30) return weeks === 1 ? '1 week ago' : `${weeks} weeks ago`;
  const months = Math.floor(days / 30);
  return months === 1 ? '1 month ago' : `${months} months ago`;
}

function deliveryLabel(item: FlowerItem): string {
  if (item.homeDelivery && item.inStorePickup) return 'Delivery or pickup';
  if (item.homeDelivery) return 'Home delivery';
  if (item.inStorePickup) return 'In-store pickup';
  return 'Unavailable';
}

function toReview(review: WithId<Review>): BouquetReview {
  return {
    id: review.id,
    author: review.authorName,
    postedAgo: relativeTime(review.createdAt),
    rating: review.rating,
    text: review.text,
  };
}

export function toBouquetDetails(
  item: WithId<FlowerItem>,
  stats: FlowerItemStats | null,
  seller: Seller | null,
  reviews: WithId<Review>[],
): BouquetDetails {
  return {
    id: item.id,
    title: item.title,
    category: item.category ?? '',
    unitPrice: item.price,
    rating: stats?.rating ?? 0,
    reviewsCount: `(${stats?.reviewsCount ?? 0} reviews)`,
    freshness: item.freshnessDays !== undefined ? `Freshness: ${item.freshnessDays} Days` : `Freshness: ${item.freshnessLevel}`,
    delivery: deliveryLabel(item),
    location: seller?.profile.city ?? '',
    waitTime: item.prepTimeMinutes ? `${item.prepTimeMinutes.min} - ${item.prepTimeMinutes.max} mins` : '',
    occasion: item.occasions?.join(', ') ?? '',
    description: item.description,
    images: item.images,
    florist: {
      name: seller?.profile.shopName ?? '',
      rating: seller?.stats?.rating ?? 0,
      reviewsCount: `(${seller?.stats?.reviewsCount ?? 0} reviews)`,
      tags: seller?.stats?.badges ?? [],
      location: seller?.profile.location,
    },
    reviews: reviews.map(toReview),
  };
}
