# Brief: research + write job-application emails (part N)

Repo: /home/user/Job-application-11. Candidate: Amer Abdeljalil AlSaaideh, special education (Jordan + Gulf).
Your input: `output/runs/2026-12-13_2112_email/sel_pN.json` (list of targets: id, country, name, type, email, website, source, lang, cv).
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

## Extra notes for this run (13/12, Qatar)
- All targets are in Qatar. Part 1 = special-education/autism/rehab centres and societies (the most important for the candidate). Part 2 = international schools.
- Language: ARABIC for Qatari centres, societies and government/local bodies. ENGLISH for international schools (Indian, British, German, American, IB) and for Qatar Foundation entities (Renad Academy is QF: EN, and cv Full since it is a centre not a school... but Renad is a school for autistic children: use NoPhD). Doha International Center for Special Needs: check site language; centre => cv Full.
- Centres (non-school): cv Full; you MAY add "وطالب دكتوراه في التربية الخاصة" / "and a PhD candidate in Special Education" once, only for centres/societies, not schools.
- Renad Academy: email info@qf.org.qa is a generic Qatar Foundation address shared by many QF entities. Find Renad's own official email (renadacademy.qa or QF page). If none, keep info@qf.org.qa only with a warn, or drop if QF careers portal is the only route (put portal in careers_url).
- Aman (Protection and Social Rehabilitation Center): it serves victims of violence, not disability. Decide relevance honestly; if not special-education related, drop as غير ذي صلة.
- Qatar Social and Cultural Center for the Blind / Al Noor Center for the Blind: relevant (visual impairment). Roles: أخصائي تربية خاصة، مدرب.
- Doha British School and Arab International Academy have two emails in the field: pick ONE (prefer HR/careers/info on the official site, not a named person).
- Check every final email: MX + `python3 scripts/log_tool.py check --email <final> --name "<name>"`; a match = drop as مكرر. Also grep the desk copy: `grep -ril "<email>" output/runs/_sync/desk/queue` (a hit = drop as مكرر).
