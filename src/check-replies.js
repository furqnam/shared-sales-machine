import 'dotenv/config';
import { ImapFlow } from 'imapflow';
import { simpleParser } from 'mailparser';
import { readLeads, updateLead } from './utils/csv.js';

const client = new ImapFlow({
  host: 'imap.gmail.com',
  port: 993,
  secure: true,
  auth: {
    user: process.env.GMAIL_USER,
    pass: process.env.GMAIL_APP_PASSWORD,
  },
  logger: false,
});

const INTERESTED_KEYWORDS = [
  'interested', 'yes please', 'sample', 'tell me more', 'sounds good',
  'sounds interesting', 'call me', 'schedule', 'book a call', 'how much',
  'pricing', 'price', 'details', 'let\'s chat', 'lets chat', 'send info',
];

const NOT_INTERESTED_KEYWORDS = [
  'not interested', 'unsubscribe', 'stop', 'remove me', 'do not contact',
  'no thanks', 'not now', 'spam',
];

function classifyReply(text) {
  const lower = (text || '').toLowerCase();
  for (const k of NOT_INTERESTED_KEYWORDS) if (lower.includes(k)) return 'Not interested';
  for (const k of INTERESTED_KEYWORDS) if (lower.includes(k)) return 'Interested';
  return 'Replied';
}

async function main() {
  await client.connect();
  console.log('✓ Connected to Gmail IMAP');

  const leads = readLeads();
  const leadsByEmail = new Map();
  for (const l of leads) {
    if (l.email) leadsByEmail.set(l.email.toLowerCase(), l);
  }

  const since = new Date(Date.now() - 14 * 24 * 60 * 60 * 1000);
  let matched = 0;
  let interested = 0;

  const lock = await client.getMailboxLock('INBOX');
  try {
    for await (const msg of client.fetch(
      { since },
      { envelope: true, source: true }
    )) {
      const from = msg.envelope?.from?.[0]?.address?.toLowerCase();
      if (!from || !leadsByEmail.has(from)) continue;
      const lead = leadsByEmail.get(from);

      const parsed = await simpleParser(msg.source);
      const body = parsed.text || parsed.html || '';
      const classification = classifyReply(body);

      if (lead.status !== classification && lead.status !== 'Closed') {
        updateLead(lead.id, {
          status: classification,
          lastReply: body.slice(0, 500).replace(/\s+/g, ' ').trim(),
        });
        matched++;
        if (classification === 'Interested') {
          interested++;
          console.log(`\n🔥 INTERESTED: ${lead.businessName} <${from}>`);
          console.log(`   "${body.slice(0, 200).replace(/\s+/g, ' ').trim()}..."`);
        } else {
          console.log(`   ${classification}: ${lead.businessName} <${from}>`);
        }
      }
    }
  } finally {
    lock.release();
  }

  await client.logout();
  console.log(`\n✅ Done. Matched ${matched} replies, ${interested} interested.`);
  if (interested > 0) {
    console.log(`\n👉 Run:  npm run status  to see all interested leads to reply to.`);
  }
}

main().catch((err) => {
  console.error('Fatal:', err);
  process.exit(1);
});
