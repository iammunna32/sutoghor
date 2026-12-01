/**
 * Product catalog, craft regions, categories, and subcategories.
 * Note (code comment only): All catalog entries, prices, hours, and reviews are
 * fictional placeholder content for this front-end storefront.
 */

export const CRAFT_REGIONS = [
  {
    slug: 'tangail',
    regionName: { en: 'Tangail', bn: 'টাঙ্গাইল' },
    craft: {
      en: 'Tangail cotton and handloom sarees',
      bn: 'টাঙ্গাইল সুতি ও তাঁতের শাড়ি'
    },
    technique: {
      en: 'Throw-shuttle pit loom weaving with 80-count and 100-count combed cotton and extra-weft temple borders.',
      bn: '৮০ ও ১০০ কাউন্ট মিহি সুতি সুতায় ঐতিহ্যবাহী গর্ত-তাঁতে অতিরিক্ত পোড়েন ও টেম্পল পাড় বুনন।'
    },
    whatWeMake: {
      en: 'Breathable cotton sarees, 4-ply handloom tote bags, and everyday woven carryalls.',
      bn: 'আরামদায়ক তাঁতের সুতি শাড়ি এবং ৪-প্লাই মজবুত তাঁতের টোট ব্যাগ।'
    },
    mapCoords: { x: 162, y: 148 }
  },
  {
    slug: 'rajshahi',
    regionName: { en: 'Rajshahi', bn: 'রাজশাহী' },
    craft: {
      en: 'Mulberry silk weaving',
      bn: 'মালবেরি রেশম বুনন'
    },
    technique: {
      en: 'Hand-reeled degummed mulberry silk woven on family looms with contrast katan and indigo borders.',
      bn: 'হাতে কাটা খাঁটি মালবেরি রেশম সুতায় পারিবারিক তাঁতে কনট্রাস্ট পাড় ও কাতান আঁচল বুনন।'
    },
    whatWeMake: {
      en: 'Lightweight Rajshahi silk sarees dyed in natural turmeric gold, madder crimson, and forest green.',
      bn: 'হলুদ সোনালি, ম্যাডার লাল ও পাতা-সবুজ রঙের হালকা ও আভিজাত্যপূর্ণ রাজশাহী সিল্ক শাড়ি।'
    },
    mapCoords: { x: 96, y: 142 }
  },
  {
    slug: 'jessore',
    regionName: { en: 'Jessore', bn: 'যশোর' },
    craft: {
      en: 'Nakshi kantha hand stitching',
      bn: 'নকশিকাঁথা হাতের ফোঁড়'
    },
    technique: {
      en: 'Patient rows of lahari wave, lotus, and quilted geometric running stitches worked by courtyard stitcher groups.',
      bn: 'উঠান-কর্মশালার শিল্পীদের হাতে তোলা লহরী ঢেউ, পদ্ম ও জ্যামিতিক কুইল্টেড নকশিকাঁথা ফোঁড়।'
    },
    whatWeMake: {
      en: 'Kantha-stitched sarees, mulmul stoles, heirloom wraps, cushioned laptop sleeves, and utility pouches.',
      bn: 'কাঁথা স্টিচ শাড়ি, মলমল স্টোল, নকশি শাল, প্যাডেড ল্যাপটপ স্লিভ ও জিপ পাউচ।'
    },
    mapCoords: { x: 118, y: 218 }
  },
  {
    slug: 'sylhet',
    regionName: { en: 'Sylhet', bn: 'সিলেট' },
    craft: {
      en: 'Shital pati mat weaving',
      bn: 'শীতল পাটি বুনন'
    },
    technique: {
      en: 'Fine split murta wetland cane woven into cool chevron and herringbone patterns with handloom cotton borders.',
      bn: 'জলাভূমির প্রাকৃতিক মুর্তা বেত সূক্ষ্মভাবে চিরে শেভরন ও হেরিংবোন বুনন এবং সুতি পাড় বাঁধাই।'
    },
    whatWeMake: {
      en: 'Shital pati tea coaster sets, dining mats, and structured cane desk trays.',
      bn: 'শীতল পাটির টি-কোস্টার সেট, টেবিল ম্যাট ও ডেস্ক ট্রে।'
    },
    mapCoords: { x: 256, y: 122 }
  },
  {
    slug: 'hill-districts',
    regionName: {
      en: 'Rangamati & Bandarban',
      bn: 'রাঙ্গামাটি ও বান্দরবান'
    },
    craft: {
      en: 'Backstrap-loom community weaves',
      bn: 'কোমর তাঁতের ঐতিহ্যবাহী বুনন'
    },
    technique: {
      en: 'Tension-controlled backstrap loom weaving with combed cotton and supplementary-weft geometric motifs.',
      bn: 'কোমর তাঁতে উন্নত সুতি সুতা ও অতিরিক্ত পোড়েনের সাহায্যে জ্যামিতিক জিগজ্যাগ ও ডায়মন্ড বুনন।'
    },
    whatWeMake: {
      en: 'Community-pattern woven stoles, table runners, cushion covers, and book sleeves.',
      bn: 'ঐতিহ্যবাহী বোনা স্টোল, টেবিল রানার, কুশন কভার ও ডায়েরি স্লিভ।'
    },
    mapCoords: { x: 266, y: 256 }
  },
  {
    slug: 'dhamrai',
    regionName: { en: 'Dhamrai', bn: 'ধামরাই' },
    craft: {
      en: 'Terracotta clay jewelry',
      bn: 'পোড়ামাটির গয়না'
    },
    technique: {
      en: 'Hand-molded Bangshi river clay beads carved with wooden styluses, kiln-fired, and strung on braided cotton cord.',
      bn: 'বংশী নদীর এঁটেল মাটি হাতে গড়ে কাঠের কলমে খোদাই, ভাটিতে পোড়ানো ও সুতি ডোরিতে গাঁথা।'
    },
    whatWeMake: {
      en: 'Lightweight terracotta bead necklaces, dome jhumka earrings, chokers, and accent bangles.',
      bn: 'হালকা ওজনের পোড়ামাটির মালা, ঝুমকা দুল, চোকার ও চুড়ির সেট।'
    },
    mapCoords: { x: 176, y: 182 }
  }
];

export const CURATED_ORIGIN = {
  slug: 'curated',
  regionName: {
    en: 'Curated from several regions',
    bn: 'বিভিন্ন অঞ্চলের বাছাইকৃত কারুশিল্প'
  },
  craft: {
    en: 'Multi-region artisan gift curation',
    bn: 'বহু-অঞ্চলের ঐতিহ্যবাহী উপহার সম্ভার'
  },
  technique: {
    en: 'Combines handloom, kantha, terracotta, and cane crafts wrapped in reusable jute and handloom ribbon.',
    bn: 'তাঁত, কাঁথা, পোড়ামাটি ও শীতল পাটির সমন্বয়ে পাট ও তাঁতের ফিতায় সাজানো উপহার বক্স।'
  }
};

export const CATEGORIES = [
  {
    id: 'Sarees',
    slug: 'sarees',
    name: { en: 'Sarees', bn: 'শাড়ি' },
    description: {
      en: 'Breathable handloom cottons, Rajshahi silks, and heirloom kantha drapes crafted across Bangladesh.',
      bn: 'বাংলাদেশের ঐতিহ্যবাহী তাঁতের সুতি, রাজশাহী সিল্ক এবং নকশিকাঁথা শাড়ির সংগ্রহ।'
    },
    illustrationType: 'saree'
  },
  {
    id: 'Kantha',
    slug: 'kantha',
    name: { en: 'Kantha', bn: 'কাঁথা' },
    description: {
      en: 'Centuries-old running-stitch embroidery reimagined for everyday stoles, wraps, and protective sleeves.',
      bn: 'প্রজন্মের পর প্রজন্মের কাঁথা ফোঁড়ের কাজ, প্রতিদিনের স্টোল, শাল ও ল্যাপটপ স্লিভে নতুন রূপে।'
    },
    illustrationType: 'kantha'
  },
  {
    id: 'Community weaves',
    slug: 'community-weaves',
    name: { en: 'Community weaves', bn: 'ঐতিহ্যবাহী বুনন' },
    description: {
      en: 'Backstrap and pit-loom textiles featuring geometric motifs woven in hill-district workshops.',
      bn: 'রাঙ্গামাটি ও বান্দরবানের কোমর তাঁতে বোনা জ্যামিতিক নকশার টেক্সটাইল।'
    },
    illustrationType: 'community'
  },
  {
    id: 'Accessories',
    slug: 'accessories',
    name: { en: 'Accessories', bn: 'অ্যাক্সেসরিজ' },
    description: {
      en: 'Daily companions in Tangail handloom cotton, Dhamrai river-clay terracotta, and Sylhet shital pati cane.',
      bn: 'টাঙ্গাইলের তাঁতের কাপড়, ধামরাইয়ের পোড়ামাটির গয়না ও সিলেটের শীতল পাটির প্রতিদিনের অনুষঙ্গ।'
    },
    illustrationType: 'accessories'
  },
  {
    id: 'Gift sets',
    slug: 'gifts',
    name: { en: 'Gift sets', bn: 'উপহার সেট' },
    description: {
      en: 'Thoughtfully packed keepsake boxes with handwritten cards and regional craft story booklets.',
      bn: 'আঞ্চলিক কারুশিল্পের পরিচিতি কার্ড ও শুভেচ্ছা বার্তাসহ যত্নে সাজানো উপহার বক্স।'
    },
    illustrationType: 'gifts'
  }
];

export const SUBCATEGORIES = [
  // 1. Sarees subcategories
  {
    slug: 'tangail-cotton-sarees',
    categoryId: 'Sarees',
    categorySlug: 'sarees',
    name: { en: 'Tangail cotton sarees', bn: 'টাঙ্গাইল তাঁতের শাড়ি' },
    description: {
      en: 'Fine 80-count and 100-count handloom cotton sarees woven on pit looms in Tangail.',
      bn: 'টাঙ্গাইলের গর্ত-তাঁতে ৮০ ও ১০০ কাউন্ট সুতি সুতায় বোনা আরামদায়ক শাড়ি।'
    }
  },
  {
    slug: 'kantha-stitched-sarees',
    categoryId: 'Sarees',
    categorySlug: 'sarees',
    name: { en: 'Kantha-stitched sarees', bn: 'কাঁথা স্টিচ শাড়ি' },
    description: {
      en: 'Handloom cotton drapes embroidered with flowing running-stitch motifs by Jessore artisan groups.',
      bn: 'যশোরের নকশিকাঁথা শিল্পী দলের হাতে তোলা ফোঁড়ের অনন্য শাড়ি সংগ্রহ।'
    }
  },
  {
    slug: 'rajshahi-mulberry-silk',
    categoryId: 'Sarees',
    categorySlug: 'sarees',
    name: { en: 'Rajshahi mulberry silk', bn: 'রাজশাহী সিল্ক শাড়ি' },
    description: {
      en: 'Lustrous hand-reeled mulberry silk sarees dyed in natural turmeric, indigo, and madder tones.',
      bn: 'হাতে কাটা খাঁটি মালবেরি রেশম সুতায় বোনা ঐতিহ্যবাহী রাজশাহী সিল্ক শাড়ি।'
    }
  },

  // 2. Kantha subcategories
  {
    slug: 'kantha-stitched-stoles',
    categoryId: 'Kantha',
    categorySlug: 'kantha',
    name: { en: 'Kantha-stitched stoles', bn: 'কাঁথা স্টিচ স্টোল' },
    description: {
      en: 'Soft mulmul and raw-cotton everyday stoles detailed with hand-embroidered running stitches.',
      bn: 'নরম মলমল ও সুতি কাপড়ের ওপর সারিবদ্ধ কাঁথা ফোঁড়ের প্রতিদিনের ব্যবহার্য স্টোল।'
    }
  },
  {
    slug: 'kantha-laptop-sleeves',
    categoryId: 'Kantha',
    categorySlug: 'kantha',
    name: { en: 'Kantha laptop sleeves', bn: 'কাঁথা ল্যাপটপ স্লিভ' },
    description: {
      en: 'Cushioned cotton sleeves quilted with dense geometric kantha stitches for campus and work.',
      bn: 'ক্যাম্পাস ও অফিসের ল্যাপটপ সুরক্ষিত রাখতে পুরু প্যাডিং ও ঘন কাঁথা কুইল্টিংয়ের স্লিভ।'
    }
  },
  {
    slug: 'kantha-heirloom-wraps',
    categoryId: 'Kantha',
    categorySlug: 'kantha',
    name: { en: 'Kantha heirloom wraps', bn: 'নকশিকাঁথা শাল ও র‍্যাপ' },
    description: {
      en: 'Layered cotton wraps stitched with traditional lotus, wave, and vine nakshi motifs.',
      bn: 'পদ্ম, লহরী ও লতা-পাতার ঐতিহ্যবাহী নকশিকাঁথা ফোঁড়ে তৈরি আরামদায়ক শাল ও র‍্যাপ।'
    }
  },

  // 3. Community weaves subcategories
  {
    slug: 'community-pattern-stoles',
    categoryId: 'Community weaves',
    categorySlug: 'community-weaves',
    name: { en: 'Community-pattern stoles', bn: 'ঐতিহ্যবাহী বোনা স্টোল' },
    description: {
      en: 'Lightweight stoles with geometric borders woven by cooperatives in the hill districts.',
      bn: 'পাহাড়ি অঞ্চলের কারিগর সমবায়ের হাতে জ্যামিতিক পাড়ে বোনা হালকা ও আরামদায়ক স্টোল।'
    }
  },
  {
    slug: 'backstrap-loom-weaves',
    categoryId: 'Community weaves',
    categorySlug: 'community-weaves',
    name: { en: 'Backstrap loom weaves', bn: 'কোমর তাঁতের বুনন' },
    description: {
      en: 'Tension-woven textiles crafted on portable backstrap looms using combed natural-dyed cotton.',
      bn: 'প্রাকৃতিক রঙের সুতি সুতায় ঐতিহ্যবাহী কোমর তাঁতে বোনা নিখুঁত টেক্সটাইল ও রানার।'
    }
  },
  {
    slug: 'hill-motif-textiles',
    categoryId: 'Community weaves',
    categorySlug: 'community-weaves',
    name: { en: 'Hill-motif textiles', bn: 'পাহাড়ি নকশার বস্ত্র' },
    description: {
      en: 'Bold zigzag and diamond weave pieces inspired by hill-community textile traditions.',
      bn: 'পাহাড়ি বুনন ঐতিহ্য থেকে অনুপ্রাণিত জিগজ্যাগ ও ডায়মন্ড নকশার বিশেষ বস্ত্র সংগ্রহ।'
    }
  },

  // 4. Accessories subcategories
  {
    slug: 'kantha-pouches',
    categoryId: 'Accessories',
    categorySlug: 'accessories',
    name: { en: 'Kantha utility pouches', bn: 'কাঁথা পাউচ' },
    description: {
      en: 'Quilted zip pouches with brass hardware and unbleached cotton linings for daily essentials.',
      bn: 'পিতলের চেইন ও সুতি লাইনিংসহ প্রতিদিনের ছোট অনুষঙ্গ রাখার কুইল্টেড কাঁথা পাউচ।'
    }
  },
  {
    slug: 'handloom-tote-bags',
    categoryId: 'Accessories',
    categorySlug: 'accessories',
    name: { en: 'Handloom tote bags', bn: 'তাঁতের টোট ব্যাগ' },
    description: {
      en: 'Heavy-duty 4-ply pit-loom cotton carryalls woven in Tangail for books, laptops, and errands.',
      bn: 'বই, ল্যাপটপ ও প্রতিদিনের যাতায়াতের জন্য টাঙ্গাইলের ৪-প্লাই মোটা সুতিতে বোনা মজবুত টোট ব্যাগ।'
    }
  },
  {
    slug: 'terracotta-jewelry',
    categoryId: 'Accessories',
    categorySlug: 'accessories',
    name: { en: 'Terracotta jewelry sets', bn: 'টেরাকোটা গয়নার সেট' },
    description: {
      en: 'Hand-sculpted Bangshi river clay necklaces, jhumkas, and bangles fired in Dhamrai kilns.',
      bn: 'ধামরাইয়ের ভাটিতে পোড়ানো বংশী নদীর মাটির হালকা ওজনের মালা, ঝুমকা ও চুড়ির সেট।'
    }
  },
  {
    slug: 'shital-pati-coasters',
    categoryId: 'Accessories',
    categorySlug: 'accessories',
    name: { en: 'Shital pati coaster sets', bn: 'শীতল পাটির কোস্টার সেট' },
    description: {
      en: 'Naturally cool split-murta cane coasters and table mats crafted in Sylhet with cotton trim.',
      bn: 'সিলেটের প্রাকৃতিক মুর্তা বেতে বোনা ও সুতি পাড়ে বাঁধানো শীতল পাটির কোস্টার ও ম্যাট।'
    }
  },

  // 5. Gift sets subcategories
  {
    slug: 'festival-gift-boxes',
    categoryId: 'Gift sets',
    categorySlug: 'gifts',
    name: { en: 'Festival gift boxes', bn: 'উৎসব গিফট বক্স' },
    description: {
      en: 'Celebratory jute-wrapped gift boxes pairing stoles, jewelry, and crafts from several regions.',
      bn: 'পাটের মোড়ক ও তাঁতের ফিতায় সাজানো উৎসবের উপহার বক্স, সাথে আঞ্চলিক কারুশিল্পের কার্ড।'
    }
  },
  {
    slug: 'diaspora-gift-sets',
    categoryId: 'Gift sets',
    categorySlug: 'gifts',
    name: { en: 'Diaspora gift sets', bn: 'প্রবাসী উপহার সেট' },
    description: {
      en: 'Travel-light keepsake sets curated to pack in suitcases or send home to family in Bangladesh.',
      bn: 'প্রবাস থেকে দেশের বাড়িতে প্রিয়জনকে পাঠানোর কিংবা স্যুটকেসে বহনযোগ্য বিশেষ উপহার সেট।'
    }
  }
];

const COLOR_MAP = {
  indigo: { id: 'indigo', name: { en: 'Natural Indigo', bn: 'প্রাকৃতিক নীল' }, hex: '#1F2A5C' },
  terracotta: { id: 'terracotta', name: { en: 'Madder Terracotta', bn: 'ম্যাডার টেরাকোটা' }, hex: '#B5472E' },
  turmeric: { id: 'turmeric', name: { en: 'Turmeric Gold', bn: 'কাঁচা হলুদ' }, hex: '#E0A526' },
  green: { id: 'green', name: { en: 'Leaf Green', bn: 'পাতা সবুজ' }, hex: '#3E6B4F' }
};

function getOriginBySlug(regionSlug, customTechnique) {
  if (regionSlug === 'curated') {
    return {
      slug: CURATED_ORIGIN.slug,
      regionName: CURATED_ORIGIN.regionName,
      craft: CURATED_ORIGIN.craft,
      technique: customTechnique || CURATED_ORIGIN.technique
    };
  }
  const region =
    CRAFT_REGIONS.find((r) => r.slug === regionSlug) || CRAFT_REGIONS[0];
  return {
    slug: region.slug,
    regionName: region.regionName,
    craft: region.craft,
    technique: customTechnique || region.technique
  };
}

function buildProduct(raw) {
  const origin = getOriginBySlug(raw.regionSlug, raw.technique);
  const subMeta = SUBCATEGORIES.find((s) => s.slug === raw.subcategory);
  const catMeta = CATEGORIES.find((c) => c.id === raw.category);

  return {
    id: raw.id,
    name: raw.name,
    category: raw.category,
    categorySlug: catMeta ? catMeta.slug : 'sarees',
    subcategory: raw.subcategory,
    subcategoryName: subMeta
      ? subMeta.name
      : { en: raw.subcategory, bn: raw.subcategory },
    price: raw.price,
    badge: raw.badge,
    origin,
    hoursToMake: raw.hoursToMake,
    description: raw.description,
    fabricAndSize: raw.fabricAndSize,
    careNote: raw.careNote || {
      en: 'Gentle hand wash in cold water with mild soap. Dry in shade to preserve natural dye tones.',
      bn: 'ঠান্ডা পানিতে মৃদু সাবান দিয়ে হাতে ধুয়ে নিন। প্রাকৃতিক রঙ অটুট রাখতে ছায়ায় শুকান।'
    },
    colors: (raw.colorKeys || ['indigo', 'terracotta']).map(
      (k) => COLOR_MAP[k] || COLOR_MAP.indigo
    ),
    variants: raw.variants || [
      { id: 'std', label: { en: 'Standard Artisanal Size', bn: 'স্ট্যান্ডার্ড মাপ' } }
    ],
    tags: raw.tags || [
      raw.category.toLowerCase(),
      raw.subcategory,
      origin.slug,
      origin.regionName.en.toLowerCase(),
      origin.regionName.bn
    ],
    images: [
      `/images/products/${raw.id}-1.svg`,
      `/images/products/${raw.id}-2.svg`
    ],
    alt: {
      en: `${raw.name.en} crafted in ${origin.regionName.en}`,
      bn: `${origin.regionName.bn}-এ তৈরি ${raw.name.bn}`
    },
    rating: raw.rating || 4.9,
    reviewCount: raw.reviewCount || 14,
    isTopPick: Boolean(raw.isTopPick),
    isGiftEligible: Boolean(raw.isGiftEligible)
  };
}

const RAW_PRODUCTS = [
  // Core 12 products (p01 – p12) mapped to regional craft origins
  {
    id: 'p01',
    name: { en: 'Kantha-stitched stole', bn: 'কাঁথা স্টিচ স্টোল' },
    category: 'Kantha',
    subcategory: 'kantha-stitched-stoles',
    price: 2200,
    badge: 'Hand-stitched',
    regionSlug: 'jessore',
    hoursToMake: 18,
    colorKeys: ['terracotta', 'indigo'],
    technique: {
      en: 'Lahari wave running-stitch on soft mulmul cotton',
      bn: 'নরম মলমল সুতিতে লহরী কাঁথা ফোঁড়'
    },
    description: {
      en: 'Hand-stitched by Jessore kantha groups using rows of terracotta and turmeric running stitches over breathable raw-cotton mulmul. Light enough for warm Dhaka mornings and soft enough to drape over office wear.',
      bn: 'যশোরের নকশিকাঁথা শিল্পী দলের হাতে বোনা নরম মলমল সুতির ওপর টেরাকোটা ও হলুদ সুতার সূক্ষ্ম কাঁথা ফোঁড়ের স্টোল। প্রতিদিনের অফিস বা ক্লাসের পোশাকের সাথে পরার মতো হালকা ও আরামদায়ক।'
    },
    fabricAndSize: {
      en: '100% handspun cotton mulmul · 200 cm × 70 cm · Soft hand-knotted tassels',
      bn: '১০০% সুতি মলমল · ২০০ সেমি × ৭০ সেমি · হাতে বাঁধা নরম ট্যাসেল'
    },
    isTopPick: true,
    isGiftEligible: true
  },
  {
    id: 'p02',
    name: { en: 'Community-pattern woven stole', bn: 'ঐতিহ্যবাহী বোনা স্টোল' },
    category: 'Community weaves',
    subcategory: 'community-pattern-stoles',
    price: 1900,
    badge: 'Community-made',
    regionSlug: 'hill-districts',
    hoursToMake: 14,
    colorKeys: ['indigo', 'green'],
    technique: {
      en: 'Backstrap loom geometric zigzag weave',
      bn: 'কোমর তাঁতে জ্যামিতিক জিগজ্যাগ বুনন'
    },
    description: {
      en: 'Woven on traditional backstrap looms in the Rangamati and Bandarban hill districts with deep indigo and leaf-green geometric borders. Created in direct partnership with local weaving cooperatives.',
      bn: 'রাঙ্গামাটি ও বান্দরবানের ঐতিহ্যবাহী কোমর তাঁতে বোনা গাঢ় নীল ও পাতা-সবুজ জ্যামিতিক পাড়ের স্টোল। স্থানীয় বুনন সমবায়ের সরাসরি অংশীদারিত্বে তৈরি।'
    },
    fabricAndSize: {
      en: 'Combed cotton warp & weft · 195 cm × 65 cm · Twisted fringe ends',
      bn: 'উন্নত সুতি তানা ও পোড়েন · ১৯৫ সেমি × ৬৫ সেমি · পাকানো ঝালর প্রান্ত'
    },
    isTopPick: true,
    isGiftEligible: true
  },
  {
    id: 'p03',
    name: { en: 'Tangail cotton saree', bn: 'টাঙ্গাইল তাঁতের শাড়ি' },
    category: 'Sarees',
    subcategory: 'tangail-cotton-sarees',
    price: 3400,
    badge: 'Handwoven',
    regionSlug: 'tangail',
    hoursToMake: 24,
    colorKeys: ['indigo', 'turmeric'],
    technique: {
      en: 'Throw-shuttle pit loom weave with extra-weft diamond buti',
      bn: 'গর্ত-তাঁতে অতিরিক্ত পোড়েনের ডায়মন্ড বুটি বুনন'
    },
    description: {
      en: 'Woven on traditional pit looms in Tangail using fine 80-count cotton that softens with every wash. Features a classic turmeric temple border and diamond motifs across the aanchal.',
      bn: 'টাঙ্গাইলের ঐতিহ্যবাহী গর্ত-তাঁতে ৮০ কাউন্টের মিহি সুতি সুতায় বোনা শাড়ি, যা প্রতিবার ধোয়ার পর আরও নরম হয়। আঁচল জুড়ে রয়েছে হলুদ পাড় ও ডায়মন্ড বুটির কাজ।'
    },
    fabricAndSize: {
      en: '80-count combed Tangail cotton · 12 haat (5.5 meters) + 0.8 meter blouse piece',
      bn: '৮০ কাউন্ট টাঙ্গাইল সুতি · ১২ হাত (৫.৫ মিটার) + ০.৮ মিটার ব্লাউজ পিসসহ'
    },
    isTopPick: true,
    isGiftEligible: false
  },
  {
    id: 'p04',
    name: { en: 'Kantha-stitched saree (limited)', bn: 'কাঁথা স্টিচ শাড়ি (সীমিত)' },
    category: 'Sarees',
    subcategory: 'kantha-stitched-sarees',
    price: 7500,
    badge: 'Limited drop',
    regionSlug: 'jessore',
    hoursToMake: 40,
    colorKeys: ['terracotta', 'turmeric'],
    technique: {
      en: 'Full-aanchal heirloom nakshi kantha embroidery',
      bn: 'পুরো আঁচল ও পাড় জুড়ে ঐতিহ্যবাহী নকশিকাঁথা ফোঁড়'
    },
    description: {
      en: 'Numbered edition of only 8 pieces for The Festival Edit. Crafted over forty hours by Jessore kantha stitchers with flowing vine and lotus motifs across warm madder-dyed handloom cotton.',
      bn: '‘দ্য ফেস্টিভ্যাল এডিট’-এর জন্য মাত্র ৮টি সংখ্যায়িত শাড়ির সীমিত সংস্করণ। যশোরের শিল্পীরা ৪০ ঘণ্টা ধরে ম্যাডার-রঙা তাঁতের সুতির ওপর লতা ও পদ্ম নকশার কাঁথা ফোঁড় তুলেছেন।'
    },
    fabricAndSize: {
      en: 'Handloom cotton base with 6-ply embroidery thread · 5.5 meters + 0.9 meter stitched blouse piece',
      bn: 'তাঁতের সুতি কাপড়ে ৬-প্লাই সুতার ফোঁড় · ৫.৫ মিটার + ফোঁড়ের কাজসহ ০.৯ মিটার ব্লাউজ পিস'
    },
    isTopPick: true,
    isGiftEligible: false
  },
  {
    id: 'p05',
    name: { en: 'Kantha pouch', bn: 'কাঁথা পাউচ' },
    category: 'Accessories',
    subcategory: 'kantha-pouches',
    price: 650,
    badge: 'Hand-stitched',
    regionSlug: 'jessore',
    hoursToMake: 6,
    colorKeys: ['green', 'terracotta'],
    technique: {
      en: 'Quilted running-stitch over padded cotton canvas',
      bn: 'প্যাডেড সুতি ক্যানভাসের ওপর কুইল্টেড কাঁথা ফোঁড়'
    },
    description: {
      en: 'A padded everyday zip pouch stitched in Jessore for stationery, chargers, or travel essentials. Finished with an unbleached cotton lining and an antique brass pull.',
      bn: 'কলম, চার্জার বা প্রতিদিনের ছোট অনুষঙ্গ রাখার জন্য যশোরের কারিগরদের হাতে সেলাই করা প্যাডেড জিপ পাউচ। ভেতরে রয়েছে সুতি লাইনিং এবং অ্যান্টিক পিতলের জিপার।'
    },
    fabricAndSize: {
      en: 'Hand-stitched cotton exterior, canvas lining · 22 cm × 15 cm × 4 cm',
      bn: 'হাতে ফোঁড় তোলা সুতি বাইরের অংশ ও ক্যানভাস লাইনিং · ২২ সেমি × ১৫ সেমি × ৪ সেমি'
    },
    isTopPick: true,
    isGiftEligible: true
  },
  {
    id: 'p06',
    name: { en: 'Handloom tote bag', bn: 'তাঁতের টোট ব্যাগ' },
    category: 'Accessories',
    subcategory: 'handloom-tote-bags',
    price: 950,
    badge: 'Handwoven',
    regionSlug: 'tangail',
    hoursToMake: 8,
    colorKeys: ['indigo', 'turmeric'],
    technique: {
      en: 'Heavy-weight 4-ply pit-loom cotton weave',
      bn: '৪-প্লাই মোটা সুতি সুতায় মজবুত তাঁত বুনন'
    },
    description: {
      en: 'Sturdy enough for textbooks and a 15-inch laptop, woven in Tangail from thick 4-ply indigo cotton yarn with a woven turmeric band. Includes an inner zippered pocket for keys and cards.',
      bn: 'বইখাতা ও ১৫ ইঞ্চি ল্যাপটপ বহনের উপযোগী মজবুত টোট ব্যাগ, যা টাঙ্গাইলে ৪-প্লাই নীল ও হলুদ সুতি সুতায় বোনা। চাবি ও কার্ড রাখার জন্য ভেতরে একটি চেইন পকেট রয়েছে।'
    },
    fabricAndSize: {
      en: 'Heavy handloom cotton canvas, reinforced straps · 38 cm × 42 cm × 10 cm',
      bn: 'মজবুত তাঁতের ক্যানভাস ও ডাবল সেলাইয়ের ফিতা · ৩৮ সেমি × ৪২ সেমি × ১০ সেমি'
    },
    isTopPick: true,
    isGiftEligible: true
  },
  {
    id: 'p07',
    name: { en: 'Terracotta jewelry set', bn: 'টেরাকোটা গয়নার সেট' },
    category: 'Accessories',
    subcategory: 'terracotta-jewelry',
    price: 700,
    badge: 'Handmade',
    regionSlug: 'dhamrai',
    hoursToMake: 9,
    colorKeys: ['terracotta', 'turmeric'],
    technique: {
      en: 'Hand-molded river clay with incised lotus motifs',
      bn: 'হাতে গড়া নদীর মাটিতে খোদাই করা পদ্ম নকশা'
    },
    description: {
      en: 'Shaped in Dhamrai pottery courtyards from filtered Bangshi river clay and kiln-fired to a warm terracotta finish. Strung on soft adjustable turmeric cotton cord with matching jhumka earrings.',
      bn: 'ধামরাইয়ের মৃৎশিল্পীদের হাতে বংশী নদীর ছাঁকা মাটি দিয়ে গড়া ও ভাটিতে পোড়ানো উষ্ণ টেরাকোটা গয়নার সেট। ছোট-বড় করার উপযোগী নরম সুতি ডোরির মালা ও হালকা ঝুমকা দুল।'
    },
    fabricAndSize: {
      en: 'Kiln-fired terracotta clay, nickel-free ear hooks, cotton cord · Adjustable 40–56 cm',
      bn: 'ভাটিতে পোড়ানো টেরাকোটা মাটি, নিকেল-মুক্ত হুক ও সুতি ডোরি · ৪০–৫৬ সেমি অ্যাডজাস্টেবল'
    },
    isTopPick: true,
    isGiftEligible: true
  },
  {
    id: 'p08',
    name: { en: 'Shital pati coaster set', bn: 'শীতল পাটির কোস্টার সেট' },
    category: 'Accessories',
    subcategory: 'shital-pati-coasters',
    price: 600,
    badge: 'Handwoven',
    regionSlug: 'sylhet',
    hoursToMake: 7,
    colorKeys: ['green', 'indigo'],
    technique: {
      en: 'Split murta cane chevron weave with cotton trim',
      bn: 'মুর্তা বেতের শেভরন বুনন ও সুতি বর্ডার'
    },
    description: {
      en: 'A set of four tea coasters woven in Sylhet from naturally cool murta cane strips. Bound with handloom cotton borders so edges stay neat for years.',
      bn: 'সিলেটের জলাভূমির প্রাকৃতিক মুর্তা বেত দিয়ে বোনা চারটি টি-কোস্টারের সেট। চারপাশ তাঁতের সুতি কাপড়ে বাঁধানো, তাই দীর্ঘদিন ব্যবহারেও প্রান্ত খুলে যায় না।'
    },
    fabricAndSize: {
      en: 'Natural murta cane (shital pati) with cotton binding · Set of 4 · 10.5 cm × 10.5 cm',
      bn: 'প্রাকৃতিক মুর্তা বেত (শীতল পাটি) ও সুতি বর্ডার · ৪টির সেট · প্রতিটি ১০.৫ সেমি × ১০.৫ সেমি'
    },
    isTopPick: false,
    isGiftEligible: true
  },
  {
    id: 'p09',
    name: { en: 'Kantha laptop sleeve', bn: 'কাঁথা ল্যাপটপ স্লিভ' },
    category: 'Kantha',
    subcategory: 'kantha-laptop-sleeves',
    price: 1100,
    badge: 'Hand-stitched',
    regionSlug: 'jessore',
    hoursToMake: 11,
    colorKeys: ['indigo', 'terracotta'],
    technique: {
      en: 'Dense geometric kantha quilting with foam cushion layer',
      bn: 'ফোম কুশনের ওপর ঘন জ্যামিতিক কাঁথা কুইল্টিং'
    },
    description: {
      en: 'Designed for daily campus and office commutes, stitched in Jessore with rows of indigo and terracotta running stitches over protective padding. Fits 13-inch and 14-inch laptops snugly.',
      bn: 'প্রতিদিনের ক্যাম্পাস ও অফিস যাতায়াতের জন্য যশোরে তৈরি সুরক্ষিত প্যাডিংসহ নীল ও টেরাকোটা কাঁথা ফোঁড়ের ল্যাপটপ স্লিভ। ১৩ ও ১৪ ইঞ্চি ল্যাপটপের জন্য মানানসই।'
    },
    fabricAndSize: {
      en: 'Handloom cotton exterior, 6mm protective padding · 35 cm × 25 cm',
      bn: 'তাঁতের সুতি বাইরের অংশ, ৬ মিমি সুরক্ষা প্যাডিং · ৩৫ সেমি × ২৫ সেমি'
    },
    variants: [
      { id: '13-14', label: { en: '13" / 14" Laptop', bn: '১৩" / ১৪" ল্যাপটপ' } },
      { id: '15-16', label: { en: '15" / 16" Laptop', bn: '১৫" / ১৬" ল্যাপটপ' } }
    ],
    isTopPick: true,
    isGiftEligible: true
  },
  {
    id: 'p10',
    name: { en: 'Rajshahi silk saree', bn: 'রাজশাহী সিল্ক শাড়ি' },
    category: 'Sarees',
    subcategory: 'rajshahi-mulberry-silk',
    price: 5200,
    badge: 'Handwoven',
    regionSlug: 'rajshahi',
    hoursToMake: 32,
    colorKeys: ['turmeric', 'indigo'],
    technique: {
      en: 'Hand-reeled mulberry silk weave with contrast indigo paar',
      bn: 'হাতে কাটা মালবেরি রেশম সুতায় কনট্রাস্ট নীল পাড়ের বুনন'
    },
    description: {
      en: 'Woven in Rajshahi silk collectives from lustrous mulberry silk dyed in warm turmeric gold with an indigo striped aanchal. Lightweight and breathable for evening gatherings.',
      bn: 'রাজশাহীর রেশম তাঁতে উষ্ণ হলুদ রঙে রাঙানো খাঁটি মালবেরি সিল্কে বোনা শাড়ি, যার আঁচলে রয়েছে গাঢ় নীল ডোরাকাটা নকশা। সন্ধ্যা বা পারিবারিক আয়োজনের জন্য হালকা ও আভিজাত্যপূর্ণ।'
    },
    fabricAndSize: {
      en: '100% handloom mulberry silk · 5.5 meters + 0.85 meter contrast indigo blouse piece',
      bn: '১০০% হস্তচালিত তাঁতের মালবেরি সিল্ক · ৫.৫ মিটার + ০.৮৫ মিটার নীল ব্লাউজ পিস'
    },
    isTopPick: false,
    isGiftEligible: false
  },
  {
    id: 'p11',
    name: { en: 'Festival Box', bn: 'উৎসব বক্স' },
    category: 'Gift sets',
    subcategory: 'festival-gift-boxes',
    price: 3200,
    badge: 'Gift-ready',
    regionSlug: 'curated',
    hoursToMake: 27,
    colorKeys: ['terracotta', 'turmeric'],
    technique: {
      en: 'Jessore kantha stole + Dhamrai terracotta jewelry in a jute-wrapped box',
      bn: 'পাটের মোড়কে যশোরের কাঁথা স্টোল ও ধামরাইয়ের টেরাকোটা গয়নার উপহার সেট'
    },
    description: {
      en: 'Pairs a Jessore kantha-stitched stole with a Dhamrai terracotta jewelry set inside a reusable jute-and-board keepsake box. Includes a handwritten message card and regional craft story cards.',
      bn: 'যশোরের কাঁথা স্টিচ স্টোল এবং ধামরাইয়ের টেরাকোটা গয়নার সেটের একটি নান্দনিক সমন্বয়, যা পাটের তৈরি পুনর্ব্যবহারযোগ্য বক্সে সাজানো। সাথে থাকছে শুভেচ্ছা কার্ড ও কারুশিল্প পরিচিতি।'
    },
    fabricAndSize: {
      en: 'Includes 1 Kantha Stole + 1 Terracotta Set + Jute Gift Box (28 × 22 × 9 cm) + Note Card',
      bn: '১টি কাঁথা স্টোল + ১টি টেরাকোটা গয়না সেট + পাটের গিফট বক্স (২৮ × ২২ × ৯ সেমি) + নোট কার্ড'
    },
    isTopPick: false,
    isGiftEligible: false
  },
  {
    id: 'p12',
    name: { en: 'Diaspora Gift Set', bn: 'প্রবাসী উপহার সেট' },
    category: 'Gift sets',
    subcategory: 'diaspora-gift-sets',
    price: 3800,
    badge: 'Gift-ready',
    regionSlug: 'curated',
    hoursToMake: 32,
    colorKeys: ['green', 'indigo'],
    technique: {
      en: 'Travel-ready trio: hill-district woven stole, Jessore kantha sleeve & Sylhet coasters',
      bn: 'ভ্রমণ-উপযোগী ৩টি পণ্য: পাহাড়ি বোনা স্টোল, যশোরের কাঁথা স্লিভ ও সিলেটের শীতল পাটি কোস্টার'
    },
    description: {
      en: 'Thoughtfully curated to travel light in a suitcase or ship home to loved ones across Bangladesh. Combines a hill-district woven stole, Jessore kantha laptop sleeve, and Sylhet shital pati coasters.',
      bn: 'প্রবাসী প্রিয়জনদের জন্য স্যুটকেসে বহনযোগ্য কিংবা দেশের বাড়িতে উপহার পাঠানোর বিশেষ সেট। এতে রয়েছে পাহাড়ি বোনা স্টোল, কাঁথা ল্যাপটপ স্লিভ ও সিলেটের শীতল পাটির কোস্টার সেট।'
    },
    fabricAndSize: {
      en: 'Includes 1 Woven Stole + 1 Kantha Laptop Sleeve + 4 Shital Pati Coasters + Keepsake Box',
      bn: '১টি বোনা স্টোল + ১টি কাঁথা ল্যাপটপ স্লিভ + ৪টি শীতল পাটি কোস্টার + গিফট বক্স'
    },
    isTopPick: false,
    isGiftEligible: false
  },

  // Additional 33 products (p13 – p45) so every subcategory has 3 products
  {
    id: 'p13',
    name: { en: 'Pathrail temple-border cotton saree', bn: 'পাথরাইল টেম্পল-পাড় তাঁতের শাড়ি' },
    category: 'Sarees',
    subcategory: 'tangail-cotton-sarees',
    price: 3650,
    badge: 'Handwoven',
    regionSlug: 'tangail',
    hoursToMake: 26,
    colorKeys: ['terracotta', 'turmeric'],
    technique: { en: 'Pit-loom kumbha temple border weave on 80-count cotton', bn: '৮০ কাউন্ট সুতিতে গর্ত-তাঁতের কুম্ভ টেম্পল পাড় বুনন' },
    description: {
      en: 'Woven in Tangail with a classic madder-red temple border against raw unbleached cotton. Crisp yet feather-light for full-day lectures, office hours, or daytime festivities.',
      bn: 'অব্লিচড কাঁচা সুতি জমিনের ওপর ম্যাডার-লাল টেম্পল পাড় দিয়ে টাঙ্গাইলে বোনা শাড়ি। সারাদিনের ক্লাস, অফিস কিংবা দিনের অনুষ্ঠানের জন্য হালকা ও আরামদায়ক।'
    },
    fabricAndSize: { en: '80-count Tangail handloom cotton · 12 haat (5.5m) + 0.8m blouse piece', bn: '৮০ কাউন্ট টাঙ্গাইল তাঁতের সুতি · ১২ হাত (৫.৫ মিটার) + ০.৮ মিটার ব্লাউজ পিস' }
  },
  {
    id: 'p14',
    name: { en: 'Nil-ambari indigo Tangail saree', bn: 'নীলাম্বরী টাঙ্গাইল সুতি শাড়ি' },
    category: 'Sarees',
    subcategory: 'tangail-cotton-sarees',
    price: 3900,
    badge: 'Handwoven',
    regionSlug: 'tangail',
    hoursToMake: 28,
    colorKeys: ['indigo', 'green'],
    technique: { en: 'Fine 100-count cotton weave with extra-weft floral buti', bn: '১০০ কাউন্ট মিহি সুতিতে অতিরিক্ত পোড়েনের ফুল বুটি বুনন' },
    description: {
      en: 'Dyed in deep natural indigo vat baths and woven in Tangail with delicate silver-cream cotton motifs. Drapes effortlessly and grows softer after every wash.',
      bn: 'গাঢ় প্রাকৃতিক নীল রঙে রাঙানো ১০০ কাউন্ট সুতিতে টাঙ্গাইলের তাঁতে বোনা নীলাম্বরী শাড়ি। জমিন জুড়ে রয়েছে হালকা ক্রিম রঙের সুতি বুটির কাজ।'
    },
    fabricAndSize: { en: '100-count fine Tangail cotton · 12 haat (5.5m) + 0.85m blouse piece', bn: '১০০ কাউন্ট মিহি টাঙ্গাইল সুতি · ১২ হাত (৫.৫ মিটার) + ০.৮৫ মিটার ব্লাউজ পিস' }
  },
  {
    id: 'p15',
    name: { en: 'Padma-vine kantha cotton saree', bn: 'পদ্ম-লতা নকশিকাঁথা সুতি শাড়ি' },
    category: 'Sarees',
    subcategory: 'kantha-stitched-sarees',
    price: 6800,
    badge: 'Hand-stitched',
    regionSlug: 'jessore',
    hoursToMake: 36,
    colorKeys: ['indigo', 'turmeric'],
    technique: { en: 'Hand-embroidered padma (lotus) border & pallu running stitch', bn: 'পাড় ও আঁচলে হাতে তোলা পদ্ম-লতা নকশিকাঁথা ফোঁড়' },
    description: {
      en: 'Stitched in Jessore over 36 hours on midnight-indigo handloom cotton using turmeric and raw-cream threads. Every lotus petal along the aanchal is outlined in patient running stitches.',
      bn: 'গাঢ় নীল তাঁতের সুতি শাড়ির ওপর হলুদ ও ক্রিম সুতায় যশোরের শিল্পীদের ৩৬ ঘণ্টার পরিশ্রমে তোলা পদ্ম-লতা নকশিকাঁথা।'
    },
    fabricAndSize: { en: 'Handloom cotton with 6-ply kantha embroidery · 5.5m + 0.85m blouse piece', bn: 'তাঁতের সুতি কাপড়ে ৬-প্লাই সুতার কাঁথা ফোঁড় · ৫.৫ মিটার + ০.৮৫ মিটার ব্লাউজ পিস' }
  },
  {
    id: 'p16',
    name: { en: 'Shonar-khet turmeric kantha saree', bn: 'সোনার-ক্ষেত হলুদ কাঁথা শাড়ি' },
    category: 'Sarees',
    subcategory: 'kantha-stitched-sarees',
    price: 7200,
    badge: 'Limited drop',
    regionSlug: 'jessore',
    hoursToMake: 38,
    colorKeys: ['turmeric', 'terracotta'],
    technique: { en: 'Harvest-wave nakshi stitch across border and aanchal', bn: 'আঁচল ও পাড় জুড়ে ধানের শীষ ও লহরী কাঁথা ফোঁড়' },
    description: {
      en: 'Inspired by ripened autumn paddy fields, stitched in Jessore with madder-red and leaf-green motifs over warm turmeric-dyed cotton.',
      bn: 'হেমন্তের পাকা ধানের ক্ষেত থেকে অনুপ্রাণিত হয়ে হলুদ সুতি শাড়িতে লাল ও সবুজ সুতায় যশোরে হাতে তোলা নকশিকাঁথা শাড়ি।'
    },
    fabricAndSize: { en: 'Natural-dyed handloom cotton · 5.5m + 0.9m embroidered sleeve blouse piece', bn: 'প্রাকৃতিক রঙের তাঁতের সুতি · ৫.৫ মিটার + ফোঁড়ের কাজসহ ০.৯ মিটার ব্লাউজ পিস' }
  },
  {
    id: 'p17',
    name: { en: 'Madder-crimson Rajshahi silk saree', bn: 'ম্যাডার-লাল রাজশাহী সিল্ক শাড়ি' },
    category: 'Sarees',
    subcategory: 'rajshahi-mulberry-silk',
    price: 5600,
    badge: 'Handwoven',
    regionSlug: 'rajshahi',
    hoursToMake: 34,
    colorKeys: ['terracotta', 'turmeric'],
    technique: { en: 'Degummed mulberry silk weave with striped katan aanchal', bn: 'খাঁটি মালবেরি রেশমে ডোরাকাটা কাতান আঁচলের বুনন' },
    description: {
      en: 'Woven in Rajshahi in rich madder-terracotta mulberry silk with a warm turmeric-gold woven border. Holds a graceful, fluid drape for festive evenings.',
      bn: 'ম্যাডার-টেরাকোটা রঙের খাঁটি মালবেরি রেশমে রাজশাহীর তাঁতে বোনা সিল্ক শাড়ি, সাথে রয়েছে সোনালি-হলুদ পাড় ও ডোরাকাটা আঁচল।'
    },
    fabricAndSize: { en: '100% pure Rajshahi mulberry silk · 5.5m + 0.85m blouse piece', bn: '১০০% খাঁটি রাজশাহী মালবেরি সিল্ক · ৫.৫ মিটার + ০.৮৫ মিটার ব্লাউজ পিস' }
  },
  {
    id: 'p18',
    name: { en: 'Barendra leaf-green mulberry silk saree', bn: 'বরেন্দ্র পাতা-সবুজ রাজশাহী সিল্ক শাড়ি' },
    category: 'Sarees',
    subcategory: 'rajshahi-mulberry-silk',
    price: 5450,
    badge: 'Handwoven',
    regionSlug: 'rajshahi',
    hoursToMake: 30,
    colorKeys: ['green', 'turmeric'],
    technique: { en: 'Two-shuttle contrast border mulberry silk weave', bn: 'দুই মাকুতে কনট্রাস্ট পাড়ের মালবেরি সিল্ক বুনন' },
    description: {
      en: 'Lustrous forest-green mulberry silk paired with an antique turmeric and indigo temple border, handwoven in Rajshahi over thirty hours.',
      bn: 'পাতা-সবুজ মালবেরি সিল্কের সাথে হলুদ ও নীল পাড়ের সমন্বয়ে রাজশাহীর ৩০ ঘণ্টার বুননে তৈরি অনন্য সিল্ক শাড়ি।'
    },
    fabricAndSize: { en: '100% handloom mulberry silk · 5.5m + 0.85m contrast blouse piece', bn: '১০০% হস্তচালিত তাঁতের মালবেরি সিল্ক · ৫.৫ মিটার + ০.৮৫ মিটার ব্লাউজ পিস' }
  },
  {
    id: 'p19',
    name: { en: 'Indigo rain-stitch kantha stole', bn: 'নীল বৃষ্টি-ফোঁড় কাঁথা স্টোল' },
    category: 'Kantha',
    subcategory: 'kantha-stitched-stoles',
    price: 2350,
    badge: 'Hand-stitched',
    regionSlug: 'jessore',
    hoursToMake: 20,
    colorKeys: ['indigo', 'turmeric'],
    technique: { en: 'Monsoon diagonal running-stitch on indigo mulmul cotton', bn: 'নীল মলমল সুতিতে বর্ষার তির্যক কাঁথা ফোঁড়' },
    description: {
      en: 'Fine diagonal rows of raw-cotton and turmeric thread stitched across deep indigo mulmul by Jessore kantha artisans, evoking monsoon rain.',
      bn: 'গাঢ় নীল মলমল সুতির ওপর সাদা ও হলুদ সুতার তির্যক ফোঁড়ে যশোরের শিল্পীদের তৈরি বর্ষা-অনুপ্রাণিত স্টোল।'
    },
    fabricAndSize: { en: '100% handloom cotton mulmul · 200 cm × 70 cm · Hand-twisted fringe', bn: '১০০% তাঁতের সুতি মলমল · ২০০ সেমি × ৭০ সেমি · হাতে পাকানো ঝালর' },
    isGiftEligible: true
  },
  {
    id: 'p20',
    name: { en: 'Turmeric blossom kantha stole', bn: 'হলুদ ফুল-ফোঁড় কাঁথা স্টোল' },
    category: 'Kantha',
    subcategory: 'kantha-stitched-stoles',
    price: 2150,
    badge: 'Hand-stitched',
    regionSlug: 'jessore',
    hoursToMake: 17,
    colorKeys: ['turmeric', 'terracotta'],
    technique: { en: 'Floral phool-kantha clusters on unbleached raw cotton', bn: 'অব্লিচড কাঁচা সুতিতে ফুল-কাঁথা ফোঁড়ের নকশা' },
    description: {
      en: 'Soft raw-cotton stole embroidered in Jessore with warm turmeric and terracotta floral clusters at both ends. Adds a quiet handmade accent to kurtis or shirts.',
      bn: 'কাঁচা সুতি কাপড়ের দুই প্রান্তে হলুদ ও টেরাকোটা সুতার ফুল-কাঁথা নকশায় যশোরে তৈরি স্টোল। কুর্তি বা শার্টের সাথে পরার জন্য মানানসই।'
    },
    fabricAndSize: { en: '100% unbleached cotton · 198 cm × 68 cm', bn: '১০০% অব্লিচড সুতি · ১৯৮ সেমি × ৬৮ সেমি' },
    isGiftEligible: true
  },
  {
    id: 'p21',
    name: { en: 'Terracotta diamond kantha laptop sleeve', bn: 'টেরাকোটা ডায়মন্ড কাঁথা ল্যাপটপ স্লিভ' },
    category: 'Kantha',
    subcategory: 'kantha-laptop-sleeves',
    price: 1200,
    badge: 'Hand-stitched',
    regionSlug: 'jessore',
    hoursToMake: 12,
    colorKeys: ['terracotta', 'turmeric'],
    technique: { en: 'Diamond-grid quilted kantha over 6mm protective foam', bn: '৬ মিমি সুরক্ষা ফোমের ওপর ডায়মন্ড-গ্রিড কাঁথা কুইল্টিং' },
    description: {
      en: 'Stitched in Jessore using madder-terracotta handloom canvas quilted with cream and turmeric diamond stitches. Features a smooth brass zipper and charger pocket.',
      bn: 'ম্যাডার-টেরাকোটা তাঁতের ক্যানভাসের ওপর ক্রিম ও হলুদ সুতার ডায়মন্ড কুইল্টিংয়ে যশোরে তৈরি ল্যাপটপ স্লিভ। সাথে রয়েছে পিতলের চেইন ও চার্জার পকেট।'
    },
    fabricAndSize: { en: 'Handloom cotton canvas, 6mm foam cushion · Fits 13"–16" laptops', bn: 'তাঁতের সুতি ক্যানভাস ও ৬ মিমি ফোম প্যাডিং · ১৩"–১৬" ল্যাপটপের উপযোগী' },
    variants: [
      { id: '13-14', label: { en: '13" / 14" Laptop', bn: '১৩" / ১৪" ল্যাপটপ' } },
      { id: '15-16', label: { en: '15" / 16" Laptop', bn: '১৫" / ১৬" ল্যাপটপ' } }
    ],
    isGiftEligible: true
  },
  {
    id: 'p22',
    name: { en: 'Forest-stitch padded laptop sleeve', bn: 'পাতা-সবুজ প্যাডেড ল্যাপটপ স্লিভ' },
    category: 'Kantha',
    subcategory: 'kantha-laptop-sleeves',
    price: 1150,
    badge: 'Hand-stitched',
    regionSlug: 'jessore',
    hoursToMake: 11,
    colorKeys: ['green', 'indigo'],
    technique: { en: 'Concentric square kantha quilting on leaf-green cotton', bn: 'পাতা-সবুজ সুতি ক্যানভাসে বর্গাকার কাঁথা কুইল্টিং' },
    description: {
      en: 'Leaf-green handloom exterior quilted in Jessore with contrasting indigo running stitches and lined in soft brushed mulmul so your screen stays scratch-free.',
      bn: 'পাতা-সবুজ তাঁতের কাপড়ের ওপর নীল সুতার বর্গাকার কাঁথা ফোঁড়ে যশোরে তৈরি স্লিভ। ভেতরে রয়েছে নরম মলমল সুতির লাইনিং।'
    },
    fabricAndSize: { en: 'Handloom cotton exterior, brushed cotton lining · 35 cm × 25 cm', bn: 'তাঁতের সুতি বাইরের অংশ ও নরম সুতি লাইনিং · ৩৫ সেমি × ২৫ সেমি' },
    variants: [
      { id: '13-14', label: { en: '13" / 14" Laptop', bn: '১৩" / ১৪" ল্যাপটপ' } },
      { id: '15-16', label: { en: '15" / 16" Laptop', bn: '১৫" / ১৬" ল্যাপটপ' } }
    ]
  },
  {
    id: 'p23',
    name: { en: 'Nakshi kantha evening shawl', bn: 'নকশিকাঁথা সান্ধ্য শাল' },
    category: 'Kantha',
    subcategory: 'kantha-heirloom-wraps',
    price: 3400,
    badge: 'Hand-stitched',
    regionSlug: 'jessore',
    hoursToMake: 28,
    colorKeys: ['indigo', 'terracotta'],
    technique: { en: 'Two-layer cotton shawl with traditional nakshi border motifs', bn: 'দুই পরতের সুতি শালে ঐতিহ্যবাহী নকশি পাড়ের ফোঁড়' },
    description: {
      en: 'Two layers of soft handloom cotton stitched together in Jessore with geometric nakshi borders. Ideal for breezy winter evenings or air-conditioned lecture halls.',
      bn: 'দুই পরতের নরম তাঁতের সুতি কাপড় একসাথে গেঁথে যশোরে হাতে তোলা নকশি পাড়ের শাল। হালকা শীতের সন্ধ্যা বা এসি কক্ষের জন্য আরামদায়ক।'
    },
    fabricAndSize: { en: 'Double-layer handloom cotton · 215 cm × 85 cm', bn: 'দুই পরতের তাঁতের সুতি · ২১৫ সেমি × ৮৫ সেমি' }
  },
  {
    id: 'p24',
    name: { en: 'Lotus-medallion kantha throw wrap', bn: 'পদ্ম-মণ্ডল নকশিকাঁথা র‍্যাপ' },
    category: 'Kantha',
    subcategory: 'kantha-heirloom-wraps',
    price: 4200,
    badge: 'Limited drop',
    regionSlug: 'jessore',
    hoursToMake: 34,
    colorKeys: ['terracotta', 'turmeric'],
    technique: { en: 'Central shatadal (hundred-petal lotus) kantha embroidery', bn: 'মাঝখানে শতদল পদ্ম নকশার সূক্ষ্ম নকশিকাঁথা ফোঁড়' },
    description: {
      en: 'Features a classic hundred-petal lotus medallion stitched in Jessore over warm madder-dyed cotton. Can be worn as a generous wrap or draped over a reading chair.',
      bn: 'ম্যাডার-রঙা সুতি কাপড়ের কেন্দ্রে যশোরের শিল্পীদের ৩৪ ঘণ্টার পরিশ্রমে ফুটিয়ে তোলা শতদল পদ্ম নকশার র‍্যাপ।'
    },
    fabricAndSize: { en: '3-layer soft cotton mulmul · 220 cm × 95 cm', bn: '৩-পরতের নরম সুতি মলমল · ২২০ সেমি × ৯৫ সেমি' }
  },
  {
    id: 'p25',
    name: { en: 'Courtyard stitch cotton wrap', bn: 'উঠান-ফোঁড় সুতি শাল' },
    category: 'Kantha',
    subcategory: 'kantha-heirloom-wraps',
    price: 2950,
    badge: 'Hand-stitched',
    regionSlug: 'jessore',
    hoursToMake: 22,
    colorKeys: ['green', 'turmeric'],
    technique: { en: 'Parallel running-stitch bands in turmeric and leaf green', bn: 'হলুদ ও পাতা-সবুজ সুতায় সমান্তরাল কাঁথা ফোঁড়' },
    description: {
      en: 'Stitched in Jessore with rhythmic bands of turmeric and leaf-green running stitches on warm sand-colored cotton.',
      bn: 'বালি-রঙা সুতি কাপড়ের ওপর হলুদ ও পাতা-সবুজ সুতার ছন্দময় ফোঁড়ে যশোরে তৈরি হালকা শাল।'
    },
    fabricAndSize: { en: 'Double-layer combed cotton · 210 cm × 80 cm', bn: 'দুই পরতের উন্নত সুতি · ২১০ সেমি × ৮০ সেমি' }
  },
  {
    id: 'p26',
    name: { en: 'Kaptai wave community-woven stole', bn: 'কাপ্তাই-ঢেউ ঐতিহ্যবাহী বোনা স্টোল' },
    category: 'Community weaves',
    subcategory: 'community-pattern-stoles',
    price: 2050,
    badge: 'Community-made',
    regionSlug: 'hill-districts',
    hoursToMake: 15,
    colorKeys: ['indigo', 'turmeric'],
    technique: { en: 'Extra-weft wave motif on tension backstrap loom', bn: 'কোমর তাঁতে অতিরিক্ত পোড়েনের ঢেউ নকশা বুনন' },
    description: {
      en: 'Woven in Rangamati with indigo and turmeric ripple motifs inspired by morning light on Kaptai lake.',
      bn: 'কাপ্তাই হ্রদের সকালের ঢেউ থেকে অনুপ্রাণিত হয়ে রাঙ্গামাটির কোমর তাঁতে নীল ও হলুদ সুতায় বোনা স্টোল।'
    },
    fabricAndSize: { en: 'Combed cotton warp & weft · 195 cm × 65 cm', bn: 'উন্নত সুতি তানা ও পোড়েন · ১৯৫ সেমি × ৬৫ সেমি' },
    isGiftEligible: true
  },
  {
    id: 'p27',
    name: { en: 'Madder-stripe cooperative cotton stole', bn: 'ম্যাডার-স্ট্রাইপ সমবায় বোনা স্টোল' },
    category: 'Community weaves',
    subcategory: 'community-pattern-stoles',
    price: 1850,
    badge: 'Community-made',
    regionSlug: 'hill-districts',
    hoursToMake: 13,
    colorKeys: ['terracotta', 'green'],
    technique: { en: 'Warp-faced stripe weave with knotted tassels', bn: 'লম্বালম্বি তানা-স্ট্রাইপ বুনন ও হাতে বাঁধা ট্যাসেল' },
    description: {
      en: 'Crafted by hill-district weaving cooperatives using warm terracotta and leaf-green stripes on breathable combed cotton.',
      bn: 'টেরাকোটা ও পাতা-সবুজ ডোরাকাটা নকশায় পাহাড়ি অঞ্চলের নারী বুনন সমবায়ের তৈরি আরামদায়ক সুতি স্টোল।'
    },
    fabricAndSize: { en: '100% combed cotton · 192 cm × 64 cm', bn: '১০০% উন্নত সুতি · ১৯২ সেমি × ৬৪ সেমি' },
    isGiftEligible: true
  },
  {
    id: 'p28',
    name: { en: 'Backstrap-loom woven table runner', bn: 'কোমর তাঁতে বোনা টেবিল রানার' },
    category: 'Community weaves',
    subcategory: 'backstrap-loom-weaves',
    price: 1650,
    badge: 'Community-made',
    regionSlug: 'hill-districts',
    hoursToMake: 14,
    colorKeys: ['terracotta', 'indigo'],
    technique: { en: 'Dense 6-ply backstrap loom geometric weave', bn: '৬-প্লাই সুতায় কোমর তাঁতের ঘন জ্যামিতিক বুনন' },
    description: {
      en: 'A heavy-weave cotton table runner crafted on portable backstrap looms in the hill districts, featuring geometric diamond bands in terracotta and indigo.',
      bn: 'পাহাড়ি অঞ্চলের কোমর তাঁতে মোটা সুতি সুতায় বোনা টেবিল রানার, যাতে রয়েছে টেরাকোটা ও নীল রঙের জ্যামিতিক ডায়মন্ড পাড়।'
    },
    fabricAndSize: { en: 'Heavy backstrap-loom cotton · 150 cm × 36 cm · Fringed ends', bn: 'কোমর তাঁতের মোটা সুতি · ১৫০ সেমি × ৩৬ সেমি · ঝালর প্রান্ত' },
    isGiftEligible: true
  },
  {
    id: 'p29',
    name: { en: 'Bandarban woven shoulder wrap', bn: 'বান্দরবান কোমর-তাঁত শোল্ডার র‍্যাপ' },
    category: 'Community weaves',
    subcategory: 'backstrap-loom-weaves',
    price: 2450,
    badge: 'Community-made',
    regionSlug: 'hill-districts',
    hoursToMake: 19,
    colorKeys: ['green', 'turmeric'],
    technique: { en: 'Wide-panel backstrap weave with supplementary weft', bn: 'চওড়া প্যানেলে অতিরিক্ত পোড়েনের কোমর তাঁত বুনন' },
    description: {
      en: 'Woven in two joined panels in Bandarban, combining leaf-green cotton with bright turmeric geometric borders.',
      bn: 'বান্দরবানে দুই প্যানেলে বোনা শোল্ডার র‍্যাপ, যাতে পাতা-সবুজ জমিনের ওপর উজ্জ্বল হলুদ জ্যামিতিক পাড় রয়েছে।'
    },
    fabricAndSize: { en: 'Handwoven combed cotton · 205 cm × 78 cm', bn: 'হাতে বোনা উন্নত সুতি · ২০৫ সেমি × ৭৮ সেমি' }
  },
  {
    id: 'p30',
    name: { en: 'Indigo loom-stripe journal & book sleeve', bn: 'নীল কোমর-তাঁত ডায়েরি ও বুক স্লিভ' },
    category: 'Community weaves',
    subcategory: 'backstrap-loom-weaves',
    price: 850,
    badge: 'Community-made',
    regionSlug: 'hill-districts',
    hoursToMake: 7,
    colorKeys: ['indigo', 'terracotta'],
    technique: { en: 'Tightly beaten backstrap cotton cloth with loop button', bn: 'ঘন বুননের কোমর-তাঁত কাপড় ও সুতি লুপ বোতাম' },
    description: {
      en: 'Protects your favorite paperback or A5 notebook in transit, woven on a backstrap loom with a coconut-shell button closure.',
      bn: 'বই বা নোটবুক ব্যাগে সুরক্ষিত রাখার জন্য কোমর তাঁতে বোনা কাপড় ও নারকেলের বোতামে তৈরি বুক স্লিভ।'
    },
    fabricAndSize: { en: 'Backstrap handloom cotton · Fits A5 notebooks & standard paperbacks', bn: 'কোমর তাঁতের সুতি · এ৫ ডায়েরি ও বইয়ের মাপে তৈরি' },
    isGiftEligible: true
  },
  {
    id: 'p31',
    name: { en: 'Hill-zigzag woven cotton stole', bn: 'পাহাড়ি জিগজ্যাগ বুনন স্টোল' },
    category: 'Community weaves',
    subcategory: 'hill-motif-textiles',
    price: 2100,
    badge: 'Community-made',
    regionSlug: 'hill-districts',
    hoursToMake: 16,
    colorKeys: ['terracotta', 'indigo'],
    technique: { en: 'Chevron zigzag supplementary weft weave', bn: 'শেভরন জিগজ্যাগ নকশার ঐতিহ্যবাহী বুনন' },
    description: {
      en: 'Features bold hill-inspired zigzag bands in madder terracotta and turmeric across an indigo cotton base, woven in Rangamati and Bandarban.',
      bn: 'নীল সুতি জমিনের ওপর টেরাকোটা ও হলুদ জিগজ্যাগ নকশায় রাঙ্গামাটি ও বান্দরবানে বোনা ঐতিহ্যবাহী স্টোল।'
    },
    fabricAndSize: { en: '100% handwoven cotton · 196 cm × 66 cm', bn: '১০০% হাতে বোনা সুতি · ১৯৬ সেমি × ৬৬ সেমি' }
  },
  {
    id: 'p32',
    name: { en: 'Diamond-loom cushion cover pair', bn: 'ডায়মন্ড-বুনন কুশন কভার জোড়া' },
    category: 'Community weaves',
    subcategory: 'hill-motif-textiles',
    price: 1500,
    badge: 'Community-made',
    regionSlug: 'hill-districts',
    hoursToMake: 12,
    colorKeys: ['turmeric', 'green'],
    technique: { en: 'Geometric diamond-grid handloom weave', bn: 'জ্যামিতিক ডায়মন্ড-গ্রিড তাঁত বুনন' },
    description: {
      en: 'A pair of 16×16 inch cushion covers woven by hill-district artisan groups with raised geometric diamond motifs and envelope backs.',
      bn: 'উঁচু জ্যামিতিক ডায়মন্ড বুননে পাহাড়ি কারিগরদের তৈরি ১৬×১৬ ইঞ্চির দুটি কুশন কভারের সেট।'
    },
    fabricAndSize: { en: 'Heavy handwoven cotton · Set of 2 · 40 cm × 40 cm each', bn: 'মজবুত হাতে বোনা সুতি · ২টির সেট · প্রতিটি ৪০ সেমি × ৪০ সেমি' }
  },
  {
    id: 'p33',
    name: { en: 'Rangamati woven wall & table tapestry', bn: 'রাঙ্গামাটি বুনন ওয়াল ও টেবিল ট্যাপেস্ট্রি' },
    category: 'Community weaves',
    subcategory: 'hill-motif-textiles',
    price: 2600,
    badge: 'Limited drop',
    regionSlug: 'hill-districts',
    hoursToMake: 21,
    colorKeys: ['indigo', 'terracotta'],
    technique: { en: 'Multi-shuttle geometric motif weaving', bn: 'বহু-মাকুর জ্যামিতিক মোটিফ বুনন' },
    description: {
      en: 'A statement geometric textile piece woven in Rangamati over 21 hours, suitable as a center table mat or wooden-dowel wall hanging.',
      bn: '২১ ঘণ্টা ধরে রাঙ্গামাটির কোমর তাঁতে বোনা জ্যামিতিক নকশার বিশেষ বস্ত্র, যা টেবিল ম্যাট বা দেয়াল সজ্জায় ব্যবহার করা যায়।'
    },
    fabricAndSize: { en: 'Handspun cotton weave · 120 cm × 45 cm', bn: 'হাতে কাটা সুতির বুনন · ১২০ সেমি × ৪৫ সেমি' }
  },
  {
    id: 'p34',
    name: { en: 'Indigo wave kantha stationery pouch', bn: 'নীল লহরী কাঁথা স্টেশনারি পাউচ' },
    category: 'Accessories',
    subcategory: 'kantha-pouches',
    price: 580,
    badge: 'Hand-stitched',
    regionSlug: 'jessore',
    hoursToMake: 5,
    colorKeys: ['indigo', 'turmeric'],
    technique: { en: 'Dense wave running-stitch over cotton batting', bn: 'সুতি প্যাডিংয়ের ওপর ঘন লহরী কাঁথা ফোঁড়' },
    description: {
      en: 'Compact zip pouch stitched in Jessore to keep pens, earbuds, and flash drives organized in your backpack.',
      bn: 'ব্যাগের ভেতর কলম, ইয়ারবাড ও ছোট অনুষঙ্গ গুছিয়ে রাখার জন্য যশোরে তৈরি নীল লহরী কাঁথা পাউচ।'
    },
    fabricAndSize: { en: 'Quilted handloom cotton, brass zipper · 20 cm × 11 cm', bn: 'কুইল্টেড তাঁতের সুতি ও পিতলের চেইন · ২০ সেমি × ১১ সেমি' },
    isGiftEligible: true
  },
  {
    id: 'p35',
    name: { en: 'Terracotta quilted travel pouch', bn: 'টেরাকোটা কুইল্টেড ট্রাভেল পাউচ' },
    category: 'Accessories',
    subcategory: 'kantha-pouches',
    price: 750,
    badge: 'Hand-stitched',
    regionSlug: 'jessore',
    hoursToMake: 7,
    colorKeys: ['terracotta', 'green'],
    technique: { en: 'Box-corner quilted kantha stitch with wrist loop', bn: 'বক্স-কর্নার কুইল্টেড কাঁথা ফোঁড় ও হাতের ফিতা' },
    description: {
      en: 'A wide-base travel pouch with a cotton wrist strap and two interior slip pockets, hand-quilted in Jessore.',
      bn: 'হাতের ফিতা ও ভেতরে দুটি পকেটসহ ভ্রমণের অনুষঙ্গ রাখার জন্য যশোরে হাতে কুইল্ট করা চওড়া পাউচ।'
    },
    fabricAndSize: { en: 'Padded handloom cotton · 24 cm × 16 cm × 7 cm', bn: 'প্যাডেড তাঁতের সুতি · ২৪ সেমি × ১৬ সেমি × ৭ সেমি' },
    isGiftEligible: true
  },
  {
    id: 'p36',
    name: { en: 'Madder-red handloom campus tote', bn: 'ম্যাডার-লাল তাঁতের ক্যাম্পাস টোট ব্যাগ' },
    category: 'Accessories',
    subcategory: 'handloom-tote-bags',
    price: 980,
    badge: 'Handwoven',
    regionSlug: 'tangail',
    hoursToMake: 8,
    colorKeys: ['terracotta', 'indigo'],
    technique: { en: '4-ply pit-loom twill weave with gusset base', bn: '৪-প্লাই সুতায় গর্ত-তাঁতের মজবুত টুইল বুনন' },
    description: {
      en: 'Woven in Tangail from rich madder-terracotta yarn with indigo straps and a magnetic snap closure.',
      bn: 'ম্যাডার-টেরাকোটা সুতায় টাঙ্গাইলের তাঁতে বোনা মজবুত ক্যাম্পাস টোট ব্যাগ, সাথে রয়েছে নীল ফিতা ও ম্যাগনেটিক বোতাম।'
    },
    fabricAndSize: { en: '4-ply handloom cotton canvas · 36 cm × 40 cm × 11 cm', bn: '৪-প্লাই তাঁতের সুতি ক্যানভাস · ৩৬ সেমি × ৪০ সেমি × ১১ সেমি' },
    isGiftEligible: true
  },
  {
    id: 'p37',
    name: { en: 'Kantha-pocket handloom crossbody tote', bn: 'কাঁথা-পকেট তাঁতের ক্রসবডি টোট' },
    category: 'Accessories',
    subcategory: 'handloom-tote-bags',
    price: 1250,
    badge: 'Handwoven',
    regionSlug: 'tangail',
    hoursToMake: 10,
    colorKeys: ['green', 'turmeric'],
    technique: { en: 'Pit-loom canvas body with hand-stitched kantha front pocket', bn: 'তাঁতের ক্যানভাস বডি ও সামনে হাতে তোলা কাঁথা পকেট' },
    description: {
      en: 'A collaboration between Tangail handloom weavers and Jessore kantha stitchers, featuring both shoulder handles and a long crossbody strap.',
      bn: 'টাঙ্গাইলের তাঁত বুনন এবং যশোরের কাঁথা পকেটের সমন্বয়ে তৈরি কাঁধে ও ক্রসবডি হিসেবে ব্যবহার্য টোট ব্যাগ।'
    },
    fabricAndSize: { en: 'Heavy handloom canvas + kantha pocket · 34 cm × 38 cm × 9 cm', bn: 'মজবুত তাঁতের ক্যানভাস ও কাঁথা পকেট · ৩৪ সেমি × ৩৮ সেমি × ৯ সেমি' }
  },
  {
    id: 'p38',
    name: { en: 'Dhamrai river-clay jhumka & bangle set', bn: 'ধামরাই পোড়ামাটির ঝুমকা ও চুড়ি সেট' },
    category: 'Accessories',
    subcategory: 'terracotta-jewelry',
    price: 680,
    badge: 'Handmade',
    regionSlug: 'dhamrai',
    hoursToMake: 8,
    colorKeys: ['terracotta', 'indigo'],
    technique: { en: 'Kiln-fired river clay with natural indigo slip accents', bn: 'ভাটিতে পোড়ানো মাটির গয়নায় প্রাকৃতিক নীল রঙের ছোঁয়া' },
    description: {
      en: 'Hand-carved dome jhumka earrings paired with two cotton-wrapped terracotta accent bangles crafted in Dhamrai.',
      bn: 'ধামরাইয়ের মৃৎশিল্পীদের হাতে গড়া পোড়ামাটির ঝুমকা দুল এবং সুতি সুতায় মোড়ানো দুটি বালা চুড়ির সেট।'
    },
    fabricAndSize: { en: 'Kiln-fired terracotta, nickel-free hooks · Free size adjustable cord', bn: 'ভাটিতে পোড়ানো টেরাকোটা ও নিকেল-মুক্ত হুক · ফ্রি সাইজ' },
    isGiftEligible: true
  },
  {
    id: 'p39',
    name: { en: 'Nakshi-carved terracotta pendant choker', bn: 'নকশি-খোদাই টেরাকোটা চোকার মালা' },
    category: 'Accessories',
    subcategory: 'terracotta-jewelry',
    price: 780,
    badge: 'Handmade',
    regionSlug: 'dhamrai',
    hoursToMake: 10,
    colorKeys: ['terracotta', 'turmeric'],
    technique: { en: 'Stylus-carved jamdani diamond relief on clay medallion', bn: 'মাটির লকেটে কাঠের কলমে খোদাই করা জামদানি নকশা' },
    description: {
      en: 'A lightweight crescent terracotta choker carved with jamdani geometric motifs in Dhamrai and braided onto soft indigo and turmeric cotton cords.',
      bn: 'জামদানি জ্যামিতিক নকশা খোদাই করা ধামরাইয়ের হালকা টেরাকোটা চোকার মালা, যা নীল ও হলুদ সুতি ডোরিতে গাঁথা।'
    },
    fabricAndSize: { en: 'Hand-carved river clay, braided cotton cord · Adjustable 36–52 cm', bn: 'হাতে খোদাই করা পোড়ামাটি ও সুতি ডোরি · ৩৬–৫২ সেমি অ্যাডজাস্টেবল' },
    isGiftEligible: true
  },
  {
    id: 'p40',
    name: { en: 'Sylhet shital pati dining mat & coaster duo', bn: 'সিলেটি শীতল পাটির টেবিল ম্যাট ও কোস্টার সেট' },
    category: 'Accessories',
    subcategory: 'shital-pati-coasters',
    price: 1150,
    badge: 'Handwoven',
    regionSlug: 'sylhet',
    hoursToMake: 13,
    colorKeys: ['green', 'terracotta'],
    technique: { en: 'Fine split murta cane herringbone weave', bn: 'সূক্ষ্ম মুর্তা বেতের হেরিংবোন শীতল পাটি বুনন' },
    description: {
      en: 'Two woven murta cane table placemats and two matching tea coasters crafted in Sylhet, finished with madder-red handloom borders.',
      bn: 'সিলেটের পাটি শিল্পীদের হাতে বোনা দুটি শীতল পাটির টেবিল ম্যাট এবং দুটি কোস্টারের সেট, চারপাশে লাল তাঁতের বর্ডারসহ।'
    },
    fabricAndSize: { en: 'Natural murta cane · 2 Mats (42 × 30 cm) + 2 Coasters (10.5 × 10.5 cm)', bn: 'প্রাকৃতিক মুর্তা বেত · ২টি ম্যাট (৪২ × ৩০ সেমি) + ২টি কোস্টার' },
    isGiftEligible: true
  },
  {
    id: 'p41',
    name: { en: 'Indigo-trimmed shital pati desk tray & coasters', bn: 'নীল বর্ডার শীতল পাটির ডেস্ক ট্রে ও কোস্টার' },
    category: 'Accessories',
    subcategory: 'shital-pati-coasters',
    price: 890,
    badge: 'Handwoven',
    regionSlug: 'sylhet',
    hoursToMake: 9,
    colorKeys: ['indigo', 'turmeric'],
    technique: { en: 'Double-layered cane weave with stitched indigo cotton binding', bn: 'দুই পরতের বেত বুনন ও নীল সুতি পাড় সেলাই' },
    description: {
      en: 'Includes a structured cane catch-all tray for glasses or keys plus four matching tea coasters woven in Sylhet.',
      bn: 'চশমা বা চাবি রাখার জন্য একটি শীতল পাটির ডেস্ক ট্রে এবং চারটি টি-কোস্টারের সেট, সিলেটে হাতে বোনা।'
    },
    fabricAndSize: { en: 'Murta cane + indigo handloom trim · 1 Tray + 4 Coasters', bn: 'মুর্তা বেত ও নীল তাঁতের বর্ডার · ১টি ট্রে + ৪টি কোস্টার' },
    isGiftEligible: true
  },
  {
    id: 'p42',
    name: { en: 'Boishakhi Madder & Turmeric Gift Box', bn: 'বৈশাখী টেরাকোটা ও হলুদ উপহার বক্স' },
    category: 'Gift sets',
    subcategory: 'festival-gift-boxes',
    price: 2850,
    badge: 'Gift-ready',
    regionSlug: 'curated',
    hoursToMake: 23,
    colorKeys: ['terracotta', 'turmeric'],
    technique: { en: 'Curated blossom kantha stole + kantha pouch in jute gift box', bn: 'পাটের গিফট বক্সে ফুল-কাঁথা স্টোল ও কুইল্টেড পাউচ' },
    description: {
      en: 'Celebrates new beginnings with a Jessore turmeric blossom kantha stole and quilted pouch, packed in a handloom-ribboned jute box.',
      bn: 'যশোরের হলুদ ফুল-কাঁথা স্টোল এবং কুইল্টেড পাউচের সমন্বয়ে সাজানো বৈশাখী উপহার বক্স, সাথে আঞ্চলিক কারুশিল্পের কার্ড।'
    },
    fabricAndSize: { en: 'Includes 1 Kantha Stole + 1 Kantha Pouch + Jute Keepsake Box + Note Card', bn: '১টি কাঁথা স্টোল + ১টি কাঁথা পাউচ + পাটের গিফট বক্স + শুভেচ্ছা কার্ড' }
  },
  {
    id: 'p43',
    name: { en: 'Sharat Indigo Weaver’s Gift Box', bn: 'শরৎ নীল-তাঁত উপহার বক্স' },
    category: 'Gift sets',
    subcategory: 'festival-gift-boxes',
    price: 4400,
    badge: 'Gift-ready',
    regionSlug: 'curated',
    hoursToMake: 33,
    colorKeys: ['indigo', 'turmeric'],
    technique: { en: 'Tangail cotton saree + Dhamrai terracotta set in rigid keepsake box', bn: 'টাঙ্গাইল তাঁতের শাড়ি ও ধামরাই টেরাকোটা গয়নার উপহার বক্স' },
    description: {
      en: 'Pairs a Tangail 80-count cotton saree with a Dhamrai kiln-fired terracotta jewelry set inside our large festival keepsake box.',
      bn: 'টাঙ্গাইলের ৮০ কাউন্টের তাঁতের শাড়ি এবং ধামরাইয়ের পোড়ামাটির গয়না সেটের একটি রাজকীয় উৎসব উপহার বক্স।'
    },
    fabricAndSize: { en: 'Includes 1 Tangail Cotton Saree + 1 Terracotta Set + Large Jute Box + Cards', bn: '১টি টাঙ্গাইল সুতি শাড়ি + ১টি টেরাকোটা গয়না সেট + বড় গিফট বক্স + কার্ড' }
  },
  {
    id: 'p44',
    name: { en: 'Sylhet Tea-Table Memories Gift Set', bn: 'সিলেটি চায়ের আসর প্রবাসী উপহার সেট' },
    category: 'Gift sets',
    subcategory: 'diaspora-gift-sets',
    price: 2950,
    badge: 'Gift-ready',
    regionSlug: 'curated',
    hoursToMake: 27,
    colorKeys: ['green', 'terracotta'],
    technique: { en: 'Backstrap table runner + shital pati coasters + terracotta jhumkas', bn: 'কোমর তাঁত রানার, শীতল পাটি কোস্টার ও টেরাকোটা ঝুমকার সেট' },
    description: {
      en: 'Brings the warmth of a Bangladeshi afternoon tea table to apartments anywhere in the world. Combines a hill-district table runner, Sylhet coasters, and Dhamrai jhumkas.',
      bn: 'বিশ্বের যেকোনো প্রান্তে বসে দেশের বিকেলের চায়ের আড্ডার উষ্ণতা পেতে পাহাড়ি টেবিল রানার, সিলেটের শীতল পাটি কোস্টার ও ধামরাইয়ের ঝুমকার বিশেষ সেট।'
    },
    fabricAndSize: { en: 'Includes 1 Woven Runner + 4 Cane Coasters + 1 Jhumka Set + Travel Box', bn: '১টি টেবিল রানার + ৪টি শীতল পাটি কোস্টার + ১ জোড়া ঝুমকা + ট্রাভেল বক্স' }
  },
  {
    id: 'p45',
    name: { en: 'Dhaka-to-Home Scholar & Work Gift Set', bn: 'ঢাকা-টু-হোম ক্যাম্পাস ও ওয়ার্ক উপহার সেট' },
    category: 'Gift sets',
    subcategory: 'diaspora-gift-sets',
    price: 3450,
    badge: 'Gift-ready',
    regionSlug: 'curated',
    hoursToMake: 25,
    colorKeys: ['indigo', 'turmeric'],
    technique: { en: 'Tangail handloom tote + Jessore kantha laptop sleeve + kantha pouch', bn: 'টাঙ্গাইলের টোট ব্যাগ, যশোরের কাঁথা ল্যাপটপ স্লিভ ও পাউচের সেট' },
    description: {
      en: 'A thoughtful graduation or new-job gift set uniting a Tangail handloom tote bag with a padded Jessore kantha laptop sleeve and matching zip pouch.',
      bn: 'নতুন চাকরি বা শিক্ষাজীবনের শুরুতে উপহার দেওয়ার জন্য টাঙ্গাইলের তাঁতের টোট ব্যাগ এবং যশোরের কাঁথা ল্যাপটপ স্লিভ ও পাউচের পূর্ণাঙ্গ সেট।'
    },
    fabricAndSize: { en: 'Includes 1 Handloom Tote + 1 Kantha Laptop Sleeve + 1 Kantha Pouch + Gift Box', bn: '১টি তাঁতের টোট ব্যাগ + ১টি কাঁথা ল্যাপটপ স্লিভ + ১টি কাঁথা পাউচ + গিফট বক্স' }
  }
];

export const PRODUCTS = RAW_PRODUCTS.map(buildProduct);

// Sample customer reviews (regions & crafts only — no individual maker names)
export const SAMPLE_REVIEWS = [
  {
    id: 'rev-1',
    reviewer: { en: 'Nusrat J. · Dhaka', bn: 'নুসরাত জে. · ঢাকা' },
    productId: 'p01',
    productName: { en: 'Kantha-stitched stole', bn: 'কাঁথা স্টিচ স্টোল' },
    rating: 5,
    quote: {
      en: 'Knowing this Jessore kantha stole took 18 hours of hand stitching makes me reach for it every morning. The cotton breathes even in Dhaka humidity.',
      bn: 'যশোরের নকশিকাঁথা শিল্পীদের ১৮ ঘণ্টার হাতের ফোঁড়ে তৈরি এই স্টোলটি প্রতিদিন সকালেই পরতে ইচ্ছে করে। ঢাকার গরমেও সুতি কাপড়টি দারুণ আরামদায়ক।'
    }
  },
  {
    id: 'rev-2',
    reviewer: { en: 'Farhan A. · London / Sylhet', bn: 'ফারহান এ. · লন্ডন / সিলেট' },
    productId: 'p12',
    productName: { en: 'Diaspora Gift Set', bn: 'প্রবাসী উপহার সেট' },
    rating: 5,
    quote: {
      en: 'Ordered the Diaspora Gift Set for my sister in Uttara. She loved reading the regional craft cards from Rangamati, Jessore, and Sylhet.',
      bn: 'উত্তরায় আমার বোনের জন্য প্রবাসী উপহার সেটটি অর্ডার করেছিলাম। রাঙ্গামাটি, যশোর ও সিলেটের কারুশিল্প পরিচিতি কার্ডগুলো পড়ে সে ভীষণ খুশি হয়েছে।'
    }
  },
  {
    id: 'rev-3',
    reviewer: { en: 'Tasnim R. · Chittagong', bn: 'তাসনিম আর. · চট্টগ্রাম' },
    productId: 'p09',
    productName: { en: 'Kantha laptop sleeve', bn: 'কাঁথা ল্যাপটপ স্লিভ' },
    rating: 5,
    quote: {
      en: 'The padding on this Jessore kantha laptop sleeve is thick and reassuring, and the indigo running stitches always start conversations on campus.',
      bn: 'যশোরের কাঁথা ল্যাপটপ স্লিভটির প্যাডিং বেশ পুরু ও নিরাপদ, আর নীল সুতার ফোঁড়গুলো ক্যাম্পাসে সবার নজর কাড়ে।'
    }
  }
];

// Styled by you gallery — NO usernames, handles, or "(Sample)" labels (Change 5)
export const LIFESTYLE_GALLERY = [
  {
    id: 'sty-1',
    sceneType: 'stole-wearer',
    bgColor: '#F0E6D2',
    caption: {
      en: 'Kantha stole, campus day',
      bn: 'কাঁথা স্টোল, ক্যাম্পাসের দিন'
    },
    productId: 'p01'
  },
  {
    id: 'sty-2',
    sceneType: 'tote-chair',
    bgColor: '#E9DFCC',
    caption: {
      en: 'Tangail handloom tote, library desk',
      bn: 'টাঙ্গাইল তাঁতের টোট, লাইব্রেরির টেবিল'
    },
    productId: 'p06'
  },
  {
    id: 'sty-3',
    sceneType: 'saree-hanger',
    bgColor: '#F3E7D8',
    caption: {
      en: 'Tangail cotton saree, festive morning',
      bn: 'টাঙ্গাইল সুতি শাড়ি, উৎসবের সকাল'
    },
    productId: 'p03'
  },
  {
    id: 'sty-4',
    sceneType: 'sleeve-desk',
    bgColor: '#E7ECE6',
    caption: {
      en: 'Jessore kantha laptop sleeve & morning cha',
      bn: 'যশোরের কাঁথা ল্যাপটপ স্লিভ ও সকালের চা'
    },
    productId: 'p09'
  },
  {
    id: 'sty-5',
    sceneType: 'gift-table',
    bgColor: '#F2E5D5',
    caption: {
      en: 'Jute-wrapped gift box ready for home',
      bn: 'পাটের ফিতায় বাঁধা উপহার বক্স'
    },
    productId: 'p12'
  },
  {
    id: 'sty-6',
    sceneType: 'pouch-flatlay',
    bgColor: '#ECE4D3',
    caption: {
      en: 'Quilted kantha pouch, everyday essentials',
      bn: 'কুইল্টেড কাঁথা পাউচ, প্রতিদিনের সঙ্গী'
    },
    productId: 'p05'
  }
];
