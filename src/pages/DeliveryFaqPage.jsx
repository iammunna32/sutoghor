import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Truck,
  RotateCcw,
  Sparkles,
  ChevronDown,
  HelpCircle,
  ArrowRight
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { PatternDivider } from '../components/PatternDivider';
import { PageMeta } from '../components/PageMeta';

export function DeliveryFaqPage() {
  const { lang, t, setIsTrackOrderOpen } = useStore();
  const [openFaqIdx, setOpenFaqIdx] = useState(0);

  const faqList = [
    {
      q: {
        en: '1. Why do handmade pieces have slight variations in weave or stitch?',
        bn: '১. হাতে তৈরি পণ্যের বুনন বা ফোঁড়ে সামান্য তারতম্য থাকে কেন?'
      },
      a: {
        en: 'Every piece at Suto Ghor is woven on a hand-operated pit or backstrap loom or stitched by hand in regional workshops. Slight variations in thread tension, knot placement, or natural dye shade are the genuine signatures of human craftsmanship—never defects.',
        bn: 'সুতো ঘরের প্রতিটি পণ্য হস্তচালিত গর্ত-তাঁত, কোমর তাঁত কিংবা হাতে ফোঁড় তুলে তৈরি। তাই সুতার টান বা প্রাকৃতিক রঙের সূক্ষ্ম পার্থক্য কোনো ত্রুটি নয়, বরং আসল হস্তশিল্পের স্বাক্ষর।'
      }
    },
    {
      q: {
        en: '2. What are the standard saree and stole dimensions?',
        bn: '২. শাড়ি এবং স্টোলের মাপ বা সাইজ কেমন হয়?'
      },
      a: {
        en: 'Our Tangail cotton, kantha, and Rajshahi silk sarees are a full 12 haat (5.5 meters) plus an attached 0.8 to 0.9 meter blouse piece. Stoles measure approximately 195–200 cm by 65–70 cm, and laptop sleeves come in 13"/14" and 15"/16" fits.',
        bn: 'আমাদের টাঙ্গাইল সুতি, কাঁথা ও রাজশাহী সিল্ক শাড়িগুলো পূর্ণ ১২ হাত (৫.৫ মিটার) এবং সাথে ০.৮–০.৯ মিটার ব্লাউজ পিস থাকে। স্টোলগুলো ১৯৫–২০০ সেমি লম্বা এবং ল্যাপটপ স্লিভ ১৩"/১৪" ও ১৫"/১৬" মাপে পাওয়া যায়।'
      }
    },
    {
      q: {
        en: '3. Which payment methods are accepted?',
        bn: '৩. কী কী মাধ্যমে পেমেন্ট করা যায়?'
      },
      a: {
        en: 'We support bKash, Nagad, Rocket, Upay, Visa, Mastercard, DBBL Nexus, and Cash on Delivery across Bangladesh.',
        bn: 'সারা বাংলাদেশে বিকাশ, নগদ, রকেট, উপায়, ভিসা, মাস্টারকার্ড, ডিবিবিএল নেক্সাস এবং ক্যাশ অন ডেলিভারি সুবিধা রয়েছে।'
      }
    },
    {
      q: {
        en: '4. How can I track my order?',
        bn: '৪. আমি কীভাবে আমার অর্ডার ট্র্যাক করতে পারি?'
      },
      a: {
        en: 'Once your piece is wrapped with its signed craft card, you receive an order reference number (e.g., TB-2026-8492). Click "Track my order" in the footer to check its progress.',
        bn: 'পণ্য প্যাক হওয়ার পর আপনাকে একটি অর্ডার নম্বর (যেমন TB-2026-8492) দেওয়া হয়। ফুটারের “অর্ডার ট্র্যাক করুন” অপশনে ক্লিক করে স্ট্যাটাস দেখা যাবে।'
      }
    },
    {
      q: {
        en: '5. Can I send a gift box with a personal message card?',
        bn: '৫. আমি কি ব্যক্তিগত শুভেচ্ছা বার্তাসহ গিফট বক্স পাঠাতে পারব?'
      },
      a: {
        en: 'Yes! Visit our Contact & Gifting page to use the interactive Gift Box Builder. Choose a base keepsake box, pick 2 to 3 handmade items, and add your message card text—we omit price tags from gift parcels.',
        bn: 'হ্যাঁ! আমাদের “যোগাযোগ ও উপহার” পাতায় গিয়ে গিফট বক্স বিল্ডার ব্যবহার করে ২ থেকে ৩টি পণ্য ও শুভেচ্ছা বার্তা যোগ করতে পারেন। উপহারের পার্সেলে কোনো মূল্যের ট্যাগ রাখা হয় না।'
      }
    },
    {
      q: {
        en: '6. Do you offer diaspora gifting inside Bangladesh?',
        bn: '৬. প্রবাস থেকে বাংলাদেশের ভেতরে প্রিয়জনকে উপহার পাঠানো যাবে কি?'
      },
      a: {
        en: 'Many of our customers live abroad and order gifts for family in Dhaka, Sylhet, or Chittagong. We also pack our Diaspora Gift Set in lightweight travel-ready packaging for carrying abroad.',
        bn: 'প্রবাসী বাংলাদেশিরা সহজেই ঢাকা, সিলেট বা চট্টগ্রামে থাকা পরিবারের জন্য উপহার অর্ডার করতে পারেন। এছাড়া বিদেশে নিয়ে যাওয়ার সুবিধার্থে আমাদের প্রবাসী উপহার সেটটি হালকা ও মজবুত বক্সে প্যাক করা হয়।'
      }
    },
    {
      q: {
        en: '7. What is your cancellation and 7-day return policy?',
        bn: '৭. অর্ডার বাতিল এবং ৭ দিনের রিটার্ন নীতিমালা কী?'
      },
      a: {
        en: 'Orders can be cancelled free of charge before dispatch. After delivery, unworn and unwashed pieces with their original signed craft card attached can be exchanged or returned within 7 days.',
        bn: 'ডিসপ্যাচের আগে যেকোনো অর্ডার বিনামূল্যে বাতিল করা যায়। ডেলিভারির পর অব্যবহৃত ও না-ধোয়া পণ্য মূল কারুশিল্প কার্ডসহ ৭ দিনের মধ্যে রিটার্ন বা এক্সচেঞ্জ করা যাবে।'
      }
    },
    {
      q: {
        en: '8. How can I contact the Suto Ghor team?',
        bn: '৮. সুতো ঘর টিমের সাথে কীভাবে যোগাযোগ করব?'
      },
      a: {
        en: 'You can reach our craft desk via the Contact & Gifting page form, the floating chat button at the bottom right, or email hello@sutoghor.vercel.app.',
        bn: 'আমাদের “যোগাযোগ ও উপহার” পাতার ফর্ম, নিচের ডানদিকের চ্যাট বাটন অথবা hello@sutoghor.vercel.app ঠিকানায় যোগাযোগ করতে পারেন।'
      }
    }
  ];

  return (
    <div className="animate-page-fade pb-16">
      <PageMeta
        title={
          lang === 'en'
            ? 'Delivery, Returns, Fabric Care & FAQ'
            : 'ডেলিভারি, রিটার্ন নীতিমালা, কাপড়ের যত্ন ও প্রশ্নোত্তর'
        }
      />

      <section className="bg-bg-alt border-b border-line py-10 lg:py-14">
        <div className="max-w-content mx-auto px-4 md:px-6 max-w-3xl space-y-3">
          <span className="inline-block px-3 py-1 rounded-pill bg-primary/10 text-primary text-xs font-semibold">
            {lang === 'en' ? 'Clear & Honest Policies' : 'সহজ ও স্বচ্ছ নীতিমালা'}
          </span>
          <h1 className="heading-1">
            {lang === 'en'
              ? 'Delivery, returns, care & FAQ'
              : 'ডেলিভারি, রিটার্ন, যত্ন ও প্রশ্নোত্তর'}
          </h1>
          <p className="text-muted text-base sm:text-lg">
            {lang === 'en'
              ? 'Everything you need to know about how we pack, deliver, and care for handmade Bangladeshi textiles.'
              : 'হাতে তৈরি কাপড় ও কারুশিল্পের প্যাকিং, ডেলিভারি, রিটার্ন এবং যত্নের সম্পূর্ণ নির্দেশিকা।'}
          </p>
        </div>
      </section>

      <section className="py-10 max-w-content mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="p-6 sm:p-8 rounded-card bg-bg-alt/65 border border-line space-y-4">
            <div className="w-12 h-12 rounded-full bg-primary text-highlight flex items-center justify-center">
              <Truck className="w-6 h-6" strokeWidth={1.5} />
            </div>
            <h2 className="heading-3">
              {lang === 'en'
                ? 'Delivery Areas, Times & Charges'
                : 'ডেলিভারি এলাকা, সময় ও চার্জ'}
            </h2>
            <ul className="space-y-2.5 text-sm text-ink">
              <li className="flex justify-between pb-2 border-b border-line">
                <span>
                  {lang === 'en'
                    ? 'Inside Dhaka Metro (2 to 3 days)'
                    : 'ঢাকা মহানগর (২ থেকে ৩ কার্যদিবস)'}
                </span>
                <span className="font-bold text-primary">
                  {lang === 'en' ? '৳80' : '৳৮০'}
                </span>
              </li>
              <li className="flex justify-between pb-2 border-b border-line">
                <span>
                  {lang === 'en'
                    ? 'All Other Districts (3 to 5 days)'
                    : 'ঢাকার বাইরে অন্যান্য জেলা (৩ থেকে ৫ কার্যদিবস)'}
                </span>
                <span className="font-bold text-primary">
                  {lang === 'en' ? '৳120' : '৳১২০'}
                </span>
              </li>
              <li className="flex justify-between text-secondary font-semibold">
                <span>
                  {lang === 'en'
                    ? 'Orders over ৳3,000 (Nationwide)'
                    : '৩,০০০ টাকার উপরে অর্ডার (সারা দেশে)'}
                </span>
                <span>{lang === 'en' ? 'FREE' : 'বিনামূল্যে'}</span>
              </li>
            </ul>
            <p className="text-xs text-muted leading-relaxed">
              {lang === 'en'
                ? 'Every piece is wrapped in reusable unbleached cotton muslin with a signed craft card inside.'
                : 'প্রতিটি পণ্য স্বাক্ষরিত কারুশিল্প কার্ডসহ পুনর্ব্যবহারযোগ্য অব্লিচড সুতি কাপড়ে প্যাক করা হয়।'}
            </p>
            <button
              type="button"
              onClick={() => setIsTrackOrderOpen(true)}
              className="text-xs font-semibold text-primary hover:text-accent underline"
            >
              {t.footer.trackOrder} →
            </button>
          </div>

          <div className="p-6 sm:p-8 rounded-card bg-bg-alt/65 border border-line space-y-4">
            <div className="w-12 h-12 rounded-full bg-secondary text-white flex items-center justify-center">
              <RotateCcw className="w-6 h-6" strokeWidth={1.5} />
            </div>
            <h2 className="heading-3">
              {lang === 'en'
                ? '7-Day Easy Return & Exchange Policy'
                : '৭ দিনের সহজ রিটার্ন ও এক্সচেঞ্জ নীতিমালা'}
            </h2>
            <p className="text-sm text-ink leading-relaxed">
              {lang === 'en'
                ? 'We want you to love the piece you wear. If the drape, color, or size is not quite right, you can request a return or exchange within 7 days of receiving your parcel.'
                : 'আমরা চাই আপনার কেনা প্রতিটি পণ্য আপনার প্রিয় হয়ে উঠুক। যদি মাপ বা রঙ আপনার মনমতো না হয়, তবে পার্সেল পাওয়ার ৭ দিনের মধ্যে রিটার্ন বা এক্সচেঞ্জ করতে পারবেন।'}
            </p>
            <ul className="space-y-2 text-xs text-muted">
              <li>
                ✓{' '}
                {lang === 'en'
                  ? 'Items must be unworn, unwashed, and folded in their cotton wrap with the signed craft card intact.'
                  : 'পণ্যটি অবশ্যই অব্যবহৃত, না-ধোয়া এবং স্বাক্ষরিত কারুশিল্প কার্ডসহ মূল সুতি মোড়কে থাকতে হবে।'}
              </li>
              <li>
                ✓{' '}
                {lang === 'en'
                  ? 'Artisan groups never lose their earnings when a customer exchanges a piece—our studio covers return handling.'
                  : 'গ্রাহক কোনো পণ্য রিটার্ন বা এক্সচেঞ্জ করলেও কারিগর গোষ্ঠীর পারিশ্রমিক কখনোই কাটা হয় না।'}
              </li>
            </ul>
          </div>
        </div>
      </section>

      <PatternDivider variant="running-stitch" />

      <section id="care" className="scroll-mt-24 py-10 bg-bg-alt/40">
        <div className="max-w-content mx-auto px-4 md:px-6 space-y-7">
          <div className="max-w-2xl space-y-2">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-widest text-accent">
              <Sparkles className="w-3.5 h-3.5" />
              <span>{lang === 'en' ? 'Craft Care Guide' : 'কারুশিল্পের যত্ন নির্দেশিকা'}</span>
            </span>
            <h2 className="heading-2">
              {lang === 'en'
                ? 'How to care for kantha, handloom & crafts'
                : 'কাঁথা, তাঁতের কাপড় ও কারুশিল্পের যত্ন'}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {[
              {
                title:
                  lang === 'en'
                    ? 'Kantha & Handloom Cotton'
                    : 'নকশিকাঁথা ও তাঁতের সুতি',
                points:
                  lang === 'en'
                    ? [
                      'Hand wash gently in cold water using a mild liquid soap.',
                      'Do not wring or scrub across running-stitch embroidery.',
                      'Dry in shade; natural indigo and madder dyes stay rich away from harsh midday sun.',
                      'Press on the reverse side with a warm iron.'
                    ]
                    : [
                      'মৃদু তরল সাবান দিয়ে ঠান্ডা পানিতে আলতোভাবে হাতে ধুয়ে নিন।',
                      'কাঁথা ফোঁড়ের ওপর জোরে ঘষবেন না বা মুচড়ে পানি ঝরাবেন না।',
                      'প্রাকৃতিক রঙ অটুট রাখতে কড়া রোদ এড়িয়ে ছায়ায় শুকান।',
                      'উল্টো পিঠে হালকা গরম ইস্ত্রি ব্যবহার করুন।'
                    ]
              },
              {
                title:
                  lang === 'en'
                    ? 'Rajshahi Mulberry Silk'
                    : 'রাজশাহী মালবেরি সিল্ক',
                points:
                  lang === 'en'
                    ? [
                      'Dry clean recommended to protect the natural silk sheen.',
                      'Air out in indirect breeze after wearing before folding.',
                      'Store wrapped in unbleached cotton muslin—never in airtight plastic bags.',
                      'Refold along different crease lines every few months.'
                    ]
                    : [
                      'রেশমের প্রাকৃতিক উজ্জ্বলতা ধরে রাখতে ড্রাই ক্লিন করুন।',
                      'পরার পর ভাঁজ করার আগে ছায়াযুক্ত বাতাসে কিছুক্ষণ মেলে রাখুন।',
                      'প্লাস্টিকের ব্যাগে না রেখে সুতি মসলিন কাপড়ে মুড়িয়ে রাখুন।',
                      'কয়েক মাস পর পর ভাঁজ পরিবর্তন করে রাখলে কাপড় দীর্ঘদিন ভালো থাকে।'
                    ]
              },
              {
                title:
                  lang === 'en'
                    ? 'Shital Pati Cane & Terracotta'
                    : 'শীতল পাটি ও টেরাকোটা গয়না',
                points:
                  lang === 'en'
                    ? [
                      'Wipe shital pati coasters with a lightly damp cloth and air dry completely.',
                      'Keep kiln-fired terracotta jewelry away from direct perfume sprays and water.',
                      'Brush terracotta beads gently with a dry soft cloth and store in their cotton pouch.'
                    ]
                    : [
                      'শীতল পাটির কোস্টার হালকা ভেজা কাপড় দিয়ে মুছে বাতাসে শুকিয়ে নিন।',
                      'পোড়ামাটির গয়না পানি ও সরাসরি পারফিউম স্প্রে থেকে দূরে রাখুন।',
                      'ব্যবহারের পর শুকনো নরম কাপড়ে মুছে সুতির পাউচে সংরক্ষণ করুন।'
                    ]
              }
            ].map((card) => (
              <div
                key={card.title}
                className="p-6 rounded-card bg-bg border border-line shadow-warm space-y-3"
              >
                <h3 className="font-display text-lg font-semibold text-primary">
                  {card.title}
                </h3>
                <ul className="space-y-2 text-xs text-muted leading-relaxed">
                  {card.points.map((pt) => (
                    <li key={pt}>• {pt}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="faq" className="scroll-mt-24 py-10 max-w-content mx-auto px-4 md:px-6">
        <div className="max-w-3xl mx-auto space-y-6">
          <div className="text-center space-y-2">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-widest text-accent">
              <HelpCircle className="w-4 h-4" />
              <span>FAQ</span>
            </span>
            <h2 className="heading-2">
              {lang === 'en'
                ? 'Frequently Asked Questions'
                : 'সচরাচর জিজ্ঞাসিত প্রশ্নোত্তর'}
            </h2>
          </div>

          <div className="space-y-3">
            {faqList.map((item, idx) => {
              const isOpen = openFaqIdx === idx;
              return (
                <div
                  key={item.q.en}
                  className="rounded-card border border-line bg-bg-alt/55 overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() =>
                      setOpenFaqIdx((prev) => (prev === idx ? -1 : idx))
                    }
                    aria-expanded={isOpen}
                    className="w-full min-h-[52px] px-5 py-4 text-left flex items-center justify-between gap-4 font-display text-base font-semibold text-primary hover:bg-bg-alt transition"
                  >
                    <span>{item.q[lang]}</span>
                    <ChevronDown
                      className={`w-5 h-5 text-accent shrink-0 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''
                        }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-5 pt-1 text-sm text-ink/90 leading-relaxed border-t border-line/60 bg-bg">
                      {item.a[lang]}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <div className="p-6 rounded-card bg-bg-alt border border-line flex flex-col sm:flex-row items-center justify-between gap-4">
            <div>
              <h3 className="font-display text-lg font-semibold text-primary">
                {lang === 'en'
                  ? 'Still have a question or custom gift request?'
                  : 'আরও কোনো প্রশ্ন বা কাস্টম উপহারের অনুরোধ আছে?'}
              </h3>
              <p className="text-xs text-muted">
                {lang === 'en'
                  ? 'Send us a message or build a custom gift box on our Contact & Gifting page.'
                  : 'আমাদের যোগাযোগ ও উপহার পাতায় গিয়ে বার্তা পাঠান বা গিফট বক্স সাজান।'}
              </p>
            </div>
            <Link to="/contact-gifting" className="btn-primary w-full sm:w-auto text-xs shrink-0">
              <span>{t.nav.contactGifting}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
