import 'dotenv/config';
import { readLeads, updateLead } from './utils/csv.js';

const CAMPAIGN_NAME = process.env.ACTIVE_CAMPAIGN || 'voice-agent';
const TIMEOUT_MS = 15000;
const CONCURRENCY = 5;

const EMAIL_REGEX = /[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/g;
const WA_REGEX = /(?:wa\.me\/|api\.whatsapp\.com\/send\?phone=|whatsapp:\/\/send\?phone=)(\+?\d{10,15})/gi;
const FIRSTNAME_REGEX = /(?:owner|founder|ceo|director|manager|principal|broker|dr\.?)[^a-z]{0,20}([A-Z][a-z]+(?:\s+[A-Z][a-z]+)?)/g;

const BLOCKED_EMAIL_DOMAINS = [
  'sentry.io', 'wixpress.com', 'example.com', 'godaddy.com', 'squarespace.com',
  'shopify.com', 'google.com', 'facebook.com', 'instagram.com', 'wordpress.com',
];
const BLOCKED_EMAIL_WORDS = ['noreply', 'no-reply', 'donotreply', '@sentry', '@wix'];

const CONTACT_PATHS = [
  '', '/contact', '/contact-us', '/contact.html', '/about', '/about-us',
  '/team', '/our-team', '/meet-the-team', '/staff', '/leadership',
  '/agents', '/our-agents', '/people', '/management', '/founders',
  '/doctors', '/our-doctors', '/dentists',
];

const GENERIC_EMAIL_PREFIXES = [
  'info@', 'contact@', 'hello@', 'hi@', 'sales@', 'enquiry@', 'enquiries@',
  'inquiry@', 'inquiries@', 'admin@', 'office@', 'support@', 'help@',
  'service@', 'mail@', 'general@', 'reception@', 'bookings@', 'booking@',
  'appointments@', 'appointment@', 'marketing@', 'hr@', 'careers@', 'jobs@',
];

function isGenericEmail(email) {
  const lower = email.toLowerCase();
  return GENERIC_EMAIL_PREFIXES.some((p) => lower.startsWith(p));
}

function normalizeUrl(u) {
  if (!u) return null;
  let url = u.trim();
  if (!url.startsWith('http')) url = 'https://' + url;
  try {
    return new URL(url).origin;
  } catch {
    return null;
  }
}

async function fetchWithTimeout(url) {
  const controller = new AbortController();
  const t = setTimeout(() => controller.abort(), TIMEOUT_MS);
  try {
    const res = await fetch(url, {
      signal: controller.signal,
      redirect: 'follow',
      headers: {
        'User-Agent': 'Mozilla/5.0 (compatible; ContactBot/1.0)',
        'Accept': 'text/html,application/xhtml+xml',
      },
    });
    if (!res.ok) return null;
    const ct = res.headers.get('content-type') || '';
    if (!ct.includes('html') && !ct.includes('text')) return null;
    const text = await res.text();
    return text.slice(0, 500000);
  } catch {
    return null;
  } finally {
    clearTimeout(t);
  }
}

function isValidEmail(email) {
  const lower = email.toLowerCase();
  if (BLOCKED_EMAIL_WORDS.some((w) => lower.includes(w))) return false;
  const domain = lower.split('@')[1];
  if (BLOCKED_EMAIL_DOMAINS.some((d) => domain.endsWith(d))) return false;
  if (/\.(png|jpg|jpeg|gif|webp|svg|pdf)$/i.test(lower)) return false;
  if (domain.length < 4) return false;
  return true;
}

function pickBestEmail(emails, websiteDomain) {
  if (emails.length === 0) return { primary: '', alts: [] };
  const unique = [...new Set(emails.map((e) => e.toLowerCase()))].filter(isValidEmail);
  if (unique.length === 0) return { primary: '', alts: [] };

  const businessDomain = websiteDomain
    ? websiteDomain.replace(/^https?:\/\//, '').replace(/^www\./, '').split('/')[0].toLowerCase()
    : '';

  const sameDomain = businessDomain ? unique.filter((e) => e.endsWith('@' + businessDomain) || e.includes('.' + businessDomain)) : [];
  const pool = sameDomain.length > 0 ? sameDomain : unique;

  const named = pool.filter((e) => !isGenericEmail(e));
  const generic = pool.filter(isGenericEmail);

  const primary = named[0] || generic[0] || '';
  const alts = pool.filter((e) => e !== primary).slice(0, 3);
  return { primary, alts };
}

function extractContacts(html, websiteDomain) {
  if (!html) return { emails: [], whatsapps: [], names: [] };
  const emails = (html.match(EMAIL_REGEX) || []).map((e) => e.toLowerCase());
  const whatsapps = [];
  let m;
  WA_REGEX.lastIndex = 0;
  while ((m = WA_REGEX.exec(html)) !== null) {
    const num = m[1];
    if (num.length >= 10 && num.length <= 15) whatsapps.push(num);
  }
  const names = [];
  FIRSTNAME_REGEX.lastIndex = 0;
  while ((m = FIRSTNAME_REGEX.exec(html)) !== null) names.push(m[1]);
  return { emails, whatsapps: [...new Set(whatsapps)], names: [...new Set(names)] };
}

async function enrichLead(lead) {
  const origin = normalizeUrl(lead.website);
  if (!origin) return null;
  const allEmails = [];
  const allWhatsapps = [];
  const allNames = [];

  let foundNamedEmail = false;
  for (const path of CONTACT_PATHS) {
    const html = await fetchWithTimeout(origin + path);
    if (!html) continue;
    const { emails, whatsapps, names } = extractContacts(html, origin);
    allEmails.push(...emails);
    allWhatsapps.push(...whatsapps);
    allNames.push(...names);
    if (emails.some((e) => !isGenericEmail(e) && isValidEmail(e))) foundNamedEmail = true;
    if (foundNamedEmail && allWhatsapps.length > 0) break;
  }

  const { primary, alts } = pickBestEmail(allEmails, origin);
  return {
    email: primary,
    altEmails: alts,
    whatsapp: allWhatsapps[0] || '',
    firstName: allNames[0]?.split(' ')[0] || '',
  };
}

async function main() {
  const leads = readLeads();
  const RE_ENRICH = process.argv.includes('--re-enrich');
  const countryArg = process.argv.find((a) => a.startsWith('--country='));
  const COUNTRY_FILTER = countryArg ? countryArg.split('=')[1].toLowerCase() : null;
  const targets = leads.filter((l) => {
    if (l.campaign !== CAMPAIGN_NAME) return false;
    if (!l.website) return false;
    if (COUNTRY_FILTER && !(l.country || '').toLowerCase().includes(COUNTRY_FILTER)) return false;
    if (RE_ENRICH) return true;
    return !l.email || !l.firstName;
  });
  console.log(`🎯 Campaign: ${CAMPAIGN_NAME}`);
  console.log(`📍 Enriching ${targets.length} leads from websites...\n`);

  let enrichedEmails = 0;
  let enrichedWhatsapps = 0;
  let enrichedNames = 0;

  for (let i = 0; i < targets.length; i += CONCURRENCY) {
    const batch = targets.slice(i, i + CONCURRENCY);
    const results = await Promise.all(
      batch.map(async (lead) => {
        try {
          const enriched = await enrichLead(lead);
          return { lead, enriched };
        } catch (err) {
          return { lead, enriched: null, error: err.message };
        }
      })
    );

    for (const { lead, enriched, error } of results) {
      if (error) {
        console.log(`  ✗ ${lead.businessName}: ${error}`);
        continue;
      }
      if (!enriched) {
        console.log(`  ○ ${lead.businessName}: no website data`);
        continue;
      }
      const patch = {};
      const currentIsGeneric = lead.email && isGenericEmail(lead.email);
      const newIsNamed = enriched.email && !isGenericEmail(enriched.email);
      if (enriched.email && (!lead.email || (currentIsGeneric && newIsNamed))) {
        if (lead.email && lead.email !== enriched.email) {
          const noteAdd = `altEmail:${lead.email}`;
          patch.notes = lead.notes && lead.notes.includes(noteAdd) ? lead.notes : `${noteAdd} ${lead.notes || ''}`.trim();
        }
        patch.email = enriched.email;
        enrichedEmails++;
      }
      if (enriched.altEmails && enriched.altEmails.length > 0) {
        const altsToAdd = enriched.altEmails.filter((e) => e !== (patch.email || lead.email));
        if (altsToAdd.length > 0) {
          const altStr = `altEmails:${altsToAdd.join(',')}`;
          if (!lead.notes || !lead.notes.includes(altStr)) {
            patch.notes = `${altStr} ${patch.notes || lead.notes || ''}`.trim();
          }
        }
      }
      if (enriched.whatsapp) {
        const digits = String(lead.whatsapp || '').replace(/\D/g, '');
        if (digits !== enriched.whatsapp) {
          patch.notes = `altWhatsApp:${enriched.whatsapp} ${patch.notes || lead.notes || ''}`.trim();
          enrichedWhatsapps++;
        }
      }
      if (enriched.firstName && !lead.firstName) {
        patch.firstName = enriched.firstName;
        enrichedNames++;
      }
      if (Object.keys(patch).length > 0) {
        updateLead(lead.id, patch);
        const tags = [
          patch.email ? `📧 ${patch.email}` : '',
          patch.firstName ? `👤 ${patch.firstName}` : '',
          patch.notes ? `📱 ${enriched.whatsapp}` : '',
        ].filter(Boolean).join('  ');
        console.log(`  ✓ ${lead.businessName}: ${tags}`);
      } else {
        console.log(`  ○ ${lead.businessName}: nothing new found`);
      }
    }
  }

  console.log(`\n✅ Done.`);
  console.log(`   Emails added:    ${enrichedEmails}/${targets.length}`);
  console.log(`   Names added:     ${enrichedNames}/${targets.length}`);
  console.log(`   Alt WhatsApps:   ${enrichedWhatsapps}/${targets.length}`);
}

main().catch((err) => {
  console.error('Fatal:', err);
  process.exit(1);
});
