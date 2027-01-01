# Brief: research + write job-application emails (part N)

Repo: /home/user/Job-application-11. Candidate: Amer Abdeljalil AlSaaideh, special education (Jordan + Gulf).
Your input: `output/runs/2026-12-17_0744_email/sel_pN.json` (list of targets: id, country, name, type, email, website, source, lang, cv).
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

## Extra notes for this run (17/12, mixed countries)
- Part 1 (ids 1-13) and Part 2 (ids 14-20): Qatar schools, kindergartens and nurseries marked AR in selection. Most are English-medium/international (Park House English School, Fairytales, The English Kindergarten, Bright Minds, Wiz Kidz, Petits Papillons, Snow White, Kipina, Toddler House, PreScholars, Bangladesh school...). If the school/nursery is clearly international or English-medium, write EN and set lang EN in texts (cv NoPhD stays). Arabic/Islamic local schools (e.g. Al Arqam Academy, Al Andalus, Alyasameen, Haql Al Rabee) stay AR. Kindergartens/nurseries: role = special education teacher / learning support / shadow teacher. Keep unless site dead, not a real school, or email domain has no MX. id 5 has the same email twice: use it once.
- Part 2 (ids 21-26): Jordan international schools EN NoPhD; Saudi centres 25-27 AR Full (autism/disability centres: أخصائي تربية خاصة، مشرف برامج، تعديل سلوك). 26 Ability Center and 27 Tamakkon have no website in the file: find the official site; if you cannot confirm the email domain has MX, drop.
- Part 3 (ids 27-40): 28 Al Kawthar EN NoPhD. UAE 29 Dubai Autism Center and 30 Dubai Club for People of Determination: AR Full (centre/club roles); 31 Emirates Autism Center: AR (centre, use Full CV and set cv Full in texts since it is an autism centre not a school), pick ONE official email (info@). Kuwait/Oman/Bahrain international and Indian schools: EN NoPhD; for ids with two emails pick ONE official (prefer HR/careers/info over admissions/registrar). 33 American International School Kuwait is NOT a duplicate (other AIS schools were in Jeddah/Abu Dhabi). 35 Indian School Al Seeb: the website field is broken; find the real official site and email. 39 The Asian School Bahrain and 40 Budaiya Pre-School: decide AR/EN by medium of instruction (Asian School = EN).
- Check each target is not Iranian (drop if so).
