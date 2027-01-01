# Brief: research + write job-application emails (part N)

Repo: /home/user/Job-application-11. Candidate: Amer Abdeljalil AlSaaideh, special education (Jordan + Gulf).
Your input: `output/runs/2026-12-10_0746_email/sel_pN.json` (list of targets: id, country, name, type, email, website, source, lang, cv).
Your outputs (same folder): `research_pN.json` and `texts_pN.json`. Do NOT touch any other file, do NOT send email, do NOT write to any artifact/desk, do NOT commit.

Read first (formats + style, follow them exactly):
- Examples of finished output: `output/runs/2026-12-05_0745_email/research_p1.json` and `texts_p1.json` (and its `review.md` for what the reviewer checks).
- Style rules: `.claude/skills/taqdeem/SKILL.md`, sections "Helper-2", "Helper-3" and "أسلوب عامر" (mandatory).
- The ONLY source of achievements: `scripts/cv_content.py` (Arabic is the reference). Never claim anything not in it.

## 1) Research (per target) -> research_pN.json
For each target open its official website (convert http->https; `node scripts/research/pw_fetch.js <url>` or curl/WebFetch) and record:
`{id, fact, about, facts:[2-4 short Arabic points], url, limited, warn, careers_url, vacancy, better_email, better_email_src, kind, drop, drop_reason}`
- `fact`: ONE true, descriptive fact about the organisation (programme, curriculum, who they serve, founding year) with its source URL. No guessing.
- `about`: 2–3 Arabic sentences describing the organisation (shown to the user before approval).
- Email check: check the domain has MX: `curl -s "https://dns.google/resolve?name=<domain>&type=MX"` (Answer present = OK). Check whether the email appears on the official site. If the official site publishes a better HR/careers/recruitment email, put it in `better_email` + `better_email_src`. Personal-looking or media/marketing/webmaster/helpdesk/admissions-only addresses: prefer an official HR/careers/info address if published.
- `careers_url`: careers/jobs/vacancies page on the official site if it exists. `vacancy`: a currently advertised role that fits (special education / learning support / SEN / inclusion / shadow teacher / lecturer in special education) with title + link + deadline, else "".
- `drop: true` + `drop_reason` (Arabic) when: domain has no MX and no official alternative email; organisation is clearly not relevant to special education/education employment (e.g. medical, banking, IT, commercial); the email belongs to a directory not the organisation; organisation is Iranian (always drop); site dead and no official email. Otherwise drop:false.
- `kind`: school_intl | school_local | university | ngo | training | center.

## 2) Write (only for drop:false) -> texts_pN.json
Format exactly like the example: `{id, lang, cv, subject, paras:[greeting, body], items:[2 achievements], after:[closing line]}`; for lang EN also `subject_ar` and `body_ar` (faithful Arabic translation, same paragraphs and bullets, nothing added).
- Use `lang` and `cv` from sel_pN.json (schools/universities = NoPhD; international schools/orgs = EN). Never mention PhD/doctoral/دكتوراه for NoPhD.
- Greeting: AR "السادة إدارة <الجهة> المحترمين،" (or HR team) / EN "Dear <Organisation> Hiring Team,".
- Body: start directly with who he is: AR "أنا عامر عبد الجليل، ..." / EN "I am Amer Abdeljalil, ...". MA in Special Education (Excellent), 5+ years as resource room teacher and inclusion coordinator in Jordanian Ministry of Education schools; "وعملت في قطر أخصائياً للتربية الخاصة" / "I also worked in Qatar as a special education specialist" (NO year, NO duration). Then ONE short descriptive sentence = the fact (no praise, no inference, no linking to his feelings).
- Universities: role = محاضر/مدرّس في التربية الخاصة (lecturer in special education); can use Yarmouk lecturer + Ammon Ahliyya/Petra training achievements. Training centres: مدرب في التربية الخاصة والتعليم الدامج وتعديل السلوك. NGOs: أخصائي/منسق تعليم دامج، مدرب.
- items: 2 achievements starting with حققت/قدت/حسّنت/أدرت/قدّمت (Achieved/Led/Improved/Managed/Delivered), wording faithful to cv_content.py. Vary them across messages.
- after: the suitable roles + "سيرتي الذاتية مرفقة." / "My CV is attached." No personal wishes or motives, no flattery, no "من الأردن", no "السعايدة" inside the body (signature is added automatically; do not write one).
- 4–6 lines of text total excluding bullets. No em/en dashes (— –) in body text, no "!", no spam words. Apply the humanizer rules (no "not only... but", no forced triads, no grand openers or closers).
- Subject: AR "طلب توظيف | <المسمى> | عامر السعايدة"; EN "Application | <Role>, <Short Org Name> | Amer AlSaaideh". If a fitting vacancy exists, use its exact title.

## 3) Self-check before finishing
Every text: starts with greeting then "أنا عامر عبد الجليل"/"I am Amer Abdeljalil"; fact matches research url; no PhD words where cv=NoPhD; Qatar without year; no dashes; valid JSON. Report back in 5 lines: counts kept/dropped, any vacancy found (title+link+deadline), any better_email used.

## Extra notes for this run (10/12)
- All targets are UAE schools/nurseries. The `lang` field from select says AR for all, which is wrong for international schools. Decide lang yourself: ARABIC only for genuinely Arabic-medium local/national private schools (e.g. Al Ittihad Private School, Abu Obaida Ibn Al Jarrah, Al Rabeeh, Al Nahda National, Leaders Private, Al Mawakeb-type); ENGLISH for British/American/IB/Indian/French/Canadian/English-medium schools and nurseries (Lycée Louis Massignon: French school: EN is fine). cv stays NoPhD for every school/nursery.
- Nurseries: role = SEN support / learning support / early intervention support teacher, shadow teacher. Schools: Learning Support / SEN / Inclusion teacher, shadow teacher, resource room teacher.
- Weak addresses (webmaster@, customercare@aldar.com, CRM-reception@, personal names like npringle@, r.vandermaat_, career.counselor@ (student careers counsellor), accounts@, %20 artefacts): look for the official HR/careers/recruitment or main info address on the official site; use it in better_email with source. Cranleigh: customercare@aldar.com is Aldar corporate: find Cranleigh Abu Dhabi's own HR/recruitment or info address, else drop. Emails with "%20" or "\" artefacts: clean them.
- If an email field lists two addresses, choose the best single one (HR/careers > info/enquiries > admissions) and put it in better_email if it differs from the first.
- Drop if the school is clearly already closed, site dead with no official email, or not an education employer.
- Do NOT contact anything Iranian (drop).
