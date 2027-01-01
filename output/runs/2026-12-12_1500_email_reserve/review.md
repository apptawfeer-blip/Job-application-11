# Review – 2026-12-12_1500_email_reserve (independent reviewer)

Checked: selection.json, research.json (email_new overrides), texts.json (ids 1,2,5,6,7,8,9,10,11,12), scripts/cv_content.py, output/applications_log.xlsx, output/pipeline_ledger.json, output/runs/_sync/desk/queue/*.json (654 files), `log_tool.py check` per id, MX via DNS-over-HTTPS.

Global: no em/en dashes in texts; no doctorate/PhD wording; all open with "أنا عامر عبد الجليل" / "I am Amer Abdeljalil"; Qatar phrased generally ("عملت في قطر" / "worked in Qatar"), no duration/year; no spam words; all schools/universities use NoPhD. ids 3,4 correctly dropped (desk duplicates 2026-12-09-0745-email-34 and 2026-12-10-0746-email-14). No duplicates found for the 10 kept ids by email, domain or name in log, ledger or desk. id 5 log_tool match (UCA, row 321, Jordan) is spurious name similarity only, confirmed not a duplicate.

| id | entity | verdict | notes |
|---|---|---|---|
| 1 | ABLE UK, Dubai | PASS | enquiries@able.ae (official contact page, MX ok). Achievements in CV (Al-Mubtakiroun, AAU, assessments+IEP). Note: EN chosen as British-run clinic (selection said AR); acceptable, user may switch. |
| 2 | Diyar Private Academy, Fujairah | FAIL (fixed in review_fixes.json) | Language: American-curriculum English-medium school; CLAUDE.md requires English for American/British/international schools. Text otherwise correct. review_fixes.json gives an English version (lang EN, cv NoPhD unchanged, subject_ar/body_ar added). |
| 5 | Hearing Education Complex, Doha | PASS | Gov email attarbia-g@edu.gov.qa from Yusr (MX ok). Hearing lecture + teacher training on hearing disability both in CV. Note: government hiring usually via Ministry. |
| 6 | ARIU, Doha | PASS (low relevance) | Text and facts correct; careers@ariu.edu.qa official (MX ok). Relevance: weak, business/hospitality college with no education programme; trainer role in its professional programmes is a stretch. Keep only as the last reserve item, or drop. |
| 7 | Indian School Muladha, Oman | PASS | principal@isml-oman.com on official site (MX Google). "Dr Nayer Iqbal" verified on isml-oman.com homepage (Principal) but not recorded in research.json: add the source. 10% reduction 2018–2022 in CV. EN ok (international school). |
| 8 | Abtal Al-Marefah, Riyadh | PASS | Gmail address is published on the official site, so valid, but free domain: send-plan will treat it as suspect (sent after clean ones). Achievements in CV. |
| 9 | Al-Amal Al-Manshood, Makkah | FAIL (relevance, recommend drop) | Advertised jobs are female only (female teachers/specialists); male applicant very unlikely to be considered. Also item 2 said "دورات" for the single AAU behaviour-modification course (CV: one 12h course); corrected in review_fixes.json in case the user keeps it. Email alamalc.2020@alamalc.com could not be re-verified (site returns 403), MX Google ok. |
| 10 | Qatar University | PASS | HRRecruitment@qu.edu.qa from HR page (MX ok). No doctorate mention; supervision/field training and AAU/Petra courses in CV. Note: formal route is careers.qu.edu.qa and faculty posts usually require PhD. |
| 11 | Learnovate, Doha | PASS | careers@learnovateqa.com official (MX ok). Two 12h AAU courses and TOT Cambridge in CV. AR correct for local centre. |
| 12 | Big Heart Foundation, Sharjah | FAIL (relevance + wrong recipient, recommend drop) | Humanitarian relief foundation working only outside UAE, not special education. Emails belong to a social-media campaigns officer, not HR; no recruitment email published. If wanted, apply only via tbhf.ae/careers. Not fixable by text edits. |

Result: 7 PASS (6 low relevance), 1 FAIL fixable (2), 2 FAIL recommend drop (9, 12).
