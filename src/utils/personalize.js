const BUSINESS_WORDS = new Set([
  'al','el','la','le','the','a','an','dr','mr','mrs','ms',
  'nas','dacha','pearl','harbor','gravity','district','metropolitan','crossroads',
  'royal','golden','elite','prime','premium','luxury','noble','united',
  'gulf','arabian','emirates','arab','dubai','abu','riyadh',
  'international','global','national','central','first','new','my',
  're','realty','real','estate','properties','property','homes','home',
  'medical','dental','health','care','clinic','clinics','center','centre','hospital',
  'salon','spa','beauty','gym','fitness','fashion','boutique','store','shop',
  'llc','ltd','group','co','company','broker','brokerage','brokers','agency','agents','agent',
]);

export function casualName(rawName) {
  if (!rawName) return '';
  let name = String(rawName).trim();
  name = name.replace(/^(mr|mrs|ms|dr|eng|sir|madam)\.?\s+/i, '');
  const first = name.split(/[\s,&]+/)[0];
  if (!first) return '';
  return first.charAt(0).toUpperCase() + first.slice(1).toLowerCase();
}

function looksLikePersonName(candidate) {
  if (!candidate) return false;
  const lower = candidate.toLowerCase();
  if (BUSINESS_WORDS.has(lower)) return false;
  if (candidate.length <= 2) return false;
  if (/[^a-zA-Z]/.test(candidate)) return false;
  if (/^[A-Z]+$/.test(candidate)) return false;
  return true;
}

export function buildGreeting(lead) {
  const nm = casualName(lead.firstName || '');
  if (looksLikePersonName(nm)) return `Hi ${nm}`;
  return 'Hello';
}

const BUSINESS_TYPE_ARABIC = {
  'dental clinic': 'عيادات الأسنان',
  'real estate agent': 'مكاتب العقارات',
  'real estate agency': 'مكاتب العقارات',
  'medical clinic': 'العيادات الطبية',
  'cosmetic clinic': 'عيادات التجميل',
  'aesthetic clinic': 'عيادات التجميل',
  'dermatology clinic': 'عيادات الجلدية',
  'beauty salon': 'صالونات التجميل',
  'gym': 'الصالات الرياضية',
  'fitness': 'الصالات الرياضية',
  'boutique': 'البوتيكات',
  'fashion store': 'محلات الأزياء',
  'business': 'المنشآت',
};

const CITY_ARABIC = {
  'riyadh': 'الرياض',
  'jeddah': 'جدة',
  'dammam': 'الدمام',
  'khobar': 'الخبر',
  'mecca': 'مكة',
  'medina': 'المدينة',
  'dubai': 'دبي',
  'abu dhabi': 'أبوظبي',
  'sharjah': 'الشارقة',
  'ajman': 'عجمان',
};

export function fillTemplate(template, lead) {
  const greeting = buildGreeting(lead);
  const samplesUrl = process.env.FASHION_SAMPLES_URL?.trim() || '';
  const voicePortfolio = process.env.VOICE_AGENT_PORTFOLIO_URL?.trim() || '';
  const samplesLine = samplesUrl
    ? `You can see a few samples of my work here: ${samplesUrl}\n\n`
    : '';
  const businessTypeRaw = lead.businessType || 'business';
  const cityRaw = lead.city || 'your city';
  const businessTypeAr = BUSINESS_TYPE_ARABIC[businessTypeRaw.toLowerCase()] || 'المنشآت';
  const cityAr = CITY_ARABIC[cityRaw.toLowerCase()] || cityRaw;
  const vars = {
    greeting,
    firstName: looksLikePersonName(casualName(lead.firstName || '')) ? casualName(lead.firstName) : 'there',
    businessName: lead.businessName || 'your business',
    businessType: businessTypeRaw,
    businessTypeAr,
    city: cityRaw,
    cityAr,
    reviewsLine: buildReviewsLine(lead),
    samplesLine,
    samplesUrl,
    voicePortfolio,
  };
  return template.replace(/\{(\w+)\}/g, (_, k) => vars[k] ?? '');
}

function buildReviewsLine(lead) {
  if (lead.reviewsCount && Number(lead.reviewsCount) > 10) {
    const r = lead.rating ? ` (${lead.rating} stars)` : '';
    return ` — saw you have ${lead.reviewsCount} reviews${r}, nice`;
  }
  return '';
}

export function randomDelay(minSec, maxSec) {
  const ms = (Math.random() * (maxSec - minSec) + minSec) * 1000;
  return new Promise((r) => setTimeout(r, ms));
}

export function pickVariant(lead, count) {
  if (count <= 1) return 0;
  const seed = String(lead.id || lead.businessName || '');
  let h = 0;
  for (let i = 0; i < seed.length; i++) h = (h * 31 + seed.charCodeAt(i)) >>> 0;
  return h % count;
}

export function pickFromArrayOrString(value, lead) {
  if (Array.isArray(value)) return value[pickVariant(lead, value.length)];
  return value;
}

export function hasArabicChars(s) {
  return /[؀-ۿ]/.test(String(s || ''));
}

export function withinSendingHours(timezone = 'Asia/Dubai') {
  const hour = Number(
    new Date().toLocaleString('en-US', { timeZone: timezone, hour: 'numeric', hour12: false })
  );
  return hour >= 9 && hour < 19;
}
