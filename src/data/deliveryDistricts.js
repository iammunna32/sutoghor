/**
 * All 64 districts of Bangladesh grouped by 8 divisions (EN + BN),
 * with delivery timeframes and charges matching the Delivery & Returns page.
 */

export const FREE_DELIVERY_THRESHOLD = 3000;

export const DELIVERY_TIERS = {
  dhaka: { minDays: 2, maxDays: 3, charge: 80 },
  standard: { minDays: 3, maxDays: 5, charge: 130 }
};

export const DISTRICT_GROUPS = [
  {
    division: { en: 'Dhaka Division', bn: 'ঢাকা বিভাগ' },
    districts: [
      { id: 'dhaka', en: 'Dhaka', bn: 'ঢাকা', tier: 'dhaka' },
      { id: 'gazipur', en: 'Gazipur', bn: 'গাজীপুর', tier: 'dhaka' },
      { id: 'narayanganj', en: 'Narayanganj', bn: 'নারায়ণগঞ্জ', tier: 'dhaka' },
      { id: 'tangail', en: 'Tangail', bn: 'টাঙ্গাইল', tier: 'standard' },
      { id: 'narsingdi', en: 'Narsingdi', bn: 'নরসিংদী', tier: 'standard' },
      { id: 'munshiganj', en: 'Munshiganj', bn: 'মুন্সিগঞ্জ', tier: 'standard' },
      { id: 'manikganj', en: 'Manikganj', bn: 'মানিকগঞ্জ', tier: 'standard' },
      { id: 'kishoreganj', en: 'Kishoreganj', bn: 'কিশোরগঞ্জ', tier: 'standard' },
      { id: 'faridpur', en: 'Faridpur', bn: 'ফরিদপুর', tier: 'standard' },
      { id: 'gopalganj', en: 'Gopalganj', bn: 'গোপালগঞ্জ', tier: 'standard' },
      { id: 'madaripur', en: 'Madaripur', bn: 'মাদারীপুর', tier: 'standard' },
      { id: 'rajbari', en: 'Rajbari', bn: 'রাজবাড়ী', tier: 'standard' },
      { id: 'shariatpur', en: 'Shariatpur', bn: 'শরীয়তপুর', tier: 'standard' }
    ]
  },
  {
    division: { en: 'Chattogram Division', bn: 'চট্টগ্রাম বিভাগ' },
    districts: [
      { id: 'chattogram', en: 'Chattogram', bn: 'চট্টগ্রাম', tier: 'standard' },
      { id: 'coxs-bazar', en: "Cox's Bazar", bn: 'কক্সবাজার', tier: 'standard' },
      { id: 'cumilla', en: 'Cumilla', bn: 'কুমিল্লা', tier: 'standard' },
      { id: 'feni', en: 'Feni', bn: 'ফেনী', tier: 'standard' },
      { id: 'noakhali', en: 'Noakhali', bn: 'নোয়াখালী', tier: 'standard' },
      { id: 'lakshmipur', en: 'Lakshmipur', bn: 'লক্ষ্মীপুর', tier: 'standard' },
      { id: 'chandpur', en: 'Chandpur', bn: 'চাঁদপুর', tier: 'standard' },
      { id: 'brahmanbaria', en: 'Brahmanbaria', bn: 'ব্রাহ্মণবাড়িয়া', tier: 'standard' },
      { id: 'rangamati', en: 'Rangamati', bn: 'রাঙ্গামাটি', tier: 'standard' },
      { id: 'bandarban', en: 'Bandarban', bn: 'বান্দরবান', tier: 'standard' },
      { id: 'khagrachhari', en: 'Khagrachhari', bn: 'খাগড়াছড়ি', tier: 'standard' }
    ]
  },
  {
    division: { en: 'Rajshahi Division', bn: 'রাজশাহী বিভাগ' },
    districts: [
      { id: 'rajshahi', en: 'Rajshahi', bn: 'রাজশাহী', tier: 'standard' },
      { id: 'bogura', en: 'Bogura', bn: 'বগুড়া', tier: 'standard' },
      { id: 'pabna', en: 'Pabna', bn: 'পাবনা', tier: 'standard' },
      { id: 'sirajganj', en: 'Sirajganj', bn: 'সিরাজগঞ্জ', tier: 'standard' },
      { id: 'natore', en: 'Natore', bn: 'নাটোর', tier: 'standard' },
      { id: 'naogaon', en: 'Naogaon', bn: 'নওগাঁ', tier: 'standard' },
      { id: 'chapainawabganj', en: 'Chapainawabganj', bn: 'চাঁপাইনবাবগঞ্জ', tier: 'standard' },
      { id: 'joypurhat', en: 'Joypurhat', bn: 'জয়পুরহাট', tier: 'standard' }
    ]
  },
  {
    division: { en: 'Khulna Division', bn: 'খুলনা বিভাগ' },
    districts: [
      { id: 'khulna', en: 'Khulna', bn: 'খুলনা', tier: 'standard' },
      { id: 'jessore', en: 'Jessore (Jashore)', bn: 'যশোর', tier: 'standard' },
      { id: 'satkhira', en: 'Satkhira', bn: 'সাতক্ষীরা', tier: 'standard' },
      { id: 'bagerhat', en: 'Bagerhat', bn: 'বাগেরহাট', tier: 'standard' },
      { id: 'kushtia', en: 'Kushtia', bn: 'কুষ্টিয়া', tier: 'standard' },
      { id: 'jhenaidah', en: 'Jhenaidah', bn: 'ঝিনাইদহ', tier: 'standard' },
      { id: 'magura', en: 'Magura', bn: 'মাগুরা', tier: 'standard' },
      { id: 'narail', en: 'Narail', bn: 'নড়াইল', tier: 'standard' },
      { id: 'chuadanga', en: 'Chuadanga', bn: 'চুয়াডাঙ্গা', tier: 'standard' },
      { id: 'meherpur', en: 'Meherpur', bn: 'মেহেরপুর', tier: 'standard' }
    ]
  },
  {
    division: { en: 'Sylhet Division', bn: 'সিলেট বিভাগ' },
    districts: [
      { id: 'sylhet', en: 'Sylhet', bn: 'সিলেট', tier: 'standard' },
      { id: 'moulvibazar', en: 'Moulvibazar', bn: 'মৌলভীবাজার', tier: 'standard' },
      { id: 'habiganj', en: 'Habiganj', bn: 'হবিগঞ্জ', tier: 'standard' },
      { id: 'sunamganj', en: 'Sunamganj', bn: 'সুনামগঞ্জ', tier: 'standard' }
    ]
  },
  {
    division: { en: 'Barishal Division', bn: 'বরিশাল বিভাগ' },
    districts: [
      { id: 'barishal', en: 'Barishal', bn: 'বরিশাল', tier: 'standard' },
      { id: 'bhola', en: 'Bhola', bn: 'ভোলা', tier: 'standard' },
      { id: 'patuakhali', en: 'Patuakhali', bn: 'পটুয়াখালী', tier: 'standard' },
      { id: 'pirojpur', en: 'Pirojpur', bn: 'পিরোজপুর', tier: 'standard' },
      { id: 'jhalokathi', en: 'Jhalokathi', bn: 'ঝালকাঠি', tier: 'standard' },
      { id: 'barguna', en: 'Barguna', bn: 'বরগুনা', tier: 'standard' }
    ]
  },
  {
    division: { en: 'Rangpur Division', bn: 'রংপুর বিভাগ' },
    districts: [
      { id: 'rangpur', en: 'Rangpur', bn: 'রংপুর', tier: 'standard' },
      { id: 'dinajpur', en: 'Dinajpur', bn: 'দিনাজপুর', tier: 'standard' },
      { id: 'kurigram', en: 'Kurigram', bn: 'কুড়িগ্রাম', tier: 'standard' },
      { id: 'gaibandha', en: 'Gaibandha', bn: 'গাইবান্ধা', tier: 'standard' },
      { id: 'nilphamari', en: 'Nilphamari', bn: 'নীলফামারী', tier: 'standard' },
      { id: 'lalmonirhat', en: 'Lalmonirhat', bn: 'লালমনিরহাট', tier: 'standard' },
      { id: 'thakurgaon', en: 'Thakurgaon', bn: 'ঠাকুরগাঁও', tier: 'standard' },
      { id: 'panchagarh', en: 'Panchagarh', bn: 'পঞ্চগড়', tier: 'standard' }
    ]
  },
  {
    division: { en: 'Mymensingh Division', bn: 'ময়মনসিংহ বিভাগ' },
    districts: [
      { id: 'mymensingh', en: 'Mymensingh', bn: 'ময়মনসিংহ', tier: 'standard' },
      { id: 'jamalpur', en: 'Jamalpur', bn: 'জামালপুর', tier: 'standard' },
      { id: 'netrokona', en: 'Netrokona', bn: 'নেত্রকোণা', tier: 'standard' },
      { id: 'sherpur', en: 'Sherpur', bn: 'শেরপুর', tier: 'standard' }
    ]
  }
];

export const ALL_DISTRICTS = DISTRICT_GROUPS.flatMap((g) =>
  g.districts.map((d) => ({ ...d, division: g.division }))
);

const MONTHS_EN = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const MONTHS_BN = ['জানু', 'ফেব্রু', 'মার্চ', 'এপ্রিল', 'মে', 'জুন', 'জুলাই', 'আগস্ট', 'সেপ্টে', 'অক্টো', 'নভে', 'ডিসে'];

export const DELIVERY_DISTRICT_STORAGE_KEY = 'sutoghor_delivery_district';

export function getSavedDistrictId() {
  try {
    return localStorage.getItem(DELIVERY_DISTRICT_STORAGE_KEY) || 'dhaka';
  } catch {
    return 'dhaka';
  }
}

export function saveDistrictId(id) {
  try {
    localStorage.setItem(DELIVERY_DISTRICT_STORAGE_KEY, id);
  } catch {
    // ignore
  }
}

export function getDeliveryEstimate(districtId, orderAmount = 0, lang = 'bn') {
  const district = ALL_DISTRICTS.find((d) => d.id === districtId) || ALL_DISTRICTS[0];
  const tier = DELIVERY_TIERS[district.tier] || DELIVERY_TIERS.standard;
  const isFree = Number(orderAmount) >= FREE_DELIVERY_THRESHOLD;

  const today = new Date();
  const start = new Date(today);
  start.setDate(today.getDate() + tier.minDays);
  const end = new Date(today);
  end.setDate(today.getDate() + tier.maxDays);

  const sameMonth = start.getMonth() === end.getMonth();
  const sDay = start.getDate();
  const eDay = end.getDate();

  let dateRangeEn = sameMonth
    ? `${sDay} to ${eDay} ${MONTHS_EN[end.getMonth()]}`
    : `${sDay} ${MONTHS_EN[start.getMonth()]} to ${eDay} ${MONTHS_EN[end.getMonth()]}`;

  let dateRangeBn = sameMonth
    ? `${sDay} থেকে ${eDay} ${MONTHS_BN[end.getMonth()]}`
    : `${sDay} ${MONTHS_BN[start.getMonth()]} থেকে ${eDay} ${MONTHS_BN[end.getMonth()]}`;

  return {
    district,
    minDays: tier.minDays,
    maxDays: tier.maxDays,
    charge: isFree ? 0 : tier.charge,
    baseCharge: tier.charge,
    isFree,
    dateRange: lang === 'bn' ? dateRangeBn : dateRangeEn
  };
}
