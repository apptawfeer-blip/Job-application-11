# Brief: research + write job-application emails (part N)

Repo: /home/user/Job-application-11. Candidate: Amer Abdeljalil AlSaaideh, special education (Jordan + Gulf).
Your input: `output/runs/2026-12-11_0755_email/sel_pN.json` (list of targets: id, country, name, type, email, website, source, lang, cv).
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

## Extra notes for this run (11/12)
- All 36 targets are UAE schools (many GEMS). The `lang` field from select says AR for all, which is wrong for international schools. Decide lang yourself: ARABIC only for genuinely Arabic-medium local/national schools (e.g. Al Dhafra, Sheikh Zayed Private Academy if Arabic-medium, Applied Technology High School (ATHS) is government/English-medium: EN); ENGLISH for British/American/IB/Indian/English-medium schools. cv stays NoPhD for every school (S P Jain is a business school: check relevance; if no education/special-ed programme, drop as غير ذي صلة).
- GEMS schools recruit centrally via https://www.gemseducation.com/careers (or careers.gemseducation.com). Put the GEMS careers link in careers_url. For the email, prefer the school's own published info/reception address on its official GEMS page over registrar_/admissions/pre_ addresses; never use a person's named address (r.vandermaat_, eleanor.morse, chenara.evans, genevieve.perreault, ashley.rumusud, suhad@) unless the official site lists it as the HR/recruitment contact; prefer the generic official one.
- Already contacted (do NOT pick these addresses; if the school's only official address is one of them, drop as مكرر): registrar_aaq, registrar_wsq, cia_info, reception_gis, registrar_gcs, info_akn, reception_wis, hr_uis, registrar_wgp, PRE_RDS, n.mohamed_mts, registrar_wek, registrar_gfm, parents@gemseducation.com. Also check `python3 scripts/log_tool.py check --email <final> --name <name>` for your final email; a match = drop as مكرر.
- Sunmarke School: already being applied to via its Fortes careers portal (Inclusion vacancy, deadline 15/12). Still research it; email is fine only if an official school email exists; note the portal in warn.
- If an email field lists two addresses, choose the best single one (HR/careers > info/enquiries > admissions) and put it in better_email if it differs from the first. Clean "%20" and "\" artefacts. Fix obvious typos only if the official site shows the correct address (e.g. bloomwoldacademy.ae vs bloomworldacademy.ae: verify on the site + MX).
- Drop if the school is closed, site dead with no official email, not an education employer, or the school states it does not accept emailed CVs (then put careers_url).
- Do NOT contact anything Iranian (drop).
- This small run (3 targets): Kings' School Dubai (Kings' schools recruit centrally; careers@kings-edu.com BOUNCED on 8/12, so do not use it; use reception@kingsdubai.com only if published on the official site and MX works, else drop), New Dubai Nursery (clean "\" artefact), The Winchester School (GEMS; do not use the personal amritha.k_/angeleena.l_ addresses; find the school's generic official address; also check it is not one of the already-contacted list).
