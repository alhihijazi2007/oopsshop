import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  Lock,
  Eye,
  EyeOff,
  Plus,
  Pencil,
  Trash2,
  LogOut,
  ExternalLink,
  Upload,
  Search,
  Check,
  RotateCcw,
  Download,
  Package,
  Sparkles,
  Settings,
  X,
  Users,
  UserCheck,
  CalendarDays,
  RefreshCw,
} from 'lucide-react';
import {
  ACCESSORY_SUBTYPES,
  BrandId,
  COSMETICS_BRANDS,
  GIFTBOX_SUBTYPES,
  HAIR_CARE_BRANDS,
  KHAN_AL_SABOUN_SUBTYPES,
  ProductCategoryId,
  ShopProduct,
} from '../data/products';
import { PRODUCT_CATEGORIES } from '../data/oopsExperience';
import {
  compressImageFile,
  StoreData,
  StoreSettings,
} from '../store/shopStore';
import {
  fetchAdminVisitorStats,
  VisitorStats,
} from '../store/visitTracker';

const OWNER_PASS = 'ghadir1809';
const SESSION_AUTH_KEY = 'oops_owner_authenticated';

interface AdminDashboardProps {
  store: StoreData;
  onUpdateStore: (next: StoreData) => boolean;
  onResetStore: () => void;
  onGoToStore: () => void;
}

type AdminTab = 'products' | 'perfumes' | 'settings';

const EMPTY_FORM: Omit<ShopProduct, 'id'> = {
  name: '',
  category: 'accessories',
  brand: undefined,
  subType: 'cuffs',
  price: undefined,
  tag: '',
  description: '',
  image: '',
};

export const AdminDashboard: React.FC<AdminDashboardProps> = ({
  store,
  onUpdateStore,
  onResetStore,
  onGoToStore,
}) => {
  const [authed, setAuthed] = useState<boolean>(() => {
    try {
      return sessionStorage.getItem(SESSION_AUTH_KEY) === 'true';
    } catch {
      return false;
    }
  });
  const [passwordInput, setPasswordInput] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [authError, setAuthError] = useState(false);

  const [tab, setTab] = useState<AdminTab>('products');
  const [filterCat, setFilterCat] = useState<ProductCategoryId | 'all'>('all');
  const [filterBrand, setFilterBrand] = useState<BrandId | 'all'>('all');
  const [search, setSearch] = useState('');
  const [toast, setToast] = useState<string | null>(null);

  // Add / Edit Product Modal State
  const [editorOpen, setEditorOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<Omit<ShopProduct, 'id'>>(EMPTY_FORM);
  const [priceStr, setPriceStr] = useState('');
  const [uploading, setUploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  // Perfume & Settings draft state
  const [newScentInput, setNewScentInput] = useState('');
  const [settingsDraft, setSettingsDraft] = useState<StoreSettings>(store.settings);

  // Admin-only live visitor counter ("3adad") state
  const [visitorStats, setVisitorStats] = useState<VisitorStats | null>(null);
  const [loadingStats, setLoadingStats] = useState(false);

  const loadVisitorStats = useCallback(async (showToast = false) => {
    setLoadingStats(true);
    try {
      const stats = await fetchAdminVisitorStats();
      setVisitorStats(stats);
      if (showToast) {
        flashToast('Visitor counter refreshed!');
      }
    } finally {
      setLoadingStats(false);
    }
  }, []);

  useEffect(() => {
    if (!authed) return;
    void loadVisitorStats(false);
  }, [authed, loadVisitorStats]);

  const flashToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast((curr) => (curr === msg ? null : curr)), 2400);
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (passwordInput === OWNER_PASS) {
      try {
        sessionStorage.setItem(SESSION_AUTH_KEY, 'true');
      } catch {
        // ignore
      }
      setAuthed(true);
      setAuthError(false);
      setPasswordInput('');
    } else {
      setAuthError(true);
    }
  };

  const handleLogout = () => {
    try {
      sessionStorage.removeItem(SESSION_AUTH_KEY);
    } catch {
      // ignore
    }
    setAuthed(false);
  };

  const filteredProducts = useMemo(() => {
    const q = search.trim().toLowerCase();
    return store.products.filter((p) => {
      const catOk = filterCat === 'all' || p.category === filterCat;
      const brandOk = filterBrand === 'all' || p.brand === filterBrand;
      const qOk =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.tag.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q);
      return catOk && brandOk && qOk;
    });
  }, [store.products, filterCat, filterBrand, search]);

  const openAddModal = () => {
    setEditingId(null);
    const defaultCat: ProductCategoryId =
      filterCat !== 'all' && filterCat !== 'perfumes' ? filterCat : 'accessories';
    setForm({
      ...EMPTY_FORM,
      category: defaultCat,
      brand:
        defaultCat === 'care'
          ? 'cosmaline'
          : defaultCat === 'cosmetics'
          ? 'ruby-rose'
          : undefined,
      subType:
        defaultCat === 'accessories'
          ? 'cuffs'
          : defaultCat === 'gift-boxes'
          ? 'pink-box'
          : defaultCat === 'khan-al-saboun'
          ? 'body-oils'
          : undefined,
    });
    setPriceStr('');
    setEditorOpen(true);
  };

  const openEditModal = (product: ShopProduct) => {
    setEditingId(product.id);
    setForm({
      name: product.name,
      category: product.category,
      brand: product.brand,
      subType: product.subType,
      price: product.price,
      tag: product.tag,
      description: product.description,
      image: product.image,
    });
    setPriceStr(product.price !== undefined ? String(product.price) : '');
    setEditorOpen(true);
  };

  const handleCategoryChangeInForm = (cat: ProductCategoryId) => {
    setForm((prev) => ({
      ...prev,
      category: cat,
      brand:
        cat === 'care'
          ? prev.brand && HAIR_CARE_BRANDS.some((b) => b.id === prev.brand)
            ? prev.brand
            : 'cosmaline'
          : cat === 'cosmetics'
          ? prev.brand && COSMETICS_BRANDS.some((b) => b.id === prev.brand)
            ? prev.brand
            : 'ruby-rose'
          : undefined,
      subType:
        cat === 'accessories'
          ? 'cuffs'
          : cat === 'gift-boxes'
          ? 'pink-box'
          : cat === 'khan-al-saboun'
          ? 'body-oils'
          : undefined,
    }));
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      const dataUrl = await compressImageFile(file);
      setForm((prev) => ({ ...prev, image: dataUrl }));
    } catch {
      flashToast('Could not read that image — try a JPG or PNG.');
    } finally {
      setUploading(false);
    }
  };

  const handleSaveProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.image.trim()) {
      flashToast('Please enter a product name and upload/choose an image.');
      return;
    }

    const parsedPrice = priceStr.trim() ? Number(priceStr.trim()) : undefined;
    const finalPrice =
      parsedPrice !== undefined && !Number.isNaN(parsedPrice) && parsedPrice >= 0
        ? parsedPrice
        : undefined;

    const cleanTag =
      form.tag.trim() ||
      (form.brand
        ? [...HAIR_CARE_BRANDS, ...COSMETICS_BRANDS].find(
            (b) => b.id === form.brand
          )?.name ?? 'OOPS Pick'
        : 'OOPS Pick');

    const payload: ShopProduct = {
      id: editingId ?? `item-${Date.now()}`,
      name: form.name.trim(),
      category: form.category,
      brand: form.brand,
      subType: form.subType,
      price: finalPrice,
      tag: cleanTag,
      description: form.description.trim(),
      image: form.image.trim(),
    };

    const nextProducts = editingId
      ? store.products.map((p) => (p.id === editingId ? payload : p))
      : [payload, ...store.products];

    const saved = onUpdateStore({ ...store, products: nextProducts });
    if (!saved) {
      flashToast('Storage limit reached! Try removing unused items or using smaller photos.');
      return;
    }
    setEditorOpen(false);
    flashToast(editingId ? 'Product updated!' : 'New product added!');
  };

  const handleDeleteProduct = (id: string, name: string) => {
    if (!window.confirm(`Delete "${name}" from your store?`)) return;
    onUpdateStore({
      ...store,
      products: store.products.filter((p) => p.id !== id),
    });
    flashToast('Product removed.');
  };

  const handleAddPopularScent = () => {
    const clean = newScentInput.trim();
    if (!clean) return;
    if (
      settingsDraft.popularScents.some(
        (s) => s.toLowerCase() === clean.toLowerCase()
      )
    ) {
      setNewScentInput('');
      return;
    }
    const nextSettings = {
      ...settingsDraft,
      popularScents: [...settingsDraft.popularScents, clean],
    };
    setSettingsDraft(nextSettings);
    onUpdateStore({ ...store, settings: nextSettings });
    setNewScentInput('');
    flashToast(`Added "${clean}" to Popular Perfumes.`);
  };

  const handleRemovePopularScent = (scent: string) => {
    const nextSettings = {
      ...settingsDraft,
      popularScents: settingsDraft.popularScents.filter((s) => s !== scent),
    };
    setSettingsDraft(nextSettings);
    onUpdateStore({ ...store, settings: nextSettings });
  };

  const handleSaveSettings = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateStore({ ...store, settings: settingsDraft });
    flashToast('Store settings saved!');
  };

  const handleExportJson = () => {
    const blob = new Blob([JSON.stringify(store, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'oops-shop-backup.json';
    a.click();
    URL.revokeObjectURL(url);
    flashToast('Backup downloaded!');
  };

  /* ==============================================================
     OWNER LOGIN SCREEN (/admin)
     ============================================================== */
  if (!authed) {
    return (
      <div className="min-h-screen bg-[#C8296B] text-[#F5E6D3] flex flex-col items-center justify-center p-6">
        <div className="w-full max-w-md rounded-[32px] bg-[#F5E6D3] text-[#7D1442] p-8 sm:p-10 shadow-[0_28px_70px_rgba(90,10,45,0.45)] space-y-6">
          <div className="text-center space-y-3">
            <img
              src="/images/oops-logo-sticker.png"
              alt="OOPS Shop"
              className="w-36 mx-auto h-auto object-contain"
            />
            <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#C8296B]/12 text-[#C8296B] font-anton-label text-[13px]">
              <Lock className="w-3.5 h-3.5" />
              <span>OWNER ACCESS ONLY</span>
            </div>
            <h1 className="font-anton text-[40px] text-[#C8296B] leading-none">
              OOPS ADMIN
            </h1>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div className="relative">
              <input
                type={showPass ? 'text' : 'password'}
                value={passwordInput}
                onChange={(e) => {
                  setPasswordInput(e.target.value);
                  setAuthError(false);
                }}
                placeholder="Enter owner password"
                autoFocus
                className="w-full rounded-2xl bg-[#FBF3E8] border-2 border-[#C8296B]/35 focus:border-[#C8296B] focus:outline-none px-5 py-4 pr-12 text-base font-sans text-[#7D1442]"
              />
              <button
                type="button"
                onClick={() => setShowPass(!showPass)}
                aria-label="Toggle password visibility"
                className="absolute right-4 top-1/2 -translate-y-1/2 text-[#C8296B] cursor-pointer"
              >
                {showPass ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
              </button>
            </div>

            {authError && (
              <p className="text-sm font-serif-italic text-[#C8296B]">
                Incorrect password. Owner access only.
              </p>
            )}

            <button type="submit" className="oops-btn rose w-full">
              Unlock Dashboard
            </button>
          </form>

          <div className="pt-2 text-center">
            <button
              type="button"
              onClick={onGoToStore}
              className="font-anton-label text-[14px] text-[#7D1442] underline underline-offset-4 cursor-pointer bg-transparent border-0"
            >
              ← Return to OOPS Shop
            </button>
          </div>
        </div>
      </div>
    );
  }

  /* ==============================================================
     AUTHENTICATED OWNER DASHBOARD
     ============================================================== */
  const brandOptionsForForm =
    form.category === 'care'
      ? HAIR_CARE_BRANDS
      : form.category === 'cosmetics'
      ? COSMETICS_BRANDS
      : [];

  return (
    <div className="min-h-screen bg-[#F5E6D3] text-[#7D1442] pb-20">
      {/* Toast Notification */}
      {toast && (
        <div className="fixed bottom-6 right-6 z-50 px-5 py-3.5 rounded-full bg-[#7D1442] text-[#F5E6D3] font-anton-label text-[15px] shadow-2xl flex items-center gap-2">
          <Check className="w-4 h-4" />
          <span>{toast}</span>
        </div>
      )}

      {/* Top Owner Header */}
      <header className="bg-[#C8296B] text-[#F5E6D3] sticky top-0 z-40 shadow-lg">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-4 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <div className="w-12 h-12 rounded-full bg-[#F5E6D3] p-0.5 shrink-0">
              <img
                src="/images/oops-logo-circle.png"
                alt="OOPS"
                className="w-full h-full rounded-full object-cover"
              />
            </div>
            <div>
              <h1 className="font-anton text-[26px] sm:text-[32px] leading-none">
                OOPS OWNER PANEL
              </h1>
              <p className="font-serif-italic text-xs sm:text-sm text-[#F5E6D3]/85">
                {store.products.length} products live in store
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={onGoToStore}
              className="oops-btn !min-h-[42px] !px-5 !text-[14px]"
            >
              <ExternalLink className="w-4 h-4" />
              <span>View Live Site</span>
            </button>
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full border-2 border-[#F5E6D3]/50 text-[#F5E6D3] hover:bg-[#7D1442] font-anton-label text-[14px] transition-colors cursor-pointer"
            >
              <LogOut className="w-4 h-4" />
              <span>Lock</span>
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-5 sm:px-8 pt-8 space-y-8">
        {/* ============================================================
            ADMIN-ONLY LIVE VISITOR COUNTER (ONLY VISIBLE TO OWNER!)
           ============================================================ */}
        <section
          aria-label="Website visitor counter"
          className="rounded-[26px] bg-[#FBF3E8] border-2 border-[#C8296B]/25 p-5 sm:p-6 shadow-[0_14px_34px_rgba(125,20,66,0.08)] space-y-5"
        >
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-[#C8296B] text-[#F5E6D3] flex items-center justify-center shrink-0">
                <Users className="w-5 h-5" />
              </div>
              <div>
                <div className="flex items-center gap-2.5">
                  <h2 className="font-anton text-[22px] sm:text-[26px] text-[#C8296B] leading-none">
                    SITE VISITOR COUNTER
                  </h2>
                  <span
                    className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full font-luxury-kicker text-[9.5px] ${
                      visitorStats?.isLiveCloud
                        ? 'bg-emerald-700/12 text-emerald-800'
                        : 'bg-[#C8296B]/12 text-[#7D1442]'
                    }`}
                  >
                    <span
                      className={`w-1.5 h-1.5 rounded-full ${
                        visitorStats?.isLiveCloud
                          ? 'bg-emerald-600 animate-pulse'
                          : 'bg-[#C8296B]'
                      }`}
                    />
                    {visitorStats
                      ? visitorStats.isLiveCloud
                        ? 'Live Global'
                        : 'Local Mode'
                      : 'Syncing...'}
                  </span>
                </div>
                <p className="font-luxury-body text-xs sm:text-[13px] text-[#7D1442]/75 mt-0.5">
                  Private to Owner Panel only — customers cannot see this counter.
                  {visitorStats?.lastUpdated
                    ? ` Updated at ${visitorStats.lastUpdated}.`
                    : ''}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => void loadVisitorStats(true)}
              disabled={loadingStats}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#F5E6D3] border-2 border-[#C8296B]/30 hover:border-[#C8296B] text-[#7D1442] font-luxury-kicker text-[10.5px] transition-colors cursor-pointer disabled:opacity-60"
            >
              <RefreshCw
                className={`w-3.5 h-3.5 text-[#C8296B] ${
                  loadingStats ? 'animate-spin' : ''
                }`}
              />
              <span>{loadingStats ? 'Refreshing...' : 'Refresh Count'}</span>
            </button>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
            {/* Total Site Visits */}
            <div className="rounded-[20px] bg-[#C8296B] text-[#F5E6D3] p-4 sm:p-5 flex flex-col justify-between gap-2 shadow-[0_12px_26px_rgba(200,41,107,0.22)]">
              <div className="flex items-center justify-between gap-2">
                <span className="font-luxury-kicker text-[10px] text-[#F5E6D3]/85">
                  Total Visits
                </span>
                <Users className="w-4 h-4 text-[#F5E6D3]/80" />
              </div>
              <p className="font-anton text-[38px] sm:text-[46px] leading-none tabular-nums">
                {visitorStats ? visitorStats.totalVisits.toLocaleString() : '—'}
              </p>
              <p className="font-luxury-body text-[11.5px] text-[#F5E6D3]/80">
                All storefront entries
              </p>
            </div>

            {/* Unique Visitors */}
            <div className="rounded-[20px] bg-[#F5E6D3] border border-[#C8296B]/20 p-4 sm:p-5 flex flex-col justify-between gap-2">
              <div className="flex items-center justify-between gap-2">
                <span className="font-luxury-kicker text-[10px] text-[#7D1442]/80">
                  Unique People
                </span>
                <UserCheck className="w-4 h-4 text-[#C8296B]" />
              </div>
              <p className="font-anton text-[38px] sm:text-[46px] text-[#C8296B] leading-none tabular-nums">
                {visitorStats
                  ? visitorStats.uniqueVisitors.toLocaleString()
                  : '—'}
              </p>
              <p className="font-luxury-body text-[11.5px] text-[#7D1442]/75">
                Distinct devices / browsers
              </p>
            </div>

            {/* Today's Visits */}
            <div className="rounded-[20px] bg-[#F5E6D3] border border-[#C8296B]/20 p-4 sm:p-5 flex flex-col justify-between gap-2">
              <div className="flex items-center justify-between gap-2">
                <span className="font-luxury-kicker text-[10px] text-[#7D1442]/80">
                  Today{visitorStats ? ` · ${visitorStats.todayLabel}` : ''}
                </span>
                <CalendarDays className="w-4 h-4 text-[#C8296B]" />
              </div>
              <p className="font-anton text-[38px] sm:text-[46px] text-[#7D1442] leading-none tabular-nums">
                {visitorStats ? visitorStats.todayVisits.toLocaleString() : '—'}
              </p>
              <p className="font-luxury-body text-[11.5px] text-[#7D1442]/75">
                Visits recorded today
              </p>
            </div>

            {/* Live Catalog Snapshot */}
            <div className="rounded-[20px] bg-[#F5E6D3] border border-[#C8296B]/20 p-4 sm:p-5 flex flex-col justify-between gap-2">
              <div className="flex items-center justify-between gap-2">
                <span className="font-luxury-kicker text-[10px] text-[#7D1442]/80">
                  Live Products
                </span>
                <Package className="w-4 h-4 text-[#C8296B]" />
              </div>
              <p className="font-anton text-[38px] sm:text-[46px] text-[#7D1442] leading-none tabular-nums">
                {store.products.length}
              </p>
              <p className="font-luxury-body text-[11.5px] text-[#7D1442]/75">
                Active items in shop
              </p>
            </div>
          </div>
        </section>

        {/* Dashboard Section Tabs */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b-2 border-[#C8296B]/30 pb-4">
          <div className="flex flex-wrap items-center gap-2.5">
            {[
              { id: 'products' as AdminTab, label: 'Products', icon: Package },
              { id: 'perfumes' as AdminTab, label: 'Perfumes Studio', icon: Sparkles },
              { id: 'settings' as AdminTab, label: 'Store Settings', icon: Settings },
            ].map((item) => {
              const Icon = item.icon;
              const active = tab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setTab(item.id)}
                  className={`inline-flex items-center gap-2 px-5 py-3 rounded-full border-2 font-anton-label text-[15px] transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#C8296B] text-[#F5E6D3] border-[#C8296B]'
                      : 'bg-[#FBF3E8] text-[#7D1442] border-[#C8296B]/30 hover:border-[#C8296B]'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>

          {tab === 'products' && (
            <button
              type="button"
              onClick={openAddModal}
              className="oops-btn rose !min-h-[46px]"
            >
              <Plus className="w-4 h-4" />
              <span>Add New Product</span>
            </button>
          )}
        </div>

        {/* ============================================================
            TAB 1: PRODUCTS MANAGER
           ============================================================ */}
        {tab === 'products' && (
          <div className="space-y-6">
            {/* Search & Filters */}
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setFilterCat('all');
                    setFilterBrand('all');
                  }}
                  className={`px-4 py-2 rounded-full font-anton-label text-[13px] cursor-pointer ${
                    filterCat === 'all'
                      ? 'bg-[#7D1442] text-[#F5E6D3]'
                      : 'bg-[#EBD5BE] text-[#7D1442]'
                  }`}
                >
                  All ({store.products.length})
                </button>
                {PRODUCT_CATEGORIES.filter((c) => c.id !== 'perfumes').map((cat) => {
                  const cnt = store.products.filter((p) => p.category === cat.id).length;
                  const active = filterCat === cat.id;
                  return (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => {
                        setFilterCat(cat.id);
                        setFilterBrand('all');
                      }}
                      className={`px-4 py-2 rounded-full font-anton-label text-[13px] cursor-pointer ${
                        active
                          ? 'bg-[#7D1442] text-[#F5E6D3]'
                          : 'bg-[#EBD5BE] text-[#7D1442]'
                      }`}
                    >
                      {cat.label} ({cnt})
                    </button>
                  );
                })}
              </div>

              <div className="relative w-full lg:w-72">
                <Search className="w-4 h-4 text-[#7D1442]/60 absolute left-4 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search products..."
                  className="w-full pl-10 pr-4 py-2.5 rounded-full bg-[#FBF3E8] border-2 border-[#C8296B]/25 focus:border-[#C8296B] focus:outline-none text-sm font-sans text-[#7D1442]"
                />
              </div>
            </div>

            {/* Brand sub-filter when filtering Hair & Care or Cosmetics */}
            {(filterCat === 'care' || filterCat === 'cosmetics') && (
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => setFilterBrand('all')}
                  className={`px-3.5 py-1.5 rounded-full font-anton-label text-[12px] cursor-pointer ${
                    filterBrand === 'all'
                      ? 'bg-[#C8296B] text-[#F5E6D3]'
                      : 'bg-[#FBF3E8] text-[#7D1442] border border-[#C8296B]/30'
                  }`}
                >
                  All Brands
                </button>
                {(filterCat === 'care' ? HAIR_CARE_BRANDS : COSMETICS_BRANDS).map(
                  (b) => (
                    <button
                      key={b.id}
                      type="button"
                      onClick={() => setFilterBrand(b.id)}
                      className={`px-3.5 py-1.5 rounded-full font-anton-label text-[12px] cursor-pointer ${
                        filterBrand === b.id
                          ? 'bg-[#C8296B] text-[#F5E6D3]'
                          : 'bg-[#FBF3E8] text-[#7D1442] border border-[#C8296B]/30'
                      }`}
                    >
                      {b.name}
                    </button>
                  )
                )}
              </div>
            )}

            {/* Product Cards List */}
            {filteredProducts.length === 0 ? (
              <div className="rounded-[26px] bg-[#FBF3E8] border-2 border-[#C8296B]/20 p-12 text-center space-y-4">
                <p className="font-anton text-3xl text-[#C8296B]">
                  NO PRODUCTS IN THIS SECTION YET
                </p>
                <button
                  type="button"
                  onClick={openAddModal}
                  className="oops-btn rose"
                >
                  <Plus className="w-4 h-4" />
                  <span>Add First Product Here</span>
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
                {filteredProducts.map((product) => (
                  <div
                    key={product.id}
                    className="rounded-[22px] bg-[#FBF3E8] border-2 border-[#C8296B]/20 overflow-hidden flex flex-col shadow-sm"
                  >
                    <div className="relative aspect-square bg-[#EFE3D5]">
                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-full h-full object-cover"
                      />
                      <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-[#F5E6D3]/92 text-[#7D1442] font-anton-label text-[11px]">
                        {product.category.toUpperCase()}
                        {product.brand ? ` · ${product.brand.toUpperCase()}` : ''}
                      </span>
                      {product.price !== undefined && (
                        <span className="absolute bottom-3 right-3 px-3 py-1 rounded-full bg-[#C8296B] text-[#F5E6D3] font-anton text-base">
                          ${product.price.toFixed(2)}
                        </span>
                      )}
                    </div>

                    <div className="p-4 flex-1 flex flex-col justify-between gap-3">
                      <div>
                        <h3 className="font-anton text-[20px] text-[#C8296B] leading-tight">
                          {product.name}
                        </h3>
                        <p className="font-serif-italic text-sm text-[#7D1442]/85 line-clamp-2 mt-1">
                          {product.description || product.tag}
                        </p>
                      </div>

                      <div className="flex items-center gap-2 pt-2 border-t border-[#C8296B]/15">
                        <button
                          type="button"
                          onClick={() => openEditModal(product)}
                          className="flex-1 inline-flex items-center justify-center gap-1.5 py-2.5 rounded-full bg-[#C8296B] text-[#F5E6D3] hover:bg-[#7D1442] font-anton-label text-[13px] transition-colors cursor-pointer"
                        >
                          <Pencil className="w-3.5 h-3.5" />
                          <span>Edit</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDeleteProduct(product.id, product.name)}
                          aria-label={`Delete ${product.name}`}
                          className="p-2.5 rounded-full border-2 border-[#C8296B]/35 text-[#C8296B] hover:bg-[#C8296B] hover:text-[#F5E6D3] transition-colors cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* ============================================================
            TAB 2: PERFUMES STUDIO SETTINGS
           ============================================================ */}
        {tab === 'perfumes' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Popular Scents List */}
            <div className="rounded-[26px] bg-[#FBF3E8] border-2 border-[#C8296B]/20 p-6 sm:p-8 space-y-5">
              <h2 className="font-anton text-[28px] text-[#C8296B]">
                POPULAR PERFUME SUGGESTIONS
              </h2>

              <div className="flex gap-2">
                <input
                  type="text"
                  value={newScentInput}
                  onChange={(e) => setNewScentInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      e.preventDefault();
                      handleAddPopularScent();
                    }
                  }}
                  placeholder="Add scent name (e.g. Black Opium)"
                  className="flex-1 rounded-full bg-[#F5E6D3] border-2 border-[#C8296B]/30 px-4 py-2.5 text-sm font-sans text-[#7D1442] focus:border-[#C8296B] focus:outline-none"
                />
                <button
                  type="button"
                  onClick={handleAddPopularScent}
                  className="oops-btn rose !min-h-[44px] !px-5 !text-[14px]"
                >
                  <Plus className="w-4 h-4" />
                  <span>Add</span>
                </button>
              </div>

              <div className="flex flex-wrap gap-2">
                {settingsDraft.popularScents.map((scent) => (
                  <span
                    key={scent}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#F5E6D3] border border-[#C8296B]/30 text-sm font-serif-italic text-[#7D1442]"
                  >
                    <span>{scent}</span>
                    <button
                      type="button"
                      onClick={() => handleRemovePopularScent(scent)}
                      className="text-[#C8296B] hover:text-[#7D1442] cursor-pointer"
                      aria-label={`Remove ${scent}`}
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  </span>
                ))}
              </div>
            </div>

            {/* Bottle Sizes & Optional Prices */}
            <div className="rounded-[26px] bg-[#FBF3E8] border-2 border-[#C8296B]/20 p-6 sm:p-8 space-y-5">
              <h2 className="font-anton text-[28px] text-[#C8296B]">
                BOTTLE SIZES & OPTIONAL PRICES ($)
              </h2>

              <div className="space-y-3">
                {settingsDraft.perfumeSizes.map((sz, idx) => (
                  <div
                    key={sz.ml}
                    className="flex items-center gap-3 p-3.5 rounded-2xl bg-[#F5E6D3]"
                  >
                    <span className="font-anton text-xl text-[#C8296B] w-20">
                      {sz.ml}
                    </span>
                    <input
                      type="text"
                      value={sz.label}
                      onChange={(e) => {
                        const next = [...settingsDraft.perfumeSizes];
                        next[idx] = { ...next[idx], label: e.target.value };
                        setSettingsDraft({ ...settingsDraft, perfumeSizes: next });
                      }}
                      className="flex-1 rounded-xl bg-[#FBF3E8] border border-[#C8296B]/25 px-3 py-2 text-sm font-sans text-[#7D1442]"
                    />
                    <input
                      type="number"
                      step="0.5"
                      min="0"
                      placeholder="$ Price"
                      value={sz.price ?? ''}
                      onChange={(e) => {
                        const next = [...settingsDraft.perfumeSizes];
                        const val = e.target.value.trim();
                        next[idx] = {
                          ...next[idx],
                          price: val ? Number(val) : undefined,
                        };
                        setSettingsDraft({ ...settingsDraft, perfumeSizes: next });
                      }}
                      className="w-24 rounded-xl bg-[#FBF3E8] border border-[#C8296B]/25 px-3 py-2 text-sm font-sans text-[#7D1442]"
                    />
                  </div>
                ))}
              </div>

              <button
                type="button"
                onClick={handleSaveSettings}
                className="oops-btn rose"
              >
                Save Perfume Sizes
              </button>
            </div>
          </div>
        )}

        {/* ============================================================
            TAB 3: STORE SETTINGS & BACKUP
           ============================================================ */}
        {tab === 'settings' && (
          <form
            onSubmit={handleSaveSettings}
            className="max-w-2xl rounded-[26px] bg-[#FBF3E8] border-2 border-[#C8296B]/20 p-6 sm:p-8 space-y-5"
          >
            <h2 className="font-anton text-[28px] text-[#C8296B]">
              SHOP CONTACT & HERO TEXT
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="font-anton-label text-[13px] text-[#7D1442] block mb-1.5">
                  DISPLAY PHONE
                </label>
                <input
                  type="text"
                  value={settingsDraft.phoneDisplay}
                  onChange={(e) =>
                    setSettingsDraft({ ...settingsDraft, phoneDisplay: e.target.value })
                  }
                  className="w-full rounded-xl bg-[#F5E6D3] border-2 border-[#C8296B]/25 px-4 py-3 text-sm font-sans text-[#7D1442]"
                />
              </div>

              <div>
                <label className="font-anton-label text-[13px] text-[#7D1442] block mb-1.5">
                  WHATSAPP NUMBER (WITH 961)
                </label>
                <input
                  type="text"
                  value={settingsDraft.whatsappNumber}
                  onChange={(e) =>
                    setSettingsDraft({
                      ...settingsDraft,
                      whatsappNumber: e.target.value,
                    })
                  }
                  className="w-full rounded-xl bg-[#F5E6D3] border-2 border-[#C8296B]/25 px-4 py-3 text-sm font-sans text-[#7D1442]"
                />
              </div>
            </div>

            <div>
              <label className="font-anton-label text-[13px] text-[#7D1442] block mb-1.5">
                INSTAGRAM HANDLE
              </label>
              <input
                type="text"
                value={settingsDraft.instagramHandle}
                onChange={(e) =>
                  setSettingsDraft({
                    ...settingsDraft,
                    instagramHandle: e.target.value,
                  })
                }
                className="w-full rounded-xl bg-[#F5E6D3] border-2 border-[#C8296B]/25 px-4 py-3 text-sm font-sans text-[#7D1442]"
              />
            </div>

            <div>
              <label className="font-anton-label text-[13px] text-[#7D1442] block mb-1.5">
                HERO TAGLINE SUBTEXT
              </label>
              <input
                type="text"
                value={settingsDraft.heroSubcopy}
                onChange={(e) =>
                  setSettingsDraft({ ...settingsDraft, heroSubcopy: e.target.value })
                }
                className="w-full rounded-xl bg-[#F5E6D3] border-2 border-[#C8296B]/25 px-4 py-3 text-sm font-sans text-[#7D1442]"
              />
            </div>

            <div className="pt-2 flex flex-wrap items-center gap-3">
              <button type="submit" className="oops-btn rose">
                Save Changes
              </button>
              <button
                type="button"
                onClick={handleExportJson}
                className="oops-btn border-2 border-[#C8296B]/30"
              >
                <Download className="w-4 h-4" />
                <span>Download Backup</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  if (
                    window.confirm(
                      'Reset all products and settings back to the original catalog?'
                    )
                  ) {
                    onResetStore();
                    flashToast('Store reset to default catalog.');
                  }
                }}
                className="inline-flex items-center gap-1.5 px-4 py-3 rounded-full text-[#7D1442] hover:text-[#C8296B] font-anton-label text-[13px] cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
                <span>Reset Defaults</span>
              </button>
            </div>
          </form>
        )}
      </main>

      {/* ==============================================================
          ADD / EDIT PRODUCT MODAL
         ============================================================== */}
      {editorOpen && (
        <div
          onClick={() => setEditorOpen(false)}
          className="fixed inset-0 z-50 bg-[#660F36]/75 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto"
        >
          <form
            onSubmit={handleSaveProduct}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl max-h-[90dvh] overflow-y-auto rounded-[24px] sm:rounded-[28px] bg-[#F5E6D3] text-[#7D1442] p-5 sm:p-8 shadow-2xl space-y-5 my-auto"
          >
            <div className="flex items-center justify-between pb-3 border-b-2 border-[#C8296B]/30">
              <h2 className="font-anton text-[32px] text-[#C8296B] leading-none">
                {editingId ? 'EDIT PRODUCT' : 'ADD NEW PRODUCT'}
              </h2>
              <button
                type="button"
                onClick={() => setEditorOpen(false)}
                className="w-9 h-9 rounded-full bg-[#C8296B] text-[#F5E6D3] flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Image Upload / Preview */}
            <div className="flex flex-col sm:flex-row items-center gap-5">
              <div className="w-32 h-32 rounded-2xl bg-[#EFE3D5] border-2 border-dashed border-[#C8296B]/40 overflow-hidden flex items-center justify-center shrink-0">
                {form.image ? (
                  <img
                    src={form.image}
                    alt="Preview"
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <Upload className="w-7 h-7 text-[#C8296B]/60" />
                )}
              </div>

              <div className="flex-1 w-full space-y-2.5">
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handleFileUpload}
                  className="hidden"
                />
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="oops-btn rose !min-h-[44px] !text-[14px]"
                >
                  <Upload className="w-4 h-4" />
                  <span>{uploading ? 'Uploading...' : 'Upload Photo From Device'}</span>
                </button>
                <input
                  type="text"
                  value={form.image}
                  onChange={(e) => setForm({ ...form, image: e.target.value })}
                  placeholder="Or paste image URL / path"
                  className="w-full rounded-xl bg-[#FBF3E8] border border-[#C8296B]/30 px-3.5 py-2 text-xs font-sans text-[#7D1442]"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="sm:col-span-2">
                <label className="font-anton-label text-[13px] block mb-1.5">
                  PRODUCT NAME *
                </label>
                <input
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="e.g. Cosmaline Keratin Shampoo"
                  className="w-full rounded-xl bg-[#FBF3E8] border-2 border-[#C8296B]/25 px-4 py-3 text-sm font-sans text-[#7D1442]"
                />
              </div>

              <div>
                <label className="font-anton-label text-[13px] block mb-1.5">
                  CATEGORY *
                </label>
                <select
                  value={form.category}
                  onChange={(e) =>
                    handleCategoryChangeInForm(e.target.value as ProductCategoryId)
                  }
                  className="w-full rounded-xl bg-[#FBF3E8] border-2 border-[#C8296B]/25 px-4 py-3 text-sm font-sans text-[#7D1442]"
                >
                  {PRODUCT_CATEGORIES.filter((c) => c.id !== 'perfumes').map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.label}
                    </option>
                  ))}
                </select>
              </div>

              {brandOptionsForForm.length > 0 ? (
                <div>
                  <label className="font-anton-label text-[13px] block mb-1.5">
                    BRAND *
                  </label>
                  <select
                    value={form.brand ?? brandOptionsForForm[0].id}
                    onChange={(e) =>
                      setForm({ ...form, brand: e.target.value as BrandId })
                    }
                    className="w-full rounded-xl bg-[#FBF3E8] border-2 border-[#C8296B]/25 px-4 py-3 text-sm font-sans text-[#7D1442]"
                  >
                    {brandOptionsForForm.map((b) => (
                      <option key={b.id} value={b.id}>
                        {b.name}
                      </option>
                    ))}
                  </select>
                </div>
              ) : form.category === 'accessories' ||
                form.category === 'gift-boxes' ||
                form.category === 'khan-al-saboun' ? (
                <div>
                  <label className="font-anton-label text-[13px] block mb-1.5">
                    SUB-CATEGORY
                  </label>
                  <select
                    value={form.subType ?? ''}
                    onChange={(e) => setForm({ ...form, subType: e.target.value })}
                    className="w-full rounded-xl bg-[#FBF3E8] border-2 border-[#C8296B]/25 px-4 py-3 text-sm font-sans text-[#7D1442]"
                  >
                    {(form.category === 'accessories'
                      ? ACCESSORY_SUBTYPES
                      : form.category === 'gift-boxes'
                      ? GIFTBOX_SUBTYPES
                      : KHAN_AL_SABOUN_SUBTYPES
                    )
                      .filter((s) => s.id !== 'all')
                      .map((s) => (
                        <option key={s.id} value={s.id}>
                          {s.label}
                        </option>
                      ))}
                  </select>
                </div>
              ) : (
                <div />
              )}

              <div>
                <label className="font-anton-label text-[13px] block mb-1.5">
                  PRICE IN $ (OPTIONAL)
                </label>
                <input
                  type="number"
                  step="0.25"
                  min="0"
                  value={priceStr}
                  onChange={(e) => setPriceStr(e.target.value)}
                  placeholder="Leave blank to hide price"
                  className="w-full rounded-xl bg-[#FBF3E8] border-2 border-[#C8296B]/25 px-4 py-3 text-sm font-sans text-[#7D1442]"
                />
              </div>

              <div>
                <label className="font-anton-label text-[13px] block mb-1.5">
                  BADGE / TAG
                </label>
                <input
                  type="text"
                  value={form.tag}
                  onChange={(e) => setForm({ ...form, tag: e.target.value })}
                  placeholder="e.g. Gold Cuff / New Drop"
                  className="w-full rounded-xl bg-[#FBF3E8] border-2 border-[#C8296B]/25 px-4 py-3 text-sm font-sans text-[#7D1442]"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="font-anton-label text-[13px] block mb-1.5">
                  SHORT DESCRIPTION
                </label>
                <textarea
                  rows={2}
                  value={form.description}
                  onChange={(e) => setForm({ ...form, description: e.target.value })}
                  placeholder="Short product description..."
                  className="w-full rounded-xl bg-[#FBF3E8] border-2 border-[#C8296B]/25 px-4 py-3 text-sm font-sans text-[#7D1442] resize-none"
                />
              </div>
            </div>

            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={() => setEditorOpen(false)}
                className="px-5 py-3 rounded-full font-anton-label text-[14px] text-[#7D1442] cursor-pointer"
              >
                Cancel
              </button>
              <button type="submit" className="oops-btn rose">
                {editingId ? 'Save Product Changes' : 'Add to Store'}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};
