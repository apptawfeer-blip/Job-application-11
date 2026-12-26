# Review: 2026-12-16_0753_email (29 targets, 15 texts)

Reviewer: independent (I did not select, research or write these).

**Overall: PASS after fixes.** 15 texts reviewed. All 15 pass once review_fixes.json is applied (6 entries). None has to be dropped.

The 14 targets that research dropped were rightly dropped:
- No MX or dead domain: 1, 6, 14, 15, 23, 26, 27.
- Site not verifiable: 32 (parked domain).
- Not relevant: 5 (a toy store), 4 (Al Faleh holding company, whose schools were already contacted).
- Duplicates or sister campuses:
  - 17 Al-Furqan prep (Al-Furqan primary was sent 1/12).
  - 20 Mashrek (sent 1/12).
  - 28 Indian Central School (same domain as NICS, sent 2/12).
  - 34 ARKS Diyar (ARKIS is in the desk from 14/12).

## Checks run
- **Scan of every field** (subject, paras, items, after, subject_ar, body_ar). Each body opens with "I am Amer Abdeljalil" or "أنا عامر عبد الجليل" right after the greeting. None has:
  - the surname, "من الأردن", or a year or duration for Qatar;
  - em/en dashes, "!" or spam words;
  - PhD/doctoral/دكتوراه. That includes the Full-CV texts 24 and 25.
- **Bullets**: every text has 2. All but one start with an allowed verb. The exception is **2 Loydence**, whose first bullet starts with "Built"/"بنيت" (fixed).
  - All bullets are faithful to scripts/cv_content.py.
  - 24 SCHS uses the Qatar private-practice bullet ("قدّمت في قطر خدمات تعليمية وعلاجية... وصممت برنامجاً تعليمياً فردياً لكل طالب"). It matches the CV and gives no year or duration.
- **Language**:
  - International schools are EN + NoPhD, with faithful subject_ar and body_ar.
  - 2 Loydence and 3 Stafford were marked AR in selection. They were rightly written in EN (British/Edexcel schools).
  - Local and community schools (12 Palestinian, 13 Sudanese, 16 Al Rayyan, 35 Al Wisam) are AR + NoPhD.
  - 22 Sounaa Al Ghad is AR + NoPhD, because the company includes schools. This is safe.
  - The centres 24 SCHS and 25 Al Ain are AR + Full.
- **Facts**: I checked the official pages myself (Playwright). All of these were found:
  - Stafford: 2001, Sri Lankan Embassy, Edexcel from Lower Reception to Advanced Level.
  - IIS: 2007, Airport and Khalda branches.
  - IAA: Authorised IB World School, 1200+ students, 25+ nationalities.
  - Sounaa Al Ghad: مركز خطوات الغد للتوحد وفرط الحركة with برامج للدمج المدرسي, and مدارس مناهل الغد.
  - SCHS: founded 1979, Sharjah Autism Center and the inclusive-education unit.
  - Al Ain: about 200 children and adults from the UAE and GCC.
  - IBS: National Curriculum of England, BSME member.
  - Al-Ibdaa: founded 2001, American curriculum.
  - Jabal Al Ma'rifa: Cambridge framework, Early Years to Grade 6.
  - Hawar: ESU small-group teaching with IEPs.
  - Al Wisam: 2004, Cambridge curriculum introduced in 2009.
  - Sudanese: official name "المدرسة السودانية بنين بنات".
  - 2 Loydence, 12 Palestinian and 16 Al Rayyan use directory facts (edarabia or mdares) because the official sites are down or have no content. This is acceptable, as in earlier runs.
- **Emails**: the MX lookup (dns.google) passed for all 15 final domains. `log_tool.py check` found no match. The only name hit, for 22, was UCA, which is unrelated.
  - I searched the ledger, the desk queue (715 docs) and runs 10/12 to 14/12 by domain and by name keywords, and found no duplicate.
  - The Sri Lankan schools in the queue are in Saudi Arabia (SLIS Riyadh and Jeddah), and AWIS in the log is Al Wataniya in Doha. Neither is the same organisation.
  - There is no overlap with run 2026-12-16_0744_email.
  - None of the targets is Iranian.
- **desk-export ignores better_email**: it takes the first selection email. The email fixes for 3, 19, 24 and 33 must be applied before upload.

## PASS (EN, NoPhD)
- **2 Loydence Academy (info@loydenceacademy.com)**: PASS with fix. The first bullet becomes "Managed formal and informal assessments..., and built the IEP and instructional plan for each student", and body_ar is updated to match. Warning: the official site shows a database error and the fact comes from edarabia (MX OK).
- **3 Stafford Sri Lankan School (careers@slsqatar.info, needs email fix)**: PASS. The careers page says no vacancies now and that CVs are kept on file.
- **18 International Independent Schools (info@iis.edu.jo)**: PASS with warning. info@ comes from edarabia (MX Google OK). The site shows only a personal address.
- **19 International Academy Amman (hr@iaa.edu.jo, needs email fix)**: PASS. The hr@ address is on the Contact Us page. Unrelated to International Academic School UAE.
- **29 International British School Kuwait (info@ibskuwait.com)**: PASS.
- **30 Al-Ibdaa International School (Info@Ibdaa.edu.om)**: PASS. The first selection email is the right one. The site is old (last news 2019).
- **31 Jabal Al Ma'rifa International School (info@jabalmarifa.school)**: PASS.
- **33 Hawar International School (recruitment@hawarschool.com, needs email fix)**: PASS. Warning: the employment page asks for a CV with a photo, a cover letter, the post title in the subject and two references. Applications are kept for one year.

## PASS (AR)
- **12 Palestinian Schools (info@palschool.qa)**: PASS with warning. The email and fact come from a directory (MX Outlook OK).
- **13 Sudanese School (info@sudaneseschool.edu.qa)**: PASS with warning. The school's job terms require a Qatari ID (resident), MOFA attestation and an age limit of 49, so the hiring chance is low.
- **16 Al Rayyan Private Schools (info@alrayyanprivateschools.com)**: PASS. The site is under maintenance and the fact comes from mdares.
- **22 Sounaa Al Ghad (info@s-alghad.com)**: PASS. The site also has an application form.
- **24 Sharjah City for Humanitarian Services (Info@schs.sharjah.ae, needs email fix)**: PASS. The selection address Info@schs.ae has no MX and would bounce. The site also has a jobs form.
- **25 Al Ain Center for Care and Rehabilitation (info@alain-center.com)**: PASS. The email is published on the site.
- **35 Al Wisam School (info@awis.edu.bh)**: PASS.

## Fixes (review_fixes.json, 6 entries)
1. 3: email.
2. 19: email.
3. 24: email.
4. 33: email.
5. 2: items (verb).
6. 2: body_ar (matching translation).
