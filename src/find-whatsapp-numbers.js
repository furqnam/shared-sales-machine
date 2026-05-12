import 'dotenv/config';
import fs from 'node:fs';
import { stringify } from 'csv-stringify/sync';
import { parse } from 'csv-parse/sync';
import { readLeads, updateLead } from './utils/csv.js';

const TARGET = Number(process.argv[2] || 10);
const COUNTRY_FILTER = process.argv[3] || ''; // e.g. "Saudi Arabia" or "UAE"
const OUTPUT_CSV = 'whatsapp-verified-leads.csv';
const TIMEOUT_MS = 8000;
const PAGES = [
  '', '/contact', '/contact-us', '/contactus', '/about',
  // Arabic / Saudi-friendly pages
  '/ar', '/ar/contact', '/ar/contact-us',
  '/book', '/booking', '/appointment', '/book-appointment',
  '/ar/book', '/ar/booking', '/ar/appointment',
  '/contact-en', '/en/contact', '/en/contact-us',
];

// Saudi mobile: +9665X… | UAE mobile: +9715X (0,2,4,5,6,8)
const MOBILE_RE = /^(9665\d{8}|9715[02456 8]\d{7})$/;

function normalize(num) {
  let d = String(num || '').replace(/\D/g, '');
  if (d.startsWith('00')) d = d.slice(2);
  if (d.startsWith('0') && d.length === 10) {
    // local format like 0501234567 — can't tell country, skip
    return null;
  }
  return d;
}

function isMobile(d) {
  return d && MOBILE_RE.test(d);
}

function extractCandidates(html) {
  const found = new Set();
  const patterns = [
    /wa\.me\/(\+?\d[\d\s-]{6,})/gi,
    /api\.whatsapp\.com\/send\?phone=(\+?\d[\d\s-]{6,})/gi,
    /web\.whatsapp\.com\/send\?phone=(\+?\d[\d\s-]{6,})/gi,
    /["'\s]whatsapp[^"'<>]{0,30}?(\+?\d[\d\s-]{8,})/gi,
    /tel:(\+?\d[\d\s-]{6,})/gi,
  ];
  for (const re of patterns) {
    let m;
    while ((m = re.exec(html)) !== null) {
      const d = normalize(m[1]);
      if (d) found.add(d);
    }
  }
  return [...found];
}

async function fetchWithTimeout(url) {
  const ctrl = new AbortController();
  const t = setTimeout(() => ctrl.abort(), TIMEOUT_MS);
  try {
    const res = await fetch(url, {
      signal: ctrl.signal,
      redirect: 'follow',
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/120',
        'Accept': 'text/html,application/xhtml+xml',
      },
    });
    if (!res.ok) return null;
    return await res.text();
  } catch {
    return null;
  } finally {
    clearTimeout(t);
  }
}

async function probeWebsite(siteUrl) {
  let base;
  try { base = new URL(siteUrl); } catch { return []; }
  const candidates = new Set();
  for (const p of PAGES) {
    const url = new URL(p, base).href;
    const html = await fetchWithTimeout(url);
    if (!html) continue;
    for (const c of extractCandidates(html)) candidates.add(c);
    if ([...candidates].some(isMobile)) break; // got one, stop probing this site
  }
  return [...candidates].filter(isMobile);
}

async function main() {
  const leads = readLeads();
  const queue = leads
    .filter((l) => l.campaign === (process.env.ACTIVE_CAMPAIGN || 'voice-agent'))
    .filter((l) => !['Dead', 'Closed', 'Not interested', 'Contacted'].includes(l.status))
    .filter((l) => !l.whatsappSentAt)
    .filter((l) => l.website && l.website.startsWith('http'))
    .filter((l) => !COUNTRY_FILTER || (l.country || '').toLowerCase().includes(COUNTRY_FILTER.toLowerCase()));

  // Load already-found numbers from output CSV so we don't duplicate
  const existing = fs.existsSync(OUTPUT_CSV)
    ? parse(fs.readFileSync(OUTPUT_CSV), { columns: true })
    : [];
  const existingWA = new Set(existing.map((r) => normalize(r.whatsapp)).filter(Boolean));

  // Prioritize real estate (personal numbers, decision-makers) first
  queue.sort((a, b) => {
    const aRE = /real estate/i.test(a.businessType || '');
    const bRE = /real estate/i.test(b.businessType || '');
    if (aRE !== bRE) return aRE ? -1 : 1;
    return (Number(b.reviewsCount) || 0) - (Number(a.reviewsCount) || 0);
  });

  console.log(`🔎 Scanning ${queue.length} websites for verified WhatsApp numbers (target: ${TARGET})...`);
  console.log(`   Already in ${OUTPUT_CSV}: ${existing.length}\n`);

  const found = [];
  const newRows = [];
  let scanned = 0;

  for (const lead of queue) {
    scanned++;
    process.stdout.write(`[${scanned}/${queue.length}] ${lead.businessName.slice(0, 50)}... `);
    const nums = await probeWebsite(lead.website);
    if (nums.length === 0) {
      console.log('—');
      continue;
    }
    const best = nums[0];
    if (existingWA.has(best)) {
      console.log(`✓ +${best} (already in output, skip)`);
      continue;
    }
    const formatted = '+' + best;
    const oldWa = lead.whatsapp || '';
    const oldDigits = normalize(oldWa);
    const changed = oldDigits !== best;
    console.log(`✓ ${formatted}${changed ? ' (NEW)' : ' (confirmed)'}`);
    found.push({ id: lead.id, business: lead.businessName, city: lead.city, oldWa, newWa: formatted, changed });
    existingWA.add(best);

    updateLead(lead.id, {
      whatsapp: formatted,
      notes: (lead.notes ? lead.notes + '; ' : '') + 'wa-verified:website',
    });

    newRows.push({
      businessName: lead.businessName,
      whatsapp: formatted,
      city: lead.city,
      country: lead.country,
      businessType: lead.businessType,
      reviewsCount: lead.reviewsCount,
      rating: lead.rating,
      website: lead.website,
      email: lead.email,
      source: 'wa-verified:website',
    });

    if (found.length >= TARGET) break;
  }

  // Append to output CSV
  if (newRows.length > 0) {
    const all = [...existing, ...newRows];
    fs.writeFileSync(OUTPUT_CSV, stringify(all, { header: true }));
    console.log(`\n💾 Appended ${newRows.length} new rows → ${OUTPUT_CSV} (total: ${all.length})`);
  }

  console.log(`\n========== RESULTS ==========`);
  console.log(`Scanned: ${scanned} sites`);
  console.log(`Found:   ${found.length} verified mobile WhatsApp numbers\n`);
  for (const f of found) {
    console.log(`  • ${f.business} (${f.city})`);
    console.log(`      ${f.changed ? `OLD: ${f.oldWa || '(none)'}\n      NEW: ${f.newWa}` : f.newWa}`);
  }
}

main().catch((e) => { console.error('Fatal:', e); process.exit(1); });
