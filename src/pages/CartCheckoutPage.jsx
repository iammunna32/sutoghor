import React, { useState, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  Trash2,
  Plus,
  Minus,
  Tag,
  Truck,
  CheckCircle2,
  Package,
  MapPin,
  CreditCard,
  ArrowRight,
  ArrowLeft
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { formatNumber } from '../data/translations';
import { EmptyStateIllustration } from '../components/Illustrations';
import { DeliveryEstimateBox } from '../components/DeliveryEstimateBox';
import { RecentlyViewedRow } from '../components/RecentlyViewedRow';
import { PageMeta } from '../components/PageMeta';

export function CartCheckoutPage() {
  const {
    lang,
    t,
    formatPrice,
    cart,
    cartCount,
    subtotal,
    discountAmount,
    deliveryFee,
    grandTotal,
    isPromoApplied,
    applyPromoCode,
    updateCartQuantity,
    removeFromCart,
    clearCart,
    addToast,
    storeAvailability
  } = useStore();

  const ordersPaused = storeAvailability?.acceptOrders === false;

  const [searchParams] = useSearchParams();

  const [mode, setMode] = useState(
    searchParams.get('checkout') === '1' && cart.length > 0 ? 'checkout' : 'cart'
  );

  // 3 Checkout Steps: 1 = Delivery details, 2 = Payment method, 3 = Review
  const [step, setStep] = useState(1);

  const [promoInput, setPromoInput] = useState('');
  const [promoError, setPromoError] = useState('');

  // Front-end only delivery form state (never sent, transmitted, or stored externally)
  const [deliveryForm, setDeliveryForm] = useState({
    fullName: '',
    phone: '',
    district: 'Dhaka',
    address: '',
    note: ''
  });
  const [formError, setFormError] = useState('');

  const [paymentMethod, setPaymentMethod] = useState('bkash');
  const [confirmedOrder, setConfirmedOrder] = useState(null);

  useEffect(() => {
    if (
      searchParams.get('checkout') === '1' &&
      cart.length > 0 &&
      mode === 'cart'
    ) {
      setMode('checkout');
    }
  }, [searchParams, cart.length, mode]);

  const handlePromoSubmit = (e) => {
    e.preventDefault();
    const res = applyPromoCode(promoInput);
    if (!res.ok) {
      setPromoError(res.error);
    } else {
      setPromoError('');
    }
  };

  const handleStep1Next = (e) => {
    if (e) e.preventDefault();
    if (
      !deliveryForm.fullName.trim() ||
      !deliveryForm.phone.trim() ||
      !deliveryForm.address.trim()
    ) {
      setFormError(
        lang === 'en'
          ? 'Please enter recipient name, phone number, and delivery address.'
          : 'অনুগ্রহ করে প্রাপকের নাম, ফোন নম্বর এবং ডেলিভারি ঠিকানা লিখুন।'
      );
      return;
    }
    setFormError('');
    setStep(2);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handlePlaceOrder = async () => {
    // Phase 1: Lazily invoke order service so checkout creates a real validated order & reserves stock
    try {
      const { createStorefrontOrder } = await import('../admin/lib/adminDataService');
      const utmSource = new URLSearchParams(window.location.search).get('utm_source') || undefined;
      const res = await createStorefrontOrder({
        customerName: deliveryForm.fullName,
        customerPhone: deliveryForm.phone,
        district: deliveryForm.district,
        address: deliveryForm.address,
        customerNote: deliveryForm.note || '',
        paymentMethod: 'cod',
        utmSource,
        discountAmount,
        deliveryCharge: deliveryFee,
        items: cart.map((item) => ({
          productId: item.product.id,
          productNameEn: item.product.name.en,
          productNameBn: item.product.name.bn,
          imageUrl: item.product.images?.[0],
          variantLabel: item.variant,
          unitPrice: item.product.price,
          quantity: item.quantity,
          craftOriginText: item.product.origin?.regionName?.en
        }))
      });

      if (!res.ok || !res.order) {
        addToast(
          res.error ||
            (lang === 'en'
              ? 'Orders are currently paused or stock is unavailable.'
              : 'এই মুহূর্তে অর্ডার গ্রহণ সাময়িকভাবে বন্ধ আছে অথবা স্টক শেষ।'),
          'error'
        );
        return;
      }

      const orderNumber = res.order.orderNumber;
      setConfirmedOrder({
        orderId: orderNumber,
        items: [...cart],
        total: res.order.total,
        delivery: { ...deliveryForm },
        paymentMethod: res.order.paymentMethod
      });
      clearCart();
      setMode('confirmed');
      addToast(
        lang === 'en'
          ? `Order #${orderNumber} confirmed! Thank you for shopping with Suto Ghor.`
          : `অর্ডার #${orderNumber} সম্পন্ন হয়েছে! সুতো ঘরের সাথে থাকার জন্য ধন্যবাদ।`,
        'success'
      );
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch {
      addToast(
        lang === 'en'
          ? 'Could not complete order. Please try again.'
          : 'অর্ডার সম্পন্ন করা যায়নি। অনুগ্রহ করে আবার চেষ্টা করুন।',
        'error'
      );
    }
  };

  const paymentOptions = [
    {
      id: 'bkash',
      name: { en: 'bKash Mobile Wallet', bn: 'বিকাশ মোবাইল ওয়ালেট' },
      desc: {
        en: 'Fast mobile wallet checkout via bKash.',
        bn: 'বিকাশ মোবাইল ওয়ালেটের মাধ্যমে দ্রুত পেমেন্ট।'
      }
    },
    {
      id: 'nagad',
      name: { en: 'Nagad', bn: 'নগদ' },
      desc: {
        en: 'Digital wallet checkout via Nagad.',
        bn: 'নগদ ডিজিটাল ওয়ালেটের মাধ্যমে পেমেন্ট।'
      }
    },
    {
      id: 'card',
      name: {
        en: 'Visa / Mastercard / DBBL Nexus',
        bn: 'ভিসা / মাস্টারকার্ড / ডিবিবিএল নেক্সাস'
      },
      desc: {
        en: 'Pay with debit or credit card.',
        bn: 'ডেবিট বা ক্রেডিট কার্ডে পেমেন্ট করুন।'
      }
    },
    {
      id: 'cod',
      name: { en: 'Cash on Delivery', bn: 'ক্যাশ অন ডেলিভারি' },
      desc: {
        en: 'Pay in cash when your parcel arrives at your doorstep.',
        bn: 'পণ্য হাতে পেয়ে নগদ মূল্য পরিশোধ করুন।'
      }
    }
  ];

  // ORDER CONFIRMATION VIEW
  if (mode === 'confirmed' && confirmedOrder) {
    return (
      <div className="animate-page-fade py-10 lg:py-16">
        <PageMeta
          title={
            lang === 'en'
              ? `Order Confirmed (${confirmedOrder.orderId})`
              : `অর্ডার সম্পন্ন (${confirmedOrder.orderId})`
          }
        />

        <div className="max-w-3xl mx-auto px-4 md:px-6">
          <div className="bg-bg-alt border border-line rounded-card p-6 sm:p-10 shadow-warm-lg space-y-6">
            <div className="text-center space-y-3">
              <div className="w-16 h-16 rounded-full bg-secondary/15 text-secondary flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-9 h-9" strokeWidth={1.5} />
              </div>

              <span className="inline-block px-3.5 py-1 rounded-pill bg-primary text-bg text-xs font-semibold">
                {lang === 'en'
                  ? `Order #${confirmedOrder.orderId}`
                  : `অর্ডার #${confirmedOrder.orderId}`}
              </span>

              <h1 className="heading-2">
                {lang === 'en'
                  ? 'Thank you for your order!'
                  : 'আপনার অর্ডারের জন্য ধন্যবাদ!'}
              </h1>

              <p className="text-muted text-sm sm:text-base max-w-xl mx-auto">
                {lang === 'en'
                  ? 'We are preparing your parcel in unbleached cotton with its signed regional craft card.'
                  : 'আমরা আপনার পণ্যটি স্বাক্ষরিত আঞ্চলিক কারুশিল্প কার্ডসহ অব্লিচড সুতি মোড়কে প্রস্তুত করছি।'}
              </p>
            </div>

            {/* "What happens next" Timeline */}
            <div className="p-5 sm:p-6 rounded-card bg-bg border border-line space-y-4">
              <h2 className="font-display text-lg font-semibold text-primary">
                {lang === 'en' ? 'What happens next' : 'পরবর্তী ধাপসমূহ'}
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {[
                  {
                    icon: Package,
                    step: '01',
                    title: lang === 'en' ? 'Packed & Signed' : 'প্যাকিং ও কার্ড',
                    desc:
                      lang === 'en'
                        ? 'Wrapped in reusable unbleached cotton with its signed craft card.'
                        : 'স্বাক্ষরিত কারুশিল্প কার্ডসহ অব্লিচড সুতি মোড়কে প্যাক করা হয়।'
                  },
                  {
                    icon: Truck,
                    step: '02',
                    title: lang === 'en' ? 'Shipped from Hub' : 'ডেলিভারির পথে',
                    desc:
                      lang === 'en'
                        ? 'Dispatched from our Dhaka hub with tracking updates.'
                        : 'ঢাকা হাব থেকে কুরিয়ারের মাধ্যমে প্রেরণ ও ট্র্যাকিং আপডেট।'
                  },
                  {
                    icon: MapPin,
                    step: '03',
                    title: lang === 'en' ? 'Delivered to You' : 'আপনার হাতে পৌঁছাবে',
                    desc:
                      lang === 'en'
                        ? 'Arrives in 2–3 days in Dhaka or 3–5 days across other districts.'
                        : 'ঢাকায় ২–৩ দিনে এবং অন্যান্য জেলায় ৩–৫ কার্যদিবসে পৌঁছে যায়।'
                  }
                ].map((st) => {
                  const IconComp = st.icon;
                  return (
                    <div
                      key={st.step}
                      className="p-4 rounded-xl bg-bg-alt/70 border border-line space-y-2"
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-accent">
                          {st.step}
                        </span>
                        <IconComp
                          className="w-5 h-5 text-primary"
                          strokeWidth={1.5}
                        />
                      </div>
                      <h3 className="font-display text-base font-semibold text-primary">
                        {st.title}
                      </h3>
                      <p className="text-xs text-muted leading-relaxed">
                        {st.desc}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="p-5 rounded-card bg-bg border border-line text-xs sm:text-sm space-y-2">
              <div className="flex justify-between font-semibold text-primary">
                <span>{lang === 'en' ? 'Recipient:' : 'প্রাপক:'}</span>
                <span>
                  {confirmedOrder.delivery.fullName} ({confirmedOrder.delivery.district})
                </span>
              </div>
              <div className="flex justify-between text-muted">
                <span>{lang === 'en' ? 'Payment Method:' : 'পেমেন্ট মাধ্যম:'}</span>
                <span className="uppercase font-semibold">
                  {confirmedOrder.paymentMethod}
                </span>
              </div>
              <div className="flex justify-between text-base font-bold text-ink pt-2 border-t border-line">
                <span>{lang === 'en' ? 'Order Total:' : 'অর্ডারের মোট:'}</span>
                <span>{formatPrice(confirmedOrder.total)}</span>
              </div>
            </div>

            <div className="text-center pt-2">
              <Link to="/shop" className="btn-primary w-full sm:w-auto">
                <span>{t.common.continueShopping}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="animate-page-fade py-8 lg:py-14 pb-24 lg:pb-16">
      <PageMeta
        title={
          mode === 'checkout'
            ? lang === 'en'
              ? 'Checkout'
              : 'চেকআউট'
            : lang === 'en'
              ? 'Your Shopping Bag'
              : 'আপনার শপিং ব্যাগ'
        }
      />

      <div className="max-w-content mx-auto px-4 md:px-6 space-y-6">
        {/* Top Header + Mode Switcher */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-line pb-5">
          <h1 className="heading-2">
            {mode === 'checkout'
              ? lang === 'en'
                ? 'Checkout'
                : 'চেকআউট'
              : lang === 'en'
                ? `Your Shopping Bag (${cartCount})`
                : `আপনার শপিং ব্যাগ (${formatNumber(cartCount, 'bn')})`}
          </h1>

          {cart.length > 0 && (
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setMode('cart')}
                className={`min-h-[42px] px-4 py-2 rounded-pill text-xs font-semibold transition ${mode === 'cart'
                  ? 'bg-primary text-bg'
                  : 'bg-bg-alt text-primary hover:bg-primary/10'
                  }`}
              >
                {lang === 'en' ? '1. Bag Review' : '১. ব্যাগ রিভিউ'}
              </button>
              <button
                type="button"
                onClick={() => setMode('checkout')}
                className={`min-h-[42px] px-4 py-2 rounded-pill text-xs font-semibold transition ${mode === 'checkout'
                  ? 'bg-accent text-white'
                  : 'bg-bg-alt text-primary hover:bg-primary/10'
                  }`}
              >
                {lang === 'en' ? '2. Checkout' : '২. চেকআউট'}
              </button>
            </div>
          )}
        </div>

        {/* Empty Cart View */}
        {cart.length === 0 ? (
          <div className="p-10 rounded-card bg-bg-alt/60 border border-line text-center space-y-4 max-w-xl mx-auto">
            <EmptyStateIllustration className="w-28 h-28 mx-auto" />
            <h2 className="heading-3">
              {lang === 'en'
                ? 'Your shopping bag is currently empty'
                : 'আপনার শপিং ব্যাগ এখন খালি'}
            </h2>
            <p className="text-sm text-muted">
              {lang === 'en'
                ? 'Explore our handwoven sarees, kantha pieces, and regional gift sets.'
                : 'আমাদের হাতে বোনা শাড়ি, কাঁথা ও আঞ্চলিক উপহার সেট দেখুন।'}
            </p>
            <Link to="/shop" className="btn-primary">
              <span>{t.common.shopTheCollection}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-7">
            {/* Left 7 Columns: Cart Items OR 3-Step Checkout */}
            <div className="lg:col-span-7 space-y-5">
              {mode === 'cart' ? (
                <div className="space-y-4">
                  {cart.map((item) => (
                    <div
                      key={item.cartKey}
                      className="flex gap-3.5 p-3.5 sm:p-4 rounded-card bg-bg-alt/70 border border-line"
                    >
                      <Link
                        to={`/product/${item.product.id}`}
                        className="w-20 h-24 sm:w-24 sm:h-28 rounded-xl overflow-hidden border border-line bg-bg-alt shrink-0"
                      >
                        <img
                          src={item.product.images[0]}
                          alt=""
                          aria-hidden="true"
                          className="w-full h-full object-cover"
                        />
                      </Link>

                      <div className="flex-1 min-w-0 space-y-1.5">
                        <div className="flex items-start justify-between gap-2">
                          <div className="min-w-0">
                            <p className="text-xs font-semibold text-accent inline-flex items-center gap-1">
                              <MapPin className="w-3 h-3 shrink-0" />
                              <span className="truncate">
                                {item.product.origin.regionName[lang]}
                              </span>
                            </p>
                            <h3 className="font-display text-base sm:text-lg font-semibold text-primary">
                              <Link
                                to={`/product/${item.product.id}`}
                                className="hover:text-accent"
                              >
                                {item.customTitle
                                  ? item.customTitle[lang]
                                  : item.product.name[lang]}
                              </Link>
                            </h3>
                          </div>
                          <button
                            type="button"
                            onClick={() => removeFromCart(item.cartKey)}
                            aria-label="Remove item"
                            className="p-2 text-muted hover:text-accent shrink-0"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>

                        {item.customGift && (
                          <div className="p-2.5 rounded-lg bg-bg border border-line text-xs space-y-1">
                            <p className="font-semibold text-primary">
                              {lang === 'en' ? 'Gift Box Items:' : 'বক্সের পণ্য:'}{' '}
                              {item.customGift.items
                                .map((i) => i.name[lang])
                                .join(' + ')}
                            </p>
                            {item.customGift.messageCard && (
                              <p className="italic text-muted">
                                “{item.customGift.messageCard}”
                              </p>
                            )}
                          </div>
                        )}

                        <div className="pt-2 flex flex-wrap items-center justify-between gap-2">
                          <div className="inline-flex items-center rounded-pill border border-line bg-bg">
                            <button
                              type="button"
                              onClick={() =>
                                updateCartQuantity(item.cartKey, item.quantity - 1)
                              }
                              aria-label="Decrease quantity"
                              className="w-9 h-9 flex items-center justify-center text-primary hover:text-accent"
                            >
                              <Minus className="w-4 h-4" />
                            </button>
                            <span className="px-3 text-sm font-bold">
                              {formatNumber(item.quantity, lang)}
                            </span>
                            <button
                              type="button"
                              onClick={() =>
                                updateCartQuantity(item.cartKey, item.quantity + 1)
                              }
                              aria-label="Increase quantity"
                              className="w-9 h-9 flex items-center justify-center text-primary hover:text-accent"
                            >
                              <Plus className="w-4 h-4" />
                            </button>
                          </div>

                          <div className="text-right">
                            <span className="text-base font-bold text-ink">
                              {formatPrice(item.lineTotal)}
                            </span>
                            {item.quantity > 1 && (
                              <p className="text-xs text-muted">
                                {formatPrice(item.unitPrice)}{' '}
                                {lang === 'en' ? 'each' : 'প্রতিটি'}
                              </p>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                /* 3-STEP CHECKOUT */
                <div className="bg-bg-alt/65 border border-line rounded-card p-5 sm:p-7 space-y-6">
                  {/* Clear Step Indicator */}
                  <div className="grid grid-cols-3 gap-2">
                    {[
                      {
                        num: 1,
                        label: lang === 'en' ? '1. Delivery' : '১. ডেলিভারি'
                      },
                      {
                        num: 2,
                        label: lang === 'en' ? '2. Payment' : '২. পেমেন্ট'
                      },
                      {
                        num: 3,
                        label: lang === 'en' ? '3. Review' : '৩. রিভিউ'
                      }
                    ].map((s) => (
                      <button
                        key={s.num}
                        type="button"
                        onClick={() => setStep(s.num)}
                        className={`min-h-[44px] px-2 py-2 rounded-xl text-xs font-semibold border transition ${step === s.num
                          ? 'bg-primary text-bg border-primary'
                          : step > s.num
                            ? 'bg-secondary/15 text-secondary border-secondary'
                            : 'bg-bg text-muted border-line'
                          }`}
                      >
                        {s.label}
                      </button>
                    ))}
                  </div>

                  {/* STEP 1: DELIVERY DETAILS */}
                  {step === 1 && (
                    <form
                      id="checkout-step-1"
                      onSubmit={handleStep1Next}
                      className="space-y-4"
                    >
                      <h2 className="heading-3">
                        {lang === 'en'
                          ? 'Step 1: Delivery Details'
                          : 'ধাপ ১: ডেলিভারি ঠিকানা'}
                      </h2>

                      {formError && (
                        <p className="p-3 rounded-xl bg-accent/15 text-accent text-xs font-semibold">
                          {formError}
                        </p>
                      )}

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label
                            htmlFor="checkout-name"
                            className="block text-xs font-semibold text-primary mb-1"
                          >
                            {lang === 'en' ? 'Recipient Name' : 'প্রাপকের নাম'}
                          </label>
                          <input
                            id="checkout-name"
                            type="text"
                            required
                            value={deliveryForm.fullName}
                            onChange={(e) =>
                              setDeliveryForm({
                                ...deliveryForm,
                                fullName: e.target.value
                              })
                            }
                            placeholder={
                              lang === 'en' ? 'Full name' : 'আপনার পূর্ণ নাম'
                            }
                            className="w-full min-h-[46px] px-3.5 py-2.5 rounded-xl bg-bg border border-line text-base text-ink"
                          />
                        </div>

                        <div>
                          <label
                            htmlFor="checkout-phone"
                            className="block text-xs font-semibold text-primary mb-1"
                          >
                            {lang === 'en' ? 'Phone Number' : 'ফোন নম্বর'}
                          </label>
                          <input
                            id="checkout-phone"
                            type="tel"
                            required
                            value={deliveryForm.phone}
                            onChange={(e) =>
                              setDeliveryForm({
                                ...deliveryForm,
                                phone: e.target.value
                              })
                            }
                            placeholder="017XX-XXXXXX"
                            className="w-full min-h-[46px] px-3.5 py-2.5 rounded-xl bg-bg border border-line text-base text-ink"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                        <div>
                          <label
                            htmlFor="checkout-district"
                            className="block text-xs font-semibold text-primary mb-1"
                          >
                            {lang === 'en' ? 'City / District' : 'শহর / জেলা'}
                          </label>
                          <select
                            id="checkout-district"
                            value={deliveryForm.district}
                            onChange={(e) =>
                              setDeliveryForm({
                                ...deliveryForm,
                                district: e.target.value
                              })
                            }
                            className="w-full min-h-[46px] px-3.5 py-2.5 rounded-xl bg-bg border border-line text-base text-ink"
                          >
                            <option value="Dhaka">Dhaka (ঢাকা)</option>
                            <option value="Chittagong">
                              Chittagong (চট্টগ্রাম)
                            </option>
                            <option value="Sylhet">Sylhet (সিলেট)</option>
                            <option value="Rajshahi">Rajshahi (রাজশাহী)</option>
                            <option value="Khulna">Khulna (খুলনা)</option>
                          </select>
                        </div>

                        <div className="sm:col-span-2">
                          <label
                            htmlFor="checkout-address"
                            className="block text-xs font-semibold text-primary mb-1"
                          >
                            {lang === 'en'
                              ? 'Delivery Address'
                              : 'ডেলিভারি ঠিকানা'}
                          </label>
                          <input
                            id="checkout-address"
                            type="text"
                            required
                            value={deliveryForm.address}
                            onChange={(e) =>
                              setDeliveryForm({
                                ...deliveryForm,
                                address: e.target.value
                              })
                            }
                            placeholder={
                              lang === 'en'
                                ? 'House, road, area'
                                : 'বাসা, রোড, এলাকা'
                            }
                            className="w-full min-h-[46px] px-3.5 py-2.5 rounded-xl bg-bg border border-line text-base text-ink"
                          />
                        </div>
                      </div>

                      <div>
                        <label
                          htmlFor="checkout-note"
                          className="block text-xs font-semibold text-primary mb-1"
                        >
                          {lang === 'en'
                            ? 'Delivery or Gift Note (Optional)'
                            : 'ডেলিভারি বা উপহার নোট (ঐচ্ছিক)'}
                        </label>
                        <textarea
                          id="checkout-note"
                          rows={2}
                          value={deliveryForm.note}
                          onChange={(e) =>
                            setDeliveryForm({
                              ...deliveryForm,
                              note: e.target.value
                            })
                          }
                          className="w-full p-3 rounded-xl bg-bg border border-line text-base text-ink"
                        />
                      </div>

                      <div className="pt-2 hidden lg:flex justify-end">
                        <button type="submit" className="btn-primary">
                          <span>
                            {lang === 'en'
                              ? 'Continue to Payment'
                              : 'পেমেন্ট মাধ্যমে যান'}
                          </span>
                          <ArrowRight className="w-4 h-4" />
                        </button>
                      </div>
                    </form>
                  )}

                  {/* STEP 2: PAYMENT METHOD */}
                  {step === 2 && (
                    <div className="space-y-4">
                      <h2 className="heading-3">
                        {lang === 'en'
                          ? 'Step 2: Select Payment Method'
                          : 'ধাপ ২: পেমেন্ট মাধ্যম নির্বাচন করুন'}
                      </h2>

                      <div className="space-y-2.5">
                        {paymentOptions.map((opt) => (
                          <label
                            key={opt.id}
                            className={`flex items-start gap-3.5 p-4 rounded-card border cursor-pointer transition ${paymentMethod === opt.id
                              ? 'bg-bg border-primary ring-1 ring-primary'
                              : 'bg-bg/70 border-line hover:bg-bg'
                              }`}
                          >
                            <input
                              type="radio"
                              name="paymentMethod"
                              checked={paymentMethod === opt.id}
                              onChange={() => setPaymentMethod(opt.id)}
                              className="mt-1 accent-accent"
                            />
                            <div>
                              <span className="font-display text-sm font-semibold text-primary block">
                                {opt.name[lang]}
                              </span>
                              <span className="text-xs text-muted">
                                {opt.desc[lang]}
                              </span>
                            </div>
                          </label>
                        ))}
                      </div>

                      <div className="pt-3 hidden lg:flex items-center justify-between">
                        <button
                          type="button"
                          onClick={() => setStep(1)}
                          className="btn-secondary text-xs py-2.5 px-4"
                        >
                          <ArrowLeft className="w-4 h-4" />
                          <span>{lang === 'en' ? 'Back' : 'পেছনে যান'}</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => setStep(3)}
                          className="btn-primary"
                        >
                          <span>
                            {lang === 'en' ? 'Review Order' : 'অর্ডার রিভিউ করুন'}
                          </span>
                          <ArrowRight className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  )}

                  {/* STEP 3: REVIEW & CONFIRM */}
                  {step === 3 && (
                    <div className="space-y-5">
                      <h2 className="heading-3">
                        {lang === 'en'
                          ? 'Step 3: Review & Confirm Order'
                          : 'ধাপ ৩: রিভিউ ও অর্ডার নিশ্চিত করুন'}
                      </h2>

                      <div className="p-4 rounded-xl bg-bg border border-line space-y-2 text-xs sm:text-sm">
                        <div className="flex justify-between gap-2">
                          <span className="text-muted">
                            {lang === 'en' ? 'Recipient:' : 'প্রাপক:'}
                          </span>
                          <span className="font-semibold text-primary text-right">
                            {deliveryForm.fullName} · {deliveryForm.phone}
                          </span>
                        </div>
                        <div className="flex justify-between gap-2">
                          <span className="text-muted">
                            {lang === 'en' ? 'Address:' : 'ঠিকানা:'}
                          </span>
                          <span className="font-medium text-ink text-right">
                            {deliveryForm.address}, {deliveryForm.district}
                          </span>
                        </div>
                        <div className="flex justify-between gap-2">
                          <span className="text-muted">
                            {lang === 'en' ? 'Payment Method:' : 'পেমেন্ট মাধ্যম:'}
                          </span>
                          <span className="font-semibold text-accent uppercase">
                            {paymentMethod}
                          </span>
                        </div>
                      </div>

                      <div className="hidden lg:flex items-center justify-between pt-2">
                        <button
                          type="button"
                          onClick={() => setStep(2)}
                          className="btn-secondary text-xs py-2.5 px-4"
                        >
                          <ArrowLeft className="w-4 h-4" />
                          <span>{lang === 'en' ? 'Back' : 'পেছনে যান'}</span>
                        </button>

                        <button
                          type="button"
                          onClick={handlePlaceOrder}
                          className="btn-primary"
                        >
                          <CreditCard className="w-4 h-4" />
                          <span>
                            {lang === 'en'
                              ? `Place Order (${formatPrice(grandTotal)})`
                              : `অর্ডার নিশ্চিত করুন (${formatPrice(grandTotal)})`}
                          </span>
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Right 5 Columns: Order Summary */}
            <aside className="lg:col-span-5">
              <div className="sticky top-24 p-5 sm:p-6 rounded-card bg-bg-alt border border-line shadow-warm space-y-5">
                <h2 className="font-display text-xl font-semibold text-primary">
                  {lang === 'en' ? 'Order Summary' : 'অর্ডারের সারসংক্ষেপ'}
                </h2>

                <form onSubmit={handlePromoSubmit} className="space-y-2">
                  <label
                    htmlFor="cart-promo"
                    className="block text-xs font-semibold text-muted"
                  >
                    {lang === 'en'
                      ? 'Promo Code (SUTOGHOR10 for 10% off)'
                      : 'প্রোমো কোড (১০% ছাড়ের জন্য SUTOGHOR10)'}
                  </label>
                  <div className="flex gap-2">
                    <div className="relative flex-1 min-w-0">
                      <Tag className="w-4 h-4 text-muted absolute left-3.5 top-1/2 -translate-y-1/2" />
                      <input
                        id="cart-promo"
                        type="text"
                        value={promoInput}
                        onChange={(e) => setPromoInput(e.target.value)}
                        placeholder="SUTOGHOR10"
                        className="w-full min-h-[44px] pl-10 pr-3 rounded-pill bg-bg border border-line text-base sm:text-xs text-ink uppercase"
                      />
                    </div>
                    <button
                      type="submit"
                      className="min-h-[44px] px-4 rounded-pill bg-primary text-bg text-xs font-semibold hover:bg-accent transition shrink-0"
                    >
                      {lang === 'en' ? 'Apply' : 'প্রয়োগ'}
                    </button>
                  </div>
                  {promoError && (
                    <p className="text-xs text-accent font-medium">
                      {promoError}
                    </p>
                  )}
                </form>

                <div className="space-y-2.5 text-sm pt-3 border-t border-line">
                  <div className="flex justify-between text-muted">
                    <span>
                      {lang === 'en'
                        ? `Subtotal (${cartCount} items)`
                        : `উপমোট (${formatNumber(cartCount, 'bn')}টি পণ্য)`}
                    </span>
                    <span className="font-medium text-ink">
                      {formatPrice(subtotal)}
                    </span>
                  </div>

                  {isPromoApplied && (
                    <div className="flex justify-between text-secondary font-semibold">
                      <span>SUTOGHOR10 (10% off)</span>
                      <span>-{formatPrice(discountAmount)}</span>
                    </div>
                  )}

                  <div className="flex justify-between text-muted">
                    <span>
                      {lang === 'en'
                        ? 'Estimated Delivery'
                        : 'আনুমানিক ডেলিভারি চার্জ'}
                    </span>
                    <span className="font-medium text-ink">
                      {deliveryFee === 0
                        ? lang === 'en'
                          ? 'Free (Over ৳3,000)'
                          : 'বিনামূল্যে (৳৩,০০০+)'
                        : formatPrice(deliveryFee)}
                    </span>
                  </div>

                  <div className="flex justify-between text-lg font-bold text-primary pt-3 border-t border-line">
                    <span>{lang === 'en' ? 'Total' : 'সর্বমোট'}</span>
                    <span>{formatPrice(grandTotal)}</span>
                  </div>

                  <p className="text-xs text-secondary bg-secondary/10 p-2.5 rounded-xl font-medium">
                    {lang === 'en'
                      ? `✓ Approx. ${formatPrice(Math.round(subtotal * 0.45))} (45%) directly supports regional artisan groups.`
                      : `✓ এই অর্ডারের আনুমানিক ${formatPrice(Math.round(subtotal * 0.45))} (৪৫%) সরাসরি আঞ্চলিক কারিগর গোষ্ঠীর হাতে পৌঁছায়।`}
                  </p>
                </div>

                {/* Part 4A: Saved district delivery date range reused in Cart summary */}
                <DeliveryEstimateBox orderAmount={subtotal} compact />

                {mode === 'cart' && (
                  ordersPaused ? (
                    <div
                      role="status"
                      className="p-4 rounded-xl bg-accent/15 border border-accent/40 text-accent text-xs sm:text-sm font-semibold text-center space-y-1"
                    >
                      <p>
                        {lang === 'en'
                          ? 'Orders are currently paused'
                          : 'অর্ডার গ্রহণ সাময়িকভাবে বন্ধ আছে'}
                      </p>
                      <p className="text-xs font-normal text-ink/80">
                        {lang === 'en'
                          ? 'Our artisans are catching up on handmade batches. Your bag is saved — please check back soon!'
                          : 'আমাদের কারিগররা চলমান অর্ডারগুলো তৈরি করছেন। আপনার ব্যাগ সংরক্ষিত আছে—শীঘ্রই আবার অর্ডার করতে পারবেন!'}
                      </p>
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => {
                        setMode('checkout');
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
                      className="btn-primary w-full"
                    >
                      <span>
                        {lang === 'en' ? 'Proceed to Checkout' : 'চেকআউটে যান'}
                      </span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  )
                )}
              </div>
            </aside>
          </div>
        )}
      </div>

      {/* Part 4C: Recently Viewed row near bottom of Cart page */}
      <RecentlyViewedRow />

      {/* Sticky Mobile "Continue" Bar during Checkout (Change 6) */}
      {cart.length > 0 && mode === 'checkout' && (
        <div className="lg:hidden fixed bottom-0 left-0 right-0 z-30 bg-bg/95 backdrop-blur-md border-t border-line px-4 py-3 flex items-center justify-between gap-3 shadow-2xl">
          {step > 1 ? (
            <button
              type="button"
              onClick={() => setStep((s) => s - 1)}
              className="btn-secondary py-2.5 px-4 text-xs"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>{lang === 'en' ? 'Back' : 'পেছনে'}</span>
            </button>
          ) : (
            <div>
              <p className="text-[11px] text-muted">
                {lang === 'en' ? 'Total' : 'সর্বমোট'}
              </p>
              <p className="text-base font-bold text-ink">
                {formatPrice(grandTotal)}
              </p>
            </div>
          )}

          {step === 1 && (
            <button
              type="button"
              onClick={handleStep1Next}
              className="btn-primary flex-1 py-2.5 text-sm"
            >
              <span>{lang === 'en' ? 'Continue' : 'পরবর্তী ধাপ'}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          )}
          {step === 2 && (
            <button
              type="button"
              onClick={() => {
                setStep(3);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="btn-primary flex-1 py-2.5 text-sm"
            >
              <span>{lang === 'en' ? 'Continue' : 'পরবর্তী ধাপ'}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          )}
          {step === 3 && (
            <button
              type="button"
              onClick={handlePlaceOrder}
              className="btn-primary flex-1 py-2.5 text-sm"
            >
              <span>
                {lang === 'en'
                  ? `Place Order (${formatPrice(grandTotal)})`
                  : `অর্ডার নিশ্চিত (${formatPrice(grandTotal)})`}
              </span>
            </button>
          )}
        </div>
      )}
    </div>
  );
}
