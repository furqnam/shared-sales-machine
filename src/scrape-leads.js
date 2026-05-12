import 'dotenv/config';
import { ApifyClient } from 'apify-client';
import fs from 'node:fs';
import path from 'node:path';
import { upsertLeads } from './utils/csv.js';

const client = new ApifyClient({ token: process.env.APIFY_TOKEN });

const SEARCHES = {
  'voice-agent': [
    { query: 'real estate brokerage Dubai Marina', city: 'Dubai', country: 'UAE' },
    { query: 'real estate brokerage Business Bay Dubai', city: 'Dubai', country: 'UAE' },
    { query: 'real estate broker Jumeirah Dubai', city: 'Dubai', country: 'UAE' },
    { query: 'dental clinic Jumeirah Dubai', city: 'Dubai', country: 'UAE' },
    { query: 'cosmetic dental clinic Dubai', city: 'Dubai', country: 'UAE' },
    { query: 'dermatology clinic Dubai', city: 'Dubai', country: 'UAE' },
    { query: 'aesthetic clinic Dubai', city: 'Dubai', country: 'UAE' },
    { query: 'real estate agency Abu Dhabi Corniche', city: 'Abu Dhabi', country: 'UAE' },
    { query: 'real estate brokerage Riyadh', city: 'Riyadh', country: 'Saudi Arabia' },
    { query: 'dental clinic Riyadh Olaya', city: 'Riyadh', country: 'Saudi Arabia' },
  ],
  'voice-agent-saudi': [
    { query: 'dental clinic Olaya Riyadh', city: 'Riyadh', country: 'Saudi Arabia' },
    { query: 'dental clinic Al Malqa Riyadh', city: 'Riyadh', country: 'Saudi Arabia' },
    { query: 'cosmetic dental clinic Riyadh', city: 'Riyadh', country: 'Saudi Arabia' },
    { query: 'dermatology clinic Riyadh', city: 'Riyadh', country: 'Saudi Arabia' },
    { query: 'aesthetic clinic Riyadh', city: 'Riyadh', country: 'Saudi Arabia' },
    { query: 'real estate office Riyadh Al Olaya', city: 'Riyadh', country: 'Saudi Arabia' },
    { query: 'dental clinic Jeddah', city: 'Jeddah', country: 'Saudi Arabia' },
    { query: 'cosmetic clinic Jeddah', city: 'Jeddah', country: 'Saudi Arabia' },
    { query: 'real estate office Jeddah Al Hamra', city: 'Jeddah', country: 'Saudi Arabia' },
    { query: 'dental clinic Khobar', city: 'Khobar', country: 'Saudi Arabia' },
    { query: 'medical clinic Dammam', city: 'Dammam', country: 'Saudi Arabia' },
    { query: 'beauty salon Riyadh ladies', city: 'Riyadh', country: 'Saudi Arabia' },
  ],
  'fashion-ads': [
    { query: 'abaya boutique Dubai', city: 'Dubai', country: 'UAE' },
    { query: 'modest fashion brand Dubai', city: 'Dubai', country: 'UAE' },
    { query: 'designer boutique Dubai Mall', city: 'Dubai', country: 'UAE' },
    { query: 'womens fashion boutique Jumeirah', city: 'Dubai', country: 'UAE' },
    { query: 'kaftan boutique Dubai', city: 'Dubai', country: 'UAE' },
    { query: 'abaya designer Riyadh', city: 'Riyadh', country: 'Saudi Arabia' },
    { query: 'fashion boutique Jeddah', city: 'Jeddah', country: 'Saudi Arabia' },
    { query: 'luxury fashion boutique Riyadh', city: 'Riyadh', country: 'Saudi Arabia' },
  ],
  'fashion-ads-saudi': [
    { query: 'abaya store Riyadh', city: 'Riyadh', country: 'Saudi Arabia' },
    { query: 'abaya designer Jeddah', city: 'Jeddah', country: 'Saudi Arabia' },
    { query: 'womens boutique Riyadh', city: 'Riyadh', country: 'Saudi Arabia' },
    { query: 'modest fashion Riyadh', city: 'Riyadh', country: 'Saudi Arabia' },
    { query: 'kaftan designer Jeddah', city: 'Jeddah', country: 'Saudi Arabia' },
    { query: 'fashion boutique Khobar', city: 'Khobar', country: 'Saudi Arabia' },
    { query: 'abaya boutique Dammam', city: 'Dammam', country: 'Saudi Arabia' },
    { query: 'designer abaya Mecca', city: 'Mecca', country: 'Saudi Arabia' },
  ],
};

const LIMIT_PER_SEARCH = Number(process.env.SCRAPE_LIMIT_PER_QUERY || 50);

const QUALITY = {
  minReviews: Number(process.env.QUALITY_MIN_REVIEWS || 15),
  maxReviews: Number(process.env.QUALITY_MAX_REVIEWS || 3000),
  minRating: Number(process.env.QUALITY_MIN_RATING || 3.5),
  requireWebsite: (process.env.QUALITY_REQUIRE_WEBSITE || 'true') === 'true',
};

function passesQualityGate(place) {
  const reviews = Number(place.reviewsCount || 0);
  const rating = Number(place.totalScore || 0);
  const website = place.website || '';
  if (reviews < QUALITY.minReviews) return { ok: false, reason: `reviews<${QUALITY.minReviews}` };
  if (reviews > QUALITY.maxReviews) return { ok: false, reason: `reviews>${QUALITY.maxReviews} (too big)` };
  if (rating < QUALITY.minRating) return { ok: false, reason: `rating<${QUALITY.minRating}` };
  if (QUALITY.requireWebsite && !website) return { ok: false, reason: 'no website' };
  return { ok: true };
}

function leadScore(lead) {
  const reviews = Number(lead.reviewsCount || 0);
  const rating = Number(lead.rating || 0);
  return Math.log10(reviews + 1) * rating;
}

async function runGoogleMapsScraper(query, country) {
  console.log(`\n🔍 Scraping: "${query}"`);
  const input = {
    searchStringsArray: [query],
    maxCrawledPlacesPerSearch: LIMIT_PER_SEARCH,
    language: 'en',
    countryCode: country === 'UAE' ? 'ae' : country === 'Saudi Arabia' ? 'sa' : '',
    scrapePlaceDetailPage: true,
    scrapeReviewsPersonalData: false,
    skipClosedPlaces: true,
  };

  const run = await client.actor('compass/crawler-google-places').call(input, {
    memory: 2048,
    timeout: 600,
  });
  const { items } = await client.dataset(run.defaultDatasetId).listItems();
  console.log(`   ✓ Got ${items.length} places`);
  return items;
}

function mapPlaceToLead({ place, query, city, country, campaign }) {
  const phone = place.phone || place.phoneUnformatted || '';
  const website = place.website || '';
  const email = extractEmailFromPlace(place);
  const businessType = inferBusinessType(query);

  return {
    businessName: place.title || '',
    firstName: '',
    phone,
    whatsapp: phone,
    email,
    businessType,
    city,
    country,
    website,
    instagram: '',
    reviewsCount: place.reviewsCount ?? '',
    rating: place.totalScore ?? '',
    campaign,
    status: 'New',
    notes: '',
  };
}

function extractEmailFromPlace(place) {
  const all = JSON.stringify(place);
  const match = all.match(/[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/);
  return match ? match[0] : '';
}

function inferBusinessType(query) {
  const q = query.toLowerCase();
  if (q.includes('real estate')) return 'real estate agent';
  if (q.includes('dental')) return 'dental clinic';
  if (q.includes('salon')) return 'beauty salon';
  if (q.includes('gym')) return 'gym';
  if (q.includes('boutique')) return 'boutique';
  if (q.includes('clothing')) return 'clothing brand';
  if (q.includes('fashion')) return 'fashion store';
  return 'business';
}

async function main() {
  const queriesKey = process.env.SCRAPE_QUERIES || process.env.ACTIVE_CAMPAIGN || 'voice-agent';
  const storeAs = process.env.STORE_AS_CAMPAIGN || queriesKey.replace(/-saudi$/, '').replace(/-uae$/, '');
  const searches = SEARCHES[queriesKey];
  if (!searches) {
    console.error(`No searches defined for: ${queriesKey}. Available: ${Object.keys(SEARCHES).join(', ')}`);
    process.exit(1);
  }
  console.log(`\n🎯 Query set: ${queriesKey}  →  storing as campaign: ${storeAs}`);
  console.log(`📍 Running ${searches.length} searches (up to ${LIMIT_PER_SEARCH} results each)`);

  const allLeads = [];
  let raw = 0, dropped = 0;
  for (const s of searches) {
    try {
      const items = await runGoogleMapsScraper(s.query, s.country);
      raw += items.length;
      let kept = 0;
      for (const place of items) {
        const gate = passesQualityGate(place);
        if (!gate.ok) { dropped++; continue; }
        allLeads.push(mapPlaceToLead({ place, query: s.query, city: s.city, country: s.country, campaign: storeAs }));
        kept++;
      }
      console.log(`   ⭐ Quality kept: ${kept}/${items.length}`);
      const file = path.resolve('data/scraped', `${queriesKey}-${s.query.replace(/[^a-z0-9]/gi, '_')}.json`);
      fs.writeFileSync(file, JSON.stringify(items, null, 2));
    } catch (err) {
      console.error(`   ✗ Failed: ${s.query} — ${err.message}`);
    }
  }

  allLeads.sort((a, b) => leadScore(b) - leadScore(a));

  const { added, skipped, total } = upsertLeads(allLeads);
  console.log(`\n📊 Raw scraped: ${raw}, dropped by quality gate: ${dropped}, kept: ${allLeads.length}`);
  console.log(`✅ Added ${added} new leads, skipped ${skipped} duplicates. Total in CRM: ${total}`);
  if (allLeads.length > 0) {
    console.log(`\n🏆 Top 5 leads by quality score:`);
    allLeads.slice(0, 5).forEach((l, i) => {
      console.log(`   ${i + 1}. ${l.businessName} — ${l.reviewsCount}★${l.rating} (${l.city})`);
    });
  }
}

main().catch((err) => {
  console.error('Fatal:', err);
  process.exit(1);
});
