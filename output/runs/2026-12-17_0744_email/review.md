# Review: 2026-12-17_0744_email (39 targets, 31 texts)

Reviewer: independent (I did not select, research or write these).

**Overall: PASS after fixes, with 6 drops.** 31 texts reviewed. 25 pass, 2 of them after small fixes in texts.json (logged in review_fixes.json). 6 fail and must be dropped (`drop` entries in review_fixes.json, left in texts.json):
- **35 Indian School Al Seeb**: duplicate. recruitment@indianschoolseeb.com was SENT on 2026-12-02 (applications_log row 227).
- **33 American International School Kuwait**: duplicate. info@ais.edu.kw was already drafted to the desk in run 2026-12-14_0744_email (ledger, same subject).
- **31 Emirates Autism Center**: duplicate. info@emiratesautism.ae was already drafted in run 2026-12-14_0744_email. The site also says it takes applications only through its jobs portal.
- **18 The Toddler House Nursery**: the careers page asks for female teachers and assistants only. Research dropped 20 PreScholars for the same reason.
- **17 Kipina Al Gharrafa**: I checked the careers page on 17/12. Applications without a 2-minute video link are not forwarded to the school, and teachers need native English or IELTS 8.
- **36 Knowledge Gate International School**: info@kgis-edu.com comes from the Edarabia directory only. It is not on the official site kgis.edu.om, whose contact page publishes no email, and kgis-edu.com is not the school's domain. This is the same rule research applied to 4 and 13. Apply through the Inspired careers portal instead.

Note for the desk: `select`/`mark` did not catch 31 and 33 because the 14/12 run is only `drafted` in the ledger. Please check that the 14/12 queue items exist, and mark column 14 for these rows so they are not picked again.

## Research drops (8), all sensible
- No DNS or MX, and no official alternative email: 3 Bangladesh MHM (bdschoolqatar.com), 6 English Private KG (tek.com.qa), 7 Lotus KG, 10 Alyasameen (jasmine-kg.com), 14 Petits Papillons.
- Site dead and the email comes only from directories: 4 Al Andalus (Plesk page), 13 Wiz Kidz (503).
- Female staff only: 20 PreScholars.

## Checks run
- **Duplicates**: I ran `log_tool.py check` for all 31 emails and names, and grepped pipeline_ledger.json for every domain and name.
  - 3 hits: 31, 33 and 35 (dropped).
  - 11 Springfield Kindergarten (tskqatar.com) is a separate kindergarten from The Springfield Primary School (tspsqatar.com, sent 28/11): different domain, and the site does not link the two. Kept.
  - 22 AIS Amman (ais.edu.jo) is not related to the AIS schools in Jeddah, Riyadh or Abu Dhabi. Kept.
- **MX**: checked through dns.google for all 29 domains. All have MX.
  - 19 grandmanursery.com and 40 budaiyapreschool.com are the organisations' own domains with MX, but their sites are down. The facts come from Edarabia, and research flagged this in the warning. Kept.
- **Email vs better_email**: the selection email equals better_email wherever one exists: 17 admin@kipinakids.com, 23 recruitment@ics.edu.jo, 33 info@ais.edu.kw and 35 recruitment@indianschoolseeb.com.
- **Scan of every field**: I scanned subject, paras, items, after, subject_ar and body_ar.
  - Each body starts with "I am Amer Abdeljalil" or "أنا عامر عبد الجليل" right after the greeting.
  - None has: em/en dashes, "!", spam words, PhD/doctoral/دكتوراه, "من الأردن", the surname in the body, or a year or duration for Qatar.
  - Each text has 2 bullets, and every bullet starts with an allowed verb. Each text is 4 to 6 lines plus the bullets.
- **CV / NoPhD**: every school and kindergarten is NoPhD. The Full CV is used only by the centres 25, 26, 27, 29, 30 and 31.
- **Achievements**: all faithful to scripts/cv_content.py, after the fix to 30. They cover:
  - full inclusion;
  - the 10% reduction (2018 to 2022);
  - student lists plus an IEP per student;
  - formal and informal assessments;
  - teacher training on the five disability types;
  - Al-Mubtakiroun (behaviour modification, autism and shadow teachers);
  - the Ammon Ahliyya and Petra behaviour-modification courses;
  - the ADHD workshop at Royal Hall (Excellent);
  - the Qatar services in a multidisciplinary team;
  - the research study with recommendations to school management.
- **Facts**: I re-checked these live:
  - Park House 1994;
  - Springfield KG1/KG2 in English, Doha and Wakra branches;
  - My Little World 2017;
  - Dubai Autism Center 2001;
  - Emirates Autism Center 2007;
  - The Asian School first private CBSE school, around 4600 students;
  - Kipina careers requirements.

  The others match the research url and fact text. Some sites render with JS, so I accepted research's reading for those.
- **Language**:
  - International and English-medium schools and nurseries are EN + NoPhD, with faithful subject_ar and body_ar.
  - 2 Al Arqam, 8 Al Noor and 9 Bright Minds (local, Islamic or Arabic character) are AR.
  - The Saudi and UAE centres are AR Full.
  - 11, 39 and 40 changed from AR to EN because they teach in English. Correct.
- **Vacancy (id 1)**: the subject "Application | Inclusion Support Assistant, Park House | Amer AlSaaideh" and the closing both use the exact advertised title. Set `priority: true`, and tell the user they can also apply through the ISP Workday link.

## Per id
| id | org | result |
|---|---|---|
| 1 | Park House English School | PASS (vacancy title exact; priority) |
| 2 | Al Arqam Academy for Girls | PASS |
| 5 | Fairy Tales Nursery | PASS (nursery: female-staff warning, user decides) |
| 8 | Al Noor Language Schools | PASS (KG: same warning) |
| 9 | Bright Minds KG | PASS (KG: same warning) |
| 11 | The Springfield Kindergarten (Haql Al Rabee) | PASS |
| 12 | My Little World KG | PASS (subject follows the site's required "Job Application - [Position]") |
| 15 | Snow White Nursery | PASS (nursery warning) |
| 16 | Kids Garden Club | PASS (nursery warning) |
| 17 | Kipina Al Gharrafa | FAIL: drop, video required and IELTS 8 |
| 18 | The Toddler House Nursery | FAIL: drop, female staff only |
| 19 | Grandma Nursery | PASS (site down, fact from Edarabia, domain MX OK) |
| 21 | Kingston International Schools | PASS |
| 22 | Asamiah International School | PASS |
| 23 | ICS Amman | PASS (site says unsolicited CVs are not retained; recruitment@ used) |
| 24 | Mada International Academy | PASS |
| 25 | Al Tamimi Autism Center (Onaizah) | PASS |
| 26 | Ability Center Riyadh | PASS |
| 27 | Tamakkon | PASS |
| 28 | Al Kawthar International Schools | PASS |
| 29 | Dubai Autism Center | PASS |
| 30 | Dubai Club for People of Determination | PASS after fix (items: Ammon Ahliyya and Petra split) |
| 31 | Emirates Autism Center | FAIL: drop, duplicate of 14/12 run |
| 32 | Al-Bayan International School | PASS |
| 33 | American International School Kuwait | FAIL: drop, duplicate of 14/12 run |
| 34 | Aspire Indian International School | PASS |
| 35 | Indian School Al Seeb | FAIL: drop, sent 02/12 |
| 36 | Knowledge Gate International School | FAIL: drop, directory email on a non-official domain |
| 37 | Azzan Bin Qais International School | PASS |
| 39 | The Asian School | PASS after fix (greeting "Dear Hiring Team at The Asian School,") |
| 40 | Budaiya Pre-School | PASS (site down, fact from Edarabia, domain MX OK) |

Several kept Qatar nurseries and kindergartens (5, 8, 9, 11, 12, 15, 16, 19) carry research's warning that Qatar may require female-only nursery staff. Only 18 and 20 state this on their own sites, so I did not drop the rest. The warning is shown to the user in the desk.

**Final verdict: PASS for 25 texts (23 + 2 after fixes); 6 dropped (17, 18, 31, 33, 35, 36).** The desk holds 25 ready messages, below today's cap. Fill the rest from reserve.
