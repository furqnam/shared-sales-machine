import 'dotenv/config';
import nodemailer from 'nodemailer';
import { getCampaign } from './templates.js';
import { fillTemplate } from './utils/personalize.js';

const TO = process.argv[2] || 'omnisflow@gmail.com';
const CAMPAIGN_NAME = process.argv[3] || 'voice-agent';
const VARIANT_INDEX = Number(process.argv[4] ?? 1);

const fakeLead = {
  id: 'TEST',
  firstName: '',
  businessName: 'Crossroads Dental Clinic',
  businessType: 'dental clinic',
  city: 'Dubai',
  reviewsCount: 87,
  rating: 4.6,
};

async function main() {
  const campaign = getCampaign(CAMPAIGN_NAME);
  const tpl = campaign.email.day1[VARIANT_INDEX];
  if (!tpl) throw new Error(`No variant at index ${VARIANT_INDEX}`);

  const subject = fillTemplate(tpl.subject, fakeLead);
  const text = fillTemplate(tpl.body, fakeLead);
  const html = tpl.html ? fillTemplate(tpl.html, fakeLead) : null;

  const transporter = nodemailer.createTransport({
    host: 'smtp.gmail.com',
    port: 587,
    secure: false,
    auth: { user: process.env.GMAIL_USER, pass: process.env.GMAIL_APP_PASSWORD },
  });

  await transporter.verify();
  console.log('✓ Gmail SMTP verified');

  await transporter.sendMail({
    from: `${process.env.MY_NAME || 'Muhammad Furqan'} <${process.env.GMAIL_USER}>`,
    to: TO,
    subject,
    text,
    ...(html ? { html } : {}),
  });

  console.log(`✓ Test email sent to ${TO}`);
  console.log(`  Campaign: ${CAMPAIGN_NAME}`);
  console.log(`  Variant index: ${VARIANT_INDEX}`);
  console.log(`  Subject: ${subject}`);
}

main().catch((err) => {
  console.error('Fatal:', err);
  process.exit(1);
});
