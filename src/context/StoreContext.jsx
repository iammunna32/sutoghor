import React, { createContext, useContext, useState, useEffect, useMemo } from 'react';
import { PRODUCTS } from '../data/products';
import { TRANSLATIONS, formatPrice } from '../data/translations';
import {
  getPublicHomepageConfig,
  getPublicThemeTokens,
  getPublicStoreAvailability,
  getPublicProducts,
  ADMIN_PRODUCTS_STORAGE_KEY,
  ADMIN_DELETED_PRODUCTS_KEY,
  applyThemeTokensToDocument,
  isDraftPreviewMode,
  revalidateCmsFromSupabase
} from '../lib/cmsPublicBridge';

const StoreContext = createContext(null);

const STORAGE_KEYS = {
  LANG: 'sutoghor_lang_v2',
  CART: 'sutoghor_cart',
  WISHLIST: 'sutoghor_wishlist',
  RECENT: 'sutoghor_recently_viewed'
};

export function StoreProvider({ children }) {
  // Default language is Bangla ('bn')
  const [lang, setLangState] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.LANG);
      return saved === 'en' ? 'en' : 'bn';
    } catch {
      return 'bn';
    }
  });

  useEffect(() => {
    document.documentElement.setAttribute('lang', lang);
    try {
      localStorage.setItem(STORAGE_KEYS.LANG, lang);
    } catch {
      // ignore storage errors
    }
  }, [lang]);

  const toggleLang = () => {
    setLangState((prev) => (prev === 'en' ? 'bn' : 'en'));
  };

  const setLang = (newLang) => {
    if (newLang === 'en' || newLang === 'bn') {
      setLangState(newLang);
    }
  };

  const [cart, setCart] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.CART);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.CART, JSON.stringify(cart));
    } catch {
      // ignore
    }
  }, [cart]);

  const [wishlist, setWishlist] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.WISHLIST);
      return saved ? JSON.parse(saved) : ['p01', 'p04'];
    } catch {
      return ['p01', 'p04'];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.WISHLIST, JSON.stringify(wishlist));
    } catch {
      // ignore
    }
  }, [wishlist]);

  const [recentlyViewed, setRecentlyViewed] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.RECENT);
      return saved ? JSON.parse(saved) : ['p03', 'p01', 'p09'];
    } catch {
      return ['p03', 'p01', 'p09'];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.RECENT, JSON.stringify(recentlyViewed));
    } catch {
      // ignore
    }
  }, [recentlyViewed]);

  const [promoCode, setPromoCode] = useState('');
  const [isPromoApplied, setIsPromoApplied] = useState(false);

  const [isCartDrawerOpen, setIsCartDrawerOpen] = useState(false);
  const [isWishlistDrawerOpen, setIsWishlistDrawerOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isTrackOrderOpen, setIsTrackOrderOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState(null);

  const [toasts, setToasts] = useState([]);
  const [flyingItem, setFlyingItem] = useState(null);
  const [cartBounce, setCartBounce] = useState(false);

  // Phase 2 & Store Availability: Public CMS config, theme tokens, acceptOrders, maintenanceMode & live products
  const [cmsHomepage, setCmsHomepage] = useState(getPublicHomepageConfig);
  const [storeAvailability, setStoreAvailability] = useState(getPublicStoreAvailability);
  const [products, setProducts] = useState(() => getPublicProducts(PRODUCTS));
  const isDraftPreview = isDraftPreviewMode();

  useEffect(() => {
    applyThemeTokensToDocument(getPublicThemeTokens());
    revalidateCmsFromSupabase().then((updated) => {
      if (updated) {
        setCmsHomepage(getPublicHomepageConfig());
        setStoreAvailability(getPublicStoreAvailability());
        setProducts(getPublicProducts(PRODUCTS));
      }
    });

    const refreshProducts = () => setProducts(getPublicProducts(PRODUCTS));

    const onStorage = (e) => {
      if (e.key === 'sutoghor_admin_settings_v1') {
        setStoreAvailability(getPublicStoreAvailability());
      } else if (
        e.key === ADMIN_PRODUCTS_STORAGE_KEY ||
        e.key === ADMIN_DELETED_PRODUCTS_KEY
      ) {
        refreshProducts();
      }
    };
    window.addEventListener('storage', onStorage);
    window.addEventListener('sutoghor:products-updated', refreshProducts);
    return () => {
      window.removeEventListener('storage', onStorage);
      window.removeEventListener('sutoghor:products-updated', refreshProducts);
    };
  }, []);

  const triggerFlyToCart = (imageSrc, sourceElement) => {
    if (
      typeof window === 'undefined' ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }
    const cartBtn = document.getElementById('header-cart-btn');
    if (!cartBtn || !sourceElement || !imageSrc) return;

    const srcRect = sourceElement.getBoundingClientRect();
    const dstRect = cartBtn.getBoundingClientRect();

    setFlyingItem({
      id: Date.now(),
      imageSrc,
      startX: srcRect.left + srcRect.width / 2,
      startY: srcRect.top + srcRect.height / 2,
      endX: dstRect.left + dstRect.width / 2,
      endY: dstRect.top + dstRect.height / 2
    });

    setTimeout(() => {
      setFlyingItem(null);
      setCartBounce(true);
      setTimeout(() => setCartBounce(false), 450);
    }, 550);
  };

  const addToast = (message, type = 'success') => {
    const id = Date.now() + Math.random();
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((item) => item.id !== id));
    }, 3400);
  };

  const removeToast = (id) => {
    setToasts((prev) => prev.filter((item) => item.id !== id));
  };

  const addToCart = (product, quantity = 1, options = {}) => {
    const variant = options.variant || product.variants?.[0]?.id || 'default';
    const color = options.color || product.colors?.[0]?.id || 'default';
    const customGift = options.customGift || null;
    const cartKey = customGift
      ? `custom-gift-${Date.now()}`
      : `${product.id}__${variant}__${color}`;

    setCart((prev) => {
      const existingIndex = prev.findIndex((item) => item.cartKey === cartKey);
      if (existingIndex > -1 && !customGift) {
        const updated = [...prev];
        updated[existingIndex] = {
          ...updated[existingIndex],
          quantity: updated[existingIndex].quantity + quantity
        };
        return updated;
      }
      return [
        ...prev,
        {
          cartKey,
          id: product.id,
          quantity,
          selectedVariant: variant,
          selectedColor: color,
          customGift,
          customPrice: options.customPrice || product.price,
          customTitle: options.customTitle || null
        }
      ];
    });

    const pName = options.customTitle
      ? options.customTitle[lang]
      : product.name[lang];

    addToast(
      lang === 'en'
        ? `Added "${pName}" to your shopping bag.`
        : `"${pName}" আপনার শপিং ব্যাগে যোগ করা হয়েছে।`,
      'success'
    );

    if (options.sourceElement && product.images?.[0]) {
      triggerFlyToCart(product.images[0], options.sourceElement);
    } else {
      setCartBounce(true);
      setTimeout(() => setCartBounce(false), 450);
    }

    if (options.openDrawer !== false) {
      setTimeout(() => {
        setIsCartDrawerOpen(true);
      }, options.sourceElement ? 480 : 0);
    }
  };

  const updateCartQuantity = (cartKey, newQty) => {
    if (newQty <= 0) {
      removeFromCart(cartKey);
      return;
    }
    setCart((prev) =>
      prev.map((item) =>
        item.cartKey === cartKey ? { ...item, quantity: newQty } : item
      )
    );
  };

  const removeFromCart = (cartKey) => {
    setCart((prev) => prev.filter((item) => item.cartKey !== cartKey));
  };

  const clearCart = () => {
    setCart([]);
    setIsPromoApplied(false);
    setPromoCode('');
  };

  const toggleWishlist = (productId) => {
    const product = products.find((p) => p.id === productId);
    const exists = wishlist.includes(productId);
    setWishlist((prev) =>
      exists ? prev.filter((id) => id !== productId) : [...prev, productId]
    );
    if (product) {
      addToast(
        exists
          ? lang === 'en'
            ? `Removed "${product.name.en}" from saved pieces.`
            : `"${product.name.bn}" পছন্দের তালিকা থেকে সরানো হয়েছে।`
          : lang === 'en'
            ? `Saved "${product.name.en}" to your wishlist.`
            : `"${product.name.bn}" পছন্দের তালিকায় সংরক্ষিত হয়েছে।`,
        'info'
      );
    }
  };

  const isInWishlist = (productId) => wishlist.includes(productId);

  const recordRecentlyViewed = (productId) => {
    setRecentlyViewed((prev) => {
      const filtered = prev.filter((id) => id !== productId);
      return [productId, ...filtered].slice(0, 4);
    });
  };

  const applyPromoCode = (inputCode) => {
    const normalized = (inputCode || '').trim().toUpperCase();
    setPromoCode(normalized);
    if (normalized === 'SUTOGHOR10') {
      setIsPromoApplied(true);
      addToast(
        lang === 'en'
          ? 'Promo code SUTOGHOR10 applied (10% off).'
          : 'প্রোমো কোড SUTOGHOR10 প্রয়োগ হয়েছে (১০% ছাড়)।',
        'success'
      );
      return { ok: true };
    } else {
      setIsPromoApplied(false);
      return {
        ok: false,
        error:
          lang === 'en'
            ? 'Invalid code. Try SUTOGHOR10 for 10% off.'
            : 'সঠিক কোড নয়। ১০% ছাড়ের জন্য SUTOGHOR10 ব্যবহার করুন।'
      };
    }
  };

  const detailedCart = useMemo(() => {
    return cart
      .map((item) => {
        const product = products.find((p) => p.id === item.id);
        if (!product) return null;
        const unitPrice = item.customPrice || product.price;
        return {
          ...item,
          product,
          unitPrice,
          lineTotal: unitPrice * item.quantity
        };
      })
      .filter(Boolean);
  }, [cart, products]);

  const cartCount = useMemo(
    () => detailedCart.reduce((acc, item) => acc + item.quantity, 0),
    [detailedCart]
  );

  const subtotal = useMemo(
    () => detailedCart.reduce((acc, item) => acc + item.lineTotal, 0),
    [detailedCart]
  );

  const discountAmount = useMemo(
    () => (isPromoApplied ? Math.round(subtotal * 0.1) : 0),
    [subtotal, isPromoApplied]
  );

  const deliveryFee = useMemo(() => {
    if (subtotal === 0) return 0;
    return subtotal - discountAmount >= 3000 ? 0 : 120;
  }, [subtotal, discountAmount]);

  const grandTotal = useMemo(
    () => Math.max(0, subtotal - discountAmount + deliveryFee),
    [subtotal, discountAmount, deliveryFee]
  );

  const t = TRANSLATIONS[lang];

  const value = {
    lang,
    setLang,
    toggleLang,
    t,
    formatPrice: (amt) => formatPrice(amt, lang),
    cart: detailedCart,
    cartCount,
    subtotal,
    discountAmount,
    deliveryFee,
    grandTotal,
    promoCode,
    isPromoApplied,
    applyPromoCode,
    addToCart,
    updateCartQuantity,
    removeFromCart,
    clearCart,
    wishlist,
    toggleWishlist,
    isInWishlist,
    recentlyViewed,
    recordRecentlyViewed,
    isCartDrawerOpen,
    setIsCartDrawerOpen,
    isWishlistDrawerOpen,
    setIsWishlistDrawerOpen,
    isSearchOpen,
    setIsSearchOpen,
    isTrackOrderOpen,
    setIsTrackOrderOpen,
    quickViewProduct,
    setQuickViewProduct,
    toasts,
    addToast,
    removeToast,
    flyingItem,
    cartBounce,
    triggerFlyToCart,
    cmsHomepage,
    storeAvailability,
    isDraftPreview,
    products
  };

  return (
    <StoreContext.Provider value={value}>{children}</StoreContext.Provider>
  );
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) {
    throw new Error('useStore must be used within a StoreProvider');
  }
  return ctx;
}
