import { readLeads, writeLeads } from './utils/csv.js';

const GENERIC_PREFIXES = [
  'info@', 'contact@', 'hello@', 'hi@', 'sales@', 'enquiry@', 'enquiries@',
  'inquiry@', 'inquiries@', 'admin@', 'office@', 'support@', 'help@',
  'service@', 'mail@', 'general@', 'reception@', 'bookings@', 'booking@',
  'appointments@', 'appointment@', 'marketing@', 'hr@', 'careers@', 'jobs@',
];

function isNamedEmail(email) {
  if (!email) return false;
  const lower = email.toLowerCase();
  return !GENERIC_PREFIXES.some((p) => lower.startsWith(p));
}

function tierOf(lead) {
  const reviews = Number(lead.reviewsCount || 0);
  const rating = Number(lead.rating || 0);
  const namedEmail = isNamedEmail(lead.email);
  const anyEmail = !!lead.email;
  const sweetSpot = reviews >= 30 && reviews <= 300;
  const okSize = reviews >= 30 && reviews <= 800;
  const isSaudi = (lead.country || '').toLowerCase().includes('saudi');

  if (sweetSpot && namedEmail && rating >= 4.0) return 1;
  if (sweetSpot && anyEmail && rating >= 4.0) return 2;
  if (okSize && anyEmail && rating >= 3.5) return 3;
  if (anyEmail) return 4;
  if (isSaudi && reviews >= 10) return 5;
  return 6;
}

function leadScore(lead) {
  const reviews = Number(lead.reviewsCount || 0);
  const rating = Number(lead.rating || 0);
  const isSaudi = (lead.country || '').toLowerCase().includes('saudi');
  const saudiBoost = isSaudi ? 0.5 : 0;
  return Math.log10(reviews + 1) * rating + saudiBoost;
}

function main() {
  const leads = readLeads();
  const tagged = leads.map((l) => ({ ...l, _tier: tierOf(l), _score: leadScore(l) }));

  tagged.sort((a, b) => {
    if (a._tier !== b._tier) return a._tier - b._tier;
    return b._score - a._score;
  });

  const counts = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0, 6: 0 };
  for (const l of tagged) counts[l._tier]++;

  const cleaned = tagged.map(({ _tier, _score, ...rest }) => {
    const tierTag = `tier:${_tier}`;
    let notes = rest.notes || '';
    notes = notes.replace(/(^|\s)tier:\d(?=\s|$)/g, '').trim();
    notes = notes ? `${tierTag} ${notes}` : tierTag;
    return { ...rest, notes };
  });

  writeLeads(cleaned);

  console.log('=== LEAD TIERS (best → worst) ===');
  console.log(`Tier 1 (sweet spot 30-300 reviews + named email + 4.0+): ${counts[1]}  ⭐ HOT`);
  console.log(`Tier 2 (sweet spot + any email + 4.0+):                  ${counts[2]}  ✅ Strong`);
  console.log(`Tier 3 (30-800 reviews + email + 3.5+):                  ${counts[3]}  📨 Good`);
  console.log(`Tier 4 (any email):                                      ${counts[4]}  📭 OK`);
  console.log(`Tier 5 (Saudi without email, 10+ reviews):               ${counts[5]}  📱 WhatsApp only`);
  console.log(`Tier 6 (rest):                                           ${counts[6]}  🚫 skip`);
  console.log(`\nTotal: ${tagged.length} leads, sorted in CSV (best first)`);
}

main();
