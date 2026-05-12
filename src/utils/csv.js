import fs from 'node:fs';
import path from 'node:path';
import { parse } from 'csv-parse/sync';
import { stringify } from 'csv-stringify/sync';

const LEADS_PATH = path.resolve('leads.csv');

export const LEAD_COLUMNS = [
  'id',
  'businessName',
  'firstName',
  'phone',
  'whatsapp',
  'email',
  'businessType',
  'city',
  'country',
  'website',
  'instagram',
  'reviewsCount',
  'rating',
  'campaign',
  'status',
  'whatsappSentAt',
  'emailSentAt',
  'followup1At',
  'followup2At',
  'lastReply',
  'notes',
];

export function readLeads() {
  if (!fs.existsSync(LEADS_PATH)) return [];
  const raw = fs.readFileSync(LEADS_PATH, 'utf8');
  if (!raw.trim()) return [];
  return parse(raw, { columns: true, skip_empty_lines: true, bom: true });
}

export function writeLeads(leads) {
  const output = stringify(leads, { header: true, columns: LEAD_COLUMNS });
  fs.writeFileSync(LEADS_PATH, output, 'utf8');
}

export function upsertLeads(newLeads) {
  const existing = readLeads();
  const byKey = new Map();
  for (const lead of existing) {
    byKey.set(leadKey(lead), lead);
  }
  let added = 0;
  let skipped = 0;
  for (const lead of newLeads) {
    const key = leadKey(lead);
    if (!key) {
      skipped++;
      continue;
    }
    if (byKey.has(key)) {
      skipped++;
      continue;
    }
    const full = fillDefaults(lead);
    byKey.set(key, full);
    added++;
  }
  const merged = Array.from(byKey.values());
  writeLeads(merged);
  return { added, skipped, total: merged.length };
}

export function updateLead(id, patch) {
  const leads = readLeads();
  const idx = leads.findIndex((l) => l.id === id);
  if (idx === -1) return false;
  leads[idx] = { ...leads[idx], ...patch };
  writeLeads(leads);
  return true;
}

function leadKey(lead) {
  const phone = normalizePhone(lead.whatsapp || lead.phone || '');
  const email = (lead.email || '').trim().toLowerCase();
  if (phone) return `p:${phone}`;
  if (email) return `e:${email}`;
  return null;
}

function normalizePhone(p) {
  return String(p).replace(/[^\d]/g, '');
}

function fillDefaults(lead) {
  const row = {};
  for (const col of LEAD_COLUMNS) {
    row[col] = lead[col] ?? '';
  }
  if (!row.id) row.id = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
  if (!row.status) row.status = 'New';
  return row;
}

export function logDaily(stats) {
  const logPath = path.resolve('daily_log.csv');
  const header = 'date,campaign,whatsappSent,emailsSent,repliesReceived,interested\n';
  if (!fs.existsSync(logPath)) fs.writeFileSync(logPath, header, 'utf8');
  const line = `${new Date().toISOString().slice(0, 10)},${stats.campaign},${stats.whatsappSent || 0},${stats.emailsSent || 0},${stats.repliesReceived || 0},${stats.interested || 0}\n`;
  fs.appendFileSync(logPath, line, 'utf8');
}
