import React, { useState, useMemo } from 'react';
import {
  Gift,
  Check,
  ShoppingBag,
  Mail,
  Phone,
  MapPin,
  Send,
  CheckCircle2
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { formatNumber } from '../data/translations';
import { CraftMapIllustration } from '../components/Illustrations';
import { PatternDivider } from '../components/PatternDivider';
import { PageMeta } from '../components/PageMeta';

const BASE_BOXES = [
  {
    id: 'festival-base',
    productId: 'p11',
    name: {
      en: 'Festival Keepsake Box (Jute & Handloom Ribbon)',
      bn: 'উৎসব গিফট বক্স (পাট ও তাঁতের ফিতা)'
    },
    desc: {
      en: 'Reusable rigid jute-wrapped box with madder-red handloom ribbon and signed craft cards.',
      bn: 'লাল তাঁতের ফিতায় বাঁধা পাটের তৈরি পুনর্ব্যবহারযোগ্য বক্স ও আঞ্চলিক কারুশিল্প কার্ড।'
    },
    baseFee: 350
  },
  {
    id: 'diaspora-base',
    productId: 'p12',
    name: {
      en: 'Diaspora Travel-Ready Box (Lightweight Muslin Wrap)',
      bn: 'প্রবাসী ট্রাভেল-রেডি বক্স (মসলিন মোড়ক)'
    },
    desc: {
      en: 'Designed for international suitcases or shipping gifts home across Bangladesh.',
      bn: 'বিদেশে বহন কিংবা দেশের বাড়িতে প্রিয়জনকে উপহার পাঠানোর উপযোগী বিশেষ বক্স।'
    },
    baseFee: 450
  }
];

export function ContactGiftingPage() {
  const { lang, t, formatPrice, addToCart, addToast, products: PRODUCTS } = useStore();

  const giftEligibleItems = useMemo(
    () => PRODUCTS.filter((p) => p.isGiftEligible),
    [PRODUCTS]
  );

  const [selectedBaseId, setSelectedBaseId] = useState('festival-base');
  const [selectedItemIds, setSelectedItemIds] = useState(['p01', 'p07']);
  const [giftMessage, setGiftMessage] = useState(
    'Wishing you warmth and stories from home — with love.'
  );

  const selectedBase =
    BASE_BOXES.find((b) => b.id === selectedBaseId) || BASE_BOXES[0];

  const selectedItems = useMemo(
    () =>
      selectedItemIds
        .map((id) => PRODUCTS.find((p) => p.id === id))
        .filter(Boolean),
    [selectedItemIds, PRODUCTS]
  );

  const itemsSubtotal = useMemo(
    () => selectedItems.reduce((sum, item) => sum + item.price, 0),
    [selectedItems]
  );

  const liveBoxTotal = selectedBase.baseFee + itemsSubtotal;

  const toggleGiftItem = (id) => {
    setSelectedItemIds((prev) => {
      if (prev.includes(id)) {
        return prev.filter((item) => item !== id);
      }
      if (prev.length >= 3) {
        addToast(
          lang === 'en'
            ? 'Each custom gift box holds 2 to 3 handmade items. Deselect one to swap.'
            : 'প্রতিটি কাস্টম বক্সে ২ থেকে ৩টি পণ্য রাখা যায়। অন্যটি নিতে একটি বাদ দিন।',
          'info'
        );
        return prev;
      }
      return [...prev, id];
    });
  };

  const handleAddGiftBoxToCart = () => {
    if (selectedItems.length < 2) {
      addToast(
        lang === 'en'
          ? 'Please pick at least 2 items for your custom gift box.'
          : 'অনুগ্রহ করে গিফট বক্সের জন্য অন্তত ২টি পণ্য নির্বাচন করুন।',
        'info'
      );
      return;
    }

    const baseProduct =
      PRODUCTS.find((p) => p.id === selectedBase.productId) || PRODUCTS[10];

    addToCart(baseProduct, 1, {
      customPrice: liveBoxTotal,
      customTitle: {
        en: `Custom ${selectedBase.name.en.split(' (')[0]} (${selectedItems.length} pieces)`,
        bn: `কাস্টম ${selectedBase.name.bn.split(' (')[0]} (${formatNumber(selectedItems.length, 'bn')}টি পণ্য)`
      },
      customGift: {
        baseName: selectedBase.name,
        items: selectedItems.map((i) => ({ id: i.id, name: i.name })),
        messageCard: giftMessage.trim()
      }
    });
  };

  // Contact form (front-end validation only, never transmits or stores data)
  const [contactForm, setContactForm] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [contactSubmitted, setContactSubmitted] = useState(false);

  const handleContactSubmit = (e) => {
    e.preventDefault();
    if (!contactForm.name.trim() || !contactForm.email.includes('@')) return;
    setContactSubmitted(true);
    setContactForm({ name: '', email: '', message: '' });
    addToast(
      lang === 'en'
        ? 'Thank you! Your message has been received.'
        : 'ধন্যবাদ! আপনার বার্তাটি গৃহীত হয়েছে।',
      'success'
    );
  };

  // Gift enquiry form (front-end validation only, never transmits or stores data)
  const [giftEnquiry, setGiftEnquiry] = useState({
    city: 'Dhaka',
    occasion: 'Festival / Pohela Boishakh',
    budget: '৳3,000 – ৳5,000',
    messageCard: ''
  });
  const [giftEnquirySubmitted, setGiftEnquirySubmitted] = useState(false);

  const handleGiftEnquirySubmit = (e) => {
    e.preventDefault();
    setGiftEnquirySubmitted(true);
    addToast(
      lang === 'en'
        ? 'Thank you! Your custom gift enquiry has been received.'
        : 'ধন্যবাদ! আপনার উপহারের অনুরোধটি গৃহীত হয়েছে।',
      'success'
    );
  };

  return (
    <div className="animate-page-fade pb-16">
      <PageMeta
        title={
          lang === 'en'
            ? 'Custom Gift Box Builder & Contact'
            : 'কাস্টম গিফট বক্স বিল্ডার ও যোগাযোগ'
        }
      />

      {/* Page Intro */}
      <section className="bg-bg-alt border-b border-line py-10 lg:py-14">
        <div className="max-w-content mx-auto px-4 md:px-6 max-w-3xl space-y-3">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-pill bg-highlight/30 text-ink text-xs font-semibold">
            <Gift className="w-3.5 h-3.5 text-accent" />
            <span>
              {lang === 'en' ? 'Gifting & Craft Desk' : 'উপহার ও যোগাযোগ ডেস্ক'}
            </span>
          </span>
          <h1 className="heading-1">
            {lang === 'en'
              ? 'Build a gift box or say hello'
              : 'গিফট বক্স সাজান অথবা আমাদের লিখুন'}
          </h1>
          <p className="text-muted text-base sm:text-lg">
            {lang === 'en'
              ? 'Assemble a custom keepsake box with 2 to 3 handmade pieces and a handwritten card, or reach our Dhaka studio below.'
              : '২ থেকে ৩টি হাতে তৈরি পণ্য ও শুভেচ্ছা কার্ড দিয়ে নিজের মতো গিফট বক্স সাজান, অথবা নিচের ফর্মে যোগাযোগ করুন।'}
          </p>
        </div>
      </section>

      {/* INTERACTIVE GIFT BOX BUILDER */}
      <section id="gift-builder" className="py-10 max-w-content mx-auto px-4 md:px-6">
        <div className="bg-bg-alt/65 border border-line rounded-card p-5 sm:p-8 lg:p-10 shadow-warm space-y-7">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-line pb-5">
            <div>
              <span
                lang="en"
                className="font-english-body text-xs font-bold uppercase tracking-widest text-accent"
              >
                Gift Box Builder
              </span>
              <h2 className="heading-2 mt-1">
                {lang === 'en'
                  ? 'Curate your own box in 3 steps'
                  : '৩টি ধাপে আপনার উপহার বক্স সাজান'}
              </h2>
            </div>
            <div className="text-sm font-semibold text-primary bg-bg px-4 py-2 rounded-pill border border-line self-start md:self-auto">
              {lang === 'en' ? 'Box Total:' : 'বক্সের মোট মূল্য:'}{' '}
              <span className="text-accent text-lg font-bold">
                {formatPrice(liveBoxTotal)}
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-7">
            <div className="lg:col-span-8 space-y-7">
              {/* STEP 1: Choose Base Box */}
              <div className="space-y-3">
                <h3 className="font-display text-lg font-semibold text-primary">
                  {lang === 'en'
                    ? 'Step 1: Choose a base keepsake box'
                    : 'ধাপ ১: একটি বেস গিফট বক্স বেছে নিন'}
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {BASE_BOXES.map((box) => {
                    const isSelected = selectedBaseId === box.id;
                    return (
                      <button
                        key={box.id}
                        type="button"
                        onClick={() => setSelectedBaseId(box.id)}
                        aria-pressed={isSelected}
                        className={`p-4 rounded-card border text-left transition flex flex-col justify-between gap-2 ${isSelected
                            ? 'bg-bg border-primary ring-2 ring-primary shadow-warm'
                            : 'bg-bg/70 border-line hover:bg-bg'
                          }`}
                      >
                        <div className="flex items-start justify-between gap-2">
                          <span className="font-display text-base font-semibold text-primary">
                            {box.name[lang]}
                          </span>
                          <span className="px-2.5 py-0.5 rounded-pill bg-bg-alt text-xs font-bold text-ink shrink-0">
                            +{formatPrice(box.baseFee)}
                          </span>
                        </div>
                        <p className="text-xs text-muted">{box.desc[lang]}</p>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* STEP 2: Pick 2 to 3 Handmade Items */}
              <div className="space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="font-display text-lg font-semibold text-primary">
                    {lang === 'en'
                      ? 'Step 2: Pick 2 to 3 handmade items'
                      : 'ধাপ ২: ২ থেকে ৩টি হাতে তৈরি পণ্য বেছে নিন'}
                  </h3>
                  <span
                    className={`px-3 py-1 rounded-pill text-xs font-bold ${selectedItems.length >= 2 && selectedItems.length <= 3
                        ? 'bg-secondary text-white'
                        : 'bg-accent text-white'
                      }`}
                  >
                    {formatNumber(selectedItems.length, lang)} /{' '}
                    {formatNumber(3, lang)}{' '}
                    {lang === 'en' ? 'selected' : 'নির্বাচিত'}
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
                  {giftEligibleItems.map((item) => {
                    const isPicked = selectedItemIds.includes(item.id);
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => toggleGiftItem(item.id)}
                        aria-pressed={isPicked}
                        className={`min-w-0 p-3 rounded-card border text-left transition flex items-center gap-3 ${isPicked
                            ? 'bg-bg border-accent ring-2 ring-accent shadow-warm'
                            : 'bg-bg/75 border-line hover:bg-bg'
                          }`}
                      >
                        <div className="relative w-14 h-16 rounded-lg overflow-hidden border border-line bg-bg-alt shrink-0">
                          <img
                            src={item.images[0]}
                            alt=""
                            aria-hidden="true"
                            className="w-full h-full object-cover"
                          />
                          {isPicked && (
                            <span className="absolute inset-0 bg-accent/80 text-white flex items-center justify-center">
                              <Check className="w-5 h-5" strokeWidth={2.5} />
                            </span>
                          )}
                        </div>
                        <div className="min-w-0 flex-1">
                          <p className="text-[11px] text-muted truncate">
                            {item.origin.regionName[lang]}
                          </p>
                          <p className="font-display text-xs font-semibold text-primary truncate">
                            {item.name[lang]}
                          </p>
                          <p className="text-xs font-bold text-ink mt-1">
                            {formatPrice(item.price)}
                          </p>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Right 4 Columns: Message Card + Summary */}
            <div className="lg:col-span-4">
              <div className="p-5 rounded-card bg-bg border border-line shadow-warm space-y-5">
                <div className="space-y-2">
                  <label
                    htmlFor="gift-card-message"
                    className="font-display text-base font-semibold text-primary block"
                  >
                    {lang === 'en'
                      ? 'Step 3: Handwritten message card'
                      : 'ধাপ ৩: শুভেচ্ছা কার্ডের বার্তা'}
                  </label>
                  <textarea
                    id="gift-card-message"
                    rows={3}
                    maxLength={160}
                    value={giftMessage}
                    onChange={(e) => setGiftMessage(e.target.value)}
                    placeholder={
                      lang === 'en'
                        ? 'Write your message for the handmade cotton card...'
                        : 'শুভেচ্ছা কার্ডের জন্য আপনার বার্তা লিখুন...'
                    }
                    className="w-full p-3 rounded-xl bg-bg-alt border border-line text-base sm:text-sm text-ink focus:outline-none focus:border-primary"
                  />
                  <p className="text-[11px] text-muted text-right">
                    {giftMessage.length}/160
                  </p>
                </div>

                <div className="pt-3 border-t border-line space-y-2 text-xs">
                  <div className="flex justify-between gap-2 text-muted">
                    <span>{selectedBase.name[lang]}</span>
                    <span className="font-semibold text-ink shrink-0">
                      {formatPrice(selectedBase.baseFee)}
                    </span>
                  </div>
                  {selectedItems.map((item) => (
                    <div
                      key={item.id}
                      className="flex justify-between gap-2 text-ink"
                    >
                      <span className="truncate">+ {item.name[lang]}</span>
                      <span className="font-semibold shrink-0">
                        {formatPrice(item.price)}
                      </span>
                    </div>
                  ))}
                  <div className="flex justify-between text-base font-bold text-primary pt-2.5 border-t border-line">
                    <span>
                      {lang === 'en' ? 'Gift Box Total' : 'মোট উপহার বক্স'}
                    </span>
                    <span>{formatPrice(liveBoxTotal)}</span>
                  </div>
                </div>

                <button
                  type="button"
                  disabled={selectedItems.length < 2}
                  onClick={handleAddGiftBoxToCart}
                  className="btn-primary w-full disabled:opacity-50"
                >
                  <ShoppingBag className="w-4 h-4 shrink-0" />
                  <span>
                    {lang === 'en'
                      ? `Add Gift Box (${formatPrice(liveBoxTotal)})`
                      : `গিফট বক্স যোগ করুন (${formatPrice(liveBoxTotal)})`}
                  </span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <PatternDivider variant="leaf-vine" />

      {/* CONTACT FORM, GIFT ENQUIRY FORM & ILLUSTRATED MAP */}
      <section className="py-10 max-w-content mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-7 space-y-7">
            {/* Contact Form */}
            <div className="p-5 sm:p-8 rounded-card bg-bg-alt/65 border border-line space-y-5">
              <div>
                <h2 className="heading-3">
                  {lang === 'en' ? 'Send a Message' : 'আমাদের লিখুন'}
                </h2>
                <p className="text-xs text-muted mt-1">
                  {lang === 'en'
                    ? 'Questions about a regional craft, sizing, or delivery.'
                    : 'আঞ্চলিক কারুশিল্প, মাপ বা ডেলিভারি সম্পর্কে যেকোনো প্রশ্ন।'}
                </p>
              </div>

              {contactSubmitted ? (
                <div className="p-4 rounded-xl bg-secondary/15 border border-secondary text-secondary text-sm font-medium flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 shrink-0" />
                  <span>
                    {lang === 'en'
                      ? 'Thank you! We received your message and will reply soon.'
                      : 'ধন্যবাদ! আমরা আপনার বার্তা পেয়েছি এবং শীঘ্রই উত্তর দেব।'}
                  </span>
                </div>
              ) : (
                <form onSubmit={handleContactSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-xs font-semibold text-primary mb-1"
                      >
                        {lang === 'en' ? 'Your Name' : 'আপনার নাম'}
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        value={contactForm.name}
                        onChange={(e) =>
                          setContactForm({
                            ...contactForm,
                            name: e.target.value
                          })
                        }
                        placeholder={
                          lang === 'en' ? 'Your name' : 'আপনার নাম লিখুন'
                        }
                        className="w-full min-h-[46px] px-3.5 py-2.5 rounded-xl bg-bg border border-line text-base text-ink"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-xs font-semibold text-primary mb-1"
                      >
                        {lang === 'en' ? 'Email Address' : 'ইমেইল ঠিকানা'}
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        value={contactForm.email}
                        onChange={(e) =>
                          setContactForm({
                            ...contactForm,
                            email: e.target.value
                          })
                        }
                        placeholder="you@example.com"
                        className="w-full min-h-[46px] px-3.5 py-2.5 rounded-xl bg-bg border border-line text-base text-ink"
                      />
                    </div>
                  </div>
                  <div>
                    <label
                      htmlFor="contact-msg"
                      className="block text-xs font-semibold text-primary mb-1"
                    >
                      {lang === 'en' ? 'Message' : 'আপনার বার্তা'}
                    </label>
                    <textarea
                      id="contact-msg"
                      rows={3}
                      required
                      value={contactForm.message}
                      onChange={(e) =>
                        setContactForm({
                          ...contactForm,
                          message: e.target.value
                        })
                      }
                      placeholder={
                        lang === 'en'
                          ? 'Write your message...'
                          : 'আপনার বার্তা লিখুন...'
                      }
                      className="w-full p-3 rounded-xl bg-bg border border-line text-base text-ink"
                    />
                  </div>
                  <button type="submit" className="btn-primary w-full sm:w-auto text-sm">
                    <Send className="w-4 h-4" />
                    <span>{lang === 'en' ? 'Send Message' : 'বার্তা পাঠান'}</span>
                  </button>
                </form>
              )}
            </div>

            {/* Custom & Corporate Gift Enquiry Form */}
            <div className="p-5 sm:p-8 rounded-card bg-bg-alt/65 border border-line space-y-5">
              <div>
                <h2 className="heading-3">
                  {lang === 'en'
                    ? 'Custom & Corporate Gift Enquiry'
                    : 'বিশেষ ও কর্পোরেট উপহার অনুসন্ধান'}
                </h2>
                <p className="text-xs text-muted mt-1">
                  {lang === 'en'
                    ? 'Sending gifts from abroad or ordering multiple artisan boxes for an occasion.'
                    : 'প্রবাস থেকে উপহার পাঠানো কিংবা বিশেষ অনুষ্ঠানের জন্য একাধিক গিফট বক্সের অনুরোধ।'}
                </p>
              </div>

              {giftEnquirySubmitted ? (
                <div className="p-4 rounded-xl bg-secondary/15 border border-secondary text-secondary text-sm font-medium flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 shrink-0" />
                  <span>
                    {lang === 'en'
                      ? 'Thank you! Your gift enquiry has been received.'
                      : 'ধন্যবাদ! আপনার উপহারের অনুরোধটি গৃহীত হয়েছে।'}
                  </span>
                </div>
              ) : (
                <form onSubmit={handleGiftEnquirySubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div>
                      <label
                        htmlFor="gift-city"
                        className="block text-xs font-semibold text-primary mb-1"
                      >
                        {lang === 'en' ? 'Recipient City' : 'প্রাপকের শহর'}
                      </label>
                      <input
                        id="gift-city"
                        type="text"
                        required
                        value={giftEnquiry.city}
                        onChange={(e) =>
                          setGiftEnquiry({ ...giftEnquiry, city: e.target.value })
                        }
                        className="w-full min-h-[46px] px-3.5 py-2.5 rounded-xl bg-bg border border-line text-base text-ink"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="gift-occasion"
                        className="block text-xs font-semibold text-primary mb-1"
                      >
                        {lang === 'en' ? 'Occasion' : 'উপলক্ষ'}
                      </label>
                      <input
                        id="gift-occasion"
                        type="text"
                        required
                        value={giftEnquiry.occasion}
                        onChange={(e) =>
                          setGiftEnquiry({
                            ...giftEnquiry,
                            occasion: e.target.value
                          })
                        }
                        className="w-full min-h-[46px] px-3.5 py-2.5 rounded-xl bg-bg border border-line text-base text-ink"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="gift-budget"
                        className="block text-xs font-semibold text-primary mb-1"
                      >
                        {lang === 'en' ? 'Budget (BDT)' : 'বাজেট (টাকা)'}
                      </label>
                      <select
                        id="gift-budget"
                        value={giftEnquiry.budget}
                        onChange={(e) =>
                          setGiftEnquiry({
                            ...giftEnquiry,
                            budget: e.target.value
                          })
                        }
                        className="w-full min-h-[46px] px-3.5 py-2.5 rounded-xl bg-bg border border-line text-base text-ink"
                      >
                        <option value="৳1,500 – ৳3,000">৳1,500 – ৳3,000</option>
                        <option value="৳3,000 – ৳5,000">৳3,000 – ৳5,000</option>
                        <option value="৳5,000 – ৳10,000">৳5,000 – ৳10,000</option>
                      </select>
                    </div>
                  </div>
                  <div>
                    <label
                      htmlFor="gift-enquiry-card"
                      className="block text-xs font-semibold text-primary mb-1"
                    >
                      {lang === 'en'
                        ? 'Message Card Text'
                        : 'শুভেচ্ছা কার্ডের বার্তা'}
                    </label>
                    <textarea
                      id="gift-enquiry-card"
                      rows={2}
                      value={giftEnquiry.messageCard}
                      onChange={(e) =>
                        setGiftEnquiry({
                          ...giftEnquiry,
                          messageCard: e.target.value
                        })
                      }
                      placeholder={
                        lang === 'en'
                          ? 'Optional note for the recipient...'
                          : 'প্রাপকের জন্য শুভেচ্ছা বার্তা...'
                      }
                      className="w-full p-3 rounded-xl bg-bg border border-line text-base text-ink"
                    />
                  </div>
                  <button type="submit" className="btn-secondary w-full sm:w-auto text-sm">
                    <Gift className="w-4 h-4" />
                    <span>
                      {lang === 'en'
                        ? 'Submit Gift Enquiry'
                        : 'উপহার অনুসন্ধান পাঠান'}
                    </span>
                  </button>
                </form>
              )}
            </div>
          </div>

          {/* Right 5 Columns: Contact Details & Illustrated Map */}
          <aside className="lg:col-span-5 space-y-6">
            <div className="p-6 rounded-card bg-bg-alt border border-line space-y-5">
              <h2 className="heading-3">
                {lang === 'en'
                  ? 'Dhaka Studio & Craft Hubs'
                  : 'ঢাকা স্টুডিও ও কারুশিল্প অঞ্চল'}
              </h2>

              <ul className="space-y-3 text-sm text-ink">
                <li className="flex items-start gap-3">
                  <Mail className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                  <div>
                    <span className="font-semibold text-primary block">
                      hello@sutoghor.vercel.app
                    </span>
                    <span className="text-xs text-muted">
                      {lang === 'en'
                        ? 'Customer care & gifting desk'
                        : 'গ্রাহক সেবা ও উপহার ডেস্ক'}
                    </span>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <Phone className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                  <div>
                    <span className="font-semibold text-primary block">
                      +880 1700-000000
                    </span>
                    <span className="text-xs text-muted">
                      {lang === 'en'
                        ? 'Sat–Thu, 10:00 AM – 6:00 PM BST'
                        : 'শনি–বৃহস্পতি, সকাল ১০টা – সন্ধ্যা ৬টা'}
                    </span>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                  <div>
                    <span className="font-semibold text-primary block">
                      {lang === 'en'
                        ? 'Dhaka, Bangladesh'
                        : 'ঢাকা, বাংলাদেশ'}
                    </span>
                    <span className="text-xs text-muted">
                      {lang === 'en'
                        ? 'Connected to looms and workshops in Tangail, Rajshahi, Jessore, Sylhet, Dhamrai & the hill districts'
                        : 'টাঙ্গাইল, রাজশাহী, যশোর, সিলেট, ধামরাই ও পার্বত্য অঞ্চলের কারুশিল্প কর্মশালার সাথে সংযুক্ত'}
                    </span>
                  </div>
                </li>
              </ul>

              <div className="pt-2">
                <CraftMapIllustration />
                <p className="text-[11px] text-muted text-center mt-2">
                  {lang === 'en'
                    ? 'Illustrated map of our Dhaka hub and craft partner regions.'
                    : 'ঢাকা স্টুডিও ও কারুশিল্প অঞ্চলের হাতে আঁকা মানচিত্র।'}
                </p>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}
