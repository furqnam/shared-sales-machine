import { readLeads, writeLeads } from './utils/csv.js';

const SKIP_STATUSES = new Set(['Closed', 'Dead', 'Not interested', 'Replied', 'Interested']);

const leads = readLeads();
let reset = 0;
let skipped = 0;
let untouched = 0;

for (const lead of leads) {
  if (!lead.emailSentAt) { untouched++; continue; }
  if (SKIP_STATUSES.has(lead.status)) { skipped++; continue; }
  lead.emailSentAt = '';
  lead.followup2At = '';
  if (lead.status === 'Contacted') lead.status = 'New';
  reset++;
}

writeLeads(leads);

console.log(`✓ Reset: ${reset} leads (will be re-emailed with new templates)`);
console.log(`✓ Skipped (Closed/Dead/Not interested/Replied/Interested): ${skipped}`);
console.log(`✓ Never emailed before: ${untouched}`);
console.log(`Total leads in CSV: ${leads.length}`);
