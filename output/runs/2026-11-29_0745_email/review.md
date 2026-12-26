OVERALL: PASS

# Independent review: 2026-11-29_0745_email

Reviewer: an independent subagent that did not take part in selection, research or writing. Date: 2026-11-29.

Checks run on every text:
- Duplicates checked against `output/pipeline_ledger.json`, `output/runs/_sync/desk/queue/*.json` (172 docs) by email, domain and name, plus `log_tool.py check` for the original and better emails. All clean. Near-names checked: Choueifat Doha/Muscat, Cambridge School Doha, Bhavan's Kuwait and Noor Al Khaleej are different organizations with different domains.
- MX checked on every final email domain (dns.google). All 27 domains have MX.
- CV version: every school or KG uses NoPhD, with no PhD wording. "طالب دكتوراه" appears only in the two Full-CV centers (22, 24).
- Achievements compared with `scripts/cv_content.py`. The opening is "I am Amer Abdeljalil" or "أنا عامر عبد الجليل". Qatar appears with no year or duration. No em or en dash, no "!", no spam words. Length is 4 to 6 lines. body_ar is a faithful translation for EN texts.
- Language: international, British, IB, Indian and Canadian schools use EN. The local school (14) and the centers (22, 24, 25) use AR. For 7, 8, 9, 11, 12, 13, 16 and 17, selection.json had AR, but the texts were written in EN, which is correct for international schools under CLAUDE.md. selection.json now records the EN (`lang_orig` keeps the old value).

Fixes applied by the reviewer:
- 8: "Led the first implementation ... MOBAK" changed to "Implemented the MOBAK motor skills program for the first time in Jordan". The CV says "Implemented", not "Led". The AR line "قدت تطبيق" was changed to "طبّقت".
- 13, 29, 33, 34: the greeting "Dear The ... Hiring Team" was changed to drop "The".
- 25: the greeting "مركز راشد للعلاج" was changed to "مركز راشد", because the Arabic name was not confirmed by the research.
- 24: there were two texts with the same id (p2 and p3, same email). The p3 version is kept, since it uses the official Arabic name and matches the fact in research. The p2 version used "قدت تطبيق MOBAK" and is removed.
- selection.json: the better official email from research is applied for 17 ids (3,7,8,9,12,13,14,16,17,18,19,20,23,24,25,33,34) (the original is in `email_orig`). The dropped ids 1, 10 and 21 are removed. The full copy is in selection_full.json.

| id | org | result | notes |
|---|---|---|---|
| 1 | Kidz International Pre-School Nursery | DROPPED | Domain expired, no MX, no official alternative (research) |
| 2 | Little Cambridge Nursery | PASS | Admissions email (MX ok). Site appears hacked (spam links), so the info is limited |
| 3 | Redwood Montessori (Al Waab) | PASS | Email changed to careers@theredwoodnursery.com (careers page) |
| 4 | Doha International Kindergarten | PASS | General email from the official site |
| 5 | Perfection International Preschool | PASS | perfection-kg@education.qa is the CV address named on its Career page |
| 6 | Al-Khulud International Private KG | PASS | Info and email come only from the mdares.ai directory (limited) |
| 7 | King's College Doha | PASS | Email changed to careers@. TES jobs page not checked, so the user should open the careers page |
| 8 | Sherborne Qatar (Qetaf) | PASS | Fixed "Led" to "Implemented". **Its Employment page asks for no direct CVs and applications through TES only**, so the user should decide or apply via TES |
| 9 | Birla Public School | PASS | Email changed to careers@. The only listed vacancy is a nurse |
| 10 | Michael E. DeBakey High School | DROPPED | School closed. Domain now goes to a gambling site |
| 11 | English Modern School | PASS | hello@englishmodernschool.net (old domain, MX ok) does not appear on the new site. The official route is the Submit-a-CV form at ems.sch.qa |
| 12 | Royal Grammar School Guildford Qatar | PASS | Email changed to recruitment@ (Join our team page) |
| 13 | Next Generation School, Al Nuaija | PASS | Greeting fixed. Email changed to information@ (official site) |
| 14 | The Lebanese School Qatar | PASS | AR (local). Email changed to hr@lsq.sch.qa. A careers portal also exists |
| 16 | Bhavan's Public School | PASS | Email changed to hr@bhavansqatar.org |
| 17 | Hayat Universal School | PASS | Workable CV address from the official careers page. The page asks teachers for a teaching licence from CA/US/UK/AU/NZ/ZA |
| 18 | Almaharat International Schools | PASS | Email changed to info@. The jobs page has an online form, and applying there too is recommended |
| 19 | Canadian International School Amman | PASS | Email changed to hr@cis.edu.jo (Vacancies page) |
| 20 | International School of Choueifat Amman | PASS | Email changed to info@iscamman.sabis.net. SABIS also hires through its careers portal |
| 21 | مركز جدة للتوحد | DROPPED | No MX on jacenter.org, no working official email |
| 22 | مركز الأمير ناصر بن عبدالعزيز للتوحد | PASS | AR, Full CV, jobs@saautism.org.sa confirmed |
| 23 | Yara International School | PASS | Email changed to admissions@ (the only email on the site). Its MX points to itself |
| 24 | جمعية النور (Al Noor, Dubai) | PASS | Duplicate removed. Email changed to hr@alnoorpod.ae (Career page) |
| 25 | Rashid Paediatric Therapy Centre | PASS | Greeting fixed. Email changed to info@rashidc.ae. NoPhD kept as in selection |
| 26 | Horizon International School Dubai | PASS | Reception email. Jobs are usually listed on TES/Cognita |
| 27 | Nottingham British School | PASS | GM@ email. Its Employment FAQs say all jobs are posted on TES |
| 29 | Universal American School Kuwait | PASS | Greeting fixed. Email comes only from Edarabia (site unreachable), MX ok |
| 30 | Modern Generation International School | PASS | General email |
| 31 | Indian School Darsait | PASS | Careers page says no vacancies now, and has a CV registration form |
| 32 | Indian School Salalah | PASS | A Special Educator vacancy closed on 30/09/2026 (needed RCI and CBSE experience). This is an open application |
| 33 | Canadian School Bahrain | PASS | Greeting fixed. careers@ (Working With Us page). No learning support vacancy |
| 34 | Indian School Bahrain | PASS | Greeting fixed. recruit@ (contact page). No special education vacancy |

Totals: 29 kept (all PASS), 3 dropped by research (1, 10, 21), 0 FAIL. Country mix of the kept items: Qatar 14, Jordan 3, Saudi 2, UAE 3, Kuwait 2, Oman 3, Bahrain 2.
