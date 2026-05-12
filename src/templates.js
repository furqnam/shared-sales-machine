const SIG_TEXT = `Best regards,
Muhammad Furqan
AI Automation Consultant
WhatsApp: +92 324 4041813
omnisflow@gmail.com`;

const SIG_HTML = `<hr style="border: none; border-top: 1px solid #e1e1e1; margin: 24px 0;">
<table style="font-family: -apple-system, Segoe UI, Arial, sans-serif; font-size: 13px; color: #555;">
<tr><td>
<div style="font-weight: 600; font-size: 15px; color: #111;">Muhammad Furqan</div>
<div style="color: #777; margin-bottom: 6px;">AI Automation Consultant</div>
<div>WhatsApp: <a href="https://wa.me/923244041813" style="color: #1a73e8; text-decoration: none;">+92 324 4041813</a></div>
<div>Email: <a href="mailto:omnisflow@gmail.com" style="color: #1a73e8; text-decoration: none;">omnisflow@gmail.com</a></div>
</td></tr>
</table>`;

const wrapHtml = (inner) => `<div style="font-family: -apple-system, Segoe UI, Arial, sans-serif; color: #2a2a2a; line-height: 1.55; max-width: 600px;">

${inner}

${SIG_HTML}

</div>`;

const VOICE_DAY1_VARIANTS = [
  {
    subject: `old leads sitting in your CRM`,
    body: `{greeting},

A note for {businessName} — most {businessType}s I look at have the same situation: hundreds of past customer inquiries sitting in the system that never got a follow-up call. Calling each one manually just takes too much time — but most of those contacts are still real potential business.

Here is the solution I build for {businessType}s:

An AI calling system that handles your old leads automatically. It speaks naturally in Arabic or English, has a real conversation with each person, answers common questions, and books the serious ones directly into your calendar.

Real result: a {businessType} with 1,000 old leads typically recovers 50 to 100 new appointments in three weeks — from contacts they had already given up on.

If you would like to see this working for {businessName} specifically, I can walk you through the actual system live on a 15-minute call this week. No slides, no presentation — a direct look at what would be built for your business.

Would Wednesday or Thursday work for you?

P.S. Most {businessType}s I help find 200 to 400 numbers in their old WhatsApp inbox alone — never even touched the CRM. The reactivation can start there in week one.

${SIG_TEXT}`,
    html: wrapHtml(`<p>{greeting},</p>
<p>I came across <b>{businessName}</b> while researching {businessType}s in {city}.</p>
<p>Most {businessType}s I look at have the same situation: <b>hundreds of past customer inquiries sitting in the system that never got a follow-up call</b>. Calling each one manually just takes too much time — but most of those contacts are still real potential business.</p>
<p style="margin-bottom: 4px;">Here is the solution I build for {businessType}s:</p>
<div style="border-left: 3px solid #1a73e8; padding: 12px 16px; background: #f6f9fe; margin: 12px 0;">
An <b>AI calling system</b> that handles your old leads automatically. It speaks naturally in <b>Arabic or English</b>, has a real conversation with each person, answers common questions, and books the serious ones directly into your calendar.
</div>
<div style="background: #fff8e6; padding: 12px 16px; border-radius: 4px; margin: 16px 0;">
<b>Real result:</b> a {businessType} with 1,000 old leads typically recovers <b>50 to 100 new appointments in three weeks</b> — from contacts they had already given up on.
</div>
<p>If you would like to see this working for <b>{businessName}</b> specifically, I can walk you through the actual system live on a <b>15-minute call this week</b>. No slides, no presentation — a direct look at what would be built for your business.</p>
<p>Would <b>Wednesday or Thursday</b> work for you?</p>
<p style="color: #555; font-size: 13px; margin-top: 18px;"><b>P.S.</b> Most {businessType}s I help find <b>200 to 400 numbers in their old WhatsApp inbox alone</b> — never even touched the CRM. The reactivation can start there in week one.</p>`),
  },
  {
    subject: `missed calls after 7pm`,
    body: `{greeting},

Quick one — when a customer calls {businessName} after hours or your reception is busy, what happens? Most {businessType}s I work with lose 20 to 40 percent of their inbound calls this way. Each missed call from a serious buyer is real money walking out the door.

I build an AI receptionist that picks up every call instantly, sounds natural in Arabic or English, answers your common questions, and books the appointment directly into your calendar — even at 11pm on a Friday.

Setup takes 3 to 5 days. It pays for itself the first week from calls you would otherwise miss.

If you would like to hear the AI live and see how it would work for {businessName}, I can show you on a 15-minute call this week.

Reply with a time that works.

P.S. The AI also returns missed calls within 60 seconds with the caller's name and what they asked about — so you would know exactly which ones are worth calling personally.

${SIG_TEXT}`,
    html: wrapHtml(`<p>{greeting},</p>
<p>Quick one — when a customer calls <b>{businessName}</b> after hours or your reception is busy, what happens? Most {businessType}s I work with lose <b>20 to 40 percent of their inbound calls</b> this way. Each missed call from a serious buyer is real money walking out the door.</p>
<div style="border-left: 3px solid #1a73e8; padding: 12px 16px; background: #f6f9fe; margin: 16px 0;">
I build an <b>AI receptionist</b> that picks up every call instantly, sounds natural in <b>Arabic or English</b>, answers your common questions, and books the appointment directly into your calendar — even at 11pm on a Friday.
</div>
<p>Setup takes <b>3 to 5 days</b>. It pays for itself the first week from calls you would otherwise miss.</p>
<p>If you would like to hear the AI live and see how it would work for <b>{businessName}</b>, I can show you on a 15-minute call this week.</p>
<p>Reply with a time that works.</p>
<p style="color: #555; font-size: 13px; margin-top: 18px;"><b>P.S.</b> The AI also returns missed calls within <b>60 seconds</b> with the caller's name and what they asked about — so you would know exactly which ones are worth calling personally.</p>`),
  },
  {
    subject: `30 inquiries a week, then what?`,
    body: `{greeting},

Real quick math for {businessName}:

If you get 30 inbound inquiries per week and your team converts 1 in 5 into a real appointment, that is 6 appointments per week — about 24 per month. Most {businessType}s I look at convert about half what they could because slow follow-up loses the buyer.

I build AI systems that call every single inquiry within 2 minutes, in Arabic or English, qualify the serious ones, and book them straight into your calendar. The bump is usually 30 to 50 percent more booked appointments from the same lead volume.

For {businessName}, that is meaningful real revenue per month with no extra ad spend.

If you would like to see exactly how this works for your business, I can run you through the actual system live in 15 minutes this week. Just reply with a time.

P.S. If you would rather just hear one of these systems answering calls live before any meeting, I can send a 90-second recording. Reply "send it" and I will WhatsApp it.

${SIG_TEXT}`,
    html: wrapHtml(`<p>{greeting},</p>
<p>Real quick math for <b>{businessName}</b>:</p>
<div style="background: #fff8e6; padding: 12px 16px; border-radius: 4px; margin: 16px 0;">
If you get <b>30 inbound inquiries per week</b> and your team converts 1 in 5 into a real appointment, that is <b>6 appointments per week</b> — about 24 per month. Most {businessType}s I look at convert about <b>half what they could</b> because slow follow-up loses the buyer.
</div>
<p>I build <b>AI systems that call every single inquiry within 2 minutes</b>, in Arabic or English, qualify the serious ones, and book them straight into your calendar. The bump is usually <b>30 to 50 percent more booked appointments</b> from the same lead volume.</p>
<p>For <b>{businessName}</b>, that is meaningful real revenue per month with no extra ad spend.</p>
<p>If you would like to see exactly how this works for your business, I can run you through the actual system live in <b>15 minutes</b> this week. Just reply with a time.</p>
<p style="color: #555; font-size: 13px; margin-top: 18px;"><b>P.S.</b> If you would rather just hear one of these systems answering calls live before any meeting, I can send a <b>90-second recording</b>. Reply "send it" and I will WhatsApp it.</p>`),
  },
  {
    subject: `Working with one more {businessType} in {city} this month`,
    body: `{greeting},

Short note — I am taking on one more {businessType} in {city} this month for a custom AI calling system, and {businessName} fits the profile well.

What it does, in one sentence: an AI receptionist that answers every call and inquiry, speaks naturally in Arabic or English, and books real appointments straight into your calendar — without your team picking up the phone.

Two reasons {businessType}s use it:
- Stops missing after-hours and busy-line calls (most lose 20-40 percent of inbound)
- Reactivates old leads sitting in the system that nobody has time to call back

If you would like to see the actual system working — not slides, the real thing — I can walk you through it live on a 15-minute call this week.

Reply with a time and I will set it up.

P.S. The reason I only take one per city is that I tune the AI to local dialect and your specific services — generic AI receptionists sound robotic and customers hang up. That tuning is the difference.

${SIG_TEXT}`,
    html: wrapHtml(`<p>{greeting},</p>
<p>Short note — I am taking on <b>one more {businessType} in {city}</b> this month for a custom AI calling system, and {businessName} fits the profile well.</p>
<div style="border-left: 3px solid #1a73e8; padding: 12px 16px; background: #f6f9fe; margin: 16px 0;">
What it does, in one sentence: an <b>AI receptionist that answers every call and inquiry</b>, speaks naturally in <b>Arabic or English</b>, and books real appointments straight into your calendar — without your team picking up the phone.
</div>
<p>Two reasons {businessType}s use it:</p>
<ul style="padding-left: 20px;">
<li>Stops missing <b>after-hours and busy-line calls</b> (most lose 20-40 percent of inbound)</li>
<li>Reactivates <b>old leads sitting in the system</b> that nobody has time to call back</li>
</ul>
<p>If you would like to see the actual system working — not slides, the real thing — I can walk you through it live on a 15-minute call this week.</p>
<p>Reply with a time and I will set it up.</p>
<p style="color: #555; font-size: 13px; margin-top: 18px;"><b>P.S.</b> The reason I only take one per city is that I tune the AI to <b>local dialect and your specific services</b> — generic AI receptionists sound robotic and customers hang up. That tuning is the difference.</p>`),
  },
  {
    subject: `2,400 numbers, zero callbacks`,
    body: `{greeting},

A {businessType} owner I spoke with last month had 2,400 old customer numbers in their system from past inquiries. They had not called any of them in over a year — no time. I set up an AI calling system that worked through the list in 18 days. It booked 84 new appointments. Roughly half showed up. Real money from contacts they had already written off.

Same opportunity exists for {businessName}.

The AI sounds natural in Arabic or English, has real conversations, answers common questions, and books the serious ones directly into your calendar. No staff needed, runs while you sleep.

If you would like to see how this would work for {businessName} specifically, I can show you the live system on a 15-minute call this week. No slides — direct look at what gets built.

Reply with a time and we will set it up.

P.S. The owner I mentioned is happy to be a reference — if you want, I can connect you on WhatsApp so you can ask him directly how it went, with no involvement from me.

${SIG_TEXT}`,
    html: wrapHtml(`<p>{greeting},</p>
<p>A {businessType} owner I spoke with last month had <b>2,400 old customer numbers</b> in their system from past inquiries. They had not called any of them in over a year — no time.</p>
<div style="background: #fff8e6; padding: 12px 16px; border-radius: 4px; margin: 16px 0;">
I set up an AI calling system that worked through the list in <b>18 days</b>. It booked <b>84 new appointments</b>. Roughly half showed up. Real money from contacts they had already written off.
</div>
<p>Same opportunity exists for <b>{businessName}</b>.</p>
<div style="border-left: 3px solid #1a73e8; padding: 12px 16px; background: #f6f9fe; margin: 16px 0;">
The AI sounds natural in <b>Arabic or English</b>, has real conversations, answers common questions, and books the serious ones directly into your calendar. No staff needed, runs while you sleep.
</div>
<p>If you would like to see how this would work for {businessName} specifically, I can show you the live system on a <b>15-minute call this week</b>. No slides — direct look at what gets built.</p>
<p>Reply with a time and we will set it up.</p>
<p style="color: #555; font-size: 13px; margin-top: 18px;"><b>P.S.</b> The owner I mentioned is happy to be a reference — if you want, I can connect you on WhatsApp so you can ask him directly how it went, with no involvement from me.</p>`),
  },
];

const VOICE_WHATSAPP_DAY1_VARIANTS = [
  `{greeting},

Came across {businessName} on Google{reviewsLine}.

Quick question — does your team still follow up with old customer inquiries, or are they just sitting in the system?

I set up AI calling systems for {businessType}s that automatically contact old leads and reopen the conversation. The AI speaks naturally in Arabic or English and books the serious ones directly into your calendar.

If you would like, I can show you the actual system working for {businessName} on a quick 15-minute call this week — no presentation, just a direct look at the solution.

Would that be useful?

— Muhammad Furqan`,

  `{greeting},

Saw {businessName} on Google{reviewsLine}.

When customers call after hours or when reception is busy, what happens? Most {businessType}s lose 20-40% of inbound calls this way.

I build an AI receptionist that picks up every call instantly, talks naturally in Arabic or English, answers your common questions, and books appointments directly into your calendar — even at midnight.

Want me to show you how this would work for {businessName}? 15 min, online, no presentation.

— Muhammad Furqan`,

  `{greeting},

Quick one for {businessName} — if 30 inquiries come in per week and your team converts 1 in 5, you are leaving roughly half on the table because of slow follow-up.

I build AI systems that call every single inquiry within 2 minutes (Arabic or English), qualify the serious ones, and book them straight into your calendar. Usually 30-50% more booked appointments from the same lead volume.

Worth a quick 15-min look this week?

— Muhammad Furqan`,

  `{greeting},

Taking on one more {businessType} in {city} this month for a custom AI calling system. {businessName} fits the profile well.

In short: AI receptionist that answers every call/inquiry in Arabic or English and books real appointments directly into your calendar.

Want to see the actual system live? 15 min, online.

— Muhammad Furqan`,

  `{greeting},

Quick story — a {businessType} owner I worked with had 2,400 old customer numbers nobody had time to call. AI system worked through them in 18 days, booked 84 new appointments. Real money from contacts they had given up on.

Same opportunity exists for {businessName}.

Want me to show you the system live this week? 15 min, online.

— Muhammad Furqan`,
];

const VOICE_DAY1_ARABIC_VARIANTS = [
  {
    subject: `فكرة سريعة لـ{businessName} — المكالمات الفائتة`,
    body: `السلام عليكم،

سؤال سريع — حين يتصل عميل بـ{businessName} بعد ساعات الدوام أو حين يكون الاستقبال مشغولاً، ماذا يحدث؟ معظم {businessTypeAr} تخسر ٢٠٪ إلى ٤٠٪ من المكالمات الواردة بهذه الطريقة، وكل مكالمة فائتة من عميل جاد تعني خسارة مالية فعلية.

أبني نظام موظف استقبال ذكي بالذكاء الاصطناعي، يرد على كل مكالمة فوراً، يتحدث بشكل طبيعي بالعربية أو الإنجليزية، يجيب على الأسئلة الشائعة، ويحجز المواعيد مباشرة في تقويمكم — حتى في الساعة الحادية عشرة ليلاً.

التركيب يستغرق من ٣ إلى ٥ أيام، ويغطي تكلفته في الأسبوع الأول من المكالمات التي كنتم ستفقدونها.

إذا أحببتم سماع النظام مباشرة ورؤية كيف سيعمل لـ{businessName}، يمكنني عرضه عليكم في مكالمة ١٥ دقيقة هذا الأسبوع.

ردوا بالوقت المناسب لكم.

—— English ——

Hello,

Quick one — when a customer calls {businessName} after hours or your reception is busy, what happens? Most {businessType}s lose 20-40 percent of inbound calls this way.

I build an AI receptionist that picks up every call instantly, speaks naturally in Arabic or English, and books appointments directly into your calendar — even at 11pm.

Setup takes 3 to 5 days. Pays for itself the first week.

If you would like to see the AI live for {businessName}, I can show you on a 15-minute call this week.

${SIG_TEXT}`,
    html: wrapHtml(`<div dir="rtl" lang="ar" style="text-align: right;">
<p>السلام عليكم،</p>
<p>سؤال سريع — حين يتصل عميل بـ<b>{businessName}</b> بعد ساعات الدوام أو حين يكون الاستقبال مشغولاً، ماذا يحدث؟ معظم {businessType} يخسرون <b>٢٠٪ إلى ٤٠٪</b> من المكالمات الواردة بهذه الطريقة، وكل مكالمة فائتة من عميل جاد تعني خسارة مالية فعلية.</p>
<div style="border-right: 3px solid #1a73e8; padding: 12px 16px; background: #f6f9fe; margin: 16px 0;">
أبني <b>نظام موظف استقبال ذكي بالذكاء الاصطناعي</b>، يرد على كل مكالمة فوراً، يتحدث بشكل طبيعي بـ<b>العربية أو الإنجليزية</b>، يجيب على الأسئلة الشائعة، ويحجز المواعيد مباشرة في تقويمكم — حتى في الساعة الحادية عشرة ليلاً.
</div>
<p>التركيب يستغرق من <b>٣ إلى ٥ أيام</b>، ويغطي تكلفته في الأسبوع الأول من المكالمات التي كنتم ستفقدونها.</p>
<p>إذا أحببتم سماع النظام مباشرة ورؤية كيف سيعمل لـ<b>{businessName}</b>، يمكنني عرضه عليكم في مكالمة <b>١٥ دقيقة</b> هذا الأسبوع.</p>
<p>ردوا بالوقت المناسب لكم.</p>
</div>
<hr style="border: none; border-top: 1px dashed #ccc; margin: 20px 0;">
<div dir="ltr" style="color: #666; font-size: 13px;">
<p style="color: #999; font-size: 12px; margin-bottom: 8px;">— English version —</p>
<p>Hello,</p>
<p>Quick one — when a customer calls <b>{businessName}</b> after hours, what happens? Most {businessType}s lose <b>20-40%</b> of inbound calls. I build an AI receptionist that answers every call instantly in Arabic or English and books appointments into your calendar.</p>
<p>Setup: 3-5 days. Pays for itself in week one.</p>
<p>If you'd like to see it live for <b>{businessName}</b>, I can show you on a 15-minute call this week.</p>
</div>`),
  },
  {
    subject: `العملاء السابقون في {businessName} — فرصة لم تُستغل`,
    body: `السلام عليكم،

مررت على {businessName} وأنا أبحث عن {businessTypeAr} متميزة في {cityAr}.

معظم {businessTypeAr} لديها نفس الموقف: مئات الاستفسارات من عملاء سابقين موجودة في النظام دون متابعة. الاتصال بكل واحد يدوياً يستهلك الكثير من الوقت، لكن معظم هؤلاء العملاء لا يزالون فرصة حقيقية.

الحل الذي أقدمه:

نظام اتصال بالذكاء الاصطناعي يتولى عملاءكم القدامى تلقائياً، يتحدث بشكل طبيعي بالعربية أو الإنجليزية، يجري محادثة حقيقية مع كل شخص، ويحجز الجادين منهم مباشرة في تقويمكم.

نتيجة فعلية: عيادة لديها ١٠٠٠ عميل قديم تستعيد عادة ٥٠ إلى ١٠٠ موعد جديد خلال ثلاثة أسابيع — من عملاء كنتم قد توقفتم عنهم.

إذا أحببتم رؤية هذا النظام يعمل لـ{businessName} تحديداً، يمكنني عرضه عليكم مباشرة في مكالمة ١٥ دقيقة هذا الأسبوع. لا عروض ولا شرائح — نظرة مباشرة على ما سيُبنى لعملكم.

هل يناسبكم الأربعاء أو الخميس؟

—— English ——

Hello,

I came across {businessName} while researching {businessType}s in {city}. Most have hundreds of past customer inquiries sitting unanswered. I build AI calling systems that work through old leads automatically — Arabic or English — and book the serious ones into your calendar.

Real result: a {businessType} with 1,000 old leads typically books 50-100 new appointments in 3 weeks.

Want a 15-minute live walkthrough for {businessName}? Wednesday or Thursday?

${SIG_TEXT}`,
    html: wrapHtml(`<div dir="rtl" lang="ar" style="text-align: right;">
<p>السلام عليكم،</p>
<p>مررت على <b>{businessName}</b> وأنا أبحث عن {businessTypeAr} متميزة في {cityAr}.</p>
<p>معظم {businessTypeAr} لديها نفس الموقف: <b>مئات الاستفسارات من عملاء سابقين موجودة في النظام دون متابعة</b>. الاتصال بكل واحد يدوياً يستهلك الكثير من الوقت، لكن معظم هؤلاء العملاء لا يزالون فرصة حقيقية.</p>
<div style="border-right: 3px solid #1a73e8; padding: 12px 16px; background: #f6f9fe; margin: 12px 0;">
نظام اتصال بالذكاء الاصطناعي يتولى عملاءكم القدامى تلقائياً، يتحدث بـ<b>العربية أو الإنجليزية</b>، يجري محادثة حقيقية مع كل شخص، ويحجز الجادين منهم مباشرة في تقويمكم.
</div>
<div style="background: #fff8e6; padding: 12px 16px; border-radius: 4px; margin: 16px 0;">
<b>نتيجة فعلية:</b> عيادة لديها <b>١٠٠٠ عميل قديم</b> تستعيد عادة <b>٥٠ إلى ١٠٠ موعد</b> خلال ثلاثة أسابيع — من عملاء كنتم قد توقفتم عنهم.
</div>
<p>إذا أحببتم رؤية هذا النظام يعمل لـ<b>{businessName}</b> تحديداً، يمكنني عرضه عليكم مباشرة في مكالمة <b>١٥ دقيقة</b> هذا الأسبوع. لا عروض ولا شرائح — نظرة مباشرة على ما سيُبنى لعملكم.</p>
<p>هل يناسبكم <b>الأربعاء أو الخميس</b>؟</p>
</div>
<hr style="border: none; border-top: 1px dashed #ccc; margin: 20px 0;">
<div dir="ltr" style="color: #666; font-size: 13px;">
<p style="color: #999; font-size: 12px; margin-bottom: 8px;">— English version —</p>
<p>I came across <b>{businessName}</b> while researching {businessType}s in {city}. Most have hundreds of past inquiries sitting unanswered. I build AI calling systems that handle old leads automatically — Arabic or English — and book the serious ones into your calendar.</p>
<p><b>Real result:</b> 1,000 old leads → 50-100 new appointments in 3 weeks.</p>
<p>Want a live 15-minute walkthrough for <b>{businessName}</b>? Wednesday or Thursday?</p>
</div>`),
  },
];

const VOICE_WHATSAPP_DAY1_ARABIC_VARIANTS = [
  `السلام عليكم،

سؤال سريع لـ{businessName} — حين تأتي مكالمة بعد الدوام أو حين يكون الاستقبال مشغول، ماذا يحدث؟ معظم {businessTypeAr} تخسر ٢٠-٤٠٪ من المكالمات الواردة هكذا.

أبني نظام موظف استقبال ذكي بالذكاء الاصطناعي يرد فوراً، يتحدث بالعربية أو الإنجليزية، ويحجز المواعيد مباشرة في تقويمكم — حتى في منتصف الليل.

إذا أحببتم رؤيته يعمل لـ{businessName}، أعرضه في مكالمة ١٥ دقيقة. هل يناسبكم؟

— محمد فرقان`,

  `السلام عليكم،

سؤال سريع لـ{businessName}: هل لديكم استفسارات قديمة من عملاء لم تتم متابعتها لأن الوقت لا يكفي؟

أبني نظام اتصال بالذكاء الاصطناعي يتولى هذه القائمة تلقائياً، يتحدث بالعربية أو الإنجليزية، ويحجز الجادين في تقويمكم. عيادة عادية لديها ١٠٠٠ عميل قديم تستعيد ٥٠-١٠٠ موعد في ٣ أسابيع.

أعرض النظام مباشرة في ١٥ دقيقة. ما رأيكم؟

— محمد فرقان`,

  `السلام عليكم،

أتولى عميلاً واحداً إضافياً من {businessTypeAr} في {cityAr} هذا الشهر لنظام اتصال ذكي مخصص. {businessName} يناسب المواصفات.

ببساطة: موظف استقبال ذكي يرد على كل مكالمة واستفسار بالعربية أو الإنجليزية، ويحجز المواعيد مباشرة في تقويمكم.

أعرض النظام مباشرة في مكالمة ١٥ دقيقة هذا الأسبوع. هل يناسبكم؟

— محمد فرقان`,
];

const VOICE_DAY7_TEXT = `{greeting},

Last message from me on this.

Quick math most {businessType}s don't stop to look at: if you have 1,000 old customer leads in your system and an AI calling system reactivates just 5 percent of them, that is 50 new appointments without your team making a single call. At your deal value, that is real money.

If you would like to see exactly how this would work for {businessName}, reply with "yes" and I will set up a 15-minute live walkthrough this week — direct look at the actual solution, not a demo.

${SIG_TEXT}`;

const VOICE_DAY7_HTML = wrapHtml(`<p>{greeting},</p>
<p>Last message from me on this.</p>
<p>Quick math most {businessType}s don't stop to look at:</p>
<div style="background: #fff8e6; padding: 12px 16px; border-radius: 4px; margin: 16px 0;">
If you have <b>1,000 old customer leads</b> in your system and an AI calling system reactivates just <b>5 percent</b> of them, that is <b>50 new appointments</b> without your team making a single call. At your deal value, that is real money.
</div>
<p>If you would like to see exactly how this would work for <b>{businessName}</b>, reply with "yes" and I will set up a 15-minute live walkthrough this week — direct look at the actual solution.</p>`);

const FASHION_DAY1_VARIANTS = [
  {
    subject: `fresh content every week, no shoot`,
    body: `{greeting},

A note for {businessName} — your collection style is strong, and the brands that grow fastest right now are the ones posting fresh content every single week, not waiting for a quarterly photoshoot.

Quick note on what I do: I create AI fashion photos and short video ads for brands — studio-quality results without the cost of real models, photographers, or studio rental. It fits especially well for:

- New collection launches
- Instagram and TikTok video ads
- Product listings that need a consistent brand look

Samples of my work: {samplesUrl}

I can also create 2 or 3 custom samples directly in {businessName}'s style so you can judge the quality for yourself. Takes me a day and there is no commitment.

Would you like to see what that would look like?

P.S. If you want, send me one product photo and I will send back what an AI version would look like in 24 hours. No commitment, just so you can see the quality for yourself before deciding anything.

${SIG_TEXT}`,
    html: wrapHtml(`<p>{greeting},</p>
<p>I came across <b>{businessName}</b> and the style of your collection is really strong.</p>
<p>Quick note on what I do: I create <b>AI fashion photos and short video ads</b> for brands — studio-quality results without the cost of real models, photographers, or studio rental. It fits especially well for:</p>
<ul style="padding-left: 20px;"><li>New collection launches</li><li>Instagram and TikTok video ads</li><li>Product listings that need a consistent brand look</li></ul>
<div style="border-left: 3px solid #1a73e8; padding: 12px 16px; background: #f6f9fe; margin: 16px 0;">
<b>See samples of my work:</b><br><a href="{samplesUrl}" style="color: #1a73e8;">{samplesUrl}</a>
</div>
<p>I can also create <b>2 or 3 custom samples directly in {businessName}'s style</b> so you can judge the quality for yourself. Takes me a day and there is no commitment.</p>
<p>Would you like to see what that would look like?</p>
<p style="color: #555; font-size: 13px; margin-top: 18px;"><b>P.S.</b> If you want, send me <b>one product photo</b> and I will send back the AI version within <b>24 hours</b>. No commitment, just so you can see the quality before deciding anything.</p>`),
  },
  {
    subject: `cutting photoshoot cost by 80%`,
    body: `{greeting},

Quick question — how much does {businessName} spend per month on product photos and video content right now? Most boutiques I speak with pay 500 to 1500 USD monthly for photography and only get 10 to 20 usable images out of it.

I create AI fashion content — photos AND short video ads — that looks completely real (you can see for yourself: {samplesUrl}). Same studio quality, 80 to 90 percent cheaper, and you get 50 to 100 images plus video instead of 10 to 20 photos.

Want me to make 2 or 3 samples directly in {businessName}'s style so you can compare? Takes a day, no commitment.

P.S. The same AI photos work for the Instagram grid AND product pages — same images, two uses. Most boutiques actually save more on web product photos than on social.

${SIG_TEXT}`,
    html: wrapHtml(`<p>{greeting},</p>
<p>Quick question — how much does <b>{businessName}</b> spend per month on product photos and video content right now? Most boutiques I speak with pay <b>500 to 1500 USD monthly</b> for photography and only get <b>10 to 20 usable images</b> out of it.</p>
<div style="border-left: 3px solid #1a73e8; padding: 12px 16px; background: #f6f9fe; margin: 16px 0;">
I create <b>AI fashion content</b> — photos AND short video ads — that looks completely real (see for yourself: <a href="{samplesUrl}" style="color: #1a73e8;">{samplesUrl}</a>).
</div>
<div style="background: #fff8e6; padding: 12px 16px; border-radius: 4px; margin: 16px 0;">
Same studio quality, <b>80 to 90 percent cheaper</b>, and you get <b>50 to 100 images plus video</b> instead of 10 to 20 photos.
</div>
<p>Want me to make <b>2 or 3 samples directly in {businessName}'s style</b> so you can compare? Takes a day, no commitment.</p>
<p style="color: #555; font-size: 13px; margin-top: 18px;"><b>P.S.</b> The same AI photos work for the <b>Instagram grid AND product pages</b> — same images, two uses. Most boutiques actually save more on web product photos than on social.</p>`),
  },
  {
    subject: `your IG runs out in 14 days`,
    body: `{greeting},

Saw {businessName} and your collection style caught my attention.

Quick thought — most boutiques run out of Instagram-ready content within 2 weeks of a photoshoot, then go quiet until the next shoot. AI fashion content fixes this completely: you get a fresh photo or video drop every few days for the same monthly budget you'd spend on one traditional shoot.

Samples here: {samplesUrl}

If you'd like, I can put together 2 or 3 custom samples in {businessName}'s exact aesthetic so you can see the quality for your own brand. One day turnaround, no cost, no commitment.

Want me to set it up?

P.S. The same AI model can keep wearing different pieces of your collection across the entire month — so the brand feels consistent instead of every shoot looking like a different brand.

${SIG_TEXT}`,
    html: wrapHtml(`<p>{greeting},</p>
<p>Saw <b>{businessName}</b> and your collection style caught my attention.</p>
<p>Quick thought — most boutiques run out of Instagram-ready content within 2 weeks of a photoshoot, then go quiet until the next shoot.</p>
<div style="background: #fff8e6; padding: 12px 16px; border-radius: 4px; margin: 16px 0;">
AI fashion content fixes this completely: you get a <b>fresh photo or video drop every few days</b> for the same monthly budget you'd spend on one traditional shoot.
</div>
<div style="border-left: 3px solid #1a73e8; padding: 12px 16px; background: #f6f9fe; margin: 16px 0;">
<b>Samples:</b> <a href="{samplesUrl}" style="color: #1a73e8;">{samplesUrl}</a>
</div>
<p>If you'd like, I can put together <b>2 or 3 custom samples in {businessName}'s exact aesthetic</b> so you can see the quality for your own brand. One day turnaround, no cost, no commitment.</p>
<p>Want me to set it up?</p>
<p style="color: #555; font-size: 13px; margin-top: 18px;"><b>P.S.</b> The same AI model can keep wearing <b>different pieces of your collection across the entire month</b> — so the brand feels consistent instead of every shoot looking like a different brand.</p>`),
  },
  {
    subject: `video ads without the $1500 shoot`,
    body: `{greeting},

Short note — video ads (TikTok / Reels / Snap) are now the cheapest way to drive online fashion sales, but a single live video shoot costs 1500 USD+ and takes weeks. That stops most boutiques from posting them at all.

I make AI fashion video ads — model walking, fabric movement, real-looking studio scenes — for a small fraction of that cost and 24-48 hour turnaround. You can post a new video every week instead of every quarter.

See samples: {samplesUrl}

Happy to make 1 or 2 sample video ads in {businessName}'s style so you can judge the quality. No charge, no commitment.

Want me to put it together?

P.S. If you are already running Meta or TikTok ads, swapping in even one AI video usually drops cost-per-click by 20 to 40 percent — fresh creative is what the algorithms reward.

${SIG_TEXT}`,
    html: wrapHtml(`<p>{greeting},</p>
<p>Short note — <b>video ads</b> (TikTok / Reels / Snap) are now the cheapest way to drive online fashion sales, but a single live video shoot costs <b>1500 USD+</b> and takes weeks. That stops most boutiques from posting them at all.</p>
<div style="background: #fff8e6; padding: 12px 16px; border-radius: 4px; margin: 16px 0;">
I make <b>AI fashion video ads</b> — model walking, fabric movement, real-looking studio scenes — for a small fraction of that cost and <b>24-48 hour turnaround</b>. You can post a new video every week instead of every quarter.
</div>
<div style="border-left: 3px solid #1a73e8; padding: 12px 16px; background: #f6f9fe; margin: 16px 0;">
<b>See samples:</b> <a href="{samplesUrl}" style="color: #1a73e8;">{samplesUrl}</a>
</div>
<p>Happy to make <b>1 or 2 sample video ads in {businessName}'s style</b> so you can judge the quality. No charge, no commitment.</p>
<p>Want me to put it together?</p>
<p style="color: #555; font-size: 13px; margin-top: 18px;"><b>P.S.</b> If you are already running Meta or TikTok ads, swapping in even one AI video usually drops cost-per-click by <b>20 to 40 percent</b> — fresh creative is what the algorithms reward.</p>`),
  },
  {
    subject: `Taking on one more boutique in {city} this month`,
    body: `{greeting},

Quick note — I am taking on one more boutique in {city} this month for AI fashion content (photos + video ads), and {businessName} fits the profile well.

What you get: studio-quality fashion photos and short video ads in your brand's exact style. 50-100 images plus video per month, fresh weekly content for Instagram and TikTok, 80-90 percent cheaper than a traditional photoshoot.

Samples: {samplesUrl}

If interested, I can make 2 or 3 custom samples in {businessName}'s style first so you can judge the quality before any commitment. One day turnaround.

Reply if you would like to see them.

P.S. I cap at one boutique per city to avoid two clients running similar AI models on Instagram — so the look stays unique to your brand and customers do not see lookalike creative on competing accounts.

${SIG_TEXT}`,
    html: wrapHtml(`<p>{greeting},</p>
<p>Quick note — I am taking on <b>one more boutique in {city}</b> this month for AI fashion content (photos + video ads), and {businessName} fits the profile well.</p>
<div style="border-left: 3px solid #1a73e8; padding: 12px 16px; background: #f6f9fe; margin: 16px 0;">
<b>What you get:</b> studio-quality fashion photos and short video ads in your brand's exact style. <b>50-100 images plus video per month</b>, fresh weekly content for Instagram and TikTok, <b>80-90 percent cheaper</b> than a traditional photoshoot.
</div>
<div style="background: #fff8e6; padding: 12px 16px; border-radius: 4px; margin: 16px 0;">
<b>Samples:</b> <a href="{samplesUrl}" style="color: #1a73e8;">{samplesUrl}</a>
</div>
<p>If interested, I can make <b>2 or 3 custom samples in {businessName}'s style</b> first so you can judge the quality before any commitment. One day turnaround.</p>
<p>Reply if you would like to see them.</p>
<p style="color: #555; font-size: 13px; margin-top: 18px;"><b>P.S.</b> I cap at <b>one boutique per city</b> to avoid two clients running similar AI models on Instagram — so the look stays unique to your brand and customers do not see lookalike creative on competing accounts.</p>`),
  },
];

const FASHION_WHATSAPP_DAY1_VARIANTS = [
  `{greeting},

Saw {businessName}{reviewsLine} — collection looks great.

Quick question — how much are you spending every month on product photos and video content?

I create studio-quality AI fashion photos AND video ads for brands at a fraction of photoshoot cost. No models to book, no studio rental, looks completely real — perfect for Instagram drops and new collection launches.

{samplesLine}Happy to also make 2-3 custom samples in your exact brand's style so you can judge the quality. Want me to?

— Muhammad Furqan`,

  `{greeting},

Quick one for {businessName} — most boutiques pay $500-1500/month for photoshoots and only get 10-20 usable images. I create AI fashion content (photos + videos) that looks completely real — same quality, 80-90% cheaper, 50-100 images per month.

{samplesLine}Want me to make 2-3 samples in {businessName}'s style so you can compare? No commitment.

— Muhammad Furqan`,

  `{greeting},

Hey — saw {businessName}{reviewsLine}. Most boutiques run out of Instagram content 2 weeks after a shoot, then go quiet until next one.

AI fashion content keeps your feed fresh weekly for the same monthly budget. {samplesLine}

Want 2-3 free custom samples in your brand's style? One day turnaround.

— Muhammad Furqan`,

  `{greeting},

Quick thought for {businessName} — video ads (TikTok/Reels) drive most online fashion sales now, but real video shoots cost $1500+. Most boutiques skip them.

I make AI video ads — model walking, real studio scenes — for a small fraction of cost, 24-48hr turnaround. {samplesLine}

Want 1-2 sample videos in your brand style? No charge.

— Muhammad Furqan`,

  `{greeting},

Taking one more boutique in {city} this month for AI fashion content. {businessName} fits well.

50-100 photos + video ads/month in your exact brand style, 80-90% cheaper than traditional photoshoots, fresh content weekly. {samplesLine}

Reply if you'd like 2-3 free samples in your style first.

— Muhammad Furqan`,
];

// ===========================================================================
// NEW SERVICES — Analytics Dashboard, Smart Kiosk, AI Consultation, AI Audit
// ===========================================================================

const ANALYTICS_EMAIL_DAY1 = [
  {
    subject: `your real numbers in one screen — {businessName}`,
    body: `{greeting},

Quick question for {businessName} — when you want to see your actual numbers (bookings, no-shows, conversion rate, busiest hours, repeat customers), where do you look right now? Most {businessType}s I speak with either don't track it, or it's scattered across 3-4 systems.

I build a custom AI Analytics Dashboard that pulls everything into one screen — updated daily, no manual work. You see exactly what's working, what's leaking money, and where to push.

Setup takes 5-7 days. After that, every morning you open one link and know where you stand.

If you'd like to see what your specific dashboard would look like, I can show you a 15-minute live demo this week.

Reply with a time.

${SIG_TEXT}`,
    html: wrapHtml(`<p>{greeting},</p>
<p>Quick question for <b>{businessName}</b> — when you want to see your actual numbers (bookings, no-shows, conversion rate, busiest hours, repeat customers), where do you look right now? Most {businessType}s either don't track it, or it's scattered across 3-4 systems.</p>
<div style="border-left: 3px solid #1a73e8; padding: 12px 16px; background: #f6f9fe; margin: 16px 0;">
I build a <b>custom AI Analytics Dashboard</b> that pulls everything into one screen — updated daily, no manual work. You see exactly what's working, what's leaking money, and where to push.
</div>
<p>Setup takes <b>5-7 days</b>. After that, every morning you open one link and know where you stand.</p>
<p>If you'd like to see what your specific dashboard would look like, I can show you a <b>15-minute live demo</b> this week.</p>
<p>Reply with a time.</p>`),
  },
];

const ANALYTICS_WHATSAPP_DAY1 = [
  `{greeting},

Quick one for {businessName} — how do you currently track your real numbers? (bookings, no-shows, conversion, busiest hours)

I build AI dashboards that pull everything into one screen, updated daily, no manual work.

Want a 15-min live demo this week to see what yours would look like?

— Muhammad Furqan`,

  `{greeting},

Saw {businessName}{reviewsLine}.

Most {businessType}s have data scattered across booking system, calendar, WhatsApp, social — never see the full picture. I build one AI dashboard that brings it all together (revenue, no-shows, conversion, repeat rate).

Want me to show you what your specific one would look like? 15 min, online.

— Muhammad Furqan`,
];

const KIOSK_EMAIL_DAY1 = [
  {
    subject: `cut reception workload by 70% — {businessName}`,
    body: `{greeting},

A quick note for {businessName} — most {businessType}s have one or two staff members spending 60-70% of their time on repetitive front-desk tasks: answering "what's your price", taking bookings, collecting payment, registering new customers.

I install Smart AI Kiosks at reception that handle all of that. Customer walks in, taps the screen, books / pays / fills the form themselves — in Arabic or English. Your staff is freed up for the actual high-value work.

Hardware + AI software + setup in 7-10 days.

If you'd like to see one working live (I have a demo unit), I can walk you through it on a 15-minute call this week.

Reply with a time.

${SIG_TEXT}`,
    html: wrapHtml(`<p>{greeting},</p>
<p>A quick note for <b>{businessName}</b> — most {businessType}s have one or two staff members spending <b>60-70% of their time on repetitive front-desk tasks</b>: answering "what's your price", taking bookings, collecting payment, registering new customers.</p>
<div style="border-left: 3px solid #1a73e8; padding: 12px 16px; background: #f6f9fe; margin: 16px 0;">
I install <b>Smart AI Kiosks</b> at reception that handle all of that. Customer walks in, taps the screen, books / pays / fills the form themselves — in <b>Arabic or English</b>. Your staff is freed up for the actual high-value work.
</div>
<p>Hardware + AI software + setup in <b>7-10 days</b>.</p>
<p>If you'd like to see one working live, I can walk you through it on a <b>15-minute call</b> this week.</p>
<p>Reply with a time.</p>`),
  },
];

const KIOSK_WHATSAPP_DAY1 = [
  `{greeting},

Quick thought for {businessName} — your reception staff probably spend 60-70% of their time on repetitive tasks (bookings, payments, "what's your price").

I install Smart AI Kiosks at reception — customers self-serve in Arabic or English. Frees up staff for real work.

Want a 15-min demo this week?

— Muhammad Furqan`,

  `{greeting},

Saw {businessName}{reviewsLine}.

Quick idea: AI kiosk at reception. Customers tap screen, book / pay / fill forms themselves. Staff freed up. 7-10 day setup.

Want me to show you one working live? 15 min.

— Muhammad Furqan`,
];

const CONSULTATION_EMAIL_DAY1 = [
  {
    subject: `1-hour AI audit for {businessName}`,
    body: `{greeting},

Short note — most {businessType} owners I speak with know AI could help their business but aren't sure exactly where to start. Should they automate calls? Build a dashboard? Add a chatbot? Train staff?

I do a 1-hour paid consultation: I look at how your business actually runs, then identify the 3-5 highest-impact AI moves you should make first — with cost estimates and ROI for each. You walk away with a concrete plan you can either implement yourself or hire someone for.

It's $150 for the hour. Most {businessType}s find at least one move that saves them 10x that monthly.

If you'd like to book one this week, reply with a time.

${SIG_TEXT}`,
    html: wrapHtml(`<p>{greeting},</p>
<p>Short note — most {businessType} owners know AI could help but aren't sure where to start. Calls? Dashboard? Chatbot? Training?</p>
<div style="border-left: 3px solid #1a73e8; padding: 12px 16px; background: #f6f9fe; margin: 16px 0;">
I do a <b>1-hour paid consultation</b>: I look at how your business actually runs, then identify the <b>3-5 highest-impact AI moves</b> you should make first — with cost estimates and ROI for each.
</div>
<div style="background: #fff8e6; padding: 12px 16px; border-radius: 4px; margin: 16px 0;">
It's <b>$150 for the hour</b>. Most {businessType}s find at least one move that saves them <b>10x that monthly</b>.
</div>
<p>If you'd like to book one this week, reply with a time.</p>`),
  },
];

const CONSULTATION_WHATSAPP_DAY1 = [
  `{greeting},

Quick one for {businessName} — most owners know AI could help but aren't sure where to start.

I do 1-hour paid consultations ($150). Look at your business, give you 3-5 highest-impact AI moves with ROI estimates. Concrete plan you can use.

Want to book one this week?

— Muhammad Furqan`,
];

const AUDIT_EMAIL_DAY1 = [
  {
    subject: `free 7-day AI audit for {businessName}`,
    body: `{greeting},

Quick offer — I'm running free 7-day AI audits for select {businessType}s in {city} this month, and {businessName} fits the profile.

Here's what you get, free:
- I spend 7 days looking at how your business runs
- Identify the 3 biggest AI opportunities specific to {businessName}
- Concrete report with ROI estimate for each — what to build, cost, expected impact
- 30-minute call to walk you through it

No commitment. Even if you do nothing with it, you'll have a clear map of where AI fits in your business.

I do this because most owners hire me after the audit anyway — but it works for you either way.

If you'd like to claim one of the spots, reply "audit" and I'll send the intake questions.

${SIG_TEXT}`,
    html: wrapHtml(`<p>{greeting},</p>
<p>Quick offer — I'm running <b>free 7-day AI audits</b> for select {businessType}s in <b>{city}</b> this month, and {businessName} fits the profile.</p>
<div style="border-left: 3px solid #1a73e8; padding: 12px 16px; background: #f6f9fe; margin: 16px 0;">
<b>What you get, free:</b>
<ul style="padding-left: 20px; margin: 8px 0;">
<li>I spend 7 days looking at how your business runs</li>
<li>Identify the <b>3 biggest AI opportunities</b> specific to {businessName}</li>
<li>Concrete report with ROI estimate for each — what to build, cost, expected impact</li>
<li>30-minute call to walk you through it</li>
</ul>
</div>
<div style="background: #fff8e6; padding: 12px 16px; border-radius: 4px; margin: 16px 0;">
<b>No commitment.</b> Even if you do nothing with it, you'll have a clear map of where AI fits in your business.
</div>
<p>I do this because most owners hire me after the audit anyway — but it works for you either way.</p>
<p>If you'd like to claim one of the spots, reply <b>"audit"</b> and I'll send the intake questions.</p>`),
  },
  {
    subject: `7-day AI audit — {businessName}`,
    body: `{greeting},

Direct offer — free 7-day AI audit for {businessName}, no strings.

I spend a week looking at how {businessName} actually operates, then send you a report with the 3 highest-ROI AI moves specific to your business — what to build, what it costs, what to expect. Plus a 30-min call to walk through it.

I take 3 audits per month. If you'd like one of the slots, reply "yes" and I'll send the intake questions today.

${SIG_TEXT}`,
    html: wrapHtml(`<p>{greeting},</p>
<p>Direct offer — <b>free 7-day AI audit</b> for {businessName}, no strings.</p>
<div style="border-left: 3px solid #1a73e8; padding: 12px 16px; background: #f6f9fe; margin: 16px 0;">
I spend a week looking at how {businessName} actually operates, then send you a report with the <b>3 highest-ROI AI moves</b> specific to your business — what to build, what it costs, what to expect. Plus a <b>30-min call</b> to walk through it.
</div>
<p>I take <b>3 audits per month</b>. If you'd like one of the slots, reply <b>"yes"</b> and I'll send the intake questions today.</p>`),
  },
];

const AUDIT_WHATSAPP_DAY1 = [
  `{greeting},

Quick offer for {businessName} — running free 7-day AI audits for {businessType}s in {city} this month.

You get: 7-day deep look at your business, report with 3 biggest AI opportunities (cost + ROI for each), 30-min call to walk through it. No commitment.

Want one of the spots? Reply "audit" and I'll send intake questions.

— Muhammad Furqan`,

  `{greeting},

Saw {businessName}{reviewsLine}.

Free 7-day AI audit — I spend a week looking at how your business runs, send you a report with the 3 highest-impact AI moves (with cost + ROI), then a 30-min walkthrough call.

3 spots this month. Want one?

— Muhammad Furqan`,

  `{greeting},

Direct offer for {businessName} — free 7-day AI audit, no strings.

Week of analysis → report with 3 best AI moves for your business (cost + ROI + what to build) → 30-min call.

Reply "yes" if you'd like one of the 3 slots this month.

— Muhammad Furqan`,
];

const AUDIT_DAY7 = `{greeting}, last note from me on this.

The free audit offer for {businessName} is still open. Even if you don't move forward with anything, you walk away with a clear map of where AI fits in your business — that alone is worth the 7 days.

Reply "yes" to claim a spot. I'll send the intake questions today.

— Muhammad Furqan`;

export const CAMPAIGNS = {
  'voice-agent': {
    name: 'AI Voice Agent',
    targetTypes: [
      'real estate agent', 'real estate agency', 'dental clinic', 'beauty salon',
      'gym', 'medical clinic', 'car dealership',
    ],
    whatsapp: {
      day1: VOICE_WHATSAPP_DAY1_VARIANTS,
      day1Arabic: VOICE_WHATSAPP_DAY1_ARABIC_VARIANTS,
      day3: `{greeting}, one more thought —

Quick test you can do right now: call your own business number after 7pm tonight. If it goes to voicemail, that is roughly 30-40% of your inbound calls landing nowhere most days.

The AI receptionist would have answered, qualified, and booked that call. If you want a 90-second audio sample of one talking to a real customer, reply "send" and I will drop it here — no call needed.

— Muhammad Furqan`,
      day7: `{greeting}, last message from me — don't want to keep bothering you.

Quick thought: most {businessType}s have 500 to 3000+ old contacts sitting in their system from past years. An AI voice agent can call them over 2-3 weeks and typically books 5-10% as new appointments. For {businessName} with even 1000 old leads, that could mean 50-100 fresh appointments from people you already gave up on.

If you ever want to see how it would work, just reply "yes".

— Muhammad Furqan`,
    },
    email: {
      day1: VOICE_DAY1_VARIANTS,
      day1Arabic: VOICE_DAY1_ARABIC_VARIANTS,
      day7: {
        subject: `Quick follow-up on my note — {businessName}`,
        body: VOICE_DAY7_TEXT,
        html: VOICE_DAY7_HTML,
      },
    },
    replyToInterested: `Great — happy you want to see it.

To build something specific for {businessName}, can you share 2 quick things?

1. Main language your customers speak — Arabic, English, or both?
2. Your top 2-3 services (so the AI mentions them correctly)

I'll put together a short custom walkthrough within 24 hours and send it over. After that we can jump on a quick call if you like what you see — I only take 2 clients per month so I can focus properly on each one.`,
  },

  'fashion-ads': {
    name: 'AI Fashion Ads',
    targetTypes: [
      'boutique', 'clothing brand', 'fashion store', 'womens clothing',
      'mens clothing', 'abaya store', 'fashion boutique',
    ],
    whatsapp: {
      day1: FASHION_WHATSAPP_DAY1_VARIANTS,
      day3: `{greeting}, one easier idea —

Skip the meeting for now. Send me one product photo from {businessName} (any quality, even a phone shot on a hanger) and I will send back the AI version in your brand style within 24 hours.

No charge, no deck, no commitment. You see the actual quality, then decide if it is worth talking.

Want to try?

— Muhammad Furqan`,
      day7: `{greeting}, last message from me.

Quick thought: most boutiques spend $500-1500/month on photography and only get 10-20 images out of it. With AI fashion content you can get 50-100 images AND video ads for a small fraction of that cost — and your Instagram gets fresh content every week instead of monthly.

If you want to see samples for {businessName}, reply "samples".

— Muhammad Furqan`,
    },
    email: {
      day1: FASHION_DAY1_VARIANTS,
      day7: {
        subject: `Quick follow-up — {businessName}`,
        body: `{greeting},

Last message from me on this.

Quick example: most boutique owners I speak with pay between $500 and $1,500 every month for photography, and still only get 10 to 20 usable images out of it. AI fashion content gives you 50 to 100 images and short video ads for a small fraction of that cost — consistent brand style, fresh content every week.

Samples: {samplesUrl}

If you would like 2 or 3 custom samples made in {businessName}'s style, reply with "yes" and I will set it up.

${SIG_TEXT}`,
        html: wrapHtml(`<p>{greeting},</p>
<p>Last message from me on this.</p>
<div style="background: #fff8e6; padding: 12px 16px; border-radius: 4px; margin: 16px 0;">
Most boutique owners I speak with pay between <b>$500 and $1,500 every month</b> for photography, and still only get <b>10 to 20 usable images</b> out of it. AI fashion content gives you <b>50 to 100 images and short video ads</b> for a small fraction of that cost — consistent brand style, fresh content every week.
</div>
<div style="border-left: 3px solid #1a73e8; padding: 12px 16px; background: #f6f9fe; margin: 16px 0;">
<b>See samples:</b> <a href="{samplesUrl}" style="color: #1a73e8;">{samplesUrl}</a>
</div>
<p>If you would like <b>2 or 3 custom samples made in {businessName}'s style</b>, reply with "yes" and I will set it up.</p>`),
      },
    },
    replyToInterested: `Great, happy you're open to it.

To make samples that fit {businessName}, could you share:

1. 1-2 product photos (even a plain white-background shot works)
2. Are you more interested in photos, video ads, or both?

I'll turn it into samples within 24 hours. From there we can chat about a monthly plan if you like what you see. I only take 2 new clients per month so I can focus on quality.`,
  },
};

// New services
CAMPAIGNS['analytics-dashboard'] = {
  name: 'AI Analytics Dashboard',
  targetTypes: ['real estate agent', 'dental clinic', 'medical clinic', 'cosmetic clinic', 'gym', 'beauty salon'],
  whatsapp: {
    day1: ANALYTICS_WHATSAPP_DAY1,
    day3: `{greeting}, quick follow-up — most {businessType}s I show this to realize within 5 minutes how much they're flying blind right now. The dashboard shows it all in one screen. Want a quick look this week? — Muhammad Furqan`,
    day7: `{greeting}, last note — if you ever want to see what your numbers actually look like in one screen, reply "yes". — Muhammad Furqan`,
  },
  email: {
    day1: ANALYTICS_EMAIL_DAY1,
    day7: {
      subject: `Quick follow-up — {businessName} dashboard`,
      body: `{greeting},\n\nLast note on this. Most {businessType} owners I show the AI dashboard to realize within 5 minutes how much they're flying blind right now. If you'd like to see what {businessName}'s would look like, reply "yes".\n\n${SIG_TEXT}`,
      html: wrapHtml(`<p>{greeting},</p><p>Last note on this. Most {businessType} owners realize within 5 minutes how much they're flying blind right now. If you'd like to see what <b>{businessName}'s</b> dashboard would look like, reply <b>"yes"</b>.</p>`),
    },
  },
  replyToInterested: `Great. To build a dashboard specific to {businessName}, can you share:\n\n1. What systems you use (booking, CRM, accounting, anything else)\n2. Top 3 numbers you'd want on the screen every morning\n\nI'll mock up your specific dashboard within 24 hours and send a preview.`,
};

CAMPAIGNS['ai-kiosk'] = {
  name: 'Smart AI Kiosk Terminals',
  targetTypes: ['dental clinic', 'medical clinic', 'cosmetic clinic', 'gym', 'beauty salon', 'restaurant'],
  whatsapp: {
    day1: KIOSK_WHATSAPP_DAY1,
    day3: `{greeting}, quick test you can do — count how many times your reception answers "what's your price" or "do I need to book first" today. AI kiosk handles all of that automatically. Want a 15-min look? — Muhammad Furqan`,
    day7: `{greeting}, last note — if you ever want to see how the kiosk works at reception, reply "yes". — Muhammad Furqan`,
  },
  email: {
    day1: KIOSK_EMAIL_DAY1,
    day7: {
      subject: `Quick follow-up — kiosk for {businessName}`,
      body: `{greeting},\n\nLast note. If you ever want to see how the kiosk handles reception (bookings, payments, registrations), reply "yes" and I'll set up a 15-minute live demo.\n\n${SIG_TEXT}`,
      html: wrapHtml(`<p>{greeting},</p><p>Last note. If you ever want to see how the kiosk handles reception (bookings, payments, registrations), reply <b>"yes"</b> and I'll set up a 15-minute live demo.</p>`),
    },
  },
  replyToInterested: `Great. To plan a kiosk for {businessName}:\n\n1. How many people walk into reception per day on average?\n2. Top 3 tasks reception handles most\n3. Do you accept card payments at reception?\n\nI'll send a tailored proposal within 24 hours.`,
};

CAMPAIGNS['ai-consultation'] = {
  name: 'AI Consultation',
  targetTypes: [], // open to all business types
  whatsapp: {
    day1: CONSULTATION_WHATSAPP_DAY1,
    day3: `{greeting}, follow-up — the consultation is just 1 hour, $150. You walk away with a concrete plan. Want to book this week? — Muhammad Furqan`,
    day7: `{greeting}, last note — if you'd ever like to book the 1-hour AI consultation, reply "book". — Muhammad Furqan`,
  },
  email: {
    day1: CONSULTATION_EMAIL_DAY1,
    day7: {
      subject: `Last note — consultation slot for {businessName}`,
      body: `{greeting},\n\nLast note. The 1-hour AI consultation is open if you'd like to book one. Reply "book" and I'll send a calendar link.\n\n${SIG_TEXT}`,
      html: wrapHtml(`<p>{greeting},</p><p>Last note. The 1-hour AI consultation ($150) is open if you'd like to book one. Reply <b>"book"</b> and I'll send a calendar link.</p>`),
    },
  },
  replyToInterested: `Great. The consultation is 1 hour, $150 paid in advance. Before the call, I'll send a 5-question intake to understand {businessName}, then we jump on the call and I walk you through the 3-5 highest-ROI moves. You get a written summary after.\n\nReply with a day/time that works and I'll send the calendar link + payment.`,
};

// AUDIT DELIVERY — sent after the audit is complete, with report + ALL services pitch + discount code
const AUDIT_DELIVERY_EMAIL = {
  subject: `Your AI audit is ready — {businessName}`,
  body: `{greeting},

The audit for {businessName} is complete. Full report attached.

Quick summary of what I found:
- 3 highest-impact AI moves specific to your business
- Cost + ROI estimate for each
- Recommended order of implementation

Most promising opportunity for {businessName}: see Opportunity #1 in the report.

If you'd like to act on any of these, here's how I can help — I build all 5 of these directly:

1. **AI Voice Agent** — answers calls 24/7, books into your calendar, Arabic + English. From $1,500.
2. **AI WhatsApp/Chatbot** — auto-replies to FAQs, books, qualifies. From $1,200.
3. **AI Analytics Dashboard** — your numbers in one screen, daily updated. From $2,500.
4. **Smart AI Kiosk** — self-service reception terminal. From $4,000.
5. **AI Fashion Ads / Visual Content** — studio-quality content, no shoots. From $400/month.

🎁 Special offer (audit recipients only):
Use code **AUDIT-{businessName}-2026** for **20% off setup** on any of the above, or **first month free** on monthly subscription. Valid 14 days.

If you'd like a proposal for any specific service, just reply with which one. I'll send a tailored proposal within 24 hours.

If you'd rather not move forward, no problem — the audit is yours to keep.

${SIG_TEXT}`,
  html: wrapHtml(`<p>{greeting},</p>
<p>The audit for <b>{businessName}</b> is complete. Full report attached.</p>
<div style="background: #f6f9fe; border-left: 3px solid #1a73e8; padding: 12px 16px; margin: 16px 0;">
<b>Quick summary of what I found:</b>
<ul style="padding-left: 20px; margin: 8px 0;">
<li>3 highest-impact AI moves specific to your business</li>
<li>Cost + ROI estimate for each</li>
<li>Recommended order of implementation</li>
</ul>
</div>
<p>Most promising opportunity for {businessName}: see <b>Opportunity #1</b> in the report.</p>

<p style="margin-top: 24px; margin-bottom: 4px;"><b>If you'd like to act on any of these, here's how I can help — I build all 5 directly:</b></p>
<table cellspacing="0" cellpadding="8" style="border-collapse: collapse; margin: 12px 0; width: 100%;">
<tr style="background: #f5f5f5;"><td><b>Service</b></td><td><b>What it does</b></td><td><b>Starts at</b></td></tr>
<tr><td>AI Voice Agent</td><td>Answers calls 24/7, books into calendar, Ar + En</td><td>$1,500</td></tr>
<tr><td>AI Chatbot (WhatsApp/Web)</td><td>Auto-replies, FAQs, booking, qualification</td><td>$1,200</td></tr>
<tr><td>AI Analytics Dashboard</td><td>Your numbers in one screen, daily updated</td><td>$2,500</td></tr>
<tr><td>Smart AI Kiosk</td><td>Self-service reception terminal</td><td>$4,000</td></tr>
<tr><td>AI Fashion / Visual Content</td><td>Studio-quality content monthly</td><td>$400/mo</td></tr>
</table>

<div style="background: #fff8e6; padding: 14px 18px; border-radius: 6px; margin: 16px 0; border: 1px dashed #d4a017;">
🎁 <b>Special offer (audit recipients only):</b><br><br>
Use code <code style="background:#222;color:#fff;padding:2px 8px;border-radius:3px;font-weight:bold;">AUDIT-{businessName}-2026</code><br><br>
For <b>20% off setup</b> on any service, or <b>first month free</b> on monthly subscriptions. Valid 14 days.
</div>

<p>If you'd like a proposal for any specific service, just reply with which one. I'll send a tailored proposal within <b>24 hours</b>.</p>
<p>If you'd rather not move forward, no problem — the audit is yours to keep.</p>`),
};

const AUDIT_DELIVERY_WHATSAPP = `{greeting},

Your AI audit for {businessName} is ready ✅

I sent the full 5-page report to your email. Quick summary:
- 3 highest-impact AI moves
- Cost + ROI for each
- Order of implementation

If you'd like, I can build any of these directly (Voice Agent, Chatbot, Dashboard, Kiosk, AI Content). Audit recipients get **20% off setup** with code AUDIT-{businessName}-2026 (valid 14 days).

Want a proposal for any specific service? Reply with which one and I'll send it in 24 hours.

— Muhammad Furqan`;

const PROPOSAL_FOLLOWUP_EMAIL = {
  subject: `Quick check on your audit — {businessName}`,
  body: `{greeting},

3 days since I sent your audit — wanted to check if any of the 3 opportunities feel pressing right now.

Most owners I work with pick one to start, see results in 2-3 weeks, then add the next.

Your discount code AUDIT-{businessName}-2026 expires in 11 days (20% off setup or first month free on monthly plans).

If you'd like a proposal for any of the 5 services, reply with which one and I'll have it ready in 24 hours:

1. AI Voice Agent (most popular for clinics + real estate)
2. AI Chatbot (fastest payback)
3. AI Analytics Dashboard
4. Smart AI Kiosk
5. AI Fashion/Visual Content

Or if it's not the right time, just reply "not now" and I'll stop following up.

${SIG_TEXT}`,
  html: wrapHtml(`<p>{greeting},</p>
<p>3 days since I sent your audit — wanted to check if any of the 3 opportunities feel pressing right now.</p>
<p>Most owners I work with pick one to start, see results in 2-3 weeks, then add the next.</p>
<div style="background: #fff8e6; padding: 12px 16px; border-radius: 4px; margin: 16px 0;">
Your discount code <code style="background:#222;color:#fff;padding:2px 6px;border-radius:3px;">AUDIT-{businessName}-2026</code> expires in <b>11 days</b> (20% off setup or first month free).
</div>
<p>If you'd like a proposal for any of the 5 services, reply with which one and I'll have it ready in <b>24 hours</b>:</p>
<ol>
<li>AI Voice Agent <i>(most popular for clinics + real estate)</i></li>
<li>AI Chatbot <i>(fastest payback)</i></li>
<li>AI Analytics Dashboard</li>
<li>Smart AI Kiosk</li>
<li>AI Fashion/Visual Content</li>
</ol>
<p>Or if it's not the right time, just reply <b>"not now"</b> and I'll stop following up.</p>`),
};

CAMPAIGNS['ai-audit'] = {
  name: 'Free AI Audit',
  targetTypes: [], // open — best lead magnet
  whatsapp: {
    day1: AUDIT_WHATSAPP_DAY1,
    day3: `{greeting}, quick follow-up — the free audit slot is still open for {businessName}. 7 days, free, no commitment. Reply "yes" to claim it. — Muhammad Furqan`,
    day7: AUDIT_DAY7,
    delivery: AUDIT_DELIVERY_WHATSAPP,
  },
  email: {
    day1: AUDIT_EMAIL_DAY1,
    day7: {
      subject: `Free audit slot — {businessName}`,
      body: AUDIT_DAY7 + `\n\n${SIG_TEXT}`,
      html: wrapHtml(`<p>{greeting}, last note from me on this.</p><p>The <b>free audit</b> offer for {businessName} is still open. Even if you don't move forward with anything, you walk away with a clear map of where AI fits in your business — that alone is worth the 7 days.</p><p>Reply <b>"yes"</b> to claim a spot. I'll send the intake questions today.</p>`),
    },
    delivery: AUDIT_DELIVERY_EMAIL,
    proposalFollowup: PROPOSAL_FOLLOWUP_EMAIL,
  },
  replyToInterested: `Excellent. To kick off the audit for {businessName}, here are 5 quick intake questions:\n\n1. What does {businessName} do (in 2 sentences)?\n2. How many staff total?\n3. Top 3 daily pain points or repetitive tasks?\n4. Which tools/systems do you currently use?\n5. What's the #1 outcome you'd want from AI in the next 90 days?\n\nReply with answers and I'll start the audit. You'll get the full report + walkthrough call within 7 days.`,
};

export function getCampaign(name) {
  const c = CAMPAIGNS[name];
  if (!c) throw new Error(`Unknown campaign: ${name}. Available: ${Object.keys(CAMPAIGNS).join(', ')}`);
  return c;
}

export function listServices() {
  return Object.entries(CAMPAIGNS).map(([key, v]) => ({ key, name: v.name }));
}
