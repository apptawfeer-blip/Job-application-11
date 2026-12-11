# Review: 2026-12-11_0745_email

Reviewer: independent (I did not write these texts). Checks:
- log_tool check (final email + name) for all 25 kept targets. Final email = research better_email if set, otherwise the first address in selection (cleaned).
- output/pipeline_ledger.json (entries from this run, written today by `mark`, ignored) and the desk queue copy (output/runs/_sync/desk/queue, 627 docs), searched by email, domain and name keywords. For gemsedu.com/gemseducation.com I compared the full address and the school code, because those domains are shared.
- Duplicates inside the run (ids, emails, schools).
- NoPhD, and no PhD/doctoral/دكتوراه wording in subject, body, subject_ar or body_ar.
- Language for each school type.
- subject_ar/body_ar faithful to the English.
- Every achievement checked against scripts/cv_content.py (Arabic is the reference).
- Org fact checked against research.json (fact/url). Source pages fetched for ids 4, 17, 18, 23, 24, 28, 30, 32, 33, 34. All facts were found on the page (id 24 vacancy and deadline confirmed on TES).
- Opening "I am Amer Abdeljalil"/"أنا عامر عبد الجليل". Qatar mentioned with no year or duration.
- No surname in the body, no "من الأردن". No em/en dashes, "!", spam words or written signature (script scan of all fields).
- Structure: greeting, 1 paragraph, 2 bullets, closing line (all 25).
- MX lookup for every final domain (dns.google). All 9 distinct domains have MX: gemsedu.com, ashmount.ae, zayedacademyboys.ae, amitydubai.ae, dhafraschools.com, bloomworldacademy.ae, dubaischools-alkhawaneej.ae, actvet.gov.ae, mydischool.com.

log_tool check: no match for any of the 25. Ledger/queue: no prior contact with any of these addresses. The GEMS school codes used here (gfa, fps, gfd, mtw, gfh, gms, gfs, oow, gns, wsd, wsa, wss, tms, wsf, waa, ood) are all new. None of the already-contacted GEMS addresses in the brief is used. Name/domain matches are different institutions:
- 4 GEMS Metropole Al Waha (registrar_mtw) is not GEMS Metropole Motor City (pre_mts / n.mohamed_mts, 10/12).
- 9 GEMS Millennium Sharjah and 16 The Millennium School Dubai are not GEMS New Millennium Dubai Hills (pre_nms, 10/12) or New Millennium Bahrain.
- 10 GEMS Founders School (Al Barsha South, registrar_gfs) is not GEMS Founders Al Mizhar (registrar_gfm, 10/12).
- 12 GEMS Al Barsha National is not Repton Al Barsha, Dubai Schools Al Barsha, DIA Al Barsha or Kings Al Barsha.
- 21 Amity English School (careers-aesd@amitydubai.ae) is a sister school of Amity School Dubai (careers@amitydubai.ae, ready 10/12). The domain is shared, but the address and the school are different. Possible same-group HR.
- 24 Bloom World Academy is not Bloom Nurseries (10/12).
- 25 Dubai Schools Al Khawaneej is a Taaleem sister of Dubai Schools Al Barsha (reception@dubaischools-albarsha.ae, ready 9/12). It has a different domain. It is also not Al Mawakeb Al Khawaneej.
- 33 Kids Academy is not Kids Kingdom, KG Kids or Star Fish Lane Kids.

Inside the run: no duplicate ids or emails. The 16 gemsedu.com addresses are all different schools. 11 (OOW Al Warqa'a) and 34 (OOD Dubai) are sister schools with different addresses. 23 (hr.ac@) and 30 (secretary@) are two Al Dhafra campuses (Al Ain / Abu Dhabi), each with its own careers-page address.
All 25 are UAE schools or nurseries, all cv = NoPhD, and there is no PhD wording anywhere.

## Dropped by research (11, confirmed)
- 5 Repton Al Barsha: duplicate. The same school is already in the queue (n 395, info@reptonalbarsha.org, 10/12). Note: Primary/Secondary Inclusion Teacher August 2027 and Inclusion Teacher Maternity Cover are on TES, deadline 07/01/2027, TES only. Tell the user so he can apply via the link.
- 6 GEMS School of Research & Innovation: only named personal addresses from a directory. Use the GEMS portal.
- 19 The Little Leaders School: site 502 and domain parked.
- 20 Windsor School: directory address, and careers@kings-edu.com on the same domain bounced 8/12.
- 22 Bee'ah School of Environment: not relevant (environmental academy).
- 26 School of Research Science: duplicate (infoprimary@srs.ae in the queue since 10/12).
- 27 ATHS Al Ain: dead site and an internal directory code.
- 29 Sunmarke: no official email. The Fortes portal application is already in progress (Primary Inclusion Teacher, deadline 15/12/2026).
- 31 GEMS Wellington Al Khail = GEMS Wellington Dubai Hills: duplicate (registrar_wdh in the queue since 10/12).
- 35 St Mary's Muhaisnah: duplicate (same info-smm@ address in the queue since 10/12).
- 36 S P Jain: business school, not relevant.

## Arabic text (AR, NoPhD)
- 33 Kids Academy (kids.academy@mydischool.com): PASS. A national bilingual nursery, so AR is correct. "45 days to 4 years" was verified on kidsacademy-uae.ae. The address is on the official contact page; the site's own domain has no MX, so mydischool.com is used and it has MX. Both bullets match cv_content (Al-Mubtakiroun programmes; formal and informal tests). Note: nursery ages 0–4 only, so the role fit is limited.

## English texts (EN, NoPhD, subject_ar/body_ar checked)
- 1 GEMS Founders Masdar City (registrar_gfa@gemsedu.com): PASS. Weak recipient (registrar), but it is the only address on the site. Use the GEMS portal too.
- 2 GEMS FirstPoint (Info_fps@gemsedu.com): PASS. The official info address was used instead of a named person's address.
- 3 GEMS Founders Dubai South (registrar_gfd@gemsedu.com): PASS. Weak recipient (registrar).
- 4 GEMS Metropole Al Waha (registrar_mtw@gemsedu.com): PASS. Fact verified on the Inclusion page (Pre Key Stage, Engagement Model, Cherry Garden, P Scales). The typo'd gemseducation.com address in the file was correctly replaced with the published gemsedu.com one.
- 7 Ash Mount School (admissions@ashmount.ae): PASS. Weak recipient (admissions only). The careers page has a "Register your interest" form, which the user should use too. The second file address (mbd-mgr@southview.ae) belongs to South View, which has been ready in the queue since 10/12. Possible same-group link.
- 8 GEMS Founders Nad Al Hamar (registrar_gfh@gemsedu.com): PASS. Weak recipient (registrar).
- 9 GEMS Millennium Sharjah (registrar_gms@gemsedu.com): PASS. CBSE, so EN is correct. The bullet "Delivered ... services ... in Qatar" matches the CV and has no year.
- 10 GEMS Founders School Dubai (registrar_gfs@gemsedu.com): PASS. The address is from the school's Work With Us page. "GFS" is used without being spelled out in the body, but the greeting names the school, so this is acceptable.
- 11 GEMS Our Own High School Al Warqa'a (info_oow@gemsedu.com): PASS. "Established in 2005" matches research.
- 12 GEMS Al Barsha National (registrar_gns@gemsedu.com): PASS (VACANCY). "Learning Support Assistant Inclusion" is on the GEMS portal with no deadline. The subject uses the exact title. Suggest the user also applies through the portal link in research.
- 13 GEMS Winchester Dubai (careers_wsd@gemsedu.com): PASS with a minor fix. "a SEN Teacher" changed to "an SEN Teacher", for consistency with the 10/12 run and ids 4 and 9. The careers address is published on Work With Us, so this is the best recipient.
- 14 GEMS Winchester Abu Dhabi (registrar_wsa@gemsedu.com): PASS.
- 15 GEMS Westminster Sharjah (registrar_wss@gemsedu.com): PASS. "2025/2026" refers to the policy year, not to Amer.
- 16 The Millennium School Dubai (tms@gemsedu.com): PASS. "Shadow teacher and ASD teacher preparation at Al-Mubtakiroun" matches the CV.
- 17 GEMS Winchester Fujairah (info_wsf@gemsedu.com): PASS (VACANCY). The SENDIA 2022-2023 award was verified on the page. "Learning Support Assistant" is on the GEMS portal with no deadline, and the subject uses the exact title. The portal should be used too.
- 18 Sheikh Zayed Private Academy for Boys (zayedacademyboys@zayedacademyboys.ae): PASS. The fact was verified verbatim on szpa.ae. It is a blended American + MOE school that recruits English-speaking teachers, so EN is acceptable. The named personal address was not used. The "research study ... recommendations" bullet matches the CV.
- 21 Amity English School (careers-aesd@amitydubai.ae): PASS. Official careers address. See the sister-school note above.
- 23 Al Dhafra Private Academy Al Ain (hr.ac@dhafraschools.com): PASS. hr.ac@ was verified on the careers page. The page says there are no vacancies now and asks for the position in the subject, which the subject does.
- 24 Bloom World Academy (admissions@bloomworldacademy.ae): PASS (PRIORITY, URGENT) with a minor translation fix. The vacancy "Learning Support Teacher - Immediate Start" was confirmed on TES: **Apply by 13 December 2026 (in 2 days), applications through the portal only (schrole). The post asks for prior UAE experience.** The subject uses the exact title with a plain hyphen. Arabic fix: "مباشرة فورية" changed to "بدء فوري". The address was corrected from the file's typo domain and verified on the contact page, but it is the admissions address. **Tell the user now so he can apply on TES/schrole.**
- 25 Dubai Schools Al Khawaneej (admissions@dubaischools-alkhawaneej.ae): PASS with a fix (recommended). The subject says "Inclusion Support Teacher" but the closing line says "a Support Teacher". The fix makes the closing say "an Inclusion Support Teacher" (and body_ar "معلم دعم دمج"). Weak recipient (admissions). Hiring is through careers.taaleem.ae. Language: Dubai Schools is a government-partnership school (American NYSED curriculum with Arabic). EN follows the brief, but the user may prefer AR.
- 28 ATHS Ras Al Khaimah (Hr.Recruitment@actvet.gov.ae): PASS with a note. The address was verified on iat.ac.ae/employment ("email your CV ... include the position title in the subject line"), and the subject includes a title. The mail reaches central IAT/ACTVET HR, not the school. The site lists no special education services, so relevance is low. This is a government, English-medium school, so EN is correct.
- 30 Al Dhafra Private School Abu Dhabi (secretary@dhafraschools.com): PASS. The address, "over 1200 students", the American curriculum, K-12 and Mohammed Bin Zayed City were all verified on the careers page. The current vacancies are secondary subjects only.
- 32 GEMS World Academy Abu Dhabi (info_waa@gemsedu.com): PASS. "Rated Very Good by ADEK" and the IB programmes were verified on the homepage.
- 34 GEMS Our Own English High School Dubai (communication_ood@gemsedu.com): PASS. "CBSE ... since 1968" was verified. This is the general communications address (the only one on the site), so it is a weak recipient.

## Fixes proposed (review_fixes.json; texts.json was NOT edited)
1. id 25: the closing role now matches the subject ("an Inclusion Support Teacher" / "معلم دعم دمج"). Recommended.
2. id 13: "a SEN Teacher" changed to "an SEN Teacher" (consistency). Optional.
3. id 24: subject_ar and body_ar "مباشرة فورية" changed to "بدء فوري" (clearer Arabic for "Immediate Start"). Optional.

## Notes for the caller and user
- Deadlines and links: **24 Bloom World Academy Learning Support Teacher closes 13/12/2026 (TES/schrole only)**. Bloom also has an Inclusion Learning Support Assistant post with the same deadline. 29 Sunmarke Primary Inclusion Teacher closes 15/12 (Fortes portal, dropped from email). 5 Repton Al Barsha Inclusion Teacher posts close 07/01/2027 (TES only, dropped as a duplicate). 12 GNS LSA Inclusion and 17 WSF LSA are on the GEMS portal with no deadline.
- Distribution: all 25 are UAE (16 GEMS). There are no Qatar targets in this batch, which goes against the Qatar-first weighting. Tell the user and suggest "تقديم بحث قطر".
- Weak or general recipients (registrar/admissions/communications): 1, 3, 4, 7, 8, 9, 10, 12, 14, 15, 24, 25, 34. Central HR, not the school: 28.
- Possible same-group HR overlap: 21 (Amity group), 25 (Taaleem, Dubai Schools Al Barsha), 7 (South View link), 23/30 (Al Dhafra group, both in this run), 11/34 (Our Own, both in this run). Sending 16 GEMS emails in one batch also means more mail to one Microsoft 365 tenant; it may be worth spreading them over days.
- Portals or forms worth using too: GEMS portal for all GEMS ids, 7 (Ash Mount form), 18 (SZPA/TES), 21, 23, 25 (Taaleem), 24 (schrole).

OVERALL: 25 texts: PASS 25 (3 with proposed fixes: 25 recommended, 13 and 24 optional). FAIL 0. No prior contact by email, address or school in the log, ledger or desk queue. No duplicates in the run. No PhD wording. All achievements match cv_content.py. Every org fact has a research.json source, and 10 were spot-checked on the live page. All domains have MX. No dashes, "!", spam words, surname or signature in the bodies.

RESULT: PASS (apply review_fixes.json before export; id 24 needs an urgent heads-up to the user).
