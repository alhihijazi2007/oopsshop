import {
  ALL_PRODUCTS,
  KHAN_AL_SABOUN_PRODUCTS,
  ShopProduct,
} from '../data/products';
import { SHOP_META } from '../data/oopsExperience';

export interface PerfumeSizeOption {
  ml: string;
  label: string;
  price?: number;
  heightPx: number;
}

export interface StoreSettings {
  phoneDisplay: string;
  whatsappNumber: string;
  instagramHandle: string;
  heroHeadline1: string;
  heroHeadline2: string;
  heroSubcopy: string;
  popularScents: string[];
  perfumeSizes: PerfumeSizeOption[];
}

export interface StoreData {
  products: ShopProduct[];
  settings: StoreSettings;
}

const STORAGE_KEY = 'oops_shop_store_v1';
const KAS_MIGRATION_KEY = 'oops_shop_kas_migrated_v1';

export const DEFAULT_STORE_DATA: StoreData = {
  products: ALL_PRODUCTS,
  settings: {
    phoneDisplay: SHOP_META.phoneDisplay,
    whatsappNumber: SHOP_META.whatsappNumber,
    instagramHandle: SHOP_META.instagramHandle,
    heroHeadline1: 'FOLLOW',
    heroHeadline2: 'THE SCENT.',
    heroSubcopy: 'Every gift has a story. It begins with a single golden pour.',
    popularScents: [
      'Baccarat Rouge 540',
      'Kayali Vanilla 28',
      'Dior Sauvage',
      'YSL Libre',
      'Oud Satin Mood',
      'Good Girl',
      'Creed Aventus',
      'Lattafa Yara',
    ],
    perfumeSizes: [
      { ml: '30 ml', label: 'Pocket Travel', heightPx: 34 },
      { ml: '50 ml', label: 'Everyday Classic', heightPx: 44 },
      { ml: '100 ml', label: 'Full Signature', heightPx: 54 },
      { ml: '125 ml', label: 'Atelier Grand', heightPx: 64 },
    ],
  },
};

export function loadStoreData(): StoreData {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_STORE_DATA;
    const parsed = JSON.parse(raw) as Partial<StoreData>;
    let products: ShopProduct[] = Array.isArray(parsed.products)
      ? parsed.products.filter(
          (p) => (p.category as string) !== 'books-colors'
        )
      : DEFAULT_STORE_DATA.products;

    // One-time seamless migration: ensure returning browsers automatically get
    // the 15 new Khan Al Saboun catalog items without losing any owner edits!
    const alreadyMigrated = localStorage.getItem(KAS_MIGRATION_KEY) === 'true';
    if (
      !alreadyMigrated &&
      !products.some((p) => p.category === 'khan-al-saboun')
    ) {
      products = [...products, ...KHAN_AL_SABOUN_PRODUCTS];
      localStorage.setItem(KAS_MIGRATION_KEY, 'true');
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          products,
          settings: {
            ...DEFAULT_STORE_DATA.settings,
            ...(parsed.settings ?? {}),
          },
        })
      );
    }

    return {
      products,
      settings: {
        ...DEFAULT_STORE_DATA.settings,
        ...(parsed.settings ?? {}),
      },
    };
  } catch {
    return DEFAULT_STORE_DATA;
  }
}

export function saveStoreData(data: StoreData): boolean {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    return true;
  } catch {
    return false;
  }
}

export function resetStoreData(): StoreData {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch {
    // ignore
  }
  return DEFAULT_STORE_DATA;
}

/**
 * Compresses an uploaded image file cleanly in-browser into a crisp JPEG data URL
 * so owner-uploaded product photos load instantaneously and fit comfortably in storage.
 */
export function compressImageFile(file: File, maxDim = 760, quality = 0.82): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Could not read file'));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error('Invalid image file'));
      img.onload = () => {
        const scale = Math.min(1, maxDim / Math.max(img.width, img.height));
        const w = Math.max(1, Math.round(img.width * scale));
        const h = Math.max(1, Math.round(img.height * scale));
        const canvas = document.createElement('canvas');
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(String(reader.result));
          return;
        }
        ctx.drawImage(img, 0, 0, w, h);
        resolve(canvas.toDataURL('image/jpeg', quality));
      };
      img.src = String(reader.result);
    };
    reader.readAsDataURL(file);
  });
}
