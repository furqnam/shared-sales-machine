import 'dotenv/config';
import pkg from 'whatsapp-web.js';
const { Client, LocalAuth } = pkg;
import qrcode from 'qrcode-terminal';
import QRCode from 'qrcode';
import { exec } from 'child_process';
import path from 'path';
import { readLeads, updateLead } from './utils/csv.js';
import { getCampaign } from './templates.js';
import { fillTemplate, randomDelay, withinSendingHours, pickFromArrayOrString, hasArabicChars } from './utils/personalize.js';
import { hasReceived, logSend, pickStage } from './utils/outreach-log.js';

const SERVICE = process.env.ACTIVE_SERVICE || process.env.ACTIVE_CAMPAIGN || 'voice-agent';
const DAILY_LIMIT = Number(process.env.WHATSAPP_DAILY_LIMIT || 25);
const HOURLY_LIMIT = Number(process.env.WHATSAPP_HOURLY_LIMIT || 10);
const MIN_DELAY = Number(process.env.WHATSAPP_MIN_DELAY_SECONDS || 90);
const MAX_DELAY = Number(process.env.WHATSAPP_MAX_DELAY_SECONDS || 240);
const BREAK_EVERY = Number(process.env.WHATSAPP_BREAK_EVERY || 8);
const BREAK_MIN_SECONDS = Number(process.env.WHATSAPP_BREAK_MIN_SECONDS || 240);
const BREAK_MAX_SECONDS = Number(process.env.WHATSAPP_BREAK_MAX_SECONDS || 600);
const DRY_RUN = process.argv.includes('--dry-run');

function toWaId(number) {
  let digits = String(number).replace(/[^\d]/g, '');
  if (!digits) return null;
  if (digits.startsWith('00')) digits = digits.slice(2);
  if (digits.length < 8) return null;
  return `${digits}@c.us`;
}

async function main() {
  const campaign = getCampaign(SERVICE);
  console.log(`🎯 Service: ${campaign.name} (${SERVICE})`);
  console.log(`📊 Daily: ${DAILY_LIMIT}, Hourly: ${HOURLY_LIMIT}, delay: ${MIN_DELAY}-${MAX_DELAY}s`);
  if (DRY_RUN) console.log(`🧪 DRY RUN — no messages will actually send`);

  if (!withinSendingHours('Asia/Dubai')) {
    console.log('⏰ Outside 9am-7pm Dubai time. Exiting (rerun during business hours).');
    if (!DRY_RUN) return;
  }

  const leads = readLeads();
  const candidates = leads
    .filter((l) => l.whatsapp && toWaId(l.whatsapp))
    .filter((l) => !['Dead', 'Closed', 'Not interested', 'No WhatsApp'].includes(l.status))
    .map((l) => ({ lead: l, stage: pickStage(l.id, SERVICE, 'whatsapp') }))
    .filter(({ stage }) => stage !== null)
    .slice(0, DAILY_LIMIT);

  console.log(`📨 Found ${candidates.length} leads to message today for ${SERVICE}`);
  if (candidates.length === 0) return;

  const CHROME_PATHS = [
    process.env.CHROME_PATH,
    'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe',
    'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
    'C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe',
  ].filter(Boolean);
  const fs = await import('node:fs');
  const executablePath = CHROME_PATHS.find((p) => fs.existsSync(p));
  if (executablePath) console.log(`🌐 Using browser: ${executablePath}`);

  const client = new Client({
    authStrategy: new LocalAuth({ dataPath: 'data/wwebjs_auth' }),
    puppeteer: {
      headless: true,
      timeout: 120000,
      ...(executablePath ? { executablePath } : {}),
      args: [
        '--no-sandbox',
        '--disable-setuid-sandbox',
        '--disable-dev-shm-usage',
        '--disable-gpu',
        '--disable-extensions',
        '--no-first-run',
        '--disable-background-timer-throttling',
        '--disable-backgrounding-occluded-windows',
        '--disable-renderer-backgrounding',
      ],
    },
  });

  let qrOpened = false;
  client.on('qr', async (qr) => {
    console.log('\n📱 Scan QR with WhatsApp on your phone:');
    console.log('   (WhatsApp → Settings → Linked Devices → Link a Device)\n');
    qrcode.generate(qr, { small: true });
    const pngPath = path.resolve('whatsapp-qr.png');
    try {
      await QRCode.toFile(pngPath, qr, { width: 400, margin: 2 });
      console.log(`\n🖼  QR also saved as image: ${pngPath}`);
      if (!qrOpened) {
        qrOpened = true;
        exec(`start "" "${pngPath}"`, (err) => {
          if (err) console.log('   (Open it manually if it did not pop up)');
        });
      }
    } catch (e) {
      console.error('PNG QR write failed:', e.message);
    }
  });

  client.on('authenticated', () => console.log('✓ Authenticated'));
  client.on('ready', async () => {
    console.log('✓ WhatsApp ready. Warming up (10-30s)...\n');
    if (!DRY_RUN) await randomDelay(10, 30);

    let sent = 0;
    const hourTimestamps = [];
    for (const { lead, stage } of candidates) {
      if (hasReceived(lead.id, SERVICE, 'whatsapp', stage)) continue;

      const now = Date.now();
      while (hourTimestamps.length && now - hourTimestamps[0] > 60 * 60 * 1000) {
        hourTimestamps.shift();
      }
      if (hourTimestamps.length >= HOURLY_LIMIT) {
        const waitMs = 60 * 60 * 1000 - (now - hourTimestamps[0]) + 5000;
        const waitMin = Math.ceil(waitMs / 60000);
        console.log(`⏸  Hourly limit (${HOURLY_LIMIT}) reached. Sleeping ~${waitMin} min...`);
        if (!DRY_RUN) await new Promise((r) => setTimeout(r, waitMs));
      }

      const useArabic = hasArabicChars(lead.businessName) && campaign.whatsapp[stage + 'Arabic'];
      const rawTpl = useArabic ? campaign.whatsapp[stage + 'Arabic'] : campaign.whatsapp[stage];
      const template = pickFromArrayOrString(rawTpl, lead);
      if (!template) continue;
      const message = fillTemplate(template, lead);
      const waId = toWaId(lead.whatsapp);

      try {
        if (DRY_RUN) {
          console.log(`\n--- [DRY] → ${lead.businessName} (${waId}) [${SERVICE}/${stage}] ---`);
          console.log(message.slice(0, 200) + '...');
          console.log('---\n');
        } else {
          // Human-like behavior: open chat, show typing, then send
          try {
            const chat = await client.getChatById(waId);
            await chat.sendSeen().catch(() => {});
            await chat.sendStateTyping();
            const typeMs = Math.min(15000, 2500 + message.length * (40 + Math.random() * 60));
            await new Promise((r) => setTimeout(r, typeMs));
            await chat.clearState().catch(() => {});
          } catch (_) {
            // typing simulation is best-effort; don't block send
          }

          await client.sendMessage(waId, message);
          console.log(`✓ [${SERVICE}/${stage}] → ${lead.businessName}`);
          hourTimestamps.push(Date.now());

          logSend({ leadId: lead.id, service: SERVICE, channel: 'whatsapp', stage });
          if (lead.status === 'New') updateLead(lead.id, { status: 'Contacted' });
        }
        sent++;

        if (BREAK_EVERY > 0 && sent % BREAK_EVERY === 0 && sent < candidates.length) {
          const breakSec = Math.round(BREAK_MIN_SECONDS + Math.random() * (BREAK_MAX_SECONDS - BREAK_MIN_SECONDS));
          console.log(`☕ Long break after ${sent} messages: ~${Math.round(breakSec / 60)} min`);
          if (!DRY_RUN) await new Promise((r) => setTimeout(r, breakSec * 1000));
        } else {
          await randomDelay(MIN_DELAY, MAX_DELAY);
        }
      } catch (err) {
        console.error(`✗ ${lead.businessName}: ${err.message}`);
      }
    }

    console.log(`\n✅ Done. Sent ${sent} WhatsApp messages for ${SERVICE}.`);
    await client.destroy();
    process.exit(0);
  });

  client.on('auth_failure', (msg) => {
    console.error('Auth failure:', msg);
    process.exit(1);
  });

  await client.initialize();
}

main().catch((err) => {
  console.error('Fatal:', err);
  process.exit(1);
});
