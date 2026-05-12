import 'dotenv/config';
import nodemailer from 'nodemailer';
import { readLeads, updateLead } from './utils/csv.js';
import { getCampaign } from './templates.js';
import { fillTemplate, randomDelay, pickFromArrayOrString, hasArabicChars } from './utils/personalize.js';
import { hasReceived, logSend, pickStage } from './utils/outreach-log.js';

const SERVICE = process.env.ACTIVE_SERVICE || process.env.ACTIVE_CAMPAIGN || 'voice-agent';
const DAILY_LIMIT = Number(process.env.EMAIL_DAILY_LIMIT || 25);
const DRY_RUN = process.argv.includes('--dry-run');
const INCLUDE_GENERIC = String(process.env.INCLUDE_GENERIC_EMAILS || 'false').toLowerCase() === 'true';

const GENERIC_PREFIXES = new Set([
  'info', 'sales', 'contact', 'hello', 'admin', 'office', 'support',
  'marketing', 'enquiry', 'enquiries', 'inquiry', 'inquiries',
  'general', 'reception', 'service', 'customer', 'team', 'mail',
  'noreply', 'no-reply', 'help', 'feedback',
]);

function isGenericEmail(e) {
  const prefix = String(e || '').trim().toLowerCase().split('@')[0];
  return GENERIC_PREFIXES.has(prefix);
}

const transporter = nodemailer.createTransport({
  host: 'smtp.gmail.com',
  port: 587,
  secure: false,
  auth: {
    user: process.env.GMAIL_USER,
    pass: process.env.GMAIL_APP_PASSWORD,
  },
});

function isValidEmail(e) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(e || '').trim());
}

async function main() {
  const campaign = getCampaign(SERVICE);
  console.log(`🎯 Service: ${campaign.name} (${SERVICE})`);
  console.log(`📊 Email daily limit: ${DAILY_LIMIT}`);
  if (DRY_RUN) console.log(`🧪 DRY RUN — no emails will actually send`);

  if (!DRY_RUN) {
    await transporter.verify();
    console.log('✓ Gmail SMTP verified');
  }

  const leads = readLeads();
  const allValid = leads
    .filter((l) => isValidEmail(l.email))
    .filter((l) => !['Dead', 'Closed', 'Not interested'].includes(l.status))
    .map((l) => ({ lead: l, stage: pickStage(l.id, SERVICE, 'email') }))
    .filter(({ stage }) => stage !== null);

  const candidates = (INCLUDE_GENERIC
    ? allValid
    : allValid.filter(({ lead }) => !isGenericEmail(lead.email))
  ).slice(0, DAILY_LIMIT);

  const skippedGeneric = INCLUDE_GENERIC ? 0 : allValid.filter(({ lead }) => isGenericEmail(lead.email)).length;
  console.log(`📨 ${candidates.length} emails to send today for ${SERVICE}`);
  if (!INCLUDE_GENERIC && skippedGeneric > 0) {
    console.log(`⏸️  Skipping ${skippedGeneric} generic emails (info@, sales@, etc.) — set INCLUDE_GENERIC_EMAILS=true to include`);
  }

  let sent = 0;

  for (const { lead, stage } of candidates) {
    if (hasReceived(lead.id, SERVICE, 'email', stage)) continue; // safety
    const useArabic = hasArabicChars(lead.businessName) && campaign.email[stage + 'Arabic'];
    const rawTpl = useArabic ? campaign.email[stage + 'Arabic'] : campaign.email[stage];
    const tpl = pickFromArrayOrString(rawTpl, lead);
    if (!tpl) continue;
    const subject = fillTemplate(tpl.subject, lead);
    const body = fillTemplate(tpl.body, lead);

    try {
      if (DRY_RUN) {
        console.log(`\n--- [DRY] → ${lead.email} [${stage}] [${SERVICE}] ---`);
        console.log(`Subject: ${subject}`);
        console.log(body.slice(0, 200) + '...');
        console.log('---\n');
      } else {
        const html = tpl.html ? fillTemplate(tpl.html, lead) : null;
        await transporter.sendMail({
          from: `${process.env.MY_NAME || 'Furqan'} <${process.env.GMAIL_USER}>`,
          to: lead.email,
          subject,
          text: body,
          ...(html ? { html } : {}),
        });
        console.log(`✓ [${SERVICE}/${stage}] → ${lead.email} (${lead.businessName})`);

        logSend({ leadId: lead.id, service: SERVICE, channel: 'email', stage });
        if (lead.status === 'New') updateLead(lead.id, { status: 'Contacted' });
      }
      sent++;
      const minD = Number(process.env.EMAIL_MIN_DELAY_SECONDS || 30);
      const maxD = Number(process.env.EMAIL_MAX_DELAY_SECONDS || 90);
      await randomDelay(minD, maxD);
    } catch (err) {
      console.error(`✗ ${lead.email}: ${err.message}`);
    }
  }

  console.log(`\n✅ Done. Sent ${sent} emails for ${SERVICE}.`);
}

main().catch((err) => {
  console.error('Fatal:', err);
  process.exit(1);
});
