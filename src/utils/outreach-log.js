import fs from 'node:fs';
import path from 'node:path';
import { parse } from 'csv-parse/sync';
import { stringify } from 'csv-stringify/sync';

const LOG_PATH = path.resolve('outreach-log.csv');

export const LOG_COLUMNS = ['leadId', 'service', 'channel', 'stage', 'sentAt', 'status', 'notes'];

let cache = null;

function load() {
  if (cache) return cache;
  if (!fs.existsSync(LOG_PATH)) {
    cache = [];
    return cache;
  }
  const raw = fs.readFileSync(LOG_PATH, 'utf8');
  if (!raw.trim()) {
    cache = [];
    return cache;
  }
  cache = parse(raw, { columns: true, skip_empty_lines: true, bom: true });
  return cache;
}

function flush() {
  if (!cache) return;
  const output = stringify(cache, { header: true, columns: LOG_COLUMNS });
  fs.writeFileSync(LOG_PATH, output, 'utf8');
}

export function readLog() {
  return load();
}

export function hasReceived(leadId, service, channel, stage = null) {
  const rows = load();
  return rows.some(
    (r) =>
      r.leadId === leadId &&
      r.service === service &&
      r.channel === channel &&
      (stage === null || r.stage === stage)
  );
}

export function logSend({ leadId, service, channel, stage, sentAt, status = 'sent', notes = '' }) {
  const rows = load();
  rows.push({
    leadId,
    service,
    channel,
    stage,
    sentAt: sentAt || new Date().toISOString(),
    status,
    notes,
  });
  flush();
}

export function pickStage(leadId, service, channel) {
  const rows = load().filter(
    (r) => r.leadId === leadId && r.service === service && r.channel === channel && r.status === 'sent'
  );
  const day1 = rows.find((r) => r.stage === 'day1');
  const day3 = rows.find((r) => r.stage === 'day3');
  const day7 = rows.find((r) => r.stage === 'day7');
  const now = Date.now();
  const DAY = 24 * 60 * 60 * 1000;
  if (!day1) return 'day1';
  const sentMs = new Date(day1.sentAt).getTime();
  const age = now - sentMs;
  if (channel === 'whatsapp') {
    if (!day3 && age >= 3 * DAY && age < 7 * DAY) return 'day3';
    if (!day7 && age >= 7 * DAY) return 'day7';
  } else {
    if (!day7 && age >= 7 * DAY) return 'day7';
  }
  return null;
}

export function statsByService() {
  const rows = load();
  const map = {};
  for (const r of rows) {
    const k = `${r.service}|${r.channel}`;
    map[k] = (map[k] || 0) + 1;
  }
  return map;
}

export function reset() {
  cache = null;
}
