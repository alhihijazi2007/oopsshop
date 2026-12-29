export type ProductCategoryId =
  | 'accessories'
  | 'perfumes'
  | 'cosmetics'
  | 'care'
  | 'books-colors'
  | 'gift-boxes';

export type AccessorySubType = 'all' | 'cuffs' | 'hoops' | 'sets';
export type GiftBoxSubType = 'all' | 'pink-box' | 'kraft-box' | 'basket';

export type HairCareBrandId = 'cosmaline' | 'beesline' | 'balea' | 'cien';
export type CosmeticsBrandId = 'ruby-rose' | 'essence';
export type BrandId = HairCareBrandId | CosmeticsBrandId;

export interface BrandTab {
  id: BrandId;
  name: string;
  tagline: string;
  category: 'care' | 'cosmetics';
}

export interface ShopProduct {
  id: string;
  name: string;
  category: ProductCategoryId;
  brand?: BrandId;
  subType?: string;
  price?: number;
  tag: string;
  description: string;
  image: string;
}

export const HAIR_CARE_BRANDS: BrandTab[] = [
  {
    id: 'cosmaline',
    name: 'Cosmaline',
    tagline: 'Hair care, masks, Soft Wave shower gels & Skinnet body lotions.',
    category: 'care',
  },
  {
    id: 'beesline',
    name: 'Beesline',
    tagline: 'Natural apitherapy hair oil replacements, soaps & skin essentials.',
    category: 'care',
  },
  {
    id: 'balea',
    name: 'Balea',
    tagline: 'Beloved German body washes, creams, deodorants & daily care.',
    category: 'care',
  },
  {
    id: 'cien',
    name: 'Cien',
    tagline: 'Rich nourishing body butters, lotions & everyday skincare.',
    category: 'care',
  },
];

export const COSMETICS_BRANDS: BrandTab[] = [
  {
    id: 'ruby-rose',
    name: 'Ruby Rose',
    tagline: 'Blush Mode compacts, Comfort Matte lips, foundations & Trópico mascaras.',
    category: 'cosmetics',
  },
  {
    id: 'essence',
    name: 'Essence',
    tagline: 'Juicy Bomb glosses, Baby Got Glow highlighters, blushes & eye essentials.',
    category: 'cosmetics',
  },
];

export const ACCESSORY_SUBTYPES: { id: AccessorySubType; label: string }[] = [
  { id: 'all', label: 'All Pieces' },
  { id: 'cuffs', label: 'Cuffs & Bangles' },
  { id: 'hoops', label: 'Huggie Hoops' },
  { id: 'sets', label: 'Stacks & Sets' },
];

export const GIFTBOX_SUBTYPES: { id: GiftBoxSubType; label: string }[] = [
  { id: 'all', label: 'All Boxes' },
  { id: 'pink-box', label: 'Blush Boxes' },
  { id: 'kraft-box', label: 'Kraft Boxes' },
  { id: 'basket', label: 'Woven Baskets' },
];

export const ACCESSORIES_PRODUCTS: ShopProduct[] = [
  {
    id: 'acc-01',
    name: 'Twisted Rope Stack Bangles',
    category: 'accessories',
    subType: 'sets',
    tag: 'Bangle Set',
    description: 'Layered smooth and rope-twisted gold bangles crafted for an effortless everyday stack.',
    image: '/images/accessories/acc-01.jpg',
  },
  {
    id: 'acc-02',
    name: 'Tri-Tone Braided Mesh Cuff',
    category: 'accessories',
    subType: 'cuffs',
    tag: 'Statement Cuff',
    description: 'Wide woven chain cuff blending rose gold, yellow gold, and cool silver links.',
    image: '/images/accessories/acc-02.jpg',
  },
  {
    id: 'acc-03',
    name: 'Woven Mesh Open Cuff',
    category: 'accessories',
    subType: 'cuffs',
    tag: 'Gold Cuff',
    description: 'Supple braided gold mesh open cuff finished with sculpted double-band terminals.',
    image: '/images/accessories/acc-03.jpg',
  },
  {
    id: 'acc-04',
    name: 'Diamond-Cut Seven Bangle Set',
    category: 'accessories',
    subType: 'sets',
    tag: '7-Piece Set',
    description: 'Seven slender diamond-cut gold bangles that catch the light from every angle.',
    image: '/images/accessories/acc-04.jpg',
  },
  {
    id: 'acc-05',
    name: 'Rainbow Evil Eye Layered Set',
    category: 'accessories',
    subType: 'sets',
    tag: 'Layered Set',
    description: 'Vibrant multicolor enamel evil-eye bezel strands designed to wear layered or solo.',
    image: '/images/accessories/acc-05.jpg',
  },
  {
    id: 'acc-06',
    name: 'Pavé Filigree Gold Huggies',
    category: 'accessories',
    subType: 'hoops',
    tag: 'Huggie Hoops',
    description: 'Wide crystal-paved gold hoops detailed with an ornate filigree inner gallery.',
    image: '/images/accessories/acc-06.jpg',
  },
  {
    id: 'acc-07',
    name: 'Sapphire & Crystal Filigree Hoops',
    category: 'accessories',
    subType: 'hoops',
    tag: 'Huggie Hoops',
    description: 'Openwork beaded gold huggies illuminated with deep royal-blue and clear stones.',
    image: '/images/accessories/acc-07.jpg',
  },
  {
    id: 'acc-08',
    name: 'Teardrop Halo Sculpted Hoops',
    category: 'accessories',
    subType: 'hoops',
    tag: 'Huggie Hoops',
    description: 'Modern double-curve gold huggies framed by a luminous pavé crystal teardrop.',
    image: '/images/accessories/acc-08.jpg',
  },
  {
    id: 'acc-09',
    name: 'Pastel Gem Eternity Hoops',
    category: 'accessories',
    subType: 'hoops',
    tag: 'Huggie Hoops',
    description: 'Playful gold hoops lined with blush rose, peridot green, and champagne crystals.',
    image: '/images/accessories/acc-09.jpg',
  },
  {
    id: 'acc-10',
    name: 'Full Pavé Scrollwork Huggies',
    category: 'accessories',
    subType: 'hoops',
    tag: 'Huggie Hoops',
    description: 'Five-row micro-pavé crystal hoops finished with delicate golden scrollwork.',
    image: '/images/accessories/acc-10.jpg',
  },
  {
    id: 'acc-11',
    name: 'Crystal Bead Cable Torque Cuff',
    category: 'accessories',
    subType: 'cuffs',
    tag: 'Gold Cuff',
    description: 'Twisted gold cable open cuff centered with a shimmering crystal pavé charm bead.',
    image: '/images/accessories/acc-11.jpg',
  },
  {
    id: 'acc-12',
    name: 'Sculpted Ribbon Twist Cuff',
    category: 'accessories',
    subType: 'cuffs',
    tag: 'Statement Cuff',
    description: 'Architectural spiral-twist gold cuff polished to a rich liquid-gold shine.',
    image: '/images/accessories/acc-12.jpg',
  },
  {
    id: 'acc-13',
    name: 'Dual-Strand Braided Coil Cuff',
    category: 'accessories',
    subType: 'cuffs',
    tag: 'Gold Cuff',
    description: 'Smooth and finely ribbed gold strands braided into a bold open torque bracelet.',
    image: '/images/accessories/acc-13.jpg',
  },
  {
    id: 'acc-14',
    name: 'Triple Gold Beaded Bracelet Stack',
    category: 'accessories',
    subType: 'sets',
    tag: '3-Piece Stack',
    description: 'Three luminous high-polish gold bead strands made for effortless daily stacking.',
    image: '/images/accessories/acc-14.jpg',
  },
  {
    id: 'acc-15',
    name: 'Sunburst Filigree Hinged Bangle',
    category: 'accessories',
    subType: 'cuffs',
    tag: 'Hinged Bangle',
    description: 'Intricate openwork lace gold bangle engraved with radiant sunburst medallions.',
    image: '/images/accessories/acc-15.jpg',
  },
  {
    id: 'acc-16',
    name: 'Seven-Row Shimmer Wire Cuff',
    category: 'accessories',
    subType: 'cuffs',
    tag: 'Statement Cuff',
    description: 'Wide open gold cuff crafted from seven sparkling diamond-cut textured rows.',
    image: '/images/accessories/acc-16.jpg',
  },
  {
    id: 'acc-17',
    name: 'Domed Micro-Pavé Crystal Hoops',
    category: 'accessories',
    subType: 'hoops',
    tag: 'Huggie Hoops',
    description: 'Curved statement dome huggies densely set with brilliant white micro-pavé stones.',
    image: '/images/accessories/acc-17.jpg',
  },
  {
    id: 'acc-18',
    name: 'Box-Link Sphere End Cuff',
    category: 'accessories',
    subType: 'cuffs',
    tag: 'Gold Cuff',
    description: 'Sleek geometric segmented gold open cuff tipped with mirror-polished spheres.',
    image: '/images/accessories/acc-18.jpg',
  },
  {
    id: 'acc-19',
    name: 'Herringbone Braided Open Cuff',
    category: 'accessories',
    subType: 'cuffs',
    tag: 'Gold Cuff',
    description: 'Fine woven herringbone gold braid finished with clean cylindrical end caps.',
    image: '/images/accessories/acc-19.jpg',
  },
];

export const GIFTBOX_PRODUCTS: ShopProduct[] = [
  {
    id: 'box-01',
    name: 'Ruby Rose Tropico & Matte Box',
    category: 'gift-boxes',
    subType: 'pink-box',
    tag: 'Signature Blush Box',
    description:
      'Pastel pink OOPS box packed with two Ruby Rose Trópico mascaras, Comfort Matte liquid lipstick, lip balm, and lip liner.',
    image: '/images/giftboxes/box-01.jpg',
  },
  {
    id: 'box-02',
    name: 'Ruby Rose Flawless Glow Box',
    category: 'gift-boxes',
    subType: 'pink-box',
    tag: 'Signature Blush Box',
    description:
      'Blush OOPS gift box featuring Pure Porcelain compact, Celestial Shine highlighter, Soft Blend foundation, Feels Mood serum, and Sunkiss stick.',
    image: '/images/giftboxes/box-02.jpg',
  },
  {
    id: 'box-03',
    name: 'She Is Fun & Sheer Dream Box',
    category: 'gift-boxes',
    subType: 'kraft-box',
    tag: 'Window Kraft Box',
    description:
      'Windowed kraft box with Sheer Dream ultra-shea body cream, She Is Fun body mist & spray, Essence Heart Core balm, Sheglam blush, and claw clip.',
    image: '/images/giftboxes/box-03.jpg',
  },
  {
    id: 'box-04',
    name: 'Essence & Ruby Rose Glow Edit',
    category: 'gift-boxes',
    subType: 'kraft-box',
    tag: 'Kraft Atelier Box',
    description:
      'Open kraft OOPS box filled with Essence Baby Got Glow, Soft Touch mousse blush, Juicy Bomb gloss, Glossy Glaze, eye pencil, Mint lip oil, and nail lacquer.',
    image: '/images/giftboxes/box-04.jpg',
  },
  {
    id: 'box-05',
    name: 'Pastel Heart Journal & Cozy Basket',
    category: 'gift-boxes',
    subType: 'basket',
    tag: 'Woven Pink Basket',
    description:
      'Reusable pastel pink basket brimming with a quilted heart notebook, nude quilted wallet, pastel mug, hand cream, compact mirror, star clip, keychain & mist.',
    image: '/images/giftboxes/box-05.jpg',
  },
  {
    id: 'box-06',
    name: 'She Is Pretty & Cherry Basket',
    category: 'gift-boxes',
    subType: 'basket',
    tag: 'Woven Pink Basket',
    description:
      'Woven pink gift basket with She Is Pretty mist, spray & roll-on trio, holographic bow cosmetic bag, sun notebook, cherry brush, and pink bow mirror.',
    image: '/images/giftboxes/box-06.jpg',
  },
  {
    id: 'box-07',
    name: 'Balea Sweet Self-Care Spa Basket',
    category: 'gift-boxes',
    subType: 'basket',
    tag: 'Woven Pink Basket',
    description:
      'Pink woven spa basket loaded with Balea Elegant Cherry & Ladybug shower gels, Extra Dry spray, berry cream, lip balm, Kiss Beauty kit, claw clip, and bow mirror.',
    image: '/images/giftboxes/box-07.jpg',
  },
];

export const ALL_PRODUCTS: ShopProduct[] = [
  ...ACCESSORIES_PRODUCTS,
  ...GIFTBOX_PRODUCTS,
];
