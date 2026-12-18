# Review: 2026-12-18_0745_email (50 targets, 34 texts)

Reviewer: independent (I did not select, research or write these).

**Overall: PASS after fixes, with 1 drop.** I reviewed 34 texts. 33 pass, and 2 of those needed small greeting fixes in texts.json (logged in review_fixes.json). 1 fails and must be dropped (a `drop` entry in review_fixes.json; the text is left in texts.json):
- **38 Wilson Centre**: the only address found is sheena@sheenawilsonconsulting.com, the founder's personal consulting mailbox on another domain, not a centre or HR address. The centre's own domain, wilsoncentre.ae, has no DNS.
  - The live site (thewilsoncentre.com) describes an occupational therapy and sensory integration clinic: "comprehensive Occupational Therapy service package". Special education is not its main service.
  - The text is in Arabic, but the practice is run from the UK and its site is in English only.
  - Low fit and a personal mailbox, so drop. The user can phone +971 6 538 3114 if they still want to try. It was never sent: b01-24 is `skipped` because the old domain is dead.

## Fixes (review_fixes.json)
- **36 SNF**: The greeting "SNF Development Center" is not the organisation's name. Changed it to "Dear Special Needs Future Development Center Hiring Team," and changed the body_ar greeting to match.
- **50 The Children's Academy**: changed "Dear The Children's Academy Hiring Team," to "Dear Children's Academy Hiring Team,".

## Checks run
- **Duplicates**: I ran `log_tool.py check` on every final email (better_email where research set one, otherwise the selection email). I also checked the 8 original selection emails that research replaced. I grepped pipeline_ledger.json and all 772 files in output/runs/_sync/desk/queue/*.json for every domain and name.
  - **32 Horizon International School KSA**: log_tool flags a similar name, row 162 Horizon International School, UAE, reception@hisdubai.ae, sent 01/12. This is a different school in a different country on a different domain (horizon.sch.sa). Not a duplicate. Kept.
  - **33 Al Rowad International Schools (ais.sch.sa)**: not the same as Rowad Al Khaleej (alkhaleej.com.sa, sent 05/12). Kept.
  - **43 Seeb and 44 Sohar (ABQ)**: sister schools of Azzan Bin Qais. Azzan is approved in the desk at info@abqazzan.edu.om. Seeb uses info@abqseeb.edu.om and Sohar uses Info@abqsohar.edu.om, so all three schools have different addresses. Not duplicates. Kept.
  - **The "Juniors" match** in queue 2026-11-29-0745-email-02 is text inside the Little Cambridge Nursery message, not the same organisation.
  - No other hits.
- **MX**: checked through dns.google for all 34 final domains. All have MX, including sheenawilsonconsulting.com.
  - 48: research correctly replaced info@mks.edu.bh, which has no MX, with hr@mkschoolsbh.com from the official careers page.
- **better_email**: each replacement was checked against the official site.
  - 31 recruitment@sep-ksa.com: confirmed on alnoor.edu.sa. The site asks for a CV and a photo.
  - 33 recruitment@ais.sch.sa.
  - 43 info@abqseeb.edu.om.
  - 45 info@agsmuscat.com, chosen over registrar@.
  - 46 cv@rmis.edu.om: confirmed live on the RMIS Join Our Team page. Ellesmere Muscat is now Ruwad Muscat International School, and the page shows no current vacancies.
  - 48 hr@mkschoolsbh.com.
  - 49 SHGS.HR@shgs.edu.bh: confirmed live. The page says "Teaching Opportunities Available for the 2026-2027 School Year".
- **Scan of every field**: I scanned subject, paras, items, after, subject_ar and body_ar.
  - Every body starts with "أنا عامر عبد الجليل" or "I am Amer Abdeljalil" right after the greeting.
  - None has: em/en dashes, "!", spam words, PhD/doctoral/دكتوراه, "من الأردن", the surname in the body, or a year or duration for Qatar.
  - Every text has exactly 2 bullets, and every bullet starts with an allowed verb.
  - Every text is 4 to 6 lines without the bullets.
  - All 31 EN texts have subject_ar and body_ar. They are faithful translations, with the same paragraphs, the same 2 bullets and nothing added.
- **CV / NoPhD**: every nursery, kindergarten and school is NoPhD.
  - 36 SNF is Full. I confirmed live that it is a centre, not a school: "Special Needs Future Development Center ... students above the age of fourteen", with ABA behaviour therapy, ASDAN and vocational programmes.
  - 38 is Full but dropped.
- **Achievements**: all match scripts/cv_content.py. They cover:
  - full inclusion;
  - the 10% reduction (2018 to 2022) through alternative and creative methods;
  - the target student lists plus an IEP for each student (two separate CV bullets, combined faithfully);
  - formal and informal assessments;
  - teacher training on the five disability types;
  - Al-Mubtakiroun (shadow teacher, ASD teacher preparation, and behaviour modification for children with disabilities);
  - the Ammon Ahliyya and Petra behaviour-modification courses and workshop;
  - the ADHD parents' workshop in Amman (Excellent);
  - the research study with recommendations to school management.
- **Facts**: I re-checked these live:
  - SNF: aged 14 and above, morning programme, one-to-one afternoon sessions, ABA, vocational training. Vacancy: Bachelor's in Special Education, 1 to 2 years' experience, CV to info@snfgroup.com.
  - Al Noor: founded 1998, Cognia since 2011.
  - The Children's Academy: September 2008, Bahrain's first independent special needs school.
  - SHGS employment page.
  - RMIS careers page.
  - Wilson: 23 years in the UAE, OT clinic.

  For ids with limited directory facts, I re-checked each Edarabia page live. All match:
  - 22 Little Genius: founded 2011, West Bay, British EYFS.
  - 23 Little Lions: Abu Hamour, UK EYFS.
  - 29 Mayar: founded 2010, FS1 to Grade 12.
  - 34 KiS: founded 1995, KG1 to Grade 12, American curriculum.
  - 45 A'soud: opened September 2016, Cambridge International, KG1 to Grade 12.

  For all five, the official sites are down or block automated access, but the email domains are the schools' own and have MX.
  - Some official pages render with JS, for example Retaal (the MoU fact) and MKS. I accepted research's reading for those.
  - 7 Le Petit Prince, 11 Butterflies and 40 GEIS use an info@ address on the organisation's own domain taken from a directory. This is not the non-official-domain case behind yesterday's drop of 36 Knowledge Gate, so I kept them.
- **Language**:
  - Arabic-medium local nurseries 1 Creative Kids, 4 Barara and 11 Butterflies (trilingual) stay AR.
  - The English, British, French or IB nurseries and all international schools are EN + NoPhD.
  - 36 SNF is EN because the advert is in English, which is the rule for vacancies.
- **Vacancy (id 36)**: The advert has no exact job title. The subject reads "Special Education Teacher, SNF Dubai", and the closing refers to "the special education position advertised on your Join Our Team page", which fits. desk-export should set `priority: true`. There is no deadline. Amer meets the requirements: a Bachelor's in Special Education and 1 to 2 years' experience.
- **49 SHGS**: a girls' school, but the site does not ask for female staff only (research saw male staff listed). Kept.

The Qatar nurseries (1 to 23) have no female-staff-only statement on their own sites. As yesterday, the user decides on that risk.

## Per id
| id | org | result |
|---|---|---|
| 1 | Creative Kids Nursery | PASS |
| 2 | Juniors Nursery | PASS |
| 3 | Primrose Nursery | PASS |
| 4 | Barara Nursery | PASS |
| 6 | Little Montessori Nursery | PASS |
| 7 | Le Petit Prince Nursery | PASS (info@ on own domain, from directory, MX OK) |
| 8 | Perles d'Avenir Nursery | PASS |
| 11 | Butterflies Nursery | PASS (info@ on own domain, from directory, MX OK) |
| 12 | Ms Jona Nursery | PASS |
| 22 | Little Genius Nursery | PASS (site 502, Edarabia facts verified, MX OK) |
| 23 | Little Lions English Nursery | PASS (site 403, Edarabia facts verified, MX OK) |
| 26 | Retaal International Academy | PASS |
| 27 | Summit International Academy | PASS |
| 28 | Al-Ettifaq International Academy | PASS |
| 29 | Mayar International School | PASS (site 503, Edarabia facts verified, MX OK) |
| 30 | Al Shouf International Schools | PASS |
| 31 | Al Noor International School | PASS (recruitment@sep-ksa.com from official site) |
| 32 | Horizon International School KSA | PASS (not Horizon Dubai) |
| 33 | Al Rowad International Schools | PASS (recruitment@ from careers page) |
| 34 | Khaled International Schools | PASS (site blocked, Edarabia facts verified, MX OK) |
| 36 | Special Needs Future Development Center | PASS after fix (greeting); vacancy, priority |
| 38 | Wilson Centre | FAIL: drop. Founder's personal mailbox on another domain, OT clinic, Arabic text to an English-only practice |
| 39 | FAIPS Kuwait | PASS |
| 40 | Global English Indian School | PASS (info@ on own domain, from directory, MX OK) |
| 41 | Indian English Academy School | PASS |
| 42 | International Academy of Kuwait | PASS |
| 43 | Seeb International School (ABQ) | PASS (different email from Azzan and Sohar) |
| 44 | Sohar International School (ABQ) | PASS (different email from Azzan and Seeb) |
| 45 | A'soud Global School | PASS (site 503, Edarabia facts verified, MX OK) |
| 46 | Ruwad Muscat Intl (ex Ellesmere) | PASS (cv@rmis.edu.om) |
| 47 | Kidzworld Kindergarten | PASS |
| 48 | Modern Knowledge Schools | PASS (hr@mkschoolsbh.com; mks.edu.bh has no MX) |
| 49 | Shaikha Hessa Girls' School | PASS |
| 50 | The Children's Academy | PASS after fix (greeting) |

**Final verdict: PASS for 33 texts (31 + 2 after fixes); 1 dropped (38).**
