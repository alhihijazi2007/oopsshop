import { ProductCategoryId } from './products';

export const SHOP_META = {
  brand: 'OOPS',
  instagramHandle: 'oops.shop1',
  instagramUrl: 'https://www.instagram.com/oops.shop1/',
  phoneDisplay: '76 185 163',
  whatsappNumber: '96176185163',
};

export interface ProductCategoryTab {
  id: ProductCategoryId;
  label: string;
  image: string;
  live?: boolean;
}

export const PRODUCT_CATEGORIES: ProductCategoryTab[] = [
  { id: 'accessories', label: 'Accessories', image: '/images/categories/accessories.jpg', live: true },
  { id: 'perfumes', label: 'Perfumes', image: '/images/categories/perfumes.jpg', live: true },
  { id: 'gift-boxes', label: 'Gift Boxes', image: '/images/categories/gift-boxes.jpg', live: true },
  { id: 'cosmetics', label: 'Cosmetics', image: '/images/categories/cosmetics.jpg', live: true },
  { id: 'care', label: 'Hair & Care', image: '/images/categories/care.jpg', live: true },
  { id: 'khan-al-saboun', label: 'Khan Al Saboun', image: '/images/categories/khan-al-saboun.jpg', live: true },
];

export const TIMELINE_STEPS = [
  {
    code: '01',
    title: 'PICK YOUR ITEMS',
    line: 'Accessories, perfumes, cosmetics, hair care, Khan Al Saboun organic essentials, or gift boxes — for Her, for Him, or for Kids.',
  },
  {
    code: '02',
    title: 'MIX & ADJUST',
    line: 'Swap any shade, scent, or gift item until your box feels unmistakably theirs — budgets from $10.',
  },
  {
    code: '03',
    title: 'TIED WITH A BOW',
    line: 'Packed in warm silk tissue, sealed with our ribboned OOPS bow and your personal story note.',
  },
  {
    code: '04',
    title: 'ALL OVER LEBANON',
    line: 'Straight from our shelves to their doorstep anywhere in Lebanon. Message 76 185 163 anytime.',
  },
];

export const COPY = {
  skip: 'Skip to products',
  nav: {
    products: 'Products',
    gifts: 'Gifts',
    contact: 'Contact',
    cart: 'Cart',
  },
  film: {
    b1Line1: 'FOLLOW',
    b1Line2: 'THE SCENT.',
    b1Sub: 'Every gift has a story. It begins with a single golden pour.',
    b2Line1: 'IT PICKS',
    b2Line2: 'BEAUTY',
    b2Line3: 'UP.',
    b2Sub: 'Fragrance notes, soft makeup brushes, velvet blush, glowing care & vibrant colors.',
    b3Line1: 'THEN',
    b3Line2: 'IT LANDS.',
    b3Sub: 'Inside an OOPS gift box — wrapped with a bow and delivered across Lebanon.',
    b3Cta: 'Browse Products',
    tags: {
      scent: ['SCENT', 'NOTES'] as [string, string],
      brush: ['MAKEUP', 'BRUSHES'] as [string, string],
      compact: ['VELVET', 'MAKEUP'] as [string, string],
      colors: ['BOOKS &', 'COLORS'] as [string, string],
    },
  },
  products: {
    headline1: 'OUR',
    headline2: 'PRODUCTS.',
    addToCart: 'Add to cart',
    addedToCart: 'Added to cart',
  },
  timeline: {
    headline1: 'CUSTOM',
    headline2: 'GIFTS IN',
    headline3: '4 STEPS.',
  },
  finale: {
    headline1: 'EVERY GIFT',
    headline2: 'HAS A STORY.',
    body: 'For Her, for Him, for Kids — delivery available all over Lebanon. Send us your order on WhatsApp 76 185 163.',
    cta: 'Message on WhatsApp',
    backTop: 'Back to top',
  },
  cart: {
    title: 'YOUR CART',
    close: 'Close',
    empty: 'Your shopping cart is empty. Pick any piece from Accessories to start your order.',
    hint: 'Send your shopping cart directly to WhatsApp 76 185 163 to confirm prices and delivery anywhere in Lebanon.',
    notePlaceholder: 'Add a note, gift wrapping request, or delivery area in Lebanon...',
    whatsappCta: 'Order via WhatsApp · 76 185 163',
  },
};
