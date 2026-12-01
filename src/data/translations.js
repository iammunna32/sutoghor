/**
 * Single centralized translations dictionary for Bangla ('bn', default) and English ('en').
 * All demo/disclaimer text removed per Change 2 (except the single quiet "Sample reviews"
 * label under Customer voices). All maker references replaced with craft origins per Change 4.
 */

const EN_TO_BN_DIGITS = {
  '0': '০',
  '1': '১',
  '2': '২',
  '3': '৩',
  '4': '৪',
  '5': '৫',
  '6': '৬',
  '7': '৭',
  '8': '৮',
  '9': '৯'
};

export function toBanglaDigits(value) {
  return String(value).replace(/[0-9]/g, (d) => EN_TO_BN_DIGITS[d] || d);
}

export function formatNumber(num, lang = 'bn') {
  const formatted = Number(num).toLocaleString('en-IN');
  return lang === 'bn' ? toBanglaDigits(formatted) : formatted;
}

export function formatPrice(amount, lang = 'bn') {
  return `৳${formatNumber(amount, lang)}`;
}

export const BADGE_LABELS = {
  'Handwoven': { en: 'Handwoven', bn: 'তাঁতে বোনা' },
  'Hand-stitched': { en: 'Hand-stitched', bn: 'হাতে ফোঁড় তোলা' },
  'Limited drop': { en: 'Limited drop', bn: 'সীমিত সংগ্রহ' },
  'Community-made': { en: 'Community-made', bn: 'কারিগর সমবায়' },
  'Handmade': { en: 'Handmade', bn: 'হাতে তৈরি' },
  'Gift-ready': { en: 'Gift-ready', bn: 'উপহারের জন্য প্রস্তুত' }
};

export const CATEGORY_LABELS = {
  'All': { en: 'All', bn: 'সবগুলো' },
  'Sarees': { en: 'Sarees', bn: 'শাড়ি' },
  'Kantha': { en: 'Kantha', bn: 'কাঁথা' },
  'Community weaves': { en: 'Community weaves', bn: 'ঐতিহ্যবাহী বুনন' },
  'Accessories': { en: 'Accessories', bn: 'অ্যাক্সেসরিজ' },
  'Gift sets': { en: 'Gift sets', bn: 'উপহার সেট' }
};

export const SECTION_HEADINGS = {
  intro: {
    bn: 'সুতো ঘর কী?',
    en: 'What is Suto Ghor?'
  },
  shopByCategory: {
    bn: 'বিভাগ অনুযায়ী কিনুন',
    en: 'Shop by category'
  },
  ourTopPicks: {
    bn: 'আমাদের সেরা পছন্দ',
    en: 'Our top picks'
  },
  festivalEdit: {
    bn: 'দ্য ফেস্টিভ্যাল এডিট',
    en: 'The Festival Edit'
  },
  whereCraftsComeFrom: {
    bn: 'আমাদের কারুশিল্পের ঠিকানা',
    en: 'Crafted across Bangladesh'
  },
  howItIsMade: {
    bn: 'কীভাবে তৈরি হয়',
    en: 'How your piece is made'
  },
  customerVoices: {
    bn: 'ক্রেতাদের কথা',
    en: 'Customer voices'
  },
  styledByYou: {
    bn: 'আপনার সাজে সুতো ঘর',
    en: 'Styled by you'
  },
  joinLaunchList: {
    bn: 'লঞ্চ তালিকায় যোগ দিন',
    en: 'Join the launch list'
  }
};

export const TRANSLATIONS = {
  bn: {
    brandName: 'সুতো ঘর',
    brandNameEn: 'Suto Ghor',
    brandTagline: 'হাতে বোনা, গল্পে গাঁথা',
    brandTaglineEn: 'Woven by hand. Worn with a story.',
    oneLinePitch:
      'বাংলাদেশের ঐতিহ্যবাহী তাঁত, নকশিকাঁথা ও আঞ্চলিক কারুশিল্প—প্রতিদিনের জীবনের জন্য নতুন রূপে।',
    announcements: [
      '৩,০০০ টাকার উপরে বিনামূল্যে ডেলিভারি',
      'প্রতিটি পণ্য হাতে তৈরি এবং কারুশিল্পের স্বাক্ষরিত কার্ডসহ'
    ],
    nav: {
      shop: 'সংগ্রহ',
      sarees: 'শাড়ি',
      kantha: 'কাঁথা',
      communityWeaves: 'ঐতিহ্যবাহী বুনন',
      accessories: 'অ্যাক্সেসরিজ',
      gifts: 'উপহার',
      crafts: 'আমাদের কারুশিল্প',
      story: 'আমাদের গল্প',
      deliveryFaq: 'ডেলিভারি ও প্রশ্নোত্তর',
      contactGifting: 'যোগাযোগ ও উপহার',
      searchPlaceholder: 'শাড়ি, কাঁথা, অঞ্চল বা কারুশিল্প খুঁজুন...',
      wishlist: 'পছন্দের তালিকা',
      cart: 'শপিং ব্যাগ',
      featuredPiece: 'বিশেষ সংগ্রহ',
      exploreAll: 'সব পণ্য দেখুন',
      allCategoryPrefix: 'সব'
    },
    common: {
      shopTheCollection: 'সংগ্রহ দেখুন',
      exploreOurCrafts: 'আমাদের কারুশিল্প দেখুন',
      addToCart: 'কার্টে যোগ করুন',
      addShort: 'যোগ করুন',
      quickAdd: 'দ্রুত যোগ',
      quickView: 'বিস্তারিত দেখুন',
      saveToWishlist: 'সংরক্ষণ',
      saved: 'সংরক্ষিত',
      hoursToMake: 'ঘণ্টা সময় লেগেছে',
      hoursShort: 'ঘণ্টা',
      viewAllProducts: 'সব পণ্য দেখুন',
      readOurStory: 'আমাদের গল্প পড়ুন',
      exploreAllRegions: 'সব অঞ্চল দেখুন',
      buildAGiftBox: 'গিফট বক্স সাজান',
      shopTheDrop: 'সীমিত সংগ্রহ দেখুন',
      sampleReviewsQuiet: 'নমুনা রিভিউ',
      close: 'বন্ধ করুন',
      clearFilters: 'সব ফিল্টার মুছুন',
      loadMore: 'আরও পণ্য দেখুন',
      showing: 'দেখানো হচ্ছে',
      of: 'টির মধ্যে',
      pieces: 'টি পণ্য',
      backToTop: 'উপরে যান',
      continueShopping: 'কেনাকাটা চালিয়ে যান',
      home: 'হোম',
      payWith: 'পেমেন্ট করুন',
      craftOrigin: 'কারুশিল্পের উৎস',
      craftRegion: 'কারুশিল্পের অঞ্চল',
      allRegions: 'সব অঞ্চল'
    },
    home: {
      eyebrow: 'বাংলাদেশে হাতে তৈরি · Handmade in Bangladesh',
      heroTitleBn: 'হাতে বোনা, গল্পে গাঁথা',
      heroTitleEn: 'Woven by hand. Worn with a story.',
      heroSubhead:
        'টাঙ্গাইল, যশোর, রাজশাহী, সিলেট, ধামরাই ও পাহাড়ি অঞ্চলের ঐতিহ্যবাহী শাড়ি, কাঁথা ও অনুষঙ্গ—প্রতিদিনের ব্যবহারের জন্য।',
      floatingTag1: 'তাঁতে বোনা ও হাতে ফোঁড় তোলা',
      floatingTag2: 'আঞ্চলিক কারুশিল্পের স্বীকৃতি',
      trust1Title: 'হাতে তৈরি ও স্বাক্ষরিত',
      trust1Desc: 'প্রতিটি পার্সেলে অঞ্চল ও কাজের সময় লেখা স্বাক্ষরিত কারুশিল্প কার্ড।',
      trust2Title: 'কারিগরদের ন্যায্য মজুরি',
      trust2Desc: 'কারিগর গোষ্ঠীর সাথে সরাসরি আলোচনায় নির্ধারিত স্বচ্ছ মজুরি।',
      trust3Title: '৳৩,০০০+ বিনামূল্যে ডেলিভারি',
      trust3Desc: 'পুনর্ব্যবহারযোগ্য সুতি থলেতে যত্নে প্যাক করে সারা দেশে ডেলিভারি।',
      trust4Title: '৭ দিনে সহজ রিটার্ন',
      trust4Desc: 'পণ্য পছন্দ না হলে সহজ এক্সচেঞ্জ বা রিফান্ড সুবিধা।',
      introP1:
        'সুতো মানে সুতা, আর ঘর মানে আপন নিবাস। সুতো ঘর হলো হাতে বোনা সুতার আর তার গল্পের ঘর। শুধু উৎসবে নয়, প্রতিদিনের ক্লাস কিংবা অফিসের পথেও যেন বাংলাদেশের জীবন্ত কারুশিল্প আমাদের সঙ্গী হয়—সেই ভাবনা থেকেই সুতো ঘরের শুরু।',
      introP2:
        'টাঙ্গাইল, যশোর, রাজশাহী, সিলেট, ধামরাই ও পার্বত্য অঞ্চলের তাঁত ও উঠান-কর্মশালার সাথে আমরা সরাসরি কাজ করি। প্রতিটি পণ্যে লেখা থাকে এর উৎপত্তিস্থল, কৌশল ও তৈরির সময়।',
      counter1Label: 'কারুশিল্প অঞ্চল',
      counter2Label: 'ঐতিহ্যবাহী বুনন ও ফোঁড়',
      counter3Label: 'হাতে তৈরি ও যাচাইকৃত',
      shopByCategorySub: 'প্রতিদিনের ব্যবহার, কর্মক্ষেত্র ও প্রিয়জনকে উপহার দেওয়ার জন্য ঐতিহ্যবাহী কারুশিল্প।',
      archGalleryDesc: 'প্রতিদিনের ব্যবহারের জন্য বাংলাদেশের পাঁচটি জীবন্ত কারুশিল্পের সংগ্রহ।',
      itemsLabel: 'টি পণ্য',
      ourTopPicksSub: 'আরাম, নিখুঁত ফোঁড় এবং প্রতিদিনের টেকসই ব্যবহারের জন্য বাছাইকৃত সংগ্রহ।',
      carouselPrev: 'আগের পণ্য',
      carouselNext: 'পরের পণ্য',
      shopThisPiece: 'এই পণ্যটি দেখুন',
      shopTheLook: 'লুকটি কিনুন',
      viewPiece: 'পণ্যটি দেখুন',
      seeHowItsMade: 'কীভাবে তৈরি হয় দেখুন',
      quickAnswersTitle: 'দ্রুত উত্তর',
      quickAnswersEyebrow: 'Quick answers',
      seeAllQuestions: 'সব প্রশ্ন দেখুন',
      quickFaqs: [
        {
          q: 'হাতে তৈরি পণ্যের রঙ বা মাপে কি কিছুটা ভিন্নতা থাকতে পারে?',
          a: 'হ্যাঁ, প্রতিটি পণ্য হস্তচালিত তাঁত ও হাতের ফোঁড়ে তৈরি হওয়ায় সুতার বুনন বা রঙে সামান্য স্বাভাবিক ভিন্নতা থাকতে পারে। এই সূক্ষ্ম বৈচিত্র্যই প্রতিটি পণ্যের আসল হস্তশিল্পের প্রমাণ।'
        },
        {
          q: 'ডেলিভারি পেতে কত দিন সময় লাগে?',
          a: 'ঢাকা ও আশেপাশের এলাকায় ২ থেকে ৩ কর্মদিবস এবং দেশের অন্যান্য জেলায় ৩ থেকে ৫ কর্মদিবসের মধ্যে পার্সেল পৌঁছে যায়। ৩,০০০ টাকার বেশি অর্ডারে ডেলিভারি সম্পূর্ণ বিনামূল্যে।'
        },
        {
          q: 'পণ্য পছন্দ না হলে কি রিটার্ন বা এক্সচেঞ্জ করা যাবে?',
          a: 'পণ্য হাতে পাওয়ার ৭ দিনের মধ্যে অব্যবহৃত ও মূল ট্যাগসহ সহজ রিটার্ন বা এক্সচেঞ্জ করতে পারবেন। আমাদের সহায়তা টিম দ্রুত প্রক্রিয়াটি সম্পন্ন করে।'
        }
      ],
      recentlyViewedTitle: 'সম্প্রতি দেখা পণ্য',
      deliveryChecker: {
        label: 'ডেলিভারি সময় ও চার্জ যাচাই করুন',
        searchPlaceholder: 'জেলা খুঁজুন (যেমন: ঢাকা, যশোর)...',
        daysLabel: 'কর্মদিবস',
        arrivesAround: 'সম্ভাব্য ডেলিভারি',
        chargeLabel: 'ডেলিভারি চার্জ',
        freeLabel: 'বিনামূল্যে ডেলিভারি',
        freeHint: '৳৩,০০০ বা তার বেশি অর্ডারে বিনামূল্যে ডেলিভারি'
      },
      searchOverlay: {
        recentLabel: 'সাম্প্রতিক অনুসন্ধান',
        clearRecent: 'মুছুন',
        popularLabel: 'জনপ্রিয় অনুসন্ধান',
        categoriesLabel: 'বিভাগসমূহ',
        productsLabel: 'প্রস্তাবিত পণ্য',
        noResultsTitle: 'কোনো মিল পাওয়া যায়নি',
        noResultsDesc: 'অন্য শব্দ দিয়ে খুঁজুন অথবা নিচের বিভাগগুলো ঘুরে দেখুন।',
        enterHint: 'সব ফলাফল দেখতে Enter চাপুন'
      },
      // to be proofread
      sizeCare: {
        linkLabel: 'মাপ ও যত্নের নির্দেশিকা',
        sizeTab: 'মাপের তালিকা',
        careTab: 'যত্নের নির্দেশিকা',
        approxNote: 'সব মাপ আনুমানিক। হাতে তৈরি পণ্যে ১–২ ইঞ্চি স্বাভাবিক তারতম্য হতে পারে।',
        sizeRows: [
          { type: 'শাড়ি (ব্লাউজ পিসসহ)', dims: 'দৈর্ঘ্য প্রায় ৫.৫ মিটার (১২ হাত) + ০.৮ মিটার ব্লাউজ পিস, প্রস্থ ৪৬–৪৭ ইঞ্চি' },
          { type: 'কাঁথা ও তাঁতের স্টোল', dims: 'দৈর্ঘ্য প্রায় ৭৬–৮০ ইঞ্চি, প্রস্থ ২২–২৬ ইঞ্চি' },
          { type: 'কুইল্টেড কাঁথা পাউচ', dims: 'প্রায় ৮.৫ × ৫.৫ ইঞ্চি (ফোন, কার্ড ও চাবির জন্য)' },
          { type: 'কাঁথা ল্যাপটপ স্লিভ', dims: '১৩–১৪ ইঞ্চি (১৫ × ১০.৫ ইঞ্চি) ও ১৫–১৬ ইঞ্চি ল্যাপটপের উপযোগী' },
          { type: 'তাঁতের টোট ব্যাগ', dims: 'প্রায় ১৫ × ১৪ ইঞ্চি, হাতলের দৈর্ঘ্য ১০ ইঞ্চি' }
        ],
        careItems: [
          { material: 'হস্তচালিত সুতি (তাঁত)', tip: 'প্রথমবার আলাদাভাবে ঠান্ডা পানিতে মৃদু সাবানে হাত দিয়ে ধুয়ে নিন। কড়া রোদে না শুকিয়ে ছায়ায় শুকান ও মাঝারি তাপে ইস্ত্রি করুন।' },
          { material: 'মালবেরি সিল্ক', tip: 'সম্ভব হলে ড্রাই ক্লিন করুন। বাড়িতে ধুলে ঠান্ডা পানিতে মৃদু শ্যাম্পু ব্যবহার করুন এবং কখনো নিংড়াবেন না।' },
          { material: 'নকশিকাঁথা ফোঁড়', tip: 'ঠান্ডা পানিতে আলতো করে হাতে ধুয়ে নিন। ব্রাশ ব্যবহার করবেন না এবং উল্টো দিক থেকে হালকা তাপে ইস্ত্রি করুন।' },
          { material: 'টেরাকোটা (পোড়ামাটি)', tip: 'পানি ও সুগন্ধি থেকে দূরে রাখুন। নরম শুকনো কাপড়ে মুছে নিরাপদ বাক্সে রাখুন যেন পড়ে না যায়।' },
          { material: 'শীতলপাটি (মুর্তা বেত)', tip: 'সামান্য ভেজা নরম কাপড়ে মুছে বাতাসে শুকিয়ে নিন। ভাঁজ না করে রোল করে বা সমানভাবে সংরক্ষণ করুন।' },
          { material: 'পাট ও বেতের অনুষঙ্গ', tip: 'পানিতে ভেজাবেন না। দাগ লাগলে শুকনো ব্রাশ বা হালকা ভেজা কাপড়ে মুছে ছায়ায় শুকান।' }
        ]
      },
      festivalEyebrow: 'সীমিত সংগ্রহ',
      festivalCountdownPrefix: 'পরবর্তী সংগ্রহ শেষ হতে বাকি',
      festivalNumberLabel: 'নং',
      festivalOfLabel: 'এর মধ্যে',
      festivalDesc:
        '২৪ থেকে ৪০ ঘণ্টা সময় নিয়ে তৈরি সীমিত সংখ্যক কাঁথা শাড়ি, রাজশাহী সিল্ক এবং উৎসবের উপহার বক্স। প্রতিটি পণ্যের সাথে থাকছে সংখ্যায়িত তাঁত ট্যাগ।',
      countdownDays: 'দিন',
      countdownHours: 'ঘণ্টা',
      countdownMins: 'মিনিট',
      countdownSecs: 'সেকেন্ড',
      craftPromises: [
        'কারিগর গোষ্ঠীর হাতে তৈরি',
        'সর্বদা ন্যায্য মজুরি',
        'প্রতিটি পার্সেলে স্বাক্ষরিত কারুশিল্প কার্ড'
      ],
      steps: [
        {
          title: 'সুতা ও বেত প্রস্তুত',
          desc: 'মিহি সুতি, মালবেরি রেশম ও মুর্তা বেত হাতে বাছাই করে চরকা ও নলিতে পেঁচানো হয়।'
        },
        {
          title: 'প্রাকৃতিক রঙ',
          desc: 'নীল, ম্যাডার টেরাকোটা, কাঁচা হলুদ ও পাতা-সবুজ রঙে ছোট পাত্রে সুতা রাঙানো হয়।'
        },
        {
          title: 'তাঁত বুনন',
          desc: 'টাঙ্গাইল, রাজশাহী ও পাহাড়ি অঞ্চলের তাঁতে মাকু চালিয়ে তানা ও পোড়েনের নকশা ফুটিয়ে তোলা হয়।'
        },
        {
          title: 'কাঁথা ফোঁড়',
          desc: 'যশোরের উঠান-কর্মশালায় ধৈর্য ধরে সারিবদ্ধ ফোঁড় তুলে কাপড়ে নরম টেক্সচার তৈরি করা হয়।'
        },
        {
          title: 'স্বাক্ষর ও প্যাকিং',
          desc: 'প্রতিটি পণ্যের সাথে কারুশিল্পের স্বাক্ষরিত কার্ড যুক্ত করে অব্লিচড সুতি কাপড়ে প্যাক করা হয়।'
        }
      ],
      styledSub: 'ক্যাম্পাস, অফিস বা উৎসবে আপনার সুতো ঘরের ছবি শেয়ার করতে ব্যবহার করুন #WornWithAStory।',
      followInstagram: 'ইনস্টাগ্রামে @sutoghor দেখুন',
      launchListSub: 'আমরা প্রতি মাসে সীমিত সংখ্যক নতুন সংগ্রহ প্রকাশ করি। পরবর্তী সংগ্রহের খবর সবার আগে পেতে যুক্ত হোন।',
      nameOptionalPlaceholder: 'আপনার নাম (ঐচ্ছিক)',
      emailPlaceholder: 'you@example.com',
      joinLaunchList: 'লঞ্চ তালিকায় যোগ দিন',
      launchSuccess: 'লঞ্চ তালিকায় যুক্ত হওয়ার জন্য ধন্যবাদ! নতুন সংগ্রহ এলেই আপনাকে জানানো হবে।'
    },
    footer: {
      mission:
        'বাংলাদেশের ঐতিহ্যবাহী তাঁত, নকশিকাঁথা ও আঞ্চলিক কারুশিল্প—প্রতিদিনের আধুনিক ব্যবহারের জন্য।',
      shopHeading: 'সংগ্রহ',
      helpHeading: 'সহায়তা ও নীতিমালা',
      joinHeading: 'যুক্ত হোন',
      deliveryReturns: 'ডেলিভারি ও রিটার্ন নীতিমালা',
      faq: 'সচরাচর জিজ্ঞাসিত প্রশ্ন (FAQ)',
      careGuide: 'কাপড় ও কারুশিল্পের যত্ন',
      contact: 'যোগাযোগ ও কাস্টম উপহার',
      trackOrder: 'অর্ডার ট্র্যাক করুন',
      copyright: '© ২০২৬ সুতো ঘর (Suto Ghor)। সর্বস্বত্ব সংরক্ষিত।',
      privacy: 'গোপনীয়তা নীতি',
      terms: 'ব্যবহারের শর্তাবলি'
    },
    story: {
      metaTitle: 'আমাদের গল্প — সুতো ঘর',
      heroEyebrow: 'Our Story · আমাদের গল্প',
      heroTitleBn: 'সুতো আর গল্পের ঘর',
      heroTitleEn: 'A home for thread and story',
      heroSubhead:
        'বাংলাদেশের জীবন্ত তাঁত, নকশিকাঁথা ও আঞ্চলিক কারুশিল্পকে প্রতিদিনের আধুনিক পোশাক ও ব্যবহারে ফিরিয়ে আনার এক সৎ প্রচেষ্টা।',
      whatIsEyebrow: 'What does Suto Ghor mean?',
      whatIsTitle: 'সুতো ঘর মানে কী?',
      whatIsP1:
        'সুতো মানে সুতা, আর ঘর মানে আপন নিবাস। সুতো ঘর হলো হাতে বোনা সুতার আর তার গল্পের ঘর।',
      whatIsP2:
        'আমাদের বিশ্বাস, ঐতিহ্যবাহী কারুশিল্প শুধু আলমারির তাকে বা উৎসবের দিনে আটকে থাকার জন্য নয়। অফিস, ক্যাম্পাস কিংবা প্রতিদিনের পথচলায় বাংলাদেশের আঞ্চলিক কারুশিল্পকে সঙ্গী করতেই সুতো ঘরের পথচলা।',
      weaveHint: 'সুতার রেখার ওপর কার্সর রাখুন বা ট্যাপ করুন',
      weaveCaption: 'প্রতিটি হাতে বোনা সুতো যেখানে মিলেমিশে গড়ে তোলে এক আপন গল্পের ঘর।',
      weaveWarpBtn: 'লম্বা সুতো',
      weaveWeftBtn: 'আড়াআড়ি সুতো',
      weaveBothBtn: 'সব সুতো',
      timelineEyebrow: 'Our Journey · আমাদের পথচলা',
      timelineTitle: 'ধাপে ধাপে সুতো ঘরের পরিকল্পনা',
      milestones: [
        {
          step: '০১',
          tag: 'ভাবনার শুরু',
          title: 'একটি সহজ প্রশ্ন থেকে শুরু',
          desc: 'বাংলাদেশের এত সমৃদ্ধ তাঁত ও নকশিকাঁথা থাকা সত্ত্বেও প্রতিদিনের আরামদায়ক পোশাকে তার ব্যবহার কেন এত কম—এই প্রশ্ন থেকেই সুতো ঘরের জন্ম।'
        },
        {
          step: '০২',
          tag: 'কারুশিল্পের সন্ধান',
          title: 'ছয়টি ঐতিহ্যবাহী অঞ্চলের সাথে পরিচিতি',
          desc: 'টাঙ্গাইল, রাজশাহী, যশোর, সিলেট, ধামরাই এবং পার্বত্য অঞ্চলের আঞ্চলিক বুনন, ফোঁড় ও মাটি-বেতের কাজের ধরন নথিভুক্ত করা।'
        },
        {
          step: '০৩',
          tag: 'ব্র্যান্ড গঠন',
          title: 'ন্যায্য মজুরি ও স্বচ্ছ নকশা কাঠামো',
          desc: 'কাজের সময়ের সঠিক হিসাব, প্রাকৃতিক উপাদান নির্বাচন এবং প্রতিটি পার্সেলে স্বাক্ষরিত কারুশিল্প কার্ড যুক্ত করার নীতিমালা তৈরি।'
        },
        {
          step: '০৪',
          tag: 'প্রথম সংগ্রহ',
          title: 'দৈনন্দিন ব্যবহারের ৪৫টি হস্তনির্মিত পণ্য',
          desc: 'হালকা সুতি শাড়ি, কাঁথা স্টোল, ল্যাপটপ স্লিভ, শীতলপাটি অনুষঙ্গ ও গিফট বক্স নিয়ে আমাদের প্রথম সম্পূর্ণ সংগ্রহ সাজানো হয়েছে।'
        },
        {
          step: '০৫',
          tag: 'আগামীর লক্ষ্য',
          title: 'মৌসুমি সীমিত সংগ্রহ ও আরও অঞ্চল',
          desc: 'প্রতি মাসে ছোট ব্যাচে নতুন সংগ্রহ প্রকাশ করা এবং বাংলাদেশের আরও বিলুপ্তপ্রায় আঞ্চলিক কারুশিল্পকে শহরের ক্রেতাদের কাছে পৌঁছে দেওয়া।'
        }
      ],
      valuesEyebrow: 'Our Values · আমাদের মূল্যবোধ',
      valuesTitle: 'প্রতিটি সুতায় গাঁথা তিনটি প্রতিশ্রুতি',
      valuesHint: 'বিস্তারিত পড়তে কার্ডে ট্যাপ বা হোভার করুন',
      values: [
        {
          key: 'honest',
          title: 'সততার সাথে নির্মাণ',
          enTitle: 'Honest making',
          short: 'প্রাকৃতিক সুতি, রেশম, বেত ও নদীর মাটি—কোনো গোপন ফ্যাক্টরি নয়।',
          promise:
            'প্রতিটি পণ্যে অঞ্চলের নাম, উপাদান, বুনন কৌশল এবং তৈরিতে লাগা প্রকৃত সময় স্পষ্টভাবে উল্লেখ থাকে।'
        },
        {
          key: 'fairpay',
          title: 'ন্যায্য মজুরি',
          enTitle: 'Fair pay',
          short: 'তাঁত সাজানোর আগেই কারিগর গোষ্ঠীর সাথে সরাসরি মজুরি নির্ধারণ।',
          promise:
            'পণ্যের মূল্যের ৪৫% সরাসরি কারিগর গোষ্ঠীর হাতে পৌঁছায় এবং প্রতিটি পণ্যের পাতায় স্বচ্ছ ব্যয়-বিভাজন দেখানো হয়।'
        },
        {
          key: 'everyday',
          title: 'প্রতিদিনের ঐতিহ্য',
          enTitle: 'Everyday heritage',
          short: 'শুধু উৎসবের আলমারিতে নয়, প্রতিদিন ব্যবহারের উপযোগী নকশা।',
          promise:
            'হালকা শাড়ি, কাঁথা স্টোল, টোট ব্যাগ ও ল্যাপটপ স্লিভের মাধ্যমে ঐতিহ্যকে প্রতিদিনের সঙ্গী করে তোলা।'
        }
      ],
      promiseEyebrow: 'Our Promise To You',
      promiseTitle: 'ক্রেতাদের প্রতি আমাদের চারটি অঙ্গীকার',
      promises: [
        {
          title: 'হাতে তৈরি ও যাচাইকৃত',
          desc: 'পাওয়ার-লুম বা মেশিন প্রিন্ট নয়—প্রতিটি পণ্য হস্তচালিত তাঁত ও হাতের কাজের।'
        },
        {
          title: 'স্বাক্ষরিত কারুশিল্প কার্ড',
          desc: 'প্রতিটি পার্সেলে অঞ্চল, ঐতিহ্যবাহী কৌশল এবং কাজের ঘণ্টা লেখা কার্ড থাকে।'
        },
        {
          title: 'স্বচ্ছ ও ন্যায্য মজুরি',
          desc: 'মধ্যস্বত্বভোগী ছাড়া সরাসরি কারিগর সমবায় ও কর্মশালার সাথে ন্যায্য লেনদেন।'
        },
        {
          title: '৭ দিনে সহজ রিটার্ন',
          desc: 'রঙ, মাপ বা মান নিয়ে কোনো অসন্তুষ্টি থাকলে সহজ এক্সচেঞ্জ বা রিফান্ড সুবিধা।'
        }
      ],
      quoteText:
        '“কাপড় কেবল গায়ে জড়ানোর বস্তু নয়—প্রতিটি হাতে বোনা সুতোয় জড়িয়ে থাকে একটি অঞ্চলের জলবায়ু, মানুষের ধৈর্য আর প্রজন্মের পর প্রজন্মের দক্ষতা।”',
      quoteAttribution: '— সুতো ঘর (Suto Ghor) দর্শন',
      diffEyebrow: 'What Makes Us Different',
      diffTitle: 'সাধারণ ফ্যাশন দোকান বনাম সুতো ঘর',
      diffTypicalLabel: 'সাধারণ ফ্যাশন দোকান',
      diffBrandLabel: 'সুতো ঘর (Suto Ghor)',
      diffRows: [
        {
          topic: 'উৎপত্তিস্থল',
          typical: 'পণ্যটি কোথায় বা কোন অঞ্চলের কৌশলে তৈরি, তার কোনো উল্লেখ থাকে না।',
          sutoghor: 'প্রতিটি পণ্যে বাংলাদেশের নির্দিষ্ট অঞ্চল, ঐতিহ্যবাহী কৌশল ও স্বাক্ষরিত কার্ড যুক্ত থাকে।'
        },
        {
          topic: 'তৈরির প্রক্রিয়া',
          typical: 'দ্রুত উৎপাদনের জন্য পাওয়ার-লুম ও কৃত্রিম সিনথেটিক রঙ ব্যবহার করা হয়।',
          sutoghor: 'হস্তচালিত তাঁত, হাতে ফোঁড় তোলা কাঁথা এবং প্রাকৃতিক সুতি, রেশম, বেত ও মাটির ব্যবহার।'
        },
        {
          topic: 'মজুরি ও স্বচ্ছতা',
          typical: 'একাধিক মধ্যস্বত্বভোগীর কারণে কারিগররা খুব সামান্য মজুরি পান।',
          sutoghor: 'সরাসরি কারিগর গোষ্ঠীর সাথে ন্যায্য মজুরি নির্ধারণ এবং প্রতিটি পাতায় খোলামেলা মূল্য-বিভাজন।'
        },
        {
          topic: 'প্যাকেজিং',
          typical: 'একবার ব্যবহারযোগ্য প্লাস্টিক পলিব্যাগ যা পরিবেশের ক্ষতি করে।',
          sutoghor: 'পুনর্ব্যবহারযোগ্য অব্লিচড সুতি কাপড়ের থলে ও পুনর্ব্যবহারযোগ্য ক্রাফট বাক্স।'
        }
      ],
      statsEyebrow: 'In Numbers · সংখ্যায় সুতো ঘর',
      stats: [
        { value: 6, suffix: '', label: 'ঐতিহ্যবাহী অঞ্চল' },
        { value: 5, suffix: '', label: 'জীবন্ত কারুশিল্প' },
        { value: 45, suffix: '+', label: 'হস্তনির্মিত পণ্য' },
        { value: 100, suffix: '%', label: 'হাতে তৈরি ও যাচাইকৃত' }
      ],
      ctaTitle: 'আপনার পছন্দের গল্পটি খুঁজে নিন',
      ctaSub:
        'টাঙ্গাইলের সুতি শাড়ি থেকে যশোরের কাঁথা স্টোল—প্রতিদিনের জন্য তৈরি আমাদের সংগ্রহ দেখুন।',
      ctaPrimary: 'সংগ্রহ দেখুন',
      ctaSecondary: 'আমাদের কারুশিল্প দেখুন'
    },
    crafts: {
      metaTitle: 'আমাদের কারুশিল্প — বাংলাদেশের ঐতিহ্যবাহী অঞ্চলসমূহ',
      heroEyebrow: 'Crafts across Bangladesh',
      heroTitle: 'আমাদের কারুশিল্প',
      heroSub:
        'বাংলাদেশের ছয়টি ঐতিহ্যবাহী অঞ্চলের তাঁত, ফোঁড়, বেত ও মৃৎশিল্পের সাথে পরিচিত হোন। প্রতিটি নকশা তার নিজের মাটি ও মানুষের গল্প বলে।',
      statRegions: 'কারুশিল্প অঞ্চল',
      statCrafts: 'জীবন্ত কারুশিল্প',
      statHandmade: 'হাতে তৈরি',
      mapEyebrow: 'Interactive Craft Map · মানচিত্রে কারুশিল্প',
      mapTitle: 'অঞ্চল বেছে নিয়ে কারুশিল্প জানুন',
      mapHint: 'মানচিত্রের যেকোনো পিনে ক্লিক করুন বা কার্ড সোয়াইপ করুন',
      whatWeMakeLabel: 'এখানে যা তৈরি হয়',
      hoursLabel: 'তৈরিতে সময়',
      signaturePatternLabel: 'ঐতিহ্যবাহী নকশা',
      craftCardsEyebrow: 'Five Living Crafts · পাঁচটি জীবন্ত কারুশিল্প',
      craftCardsTitle: 'প্রতিটি কারুশিল্প যেভাবে তৈরি হয়',
      craftCardsHint: 'তিন ধাপের প্রক্রিয়া দেখতে কার্ডে ট্যাপ করুন',
      howItsMadeLabel: 'কীভাবে তৈরি হয়',
      flipBackLabel: 'সামনে ফিরুন',
      fiveCrafts: [
        {
          key: 'handloom',
          name: 'তাঁত বুনন (টাঙ্গাইল ও রাজশাহী)',
          region: 'টাঙ্গাইল ও রাজশাহী',
          summary: 'পাইপ ও পিট লুমে মিহি সুতি ও মালবেরি রেশমের আরামদায়ক শাড়ি।',
          steps: [
            'সুতা প্রাকৃতিক রঙে ডুবিয়ে রোদে শুকানো ও নলিতে পেঁচানো।',
            'তাঁতে তানা সাজিয়ে মাকুর সাহায্যে আড়াআড়ি বোনা চালানো।',
            'আঁচল ও পাড়ে হাতের সাহায্যে আলাদা সুতা দিয়ে নকশা তোলা।'
          ]
        },
        {
          key: 'kantha',
          name: 'নকশিকাঁথা ফোঁড়',
          region: 'যশোর',
          summary: 'বহুস্তরীয় নরম সুতি কাপড়ে সারিবদ্ধ রানিং স্টিচের ঐতিহ্যবাহী ফোঁড়।',
          steps: [
            'নরম সুতি কাপড় স্তরে স্তরে সাজিয়ে হালকা পেন্সিলে নকশা আঁকা।',
            'রঙিন সুতা দিয়ে ছোট ছোট সমান্তরাল রানিং ফোঁড় তোলা।',
            'ধার মুড়ে সেলাই করে ধুয়ে নরম ও টেকসই রূপ দেওয়া।'
          ]
        },
        {
          key: 'backstrap',
          name: 'কোমর-তাঁতের বুনন',
          region: 'রাঙ্গামাটি ও বান্দরবান',
          summary: 'কোমর-তাঁতে জ্যামিতিক ডায়মন্ড মোটিফে বোনা ঘন ও টেকসই কাপড়।',
          steps: [
            'তানার এক প্রান্ত খুঁটিতে এবং অন্য প্রান্ত কোমরের বেল্টে বাঁধা।',
            'শরীরের টান নিয়ন্ত্রণ করে প্রতিটি জ্যামিতিক নকশার সুতা গোনা।',
            'কাঠের বাতাসি দিয়ে ঘন করে পিটিয়ে মজবুত কাপড় তৈরি করা।'
          ]
        },
        {
          key: 'cane',
          name: 'মুর্তা বেত ও শীতলপাটি',
          region: 'সিলেট',
          summary: 'মসৃণ শীতল মুর্তা বেতের ফালি দিয়ে বোনা ব্যাগ, টেবিল রানার ও অনুষঙ্গ।',
          steps: [
            'মুর্তা গাছের ডাঁটা সংগ্রহ করে মিহি ফালিতে চেরা ও সিদ্ধ করা।',
            'প্রাকৃতিক উজ্জ্বলতা আনতে রোদে শুকিয়ে মসৃণ করা।',
            'জ্যামিতিক কোণাকুণি বুননে ব্যাগ, ম্যাট ও উপহার বাক্স তৈরি।'
          ]
        },
        {
          key: 'terracotta',
          name: 'টেরাকোটা ও মৃৎশিল্প',
          region: 'ধামরাই',
          summary: 'নদীর এঁটেল মাটি হাতে গড়ে আগুনে পুড়িয়ে তৈরি গয়না ও গৃহসজ্জা।',
          steps: [
            'নদীর মিহি এঁটেল মাটি ছেঁকে ও মেখে নরম তাল তৈরি করা।',
            'হাতে ছাঁচ ও খোদাই করে সূক্ষ্ম লতা-পাতা ও জ্যামিতিক নকশা আঁকা।',
            'ছায়ায় শুকিয়ে ঐতিহ্যবাহী ভাটায় পুড়িয়ে টেরাকোটা রঙ আনা।'
          ]
        }
      ],
      glossaryEyebrow: 'Craft Glossary · কারুশিল্প অভিধান',
      glossaryTitle: 'ঐতিহ্যবাহী শব্দের সহজ পরিচিতি',
      glossaryCategories: [
        { key: 'all', label: 'সবগুলো' },
        { key: 'sarees', label: 'শাড়ি' },
        { key: 'kantha', label: 'কাঁথা' },
        { key: 'weaves', label: 'বুনন' },
        { key: 'accessories', label: 'অ্যাক্সেসরিজ' }
      ],
      // to be proofread
      glossaryItems: [
        {
          term: 'জামদানি (Jamdani)',
          category: 'sarees',
          origin: 'ঢাকা ও নারায়ণগঞ্জ',
          def: 'অতিরিক্ত পোড়েন সুতা হাতে ভাঁজ করে বোনা সূক্ষ্ম মসলিন-ধারার নকশাদার শাড়ি, যা ইউনেস্কো স্বীকৃত ঐতিহ্য।'
        },
        {
          term: 'টাঙ্গাইল শাড়ি (Tangail Saree)',
          category: 'sarees',
          origin: 'টাঙ্গাইল',
          def: 'হস্তচালিত তাঁতে মিহি সুতি বা হাফ-সিল্কে বোনা হালকা ও আরামদায়ক শাড়ি, যার পাড়ে থাকে ঐতিহ্যবাহী ফুলেল নকশা।'
        },
        {
          term: 'নকশিকাঁথা (Nakshi Kantha)',
          category: 'kantha',
          origin: 'যশোর ও রাজশাহী',
          def: 'নরম সুতি কাপড়ের ওপর রঙিন সুতায় ছোট ছোট রানিং ফোঁড় তুলে লতা, ঢেউ ও গ্রামীণ গল্প আঁকার সূচিশিল্প।'
        },
        {
          term: 'শীতলপাটি (Shital Pati)',
          category: 'accessories',
          origin: 'সিলেট',
          def: 'জলাভূমির মুর্তা গাছের মিহি বেত দিয়ে বোনা প্রাকৃতিকভাবে শীতল ও মসৃণ পাটি, যা এখন ব্যাগ ও অনুষঙ্গেও ব্যবহৃত হয়।'
        },
        {
          term: 'কোমর-তাঁত (Backstrap Loom)',
          category: 'weaves',
          origin: 'রাঙ্গামাটি ও বান্দরবান',
          def: 'পার্বত্য অঞ্চলের ঐতিহ্যবাহী বহনযোগ্য তাঁত, যেখানে তাঁতির কোমরের টানের মাধ্যমেই সুতার ঘনত্ব ও জ্যামিতিক নকশা তৈরি হয়।'
        },
        {
          term: 'টেরাকোটা (Terracotta)',
          category: 'accessories',
          origin: 'ধামরাই',
          def: 'নদীর এঁটেল মাটি হাতে গড়ে ভাটায় পুড়িয়ে তৈরি লালচে-বাদামি পোড়ামাটির শিল্পকর্ম, গয়না ও প্রদীপ।'
        }
      ],
      motionEyebrow: 'Technique in Motion · চলমান কৌশল',
      motionTitle: 'সুতা ও ফোঁড়ের ছন্দ দেখুন',
      motionPause: 'বিরতি দিন',
      motionPlay: 'চালান',
      motionKanthaTitle: 'নকশিকাঁথা রানিং ফোঁড়',
      motionKanthaDesc:
        'সুঁচ ও সুতা কাপড়ের ভেতর দিয়ে সমান ছন্দে এগিয়ে গিয়ে নরম ঢেউখেলানো টেক্সচার তৈরি করে।',
      motionLoomTitle: 'তাঁতে মাকু চালানো',
      motionLoomDesc:
        'টানটান তানা সুতার মাঝখান দিয়ে মাকু বাম থেকে ডানে গিয়ে আড়াআড়ি বোনা তৈরি করে।',
      authEyebrow: 'Authenticity Promise · সত্যতার অঙ্গীকার',
      authTitle: 'আমরা কীভাবে প্রতিটি হস্তশিল্প যাচাই করি',
      authSteps: [
        {
          step: '০১',
          title: 'উৎস পরিদর্শন',
          desc: 'টাঙ্গাইল, যশোর, রাজশাহী, সিলেট, ধামরাই ও পাহাড়ি কর্মশালায় সরাসরি যোগাযোগ।'
        },
        {
          step: '০২',
          title: 'ছবি ও নথি প্রমাণ',
          desc: 'প্রতিটি ব্যাচের সুতার কাউন্ট, তাঁতের ধরন এবং তৈরির প্রকৃত ঘণ্টা নথিভুক্ত করা।'
        },
        {
          step: '০৩',
          title: 'স্বাক্ষরিত কারুশিল্প কার্ড',
          desc: 'প্রতিটি পার্সেলে অঞ্চল, কৌশল ও কাজের সময় লেখা স্বাক্ষরিত কার্ড সংযুক্ত করা।'
        }
      ],
      spotTitle: 'পার্থক্য নিজেই দেখুন: হাতে বোনা বনাম মেশিনে তৈরি',
      spotSub: 'স্লাইডার টেনে দেখুন হাতে বোনা কাপড়ের স্বাভাবিক ছন্দ এবং যান্ত্রিক বুননের একঘেয়েমির পার্থক্য।',
      spotHandmade: 'হাতে বোনা (তাঁত)',
      spotMachine: 'মেশিনে তৈরি',
      spotHandmadeNote: 'সুতার সূক্ষ্ম তারতম্য, জীবন্ত টেক্সচার ও বাতাস চলাচলের স্বাচ্ছন্দ্য।',
      spotMachineNote: 'যান্ত্রিক সমরূপতা, শক্ত ভাব এবং একই ছাঁচে হাজারো অনুলিপি।',
      respectTitle: 'কারিগর গোষ্ঠীর প্রতি সম্মান ও অংশীদারিত্ব',
      respectDesc:
        'আমরা কোনো করুণার দৃষ্টিতে নয়, বরং দক্ষ পেশাদার অংশীদার হিসেবে বাংলাদেশের আঞ্চলিক কারিগর গোষ্ঠী ও সমবায়ের সাথে কাজ করি। প্রতিটি পণ্যে তাদের অঞ্চল ও ঐতিহ্যের নাম স্পষ্টভাবে লেখা থাকে।',
      relatedEyebrow: 'Shop By Region · অঞ্চলভিত্তিক সংগ্রহ',
      relatedTitle: 'আমাদের অঞ্চলগুলোর নির্বাচিত পণ্য',
      ctaTitle: 'আমাদের গল্প ও সংগ্রহ ঘুরে দেখুন',
      ctaSub: 'হাতে বোনা শাড়ি, কাঁথা স্টোল ও আঞ্চলিক উপহার দেখুন, অথবা জানুন সুতো ঘরের দর্শন।',
      ctaPrimary: 'সংগ্রহ দেখুন',
      ctaSecondary: 'আমাদের গল্প পড়ুন'
    }
  },
  en: {
    brandName: 'সুতো ঘর',
    brandNameEn: 'Suto Ghor',
    brandTagline: 'হাতে বোনা, গল্পে গাঁথা',
    brandTaglineEn: 'Woven by hand. Worn with a story.',
    oneLinePitch:
      'Heritage crafts from Bangladesh’s weaving and kantha regions, redesigned for everyday life.',
    announcements: [
      'Free delivery on orders over ৳3,000',
      'Every piece is handmade and includes a signed craft card'
    ],
    nav: {
      shop: 'Shop',
      sarees: 'Sarees',
      kantha: 'Kantha',
      communityWeaves: 'Community weaves',
      accessories: 'Accessories',
      gifts: 'Gifts',
      crafts: 'Our Crafts',
      story: 'Our Story',
      deliveryFaq: 'Delivery & FAQ',
      contactGifting: 'Contact & Gifting',
      searchPlaceholder: 'Search sarees, kantha, regions, or crafts...',
      wishlist: 'Saved pieces',
      cart: 'Shopping bag',
      featuredPiece: 'Featured craft',
      exploreAll: 'Explore all products',
      allCategoryPrefix: 'All'
    },
    common: {
      shopTheCollection: 'Shop the collection',
      exploreOurCrafts: 'Explore our crafts',
      addToCart: 'Add to cart',
      addShort: 'Add',
      quickAdd: 'Quick add',
      quickView: 'Quick view',
      saveToWishlist: 'Save',
      saved: 'Saved',
      hoursToMake: 'hours to make',
      hoursShort: 'hrs',
      viewAllProducts: 'View all products',
      readOurStory: 'Read our story',
      exploreAllRegions: 'Explore all craft regions',
      buildAGiftBox: 'Build a gift box',
      shopTheDrop: 'Shop the drop',
      sampleReviewsQuiet: 'Sample reviews',
      close: 'Close',
      clearFilters: 'Clear all filters',
      loadMore: 'Load more pieces',
      showing: 'Showing',
      of: 'of',
      pieces: 'pieces',
      backToTop: 'Back to top',
      continueShopping: 'Continue shopping',
      home: 'Home',
      payWith: 'Pay with',
      craftOrigin: 'Craft origin',
      craftRegion: 'Craft region',
      allRegions: 'All regions'
    },
    home: {
      eyebrow: 'Handmade in Bangladesh · বাংলাদেশে হাতে তৈরি',
      heroTitleBn: 'হাতে বোনা, গল্পে গাঁথা',
      heroTitleEn: 'Woven by hand. Worn with a story.',
      heroSubhead:
        'Sarees, kantha, and everyday accessories crafted by artisan groups across Tangail, Jessore, Rajshahi, Sylhet, Dhamrai, and the hill districts.',
      floatingTag1: 'Handwoven & hand-stitched',
      floatingTag2: 'Regional craft card included',
      trust1Title: 'Handmade & verified',
      trust1Desc: 'Every parcel includes a signed craft card noting region and hours.',
      trust2Title: 'Fair pay to artisans',
      trust2Desc: 'Transparent piece-rate pay agreed directly with artisan groups.',
      trust3Title: 'Free delivery over ৳3,000',
      trust3Desc: 'Carefully packed in reusable cotton and delivered nationwide.',
      trust4Title: '7-day easy returns',
      trust4Desc: 'Simple exchanges or refunds if a piece is not right for you.',
      introP1:
        'Suto means thread and ghor means home. Suto Ghor is a home for hand-woven thread and the stories stitched into every piece. We started Suto Ghor so urban wardrobes and workspaces can carry living Bangladeshi craft—not only at weddings, but on a Tuesday morning commute.',
      introP2:
        'We partner directly with weaving collectives, kantha circles, and pottery courtyards across Tangail, Jessore, Rajshahi, Sylhet, Dhamrai, and the hill districts. Every piece carries its craft origin and the exact hours it took.',
      counter1Label: 'Craft regions',
      counter2Label: 'Living traditions',
      counter3Label: 'Handmade & verified',
      shopByCategorySub: 'Traditional techniques adapted for daily wear, work, and thoughtful gifting.',
      archGalleryDesc: 'Five living Bangladeshi craft traditions, woven and stitched for everyday wear.',
      itemsLabel: 'pieces',
      ourTopPicksSub: 'Signature pieces chosen for comfort, craft detail, and everyday durability.',
      carouselPrev: 'Previous item',
      carouselNext: 'Next item',
      shopThisPiece: 'Shop this piece',
      shopTheLook: 'Shop the look',
      viewPiece: 'View piece',
      seeHowItsMade: "See how it's made",
      quickAnswersTitle: 'Quick answers',
      quickAnswersEyebrow: 'Quick answers',
      seeAllQuestions: 'See all questions',
      quickFaqs: [
        {
          q: 'Do handmade pieces vary slightly in color or size?',
          a: 'Yes, because every piece is woven on a handloom or stitched by hand, slight natural variations in tone, weave, or dimensions are normal. These subtle marks are the signature of authentic handcraft.'
        },
        {
          q: 'How long does delivery take?',
          a: 'Orders arrive within 2 to 3 working days in Dhaka and 3 to 5 working days across other districts of Bangladesh. Delivery is free on orders over ৳3,000.'
        },
        {
          q: 'Can I return or exchange a piece if it is not right?',
          a: 'Unused pieces with original tags can be returned or exchanged easily within 7 days of delivery. Reach out to our team and we will arrange a smooth pickup or swap.'
        }
      ],
      recentlyViewedTitle: 'Recently viewed',
      deliveryChecker: {
        label: 'Check delivery',
        searchPlaceholder: 'Search district (e.g. Dhaka, Jessore)...',
        daysLabel: 'working days',
        arrivesAround: 'Arrives around',
        chargeLabel: 'Delivery charge',
        freeLabel: 'Free delivery',
        freeHint: 'Free delivery applies on orders over ৳3,000'
      },
      searchOverlay: {
        recentLabel: 'Recent searches',
        clearRecent: 'Clear',
        popularLabel: 'Popular searches',
        categoriesLabel: 'Categories',
        productsLabel: 'Matching pieces',
        noResultsTitle: 'No matching pieces found',
        noResultsDesc: 'Try a different keyword or browse our craft categories below.',
        enterHint: 'Press Enter to see all results'
      },
      // to be proofread
      sizeCare: {
        linkLabel: 'Size and care guide',
        sizeTab: 'Size guide',
        careTab: 'Care guide',
        approxNote: 'All measurements are approximate. Handmade weaves and kantha pieces may vary slightly by 1–2 inches.',
        sizeRows: [
          { type: 'Saree (with blouse piece)', dims: 'Approx. 5.5 m length + 0.8 m unstitched blouse piece, 46–47 in width' },
          { type: 'Kantha & Handloom Stole', dims: 'Approx. 76–80 in length × 22–26 in width' },
          { type: 'Quilted Kantha Pouch', dims: 'Approx. 8.5 × 5.5 in (fits phone, cards, and daily essentials)' },
          { type: 'Kantha Laptop Sleeve', dims: 'Fits 13–14 in (15 × 10.5 in) and 15–16 in laptops' },
          { type: 'Handloom Tote Bag', dims: 'Approx. 15 × 14 in body, 10 in strap drop' }
        ],
        careItems: [
          { material: 'Handloom Cotton', tip: 'Hand wash separately in cold water with mild detergent for the first wash. Dry in shade and iron on medium heat.' },
          { material: 'Mulberry Silk', tip: 'Dry clean silk when possible. If hand washing, use cold water with gentle shampoo and never wring.' },
          { material: 'Kantha Stitching', tip: 'Wash kantha gently by hand in cold water. Avoid brushing over stitches and iron lightly on the reverse side.' },
          { material: 'Terracotta', tip: 'Keep terracotta dry, away from perfumes, and avoid dropping. Wipe gently with a soft dry cloth and store padded.' },
          { material: 'Shital Pati (Murta Cane)', tip: 'Wipe with a lightly damp cloth and air dry flat. Store rolled or flat rather than folded.' },
          { material: 'Jute & Cane Accessories', tip: 'Avoid soaking in water. Spot-clean with a soft dry brush or damp cloth and dry in shade.' }
        ]
      },
      festivalEyebrow: 'Limited release',
      festivalCountdownPrefix: 'Next drop closes in',
      festivalNumberLabel: 'No.',
      festivalOfLabel: 'of',
      festivalDesc:
        'Small-batch kantha sarees, mulberry silks, and celebratory gift boxes crafted over 24 to 40 hours per piece. Each parcel arrives with a numbered loom tag.',
      countdownDays: 'Days',
      countdownHours: 'Hours',
      countdownMins: 'Mins',
      countdownSecs: 'Secs',
      craftPromises: [
        'Handmade by artisan groups',
        'Fair pay, always',
        'A signed craft card in every parcel'
      ],
      steps: [
        {
          title: 'Spin',
          desc: 'Combed cotton, mulberry silk, and murta cane are prepared and wound onto bobbins by hand.'
        },
        {
          title: 'Dye',
          desc: 'Yarns are bathed in small vats of indigo, madder terracotta, turmeric, and leaf tones.'
        },
        {
          title: 'Weave',
          desc: 'Artisan groups throw the shuttle across pit and backstrap looms in Tangail, Rajshahi, and the hills.'
        },
        {
          title: 'Stitch',
          desc: 'Courtyard circles in Jessore add patient rows of running stitches for texture and strength.'
        },
        {
          title: 'Pack',
          desc: 'Each piece is paired with a signed craft card and wrapped in unbleached reusable cotton.'
        }
      ],
      styledSub: 'Tag #WornWithAStory to share how you wear your Suto Ghor pieces at work, campus, or home.',
      followInstagram: 'View @sutoghor on Instagram',
      launchListSub: 'We release new small-batch collections once a month. Join the launch list for early previews.',
      nameOptionalPlaceholder: 'Your first name (optional)',
      emailPlaceholder: 'you@example.com',
      joinLaunchList: 'Join the launch list',
      launchSuccess: 'Thank you for joining the launch list! We will notify you before the next drop.'
    },
    footer: {
      mission:
        'Direct-to-consumer handmade sarees, kantha textiles, and accessories from Bangladesh’s craft regions.',
      shopHeading: 'Shop',
      helpHeading: 'Help & Policies',
      joinHeading: 'Join Us',
      deliveryReturns: 'Delivery and returns',
      faq: 'Frequently asked questions',
      careGuide: 'Fabric & craft care guide',
      contact: 'Contact & custom gifting',
      trackOrder: 'Track my order',
      copyright: '© 2026 সুতো ঘর (Suto Ghor). All rights reserved.',
      privacy: 'Privacy Policy',
      terms: 'Terms of Use'
    },
    story: {
      metaTitle: 'Our Story — Suto Ghor (সুতো ঘর)',
      heroEyebrow: 'Our Story · আমাদের গল্প',
      heroTitleBn: 'সুতো আর গল্পের ঘর',
      heroTitleEn: 'A home for thread and story',
      heroSubhead:
        'An honest effort to bring Bangladesh’s living handloom, kantha, and regional crafts back into everyday wardrobes and workspaces.',
      whatIsEyebrow: 'What does Suto Ghor mean?',
      whatIsTitle: 'সুতো ঘর মানে কী? · What does Suto Ghor mean?',
      whatIsP1:
        'Suto means thread and ghor means home. Suto Ghor is a home for hand-woven thread and the stories stitched into every piece.',
      whatIsP2:
        'We believe heritage crafts belong in daily life, not locked in a trunk for once-a-year weddings. Suto Ghor adapts regional weaving, stitching, cane work, and pottery for campus mornings, office commutes, and thoughtful gifting.',
      weaveHint: 'Hover or tap the threads to see how they meet inside a woven home',
      weaveCaption: 'Hand-woven threads meeting together — a home for thread and the stories stitched into it.',
      weaveWarpBtn: 'Vertical threads',
      weaveWeftBtn: 'Crosswise threads',
      weaveBothBtn: 'All threads',
      timelineEyebrow: 'Our Journey · আমাদের পথচলা',
      timelineTitle: 'Our plan, step by step',
      milestones: [
        {
          step: '01',
          tag: 'The Idea',
          title: 'Starting with a simple question',
          desc: 'Bangladesh has centuries of handloom and kantha mastery, yet daily urban wardrobes rarely feature them. Suto Ghor began with the goal of bridging that gap.'
        },
        {
          step: '02',
          tag: 'Finding the Crafts',
          title: 'Mapping six living craft regions',
          desc: 'Documenting regional techniques across Tangail, Rajshahi, Jessore, Sylhet, Dhamrai, and the hill districts—understanding yarn counts, dyes, and real crafting hours.'
        },
        {
          step: '03',
          tag: 'Building the Brand',
          title: 'Fair pay and transparent craft standards',
          desc: 'Designing a direct-to-consumer model where piece rates are agreed upfront, natural materials come first, and every parcel includes a signed craft card.'
        },
        {
          step: '04',
          tag: 'First Collection',
          title: '45 handmade pieces for everyday life',
          desc: 'Curating breathable cotton sarees, kantha stoles, laptop sleeves, shital pati accessories, and gift sets crafted for daily comfort.'
        },
        {
          step: '05',
          tag: 'What Is Next',
          title: 'Monthly small-batch drops and new regions',
          desc: 'Releasing limited seasonal batches each month while expanding partnerships with more regional craft collectives across Bangladesh.'
        }
      ],
      valuesEyebrow: 'Our Values · আমাদের মূল্যবোধ',
      valuesTitle: 'Three promises woven into every piece',
      valuesHint: 'Hover or tap a card to read our full promise',
      values: [
        {
          key: 'honest',
          title: 'Honest making',
          enTitle: 'সততার সাথে নির্মাণ',
          short: 'Natural cotton, mulberry silk, murta cane, and river clay—no mystery factories.',
          promise:
            'Every product lists its craft region, materials, traditional technique, and actual hours spent making it.'
        },
        {
          key: 'fairpay',
          title: 'Fair pay',
          enTitle: 'ন্যায্য মজুরি',
          short: 'Piece rates agreed directly with artisan groups before a loom is dressed.',
          promise:
            '45% of retail value goes directly to artisan groups, with an open cost breakdown published on every product page.'
        },
        {
          key: 'everyday',
          title: 'Everyday heritage',
          enTitle: 'প্রতিদিনের ঐতিহ্য',
          short: 'Crafted to be worn on a Tuesday morning, not only saved for weddings.',
          promise:
            'Light handloom sarees, kantha stoles, totes, and laptop sleeves that keep traditional skills alive through daily use.'
        }
      ],
      promiseEyebrow: 'Our Promise To You',
      promiseTitle: 'Four guarantees in every parcel',
      promises: [
        {
          title: 'Handmade & verified',
          desc: 'Never power-loom or machine-printed. Every piece is genuinely handwoven or hand-stitched.'
        },
        {
          title: 'Signed craft card',
          desc: 'Each parcel carries a signed card noting the craft region, technique, and crafting hours.'
        },
        {
          title: 'Fair pay, always',
          desc: 'Direct, transparent piece-rate agreements with regional artisan collectives.'
        },
        {
          title: '7-day easy returns',
          desc: 'Simple exchanges or refunds within 7 days if a piece is not right for you.'
        }
      ],
      quoteText:
        '“Cloth is never just fabric—every hand-woven thread carries a region’s climate, patient hands, and generations of quiet mastery.”',
      quoteAttribution: '— The Suto Ghor Ethos',
      diffEyebrow: 'What Makes Us Different',
      diffTitle: 'Typical fashion shop vs Suto Ghor',
      diffTypicalLabel: 'Typical fashion shop',
      diffBrandLabel: 'Suto Ghor',
      diffRows: [
        {
          topic: 'Origin',
          typical: 'Rarely states where the cloth was woven or which regional technique was used.',
          sutoghor: 'Every piece names its exact Bangladeshi craft region, technique, and signed craft card.'
        },
        {
          topic: 'Making',
          typical: 'Mass-produced on power-looms with synthetic blends for fast turnover.',
          sutoghor: 'Woven on handlooms and stitched by hand using natural cotton, silk, cane, and river clay.'
        },
        {
          topic: 'Pay',
          typical: 'Multiple middlemen leave artisans with a tiny fraction of the retail price.',
          sutoghor: 'Fair piece-rates agreed directly with artisan groups, with a clear breakdown on every product.'
        },
        {
          topic: 'Packaging',
          typical: 'Single-use plastic polybags that end up in landfill.',
          sutoghor: 'Reusable unbleached cotton pouches and recyclable kraft gift boxes.'
        }
      ],
      statsEyebrow: 'In Numbers · সংখ্যায় সুতো ঘর',
      stats: [
        { value: 6, suffix: '', label: 'Craft regions' },
        { value: 5, suffix: '', label: 'Living crafts' },
        { value: 45, suffix: '+', label: 'Handmade pieces' },
        { value: 100, suffix: '%', label: 'Handmade & verified' }
      ],
      ctaTitle: 'Find your piece',
      ctaSub:
        'From airy Tangail cotton sarees to Jessore kantha stoles, explore handmade pieces built for everyday life.',
      ctaPrimary: 'Shop the collection',
      ctaSecondary: 'Explore our crafts'
    },
    crafts: {
      metaTitle: 'Our Crafts — Crafts Across Bangladesh',
      heroEyebrow: 'Crafts across Bangladesh',
      heroTitle: 'আমাদের কারুশিল্প',
      heroSub:
        'Meet the six Bangladeshi craft regions behind Suto Ghor. Every weave, stitch, cane braid, and terracotta curve tells the story of its landscape.',
      statRegions: 'Craft regions',
      statCrafts: 'Living crafts',
      statHandmade: 'Handmade',
      mapEyebrow: 'Interactive Craft Map',
      mapTitle: 'Select a region to explore its craft',
      mapHint: 'Click any map pin or swipe through the region cards',
      whatWeMakeLabel: 'What we make here',
      hoursLabel: 'Typical hours',
      signaturePatternLabel: 'Signature pattern',
      craftCardsEyebrow: 'Five Living Crafts',
      craftCardsTitle: 'How each craft is made',
      craftCardsHint: 'Tap any card to flip and see the 3-step process',
      howItsMadeLabel: 'How it’s made',
      flipBackLabel: 'Back to overview',
      fiveCrafts: [
        {
          key: 'handloom',
          name: 'Handloom Weaving (Tangail & Rajshahi)',
          region: 'Tangail & Rajshahi',
          summary: 'Breathable fine cotton and mulberry silk woven on pit and frame looms.',
          steps: [
            'Cotton and silk yarns are vat-dyed, sun-dried, and wound onto bobbins.',
            'Warp threads are stretched on the loom while the shuttle throws the weft.',
            'Extra-weft borders and anchal motifs are inlaid by hand row by row.'
          ]
        },
        {
          key: 'kantha',
          name: 'Nakshi Kantha Stitching',
          region: 'Jessore',
          summary: 'Layered soft cotton quilted with patient rows of running stitch.',
          steps: [
            'Soft cotton layers are aligned and lightly traced with folk motifs.',
            'Artisans work tiny parallel running stitches in contrasting threads.',
            'Edges are bound by hand and washed to bring out the signature ripple.'
          ]
        },
        {
          key: 'backstrap',
          name: 'Backstrap Loom Weaving',
          region: 'Rangamati & Bandarban',
          summary: 'Dense, durable geometric diamond textiles woven on tensioned waist looms.',
          steps: [
            'One end of the warp anchors to a post; the other loops around the weaver’s waist.',
            'Body tension controls every shed as geometric diamond yarns are counted.',
            'A wooden batten beats each weft tight for a crisp, structured cloth.'
          ]
        },
        {
          key: 'cane',
          name: 'Murta Cane & Shital Pati',
          region: 'Sylhet',
          summary: 'Naturally cool, glossy murta cane strips plaited into bags and table mats.',
          steps: [
            'Murta wetland reeds are harvested, split into fine strips, and boiled.',
            'Strips are sun-cured until smooth, supple, and naturally lustrous.',
            'Diagonal herringbone plaiting shapes totes, pouches, and gift boxes.'
          ]
        },
        {
          key: 'terracotta',
          name: 'Terracotta & River Clay',
          region: 'Dhamrai',
          summary: 'Hand-molded river clay jewelry and home accents fired in traditional kilns.',
          steps: [
            'Fine river clay is sieved, soaked, and wedged by hand until smooth.',
            'Leaf, lotus, and geometric details are shaped and carved individually.',
            'Pieces air-dry in the shade before kiln firing to a warm terracotta hue.'
          ]
        }
      ],
      glossaryEyebrow: 'Craft Glossary',
      glossaryTitle: 'A plain-language guide to our craft terms',
      glossaryCategories: [
        { key: 'all', label: 'All' },
        { key: 'sarees', label: 'Sarees' },
        { key: 'kantha', label: 'Kantha' },
        { key: 'weaves', label: 'Weaves' },
        { key: 'accessories', label: 'Accessories' }
      ],
      // to be proofread
      glossaryItems: [
        {
          term: 'Jamdani (জামদানি)',
          category: 'sarees',
          origin: 'Dhaka & Narayanganj',
          def: 'A UNESCO-recognized handloom muslin tradition where supplementary weft motifs are inlaid by hand directly onto the warp.'
        },
        {
          term: 'Tangail Saree (টাঙ্গাইল শাড়ি)',
          category: 'sarees',
          origin: 'Tangail',
          def: 'Airy handloom cotton or half-silk sarees known for soft drape, fine yarn count, and delicate floral or geometric borders.'
        },
        {
          term: 'Nakshi Kantha (নকশিকাঁথা)',
          category: 'kantha',
          origin: 'Jessore & Rajshahi',
          def: 'Traditional Bangladeshi running-stitch embroidery worked across soft layered cotton, creating rippled texture and folk patterns.'
        },
        {
          term: 'Shital Pati (শীতলপাটি)',
          category: 'accessories',
          origin: 'Sylhet',
          def: 'Literally “cool mat”—smooth, finely plaited wetland murta cane craft adapted into summer-friendly bags, runners, and boxes.'
        },
        {
          term: 'Backstrap Loom (কোমর-তাঁত)',
          category: 'weaves',
          origin: 'Rangamati & Bandarban',
          def: 'A portable traditional loom anchored around the weaver’s waist, prized for tight, crisp geometric diamond weaves.'
        },
        {
          term: 'Terracotta (টেরাকোটা)',
          category: 'accessories',
          origin: 'Dhamrai',
          def: 'Kiln-fired river clay craft shaped by hand into lightweight earrings, pendants, and warm earthy home accents.'
        }
      ],
      motionEyebrow: 'Technique in Motion',
      motionTitle: 'Watch the rhythm of thread and shuttle',
      motionPause: 'Pause',
      motionPlay: 'Play',
      motionKanthaTitle: 'Kantha Running Stitch',
      motionKanthaDesc:
        'A steady needle guides colored thread in even rows, pulling soft cotton into a gentle, durable ripple.',
      motionLoomTitle: 'Handloom Shuttle Weave',
      motionLoomDesc:
        'As taut warp threads lift in sequence, the wooden shuttle glides back and forth to lock each weft row in place.',
      authEyebrow: 'Authenticity Promise',
      authTitle: 'How we verify every handmade piece',
      authSteps: [
        {
          step: '01',
          title: 'Source visit',
          desc: 'Direct partnerships with regional looms, kantha courtyards, and pottery workshops.'
        },
        {
          step: '02',
          title: 'Photo & loom proof',
          desc: 'Every batch logs yarn count, loom type, and verified crafting hours.'
        },
        {
          step: '03',
          title: 'Signed craft card',
          desc: 'Each parcel ships with a signed card naming the craft region, technique, and hours.'
        }
      ],
      spotTitle: 'Spot the difference: Handmade weave vs Machine-made',
      spotSub: 'Drag the slider to compare the natural organic character of handloom cloth against mechanical uniformity.',
      spotHandmade: 'Handmade (Handloom)',
      spotMachine: 'Machine-made',
      spotHandmadeNote: 'Subtle slubs, breathable open weave, and living hand tension.',
      spotMachineNote: 'Rigid uniformity, flat sheen, and identical mass repetition.',
      respectTitle: 'Respect for Artisan Communities',
      respectDesc:
        'We partner with regional artisan groups and weaving cooperatives as skilled professionals—crediting the craft and region on every piece and sharing earnings fairly.',
      relatedEyebrow: 'Shop By Region',
      relatedTitle: 'Selected pieces across our craft regions',
      ctaTitle: 'Continue exploring Suto Ghor',
      ctaSub: 'Browse handmade pieces by region or read the story behind our name.',
      ctaPrimary: 'Shop the collection',
      ctaSecondary: 'Read our story'
    }
  }
};
