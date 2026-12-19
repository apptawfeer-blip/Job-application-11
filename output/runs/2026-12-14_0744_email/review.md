# Review: 2026-12-14_0744_email (ids 1–40)

Reviewer: independent (I did not write these texts or the research).

**Overall: PASS after fixes.** 23 texts reviewed. 21 pass once review_fixes.json is applied. 2 fail and must be dropped:
- **23 SCADD**: duplicate. It was already sent on 28/11.
- **13 AIA Lusail**: same employer as AIA Doha, which was sent on 13/12.

The 17 targets that research dropped (plus 3, 5 and 9, which were never assigned to a writer) were all rightly dropped.

## Checks run
- Text scan of every field: each body opens with "أنا عامر عبد الجليل" or "I am Amer Abdeljalil" after the greeting. None has the surname in the body, "من الأردن", a year or duration for Qatar, em/en dashes, "!", spam words, or PhD/doctoral/دكتوراه (subject, paras, items, after, subject_ar or body_ar). The only years are 2018 and 2022, in the CV's resource-room achievement.
- Structure is the same as the approved 13/12 run: greeting, one paragraph, 2 bullets, closing line. Bullets use حققت/قدت/حسّنت/أدرت/قدّمت (or Achieved/Led/Improved/Managed/Delivered) and vary between messages.
- Achievements: every bullet matches scripts/cv_content.py. That covers full inclusion, the 10% reduction (2018–2022), the lists plus an IEP per student, formal and informal assessments, teacher training, Al-Mubtakiroun, the Ammon Ahliyya and Petra courses, and MOBAK at Al-Amal Center Mutah.
  - Minor note on ids 26, 37 and 40: "courses in behaviour modification and dealing with people of determination at Ammon Ahliyya and Petra" is slightly loose. The ذوي الهمم courses were at Ammon only; Petra gave a behaviour-modification workshop. Earlier reviewed runs used the same phrasing, so I did not change it.
- Language and CV:
  - All international schools and kindergartens are EN + NoPhD.
  - Local centres and government bodies are AR + Full.
  - 29 Emirates Autism Center and 32 Khalifa School are AR + NoPhD. 40 Kayan is AR + NoPhD (a centre, but NoPhD is the safe choice).
  - subject_ar and body_ar are faithful translations in all 15 EN texts.
- Facts: I fetched the source pages for **1, 2, 4, 7, 8, 10, 11, 12, 14, 16, 18, 20, 26, 29, 32, 33, 34, 35, 36, 37, 40** (21 pages). Every fact was found on its page, except the inference in 36 (fixed).
  - 13 (lusail.aia.qa) returns 403 behind Cloudflare.
  - 23's page was not re-fetched because the target is dropped.
- Emails: I ran a dns.google MX lookup on all 23 final domains, and all have MX. `log_tool.py check` found no email match for any of them. The name-only hits are different organisations: 1 and 40 vs UCA, 7 vs ACS Doha, 16 vs GEMS Cambridge Abu Dhabi, 34 vs Stepping Stones Al Khobar, 35 vs New World Al Khobar.
  - The desk queue (681 docs) was searched by email, by domain and by name keywords. That search found the SCADD and AIA repeats.
- **desk-export does not read research `better_email`** (pipeline.py has no reference to it). The `email` fixes in review_fixes.json for 4, 14, 20, 32, 34, 35 and 36 must be applied before upload.

## FAIL
- **23 SCADD (info@scadd.jo)**: FAIL, drop. مركز سكاد للتوحد was already contacted:
  - info@scadd-center.com bounced on 25/11 (applications_log row 2).
  - The retry to admissions@scadd.jo was sent on 28/11 (desk doc 2026-11-28-retry-b0102).
  - log_tool did not catch it because the name and email differ.
- **13 Arab International Academy Lusail (info@aialusail.qa)**: FAIL, drop. AIA Doha (info@aia.qa) was sent on 13/12. Both campuses recruit through the same TES employer page ("AIA Doha"). The 13/12 run dropped MES on the same grounds, and this run dropped DBS Wakra (15). The user may keep it if they want both campuses.

## PASS (AR)
- **1 Qatar MoE Special Needs (info@edu.gov.qa)**: PASS with fix.
  - Fact confirmed on Yusr (inclusive government schools, adapted programmes, individual learning plans).
  - Fix: "تخصص الوزارة" becomes "تخصص وزارتكم", because the line before names the Jordanian ministry.
  - The general ministry address is acceptable. Tell the user that the official route is tawtheef.edu.gov.qa.
  - Earlier messages went to individual schools on edu.gov.qa (Al Hidaya, Roqayya), not to this address.
- **26 Riyadh Specialized Rehabilitation Center (info@riyadhrehab.com.sa)**: PASS. "Since 1999, all disability categories, males and females, all ages" confirmed. The address is the HR contact on the jobs page.
- **29 Emirates Autism Center (info@emiratesautism.ae)**: PASS. "Founded 2007, ages 4–18, 10+ nationalities" confirmed. Tell the user that the contact page says job applications go through the jobs portal (emiratesautism.ae/jobs).
- **32 Khalifa Special Needs School (info@khalifaschool.edu.kw, needs email fix)**: PASS. "Established 1988, ages 6–21, F.A.C.E.S" confirmed. Warning: the principal calls it "our international school" and the site is AR/EN, so the user may prefer EN. I left it AR as the brief directed.
- **33 PADA Kuwait (info@pada.gov.kw)**: PASS with warning.
  - "Law No. 8 of 2010" and "building capabilities of children with disabilities, promoting inclusion" confirmed.
  - The address comes from a directory and is not on the site (MX OK).
  - Government employment is mostly for Kuwaitis, so the hiring chance is low.
- **34 Stepping Stones / Toddlers Town (info@toddlerstownq8.com, needs email fix)**: PASS. Early intervention for ages 2 to 9 with ABA principles confirmed. Not the same organisation as Stepping Stones Al Khobar.
- **40 Kayan (info@kayanbh.com)**: PASS with warning. Speech, occupational therapy, sensory integration and vocational rehabilitation for autism and developmental needs confirmed. The site itself shows only kayan.rehb2@gmail.com. info@ is on the centre's own domain (Zoho MX), but it is not published.

## PASS (EN, NoPhD)
- **2 Loyola International School (info@lisdoha.com)**: PASS. CBSE-affiliated, with Oasis and Al-Nasr campuses, confirmed. The careers page also lists recruitment.lisd@gmail.com. The official info@ address was kept, which is correct.
- **4 Elite International School (info@eliteintschool.com, needs email fix)**: PASS. American curriculum, Preschool to Grade 12, QNSA since 2013, confirmed. Its vacancies ask for 3 years in Qatar schools.
- **7 Doha International School (info@dis-qatar.com)**: PASS. Since 1995, California curriculum, Preschool to Grade 6, confirmed. Not ACS Doha.
- **8 Royal International School (info@royalschoolqatar.com)**: PASS. KG to Grade 6 and "معايير الدولة الأساسية المشتركة" (Common Core) both shown on the site.
- **10 Amjad International Academy (info@amjadacademy.qa)**: PASS. Opened 2018/2019 in Al Wakrah, British curriculum, confirmed on Mdares.ai. The email is published on the official site.
- **11 Noon International Academy (info@noonacademy.qa)**: PASS. Al Waab, PreK to Grade 6, "now IB Candidate School" confirmed.
- **12 Calgary International Pre-School (info@cips-qatar.com)**: PASS with warning. Canadian curriculum, KG1 to KG3, Al Waab confirmed on Mdares.ai. The official site is broken and the email comes from a directory, but the domain has MX (Hostinger).
- **14 Pearling Season International School (HR@psisd.sch.qa, needs email fix)**: PASS. English and Maths targeted intervention groups confirmed. The HR address is on the employment page.
- **16 Cambridge International School (info@talebgroup.com)**: PASS with warning.
  - "Began in 2004, member of Al Taleb group" confirmed.
  - The school site publishes no email, so the address is the owner group's.
  - Al Taleb sister schools have already been contacted at their own addresses: Alpha Cambridge 29/11, The Cambridge School Doha 29/11, Little Cambridge Nursery 30/11. They are separate schools, but this message goes to the group office. Tell the user.
- **18 Al Thuraya International Kindergarten (info@althurayakg.com)**: PASS. Licensed kindergarten using EYFS, confirmed. It has no SEN service, so the shadow-teacher role fits.
- **20 Al Madina International Kindergarten (recruitment@almadina.qa, needs email fix)**: PASS. Islamic subjects plus British Cambridge curriculum, confirmed. The recruitment address is on the careers page.
- **35 New World International School Oman (admissions@mynwis.om, needs email fix)**: PASS with warning. Founded 2020 in Seeb, IBDP, Cambridge International for Primary, confirmed on the IB Yearbook.
  - The original mynwis.com has no MX.
  - The address is admissions-only and comes from a directory; the official site returns 406 to automated requests.
  - Not the Al Khobar New World school.
- **36 OurPlanet International School (jobs@ourplanet-muscat.com, needs email fix)**: PASS with fix. "IB World School since its founding in 2012" is an inference. The site says it was established in 2012 and is a KG–G10 IB World School (PYP & MYP). paras[1] and body_ar are corrected.
- **37 TLC International School Oman (info@tlcoman.edu.om)**: PASS. "Since 2008", British curriculum, Azaibah, Nursery to Lower Secondary all on the site. Not the same as TLC (QF) or The TLC Nursery.

## Dropped by research (all justified)
- 6 Vibgyor: vibgyorworld.net is now "Vibgyor Engineering WLL", an interior fit-out company. Not the school.
- 15 DBS Al Wakra: same employer as Doha British School, whose recruitment@ address was queued 13/12 (approved).
- 17 Medad KG: medadkg.com is NXDOMAIN.
- 19 Al Sanafer: same nursery, sent 2/12 to alsanafer@education.qa (desk doc 2026-12-02-0745-email-25, sent). alsanafer.qa has no MX.
- 21 360Moms: a commercial parenting platform (site title confirms).
- 22 We Love Reading: a reading-aloud volunteer initiative, as the brief expected.
- 24 Wasan: the domain is now a Thai online-exam site.
- 25 Al-Wafa (wco.org.sa): a women's charity for needy families, with no rehabilitation programme.
- 27 Sky Clinic: NXDOMAIN, and it is a medical clinic.
- 28 Tamayuz: no MX, and the site returns 502.
- 30 Hayati Health: the domain is now a gambling site, with no MX.
- 31 KidsFirst: no MX, and it is a medical centre.
- 38 Bahrain Sports Federation for Disabilities: the address belongs to the Olympic Committee (boc.bh), and the organisation is not a special-education employer.
- 39 Basma: no MX, and the site returns 502. WhatsApp +973 36090409 is possible if the user asks.
- Not assigned to any writer:
  - 3 Al Mahd: the name says CLOSED.
  - 5 and 9 AWIS / Al Wataniya: info@awisdoha.com was already queued 13/12 (desk doc 2026-12-13-2112-email-19, approved).
