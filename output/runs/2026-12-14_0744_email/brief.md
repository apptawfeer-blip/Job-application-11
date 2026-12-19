# Brief: research + write job-application emails (part N)

Repo: /home/user/Job-application-11. Candidate: Amer Abdeljalil AlSaaideh, special education (Jordan + Gulf).
Your input: `output/runs/2026-12-14_0744_email/sel_pN.json` (list of targets: id, country, name, type, email, website, source, lang, cv).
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

## Extra notes for this run (14/12, mixed countries)
- Part 1 (sel_p1.json, 17 targets): all Qatar. Mostly international schools and kindergartens (EN, NoPhD). id 1 = Qatar MoE special needs department (AR, Full; government body: roles أخصائي تربية خاصة/منسق تعليم دامج؛ if the email is generic and there is an official recruitment portal, keep the email but put the portal in careers_url). Kindergartens: check they actually have SEN/learning-support or inclusion; if purely a nursery with no relevance keep it anyway (role: special education / shadow teacher) unless site dead.
- id 4 Elite and id 13 Arab International Academy have two emails: pick ONE (official info/HR, not a named person).
- id 16 Cambridge International School Qatar uses info@talebgroup.com (owner group). Check the school's own site for its own email.
- Part 2 (sel_p2.json, 20 targets): Jordan, Saudi, UAE, Kuwait, Oman, Bahrain. Arabic for local centres/schools; English for international schools (Oman 35–37).
- id 38 "Bahrain Sports Federation for Disabilities" with info@boc.bh (Bahrain Olympic Committee): not a special education employer; drop unless you find it employs special educators (likely drop as غير ذي صلة).
- Medical-type centres (27 Sky Clinic, 30 Hayati Health, 31 KidsFirst Medical Center): keep only if they run paediatric rehabilitation / special education / behaviour therapy programmes; else drop as غير ذي صلة.
- 22 We Love Reading is a reading-promotion NGO: keep only if it has education/inclusion programmes where a special education specialist/trainer fits; else drop.
- 32 Khalifa Special Needs School and 39 Basma, 40 Kayan are schools/centres for special needs: lang AR, cv NoPhD for schools. Basma/Kayan: if site shows they are centres not schools, cv may be Full, but keep NoPhD to be safe.
- Some log_tool name-similarity warnings are false positives (different organisation, different email): ids 1, 16, 35, 39, 40. Do NOT drop for these; only drop on a real email match or same organisation.

## Part 3 (sel_p3.json, 15 targets, ids 121–155)
- Mixed: Qatar international kindergartens (EN, NoPhD; role: special education / learning support / shadow teacher), Jordan/Kuwait/Oman/Bahrain international schools (EN, NoPhD), and 3 centres: 137 Eshrakat (Saudi, AR, Full; email domain hrakat.tv looks wrong: find the centre's own official email or drop), 141 Sensation Station and 142 Senses Centre (UAE). For the UAE centres: if the centre is English-medium/international (website only in English, international staff), use EN; else AR. cv Full for centres.
- 141 has two emails: prefer careers@sensationstation.ae if it is on the official site.
