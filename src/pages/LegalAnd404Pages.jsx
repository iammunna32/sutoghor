import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { EmptyStateIllustration } from '../components/Illustrations';
import { PageMeta } from '../components/PageMeta';

export function LegalPage() {
  const { lang, t } = useStore();

  return (
    <div className="animate-page-fade py-10 lg:py-16 max-w-3xl mx-auto px-4 md:px-6 space-y-6">
      <PageMeta
        title={
          lang === 'en'
            ? 'Privacy Policy & Terms of Use'
            : 'গোপনীয়তা নীতি ও ব্যবহারের শর্তাবলি'
        }
      />

      <div className="p-6 sm:p-8 rounded-card bg-bg-alt border border-line space-y-4">
        <h1 className="heading-2">
          {lang === 'en'
            ? 'Privacy Policy & Terms of Use'
            : 'গোপনীয়তা নীতি ও ব্যবহারের শর্তাবলি'}
        </h1>

        <p className="text-sm text-ink leading-relaxed">
          {lang === 'en'
            ? 'Suto Ghor respects your privacy. Your language preference, shopping bag, wishlist, and recently viewed items are saved locally in your browser so your browsing session remains smooth across visits.'
            : 'সুতো ঘর আপনার ব্যক্তিগত তথ্যের গোপনীয়তাকে সম্মান করে। আপনার ভাষা নির্বাচন, শপিং ব্যাগ, পছন্দের তালিকা এবং সম্প্রতি দেখা পণ্যগুলো আপনার ব্রাউজারে সংরক্ষিত থাকে।'}
        </p>

        <h2 id="terms" className="heading-3 pt-3">
          {lang === 'en'
            ? 'Handmade Craft Terms'
            : 'হস্তশিল্প ও পণ্য সংক্রান্ত শর্তাবলি'}
        </h2>
        <p className="text-sm text-muted leading-relaxed">
          {lang === 'en'
            ? 'All textiles and crafts are handmade by artisan groups across Bangladesh. Subtle differences in weave tension, motif alignment, and natural dye tone are natural characteristics of authentic handloom and kantha work.'
            : 'আমাদের সকল বস্ত্র ও কারুশিল্প বাংলাদেশের আঞ্চলিক কারিগর গোষ্ঠীর হাতে তৈরি। সুতার টান, নকশার ফোঁড় বা প্রাকৃতিক রঙের সূক্ষ্ম পার্থক্য খাঁটি হস্তশিল্পের স্বাভাবিক বৈশিষ্ট্য।'}
        </p>

        <div className="pt-3">
          <Link to="/shop" className="btn-primary text-sm">
            <span>{t.common.shopTheCollection}</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}

export function NotFoundPage() {
  const { lang, t } = useStore();

  return (
    <div className="animate-page-fade py-14 lg:py-20 max-w-xl mx-auto px-4 text-center space-y-5">
      <PageMeta title="404 — Page Not Found" />
      <EmptyStateIllustration className="w-32 h-32 mx-auto" />
      <span className="inline-block px-3 py-1 rounded-pill bg-bg-alt border border-line text-xs font-semibold text-accent">
        404 · {lang === 'en' ? 'Loose Thread' : 'হারানো সুতা'}
      </span>
      <h1 className="heading-2">
        {lang === 'en'
          ? 'This thread slipped off the loom.'
          : 'এই পাতাটি তাঁত থেকে খুঁজে পাওয়া যায়নি।'}
      </h1>
      <p className="text-sm text-muted">
        {lang === 'en'
          ? 'The page you are looking for may have moved. Explore our handmade sarees, kantha stoles, or craft regions below.'
          : 'আপনি যে পাতাটি খুঁজছেন তা হয়তো স্থানান্তরিত হয়েছে। আমাদের হাতে বোনা শাড়ি, কাঁথা স্টোল অথবা কারুশিল্প অঞ্চলগুলো দেখুন।'}
      </p>
      <div className="flex flex-col sm:flex-row justify-center gap-3 pt-2">
        <Link to="/shop" className="btn-primary w-full sm:w-auto">
          <span>{t.common.shopTheCollection}</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
        <Link to="/" className="btn-secondary w-full sm:w-auto">
          <span>{lang === 'en' ? 'Back to Home' : 'হোমপেজে ফিরুন'}</span>
        </Link>
      </div>
    </div>
  );
}
