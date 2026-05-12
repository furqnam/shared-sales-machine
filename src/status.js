import 'dotenv/config';
import { readLeads } from './utils/csv.js';
import { getCampaign } from './templates.js';
import { fillTemplate } from './utils/personalize.js';

const CAMPAIGN_NAME = process.env.ACTIVE_CAMPAIGN || 'voice-agent';

function main() {
  const leads = readLeads();
  const forCampaign = leads.filter((l) => l.campaign === CAMPAIGN_NAME);

  const byStatus = {};
  for (const l of forCampaign) {
    byStatus[l.status || 'New'] = (byStatus[l.status || 'New'] || 0) + 1;
  }

  console.log(`\n🎯 Campaign: ${CAMPAIGN_NAME}`);
  console.log(`📊 Total leads: ${forCampaign.length}\n`);
  for (const [status, n] of Object.entries(byStatus).sort((a, b) => b[1] - a[1])) {
    console.log(`   ${status.padEnd(20)} ${n}`);
  }

  const interested = forCampaign.filter((l) => l.status === 'Interested');
  if (interested.length > 0) {
    console.log(`\n🔥 INTERESTED LEADS (${interested.length}) — reply to these:\n`);
    const campaign = getCampaign(CAMPAIGN_NAME);
    for (const lead of interested) {
      console.log(`\n────────────────────────────────────────────`);
      console.log(`${lead.businessName}  (${lead.city}, ${lead.country})`);
      console.log(`Email: ${lead.email}   WhatsApp: ${lead.whatsapp}`);
      if (lead.lastReply) console.log(`\nTheir reply: "${lead.lastReply}"`);
      console.log(`\n💬 SUGGESTED REPLY:\n`);
      console.log(fillTemplate(campaign.replyToInterested, lead));
    }
    console.log(`\n────────────────────────────────────────────\n`);
  }
}

main();
