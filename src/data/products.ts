export type ProductCategoryId =
  | 'accessories'
  | 'perfumes'
  | 'cosmetics'
  | 'care'
  | 'khan-al-saboun'
  | 'gift-boxes';

export type AccessorySubType = 'all' | 'cuffs' | 'hoops' | 'sets';
export type GiftBoxSubType = 'all' | 'pink-box' | 'kraft-box' | 'basket';
export type KhanAlSabounSubType =
  | 'all'
  | 'body-oils'
  | 'body-splash'
  | 'roll-on'
  | 'body-care'
  | 'hair-care';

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

export const KHAN_AL_SABOUN_SUBTYPES: {
  id: KhanAlSabounSubType;
  label: string;
}[] = [
  { id: 'all', label: 'All Essentials' },
  { id: 'body-oils', label: 'Body Oils' },
  { id: 'body-splash', label: 'Body Splash' },
  { id: 'roll-on', label: 'Roll-On Oils' },
  { id: 'body-care', label: 'Body Care & Scrub' },
  { id: 'hair-care', label: 'Hair Care' },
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

export const KHAN_AL_SABOUN_PRODUCTS: ShopProduct[] = [
  {
    id: 'kas-01',
    name: 'Green Tea Body Lotion',
    category: 'khan-al-saboun',
    subType: 'body-care',
    tag: 'Body Lotion · 30 ml',
    description:
      '100% organic velvety green tea body lotion by Bader Hassoun & Sons that deeply hydrates and leaves skin fresh.',
    image: '/images/khan-al-saboun/kas-01.jpg',
  },
  {
    id: 'kas-02',
    name: 'Tripoli Mist Perfume Oil',
    category: 'khan-al-saboun',
    subType: 'roll-on',
    tag: 'Roll-On Oil',
    description:
      'Signature heritage roll-on essence inspired by the fragrant blossoms and citrus groves of Tripoli.',
    image: '/images/khan-al-saboun/kas-02.jpg',
  },
  {
    id: 'kas-03',
    name: 'Chamomile Tree Perfume Oil',
    category: 'khan-al-saboun',
    subType: 'roll-on',
    tag: 'Roll-On Oil',
    description:
      'Soothing botanical chamomile roll-on oil with a gentle, calming herbal trail crafted for daily wear.',
    image: '/images/khan-al-saboun/kas-03.jpg',
  },
  {
    id: 'kas-04',
    name: 'Green Tea Shower Gel',
    category: 'khan-al-saboun',
    subType: 'body-care',
    tag: 'Shower Gel · 30 ml',
    description:
      '100% organic revitalizing green tea shower gel that cleanses gently while softening your skin.',
    image: '/images/khan-al-saboun/kas-04.jpg',
  },
  {
    id: 'kas-05',
    name: 'Night Secret Perfume Oil',
    category: 'khan-al-saboun',
    subType: 'roll-on',
    tag: 'Roll-On Oil',
    description:
      'Alluring pure evening roll-on perfume oil crafted to linger softly on pulse points all night.',
    image: '/images/khan-al-saboun/kas-05.jpg',
  },
  {
    id: 'kas-06',
    name: 'Damascus Rose Body Splash',
    category: 'khan-al-saboun',
    subType: 'body-splash',
    tag: 'Body Splash · 100 ml',
    description:
      'Organic aromatherapy body mist infused with lush Damascus rose petals for a romantic, uplifting scent.',
    image: '/images/khan-al-saboun/kas-06.jpg',
  },
  {
    id: 'kas-07',
    name: 'Imperial Jasmine Body Splash',
    category: 'khan-al-saboun',
    subType: 'body-splash',
    tag: 'Body Splash · 100 ml',
    description:
      'Natural aromatherapy body splash brimming with fresh white jasmine blooms for an elegant floral glow.',
    image: '/images/khan-al-saboun/kas-07.jpg',
  },
  {
    id: 'kas-08',
    name: 'Vanilla Cream Body Splash',
    category: 'khan-al-saboun',
    subType: 'body-splash',
    tag: 'Body Splash · 100 ml',
    description:
      'Warm, creamy organic vanilla aromatherapy body mist that wraps your skin in cozy sweetness.',
    image: '/images/khan-al-saboun/kas-08.jpg',
  },
  {
    id: 'kas-09',
    name: 'Green Tea & Lemon Grass Scrub',
    category: 'khan-al-saboun',
    subType: 'body-care',
    tag: 'Face & Body Scrub · 200 g',
    description:
      'Exfoliating botanical scrub that removes dead skin cells, balances oily skin, and leaves skin firm and radiant.',
    image: '/images/khan-al-saboun/kas-09.jpg',
  },
  {
    id: 'kas-10',
    name: 'Green Tea, Olive & Almond Hair Serum',
    category: 'khan-al-saboun',
    subType: 'hair-care',
    tag: 'Hair Serum',
    description:
      'Silky botanical hair serum enriched with green tea, olive, and almond oils to protect, moisturize, and add luminous shine.',
    image: '/images/khan-al-saboun/kas-10.jpg',
  },
  {
    id: 'kas-11',
    name: 'Lebanese Mist Body Oil',
    category: 'khan-al-saboun',
    subType: 'body-oils',
    tag: 'Body Oil · 40 ml',
    description:
      'Golden natural Lebanese cedar and citrus body oil that nourishes deeply with a luminous dry-silk finish.',
    image: '/images/khan-al-saboun/kas-11.jpg',
  },
  {
    id: 'kas-12',
    name: 'Green Tea & Lemon Grass Body Oil',
    category: 'khan-al-saboun',
    subType: 'body-oils',
    tag: 'Body Oil · 40 ml',
    description:
      'Crisp, energizing green tea and lemongrass botanical body oil crafted to revitalize and soften skin.',
    image: '/images/khan-al-saboun/kas-12.jpg',
  },
  {
    id: 'kas-13',
    name: 'Green Tea, Olive & Almond Hair Oil',
    category: 'khan-al-saboun',
    subType: 'hair-care',
    tag: 'Hair Nourishing Oil',
    description:
      'Organic nourishing scalp and hair elixir formulated to strengthen roots, reduce hair fall, and boost natural volume.',
    image: '/images/khan-al-saboun/kas-13.jpg',
  },
  {
    id: 'kas-14',
    name: 'Wild Mint Body Oil',
    category: 'khan-al-saboun',
    subType: 'body-oils',
    tag: 'Body Oil · 40 ml',
    description:
      'Cooling wild mint natural body oil that refreshes tired skin and awakens the senses after every bath.',
    image: '/images/khan-al-saboun/kas-14.jpg',
  },
  {
    id: 'kas-15',
    name: 'Incense Body Oil',
    category: 'khan-al-saboun',
    subType: 'body-oils',
    tag: 'Body Oil · 40 ml',
    description:
      'Rich oriental incense and floral botanical body oil offering a warm, velvety heritage aroma.',
    image: '/images/khan-al-saboun/kas-15.jpg',
  },
];

export const ALL_PRODUCTS: ShopProduct[] = [
  ...ACCESSORIES_PRODUCTS,
  ...GIFTBOX_PRODUCTS,
  ...KHAN_AL_SABOUN_PRODUCTS,
];
