# Review: 2026-12-16_0744_email (35 targets, 15 texts)

Reviewer: independent (I did not select, research or write these).

**Overall: PASS after fixes, with one drop.** 15 texts reviewed. 14 pass once review_fixes.json is applied (4 entries). 1 fails and must be dropped:
- **22 We Love Reading**: not relevant. It is a read-aloud volunteer programme with no special education or inclusion work. Research and the reviewer already dropped this same target on 14/12 (run 2026-12-14_0744_email, id 22). Mark column 14 "مستبعد – غير ذي صلة" so `select` stops picking it.

The 20 targets that research dropped were rightly dropped:
- No MX or dead domain: 5, 6, 7, 8, 9, 11, 13, 14, 15, 26, 27, 39, 40.
- Domain now belongs to someone else: 2 (an engineering firm), 24, 29, 30.
- Not relevant: 21 (a commercial parenting app), 25 (a food and housing charity).
- Sister campus: 4 Doha British School Al Wakra (DBS was sent 14/12).

## Checks run
- **Scan of every field** (subject, paras, items, after, subject_ar, body_ar). Each body opens with "I am Amer Abdeljalil" or "أنا عامر عبد الجليل" right after the greeting. None has:
  - the surname, "من الأردن", or a year or duration for Qatar;
  - em/en dashes, "!" or spam words;
  - PhD/doctoral/دكتوراه. Only 31 Widad uses cv Full, and it has no PhD mention either.
  - The only years are 2018 to 2022 (CV achievement) and the schools' founding years.
- **Bullets**: every text has 2, each starting with an allowed verb. All are faithful to scripts/cv_content.py: full inclusion, the 10% reduction, the lists plus an IEP per student, formal and informal assessments, teacher training, plans and strategies for the inclusive environment, Al-Mubtakiroun, the Ammon Ahliyya and Petra behaviour-modification courses, and the ADHD workshop at Royal Hall.
- **Language**:
  - International schools and kindergartens are EN + NoPhD, with faithful subject_ar and body_ar.
  - 19 Etqan and 20 Podar are EN as the brief allowed (IB/Nord Anglia, and CBSE).
  - 31 Widad is EN + Full because its advertised vacancy (SEND Teacher) is in English. A centre may use the Full CV.
  - 22 is AR + Full (dropped).
- **Facts**: I checked 15 source pages myself (curl or Playwright). All 15 facts were found:
  - North Star "KG - 1 & 2", Al Khor.
  - Little Learners founded 2014, 2 months to 4 years.
  - Kangaroo Kids branch of KKEL, Al-Wakrah.
  - LIN 2 months onward, Al Khor.
  - Alashbal: Old Airport, E-ring.
  - EGA: IB continuum, American diploma, fully bilingual.
  - Podar: CBSE, Meshaf/West Bay/Thumama.
  - Widad: Individual Education Plan, Full Daytime Program.
  - A'Takamul: since 1993, NCA/CITA.
  - NIS: 2009, inclusive programmes KG-12.
  - ABS: opened September 2006, pre-K.
  - MIS: National Curriculum of England, ages 3 to 18.
  - SIS: established 2010-2011, registered Cambridge school.
  - ABIS: five hectares in Sohar, IB programmes.
- **Emails**: the MX lookup (dns.google) passed for all 15 final domains. `log_tool.py check` found no match for any of them.
  - I searched the ledger, the desk queue (715 docs) and runs 10/12 to 14/12 by domain and by name keywords. No duplicate was found apart from 22 (above).
  - There is no overlap with run 2026-12-16_0753_email.
  - None of the targets is Iranian.
- **desk-export ignores better_email**: it takes the first selection email. The email fix for 35 must be applied before upload.

## FAIL
- **22 We Love Reading (info@welovereading.org)**: FAIL, drop. Not relevant, and dropped on 14/12 (see above).

## PASS (EN, NoPhD unless noted)
- **10 North Star International Kindergarten (info@northstarqatar.com)**: PASS.
- **12 Little Learners British Nursery (info@littlelearnersqatar.com)**: PASS. Warning: it cares for ages 2 months to 4 years and lists no SEN service, so the hiring chance is low.
- **16 Kangaroo Kids International Preschool (info@kangarookidsqatar.com)**: PASS.
- **17 Luxury International Nursery (info@lin-alkhor.com)**: PASS. Warning: it is a small childcare nursery in Al Khor.
- **18 Alashbal International School (info@aisdoha.net)**: PASS. The selection row is the kindergarten, whose site is dead. The address and letter go to the school, as published on aisdoha.net.
- **19 Etqan Global Academy (info@ega.qa)**: PASS with warning.
  - info@ comes from a directory. The site shows only registrar@ega.qa, and the MX is OK.
  - EGA is run by Nord Anglia, and NAIS Al Khor (Qatar) was sent on 29/11. EGA is a separate school brand, and earlier runs sent to several Nord Anglia schools (Al Khor, Abu Dhabi, Dubai), so I did not treat it as a sister campus. The user may skip it if they consider it the same employer.
- **20 Podar Pearl School (info@pearlschool.org)**: PASS. Tell the user that the official route is the recruitment portal (recruitement.pearlschool.org).
- **31 Widad Center (admin@widadeducation.com)**: PASS with warning. This is EN + Full.
  - The vacancy is "SEND Teacher" on widadeducation.com/careers. It requires a "Native English Speaker" and an application through the site form.
  - The admin@ address comes from edarabia (MX OK). The site publishes no email.
  - This is a vacancy, so give it priority, and tell the user to also apply via the form.
- **32 A'Takamul International School (admin@atakamul.edu.kw)**: PASS. The email is published on the official site.
- **33 Al-Nibras International Bilingual School (info@nis.edu.kw)**: PASS with fix: "a Inclusion" becomes "an Inclusion". It is not the same organisation as Al Nebras International Preschool in Qatar (montessoriway, sent 14/12).
- **34 American Baccalaureate School (info@abs.edu.kw)**: PASS. The first selection email is info@, so no fix is needed. Warning: ABS says it does not process CVs without a photo, and hiring goes through BambooHR.
- **35 Muscat International School by Amity (careers@mis.edu.om, needs email fix)**: PASS with fixes.
  - The email becomes careers@mis.edu.om (published on the careers page).
  - "a SEN" becomes "an SEN".
  - Note: Amity Dubai schools are approved in the desk. This is a different country with its own recruitment address and TES page, so it is not a sister campus.
- **36 Salalah International School (info@sisoman.com)**: PASS.
- **37 Al Batinah International School (info@abisoman.com)**: PASS with warning. info@ comes from edarabia (MX Google OK). The site shows only admissions@.

## Fixes (review_fixes.json, 4 entries)
1. 22: drop.
2. 35: email.
3. 33: after (grammar).
4. 35: after (grammar).
