import { ImageSource } from '../utils/styles';

export const appVersionData = 'BloomMarket v2.4.0 (Build 892)';

export const placeholders = {
  searchForBouquets: 'Search for bouquets...',
  searchScreen: 'Search for flowers, sellers...',
  confirmPassword: 'Confirm Password',
  password: 'Password',
  email: 'Email',
  firstName: 'Jane',
  lastName: 'Doe',
  selectDate: 'Select date',
  listingTitle: 'Pastel Dream Rose Bouquet',
  description:
    "A stunning arrangement of soft-hued roses, accented with fresh eucalyptus and baby's breath. Perfect for anniversaries, birthdays, or just to brighten someone's day.",
  price: '85.00',
  stockQuantity: '5',
};

export const mainLabels = {
  signInToAccount: 'Sign in to your account',
  emailAddress: 'Email Address',
  password: 'Password',
  doNotYouHaveAccount: "Don't have an account?",
  signUp: 'Sign Up',
  confirmPassword: 'Confirm Password',
  alreadyHaveAccount: 'Already have an account?',
  signInToBloomMarket: 'Sign In to BloomMarket',
  featuredForYou: 'Featured For You',
  viewAll: 'View All',
  firstName: 'First Name',
  lastName: 'Last Name',
  dateOfBirth: 'Date of Birth',
};

export const signUpLabels = {
  title: 'Tell us about you',
  subTitle: 'Join our community of flower enthusiasts today.',
};

export const validationMessages = {
  namePattern: 'Only letters, spaces, hyphens and apostrophes are allowed.',
  invalidEmail: 'Please enter a valid email address.',
  shortPassword: 'Password must be at least 8 characters.',
  passwordsDoNotMatch: 'Passwords do not match.',
  priceSeemsHigh: 'Price seems high for this category',
};

export const screenTitles = {
  cart: 'Cart',
  favorites: 'Favorites',
  settings: 'Settings',
  reviews: 'Reviews',
  listings: 'Listings',
  seller: 'Seller',
};

export const bottomNavigationLabels = {
  home: 'Home',
  search: 'Search',
  favorites: 'Favorites',
  cart: 'Cart',
  profile: 'Profile',
};

export const buyerHomeLabels = {
  nearYou: 'Near You',
  relevance: 'Relevance',
  filters: ['Roses', 'Tulips', 'Mixed', 'Wedding'],
};

export const filterBouquetsLabels = {
  flowerTypeTitle: 'FLOWER TYPE',
  flowerTypes: ['Roses', 'Tulips', 'Lilies', 'Sunflowers', 'Mixed', 'Orchids', 'Peonies'],
  applyFilters: 'Apply Filters',
};

export const freshnessLevelLabels = {
  title: 'FRESHNESS LEVEL',
  levels: ['Farm Fresh', 'Premium', 'Standard'],
};

export const logisticLabels = {
  title: 'LOGISTICS & AVAILABILITY',
  instantAvailability: 'Instant Availability',
  instantAvailabilityDescription: 'Ready for same-day delivery',
  deliveryAvailable: 'Delivery Available',
  deliveryAvailableDescription: 'Standard shipping to your door',
  localPickup: 'Local Pickup',
  localPickupDescription: 'Collect directly from florist',
};

export const primaryColorLabels = {
  primaryTitle: 'PRIMARY COLOR',
  colors: [
    { name: 'Red', hex: '#DF5249' },
    { name: 'Pink', hex: '#E879B9' },
    { name: 'Yellow', hex: '#F2CF4B' },
    { name: 'White', hex: '#F8F9FA' },
    { name: 'Purple', hex: '#A055F0' },
    { name: 'Orange', hex: '#EF9A4F' },
  ],
};

export const buyerProfileLabels = {
  editProfile: 'Edit Profile',
  sellerMode: 'Seller Mode',
  sellerModeDescription: 'Switch to your selling dashboard',
  accountSettingsTitle: 'ACCOUNT SETTINGS',
  supportTitle: 'SUPPORT',
  logOutTitle: 'LOG OUT',
  orders: 'ORDERS',
  favorites: 'FAVORITES',
  wallet: 'WALLET',
  personalInformation: 'Personal Information',
  paymentMethods: 'Payment Methods',
  addresses: 'Addresses',
  notifications: 'Notifications',
  helpCenter: 'Help Center',
  contactUs: 'Contact Us',
  privacyPolicy: 'Privacy Policy',
  termsOfService: 'Terms of Service',
  logout: 'Logout',
};

export const sellerDashboardLabels = {
  revenueToday: 'REVENUE TODAY',
  activeListings: 'ACTIVE LISTINGS',
  ordersToday: 'ORDERS TODAY',
  proSeller: 'Pro Seller',
  weeklyPerformance: 'Weekly Performance',
  weeklyPerformanceSubtitle: '7-day revenue overview',
  recentAlerts: 'Recent Alerts',
  addFlower: 'Add Flower',
  listings: 'Listings',
  reviews: 'Reviews',
  settings: 'Settings',
  weekDays: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
};

export const MAX_FLOWER_PHOTOS = 10;

export const addFlowerLabels = {
  photos: 'PHOTOS',
  photosDescription: `Upload up to ${MAX_FLOWER_PHOTOS} high-quality photos. The first photo is your cover image.`,
  addPhoto: 'ADD PHOTO',
  primary: 'Primary',
  removePhoto: 'Remove photo',
  basicInformation: 'BASIC INFORMATION',
  listingTitle: 'Listing Title',
  description: 'Description',
  price: 'Price ($)',
  stockQuantity: 'Stock Quantity',
  currencySymbol: '$',
};

export const floralDetailsLabels = {
  title: 'FLORAL DETAILS',
  flowerType: 'Flower Type',
  flowerTypeDescription: 'Select primary flower',
  colorPalette: 'Color Palette',
  colorPaletteDescription: 'Main theme color',
  freshness: 'Freshness',
  freshnessDescription: 'Guaranteed duration',
};

export const deliveryLabels = {
  title: 'DELIVERY & PICKUP',
  homeDelivery: 'Home Delivery',
  homeDeliveryDescription: 'Available within 10 miles',
  inStorePickup: 'In-store Pickup',
  inStorePickupDescription: 'Collect from your shop',
};

export const addFlowerFieldLimits = {
  listingTitle: 60,
  description: 500,
  price: 10,
  stockQuantity: 5,
};

export const listingsLabels = {
  myFlowers: 'My Flowers',
  searchPlaceholder: 'Search your inventory...',
  sortByNewest: 'Sort By: Newest',
  statusActive: 'Active',
  statusPaused: 'Paused',
};

export type ListingStatus = 'active' | 'paused';

export type ListingItem = {
  id: string;
  title: string;
  price: string;
  status: ListingStatus;
  views: string;
  favorites: number;
  isEnabled: boolean;
  image: ImageSource;
};

export const userRoleLabelPrefix = "  I'm a ";

export const skeletonLabels = {
  yourContent: 'Your content',
  otherContent: 'Other content',
};

export const demoData = {
  floralDetails: {
    flowerType: 'Roses',
    colorPalette: 'Pastel Pink',
    freshness: '7+ Days',
  },
  revenueAmount: '$1,248.50',
  revenueTrend: '+12% from yesterday',
  weeklyPerformanceTrend: ' 18.4%',
  ordersCount: '12',
  favoritesCount: '8',
  walletAmount: '$45',
  recentAlerts: [
    {
      title: 'New Order #4892',
      time: '2m ago',
      subtitle: 'Customer: James Wilson • "Spring Bloom" x2',
    },
    {
      title: 'New Message',
      time: '45m ago',
      subtitle: 'From Elena: "Do you offer delivery to Midtown?"',
    },
    {
      title: 'Listing Performance',
      time: '1h ago',
      subtitle: '"Red Velvet Roses" reached 100+ views today!',
    },
  ],
};

export const detailsLabels = {
  title: 'Details',
  vatIncluded: 'VAT INCLUDED',
  inStock: 'In Stock',
  delivery: 'Delivery',
  location: 'Location',
  waitTime: 'Wait Time',
  occasion: 'Occasion',
  aboutThisBouquet: 'About this Bouquet',
  theFlorist: 'The Florist',
  contact: 'Contact',
  verifiedReviews: 'Verified Reviews',
  addToCart: 'Add to Cart',
  buyNow: 'Buy Now',
  notFound: 'This bouquet is no longer available.',
};

export type BouquetReview = {
  id: string;
  author: string;
  postedAgo: string;
  rating: number;
  text: string;
};

export type BouquetDetails = {
  id: string;
  title: string;
  category: string;
  unitPrice: number;
  rating: number;
  reviewsCount: string;
  freshness: string;
  delivery: string;
  location: string;
  waitTime: string;
  occasion: string;
  description: string;
  images: ImageSource[];
  florist: {
    name: string;
    rating: number;
    reviewsCount: string;
    tags: { label: string; tone: 'primary' | 'accent' }[];
    location?: {
      latitude: number;
      longitude: number;
    };
  };
  reviews: BouquetReview[];
};

export const cartLabels = {
  title: 'Shopping Cart',
  clear: 'Clear',
  noteForFlorist: 'Note for the Florist',
  notePlaceholder: 'Special instructions, message for card, etc.',
  noteHint: 'By providing details, you help our florists create the perfect arrangement for your occasion.',
  nextDayDelivery: 'Next Day Delivery',
  nextDayDeliveryHint: 'Order within 2h 45m',
  itemsSubtotal: 'Items Subtotal',
  deliveryCost: 'Delivery Cost',
  grandTotal: 'Grand Total',
  includingVat: 'Including VAT',
  goToCheckout: 'Go to Checkout',
  emptyCart: 'Your cart is empty',
};

export const DELIVERY_COST = 12;

export type CartItem = {
  id: string;
  title: string;
  category: string;
  unitPrice: number;
  quantity: number;
  image: ImageSource;
};

export const searchLabels = {
  recommendedForYou: 'Recommended for You',
};

export const deliveryMethodLabels = {
  title: 'Delivery Method',
  checkoutFlow: 'Checkout Flow',
  heading: 'Delivery Details',
  delivery: 'Delivery',
  deliveryHint: 'To your door',
  pickup: 'Pickup',
  pickupHint: 'From store',
  selectAddress: 'Select Address',
  addNew: 'Add New',
  edit: 'Edit',
  defaultTag: 'Default',
  deliveryNote: 'Delivery Note',
  deliveryNoteText: 'Your flowers will be delivered in a temperature-controlled vehicle to keep them fresh.',
  estimatedDelivery: 'Estimated Delivery',
  estimatedDeliveryValue: 'Today, 2:00 PM - 4:00 PM',
  deliveryFee: 'Delivery Fee',
  continueToPayment: 'Continue to Payment',
};

export type DeliveryMode = 'delivery' | 'pickup';

export type DeliveryAddress = {
  id: string;
  label: string;
  type: 'home' | 'office';
  address: string;
  phone: string;
  isDefault: boolean;
};

export const deliveryAddressesDemoData: DeliveryAddress[] = [
  {
    id: '1',
    label: 'Home',
    type: 'home',
    address: '123 Magnolia Blvd, Suite 402 Los Angeles, CA 90012',
    phone: '+1 (555) 012-3456',
    isDefault: true,
  },
  {
    id: '2',
    label: 'Office',
    type: 'office',
    address: '789 Sunset Avenue, Tech Park Santa Monica, CA 90401',
    phone: '+1 (555) 987-6543',
    isDefault: false,
  },
];

export const TAX_RATE = 0.08;

export const paymentLabels = {
  title: 'Payment',
  heading: 'Payment Method',
  secure: 'Secure',
  addNewCard: 'Add New Card',
  orderSummary: 'Order Summary',
  subtotal: 'Subtotal',
  deliveryFee: 'Delivery Fee',
  free: 'FREE',
  estimatedTax: 'Estimated Tax',
  total: 'Total',
  securityNote: 'Your payment information is encrypted and processed securely. We never store your full card details.',
  promoPlaceholder: 'Enter Promo Code',
  apply: 'APPLY',
  placeOrder: 'Place Order',
  terms: 'By clicking place order you agree to our terms of service',
};

export type PaymentMethodType = 'apple' | 'google' | 'card';

export type PaymentMethodItem = {
  id: string;
  type: PaymentMethodType;
  title: string;
  subtitle: string;
};

export const paymentMethodsDemoData: PaymentMethodItem[] = [
  { id: 'apple', type: 'apple', title: 'Apple Pay', subtitle: 'One-tap secure payment' },
  { id: 'google', type: 'google', title: 'Google Pay', subtitle: 'Fast checkout with Google' },
  { id: 'visa', type: 'card', title: 'Visa •••• 4242', subtitle: 'Expires 12/26' },
];

export const orderPlacedLabels = {
  title: 'Order Placed!',
  subtitle: 'Your fresh blooms are being prepared with love and care.',
  orderNumber: 'Order',
  confirmed: 'Confirmed',
  estimatedDelivery: 'Estimated Delivery',
  estimatedDeliveryValue: 'Today, between 2:00 PM - 5:00 PM',
  deliveryType: 'Standard Delivery • Local Florist',
  items: 'Items',
  viewFullOrder: 'View Full Order Details',
  trackOrder: 'Track Order',
  home: 'Home',
  share: 'Share',
  confirmationEmail: 'A confirmation email has been sent to your registered address. Need help?',
  contactSupport: 'Contact Support',
};
