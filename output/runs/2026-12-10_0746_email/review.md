# Review: 2026-12-10_0746_email

Reviewer: independent (I did not write these texts). Checks:
- log_tool check (final email + name) for all 40 kept targets. Final email = research better_email if set, otherwise the first address in selection (cleaned of "%20" and "\").
- output/pipeline_ledger.json (entries from this run ignored) and the desk queue copy (output/runs/_sync/desk/queue, 586 docs), searched by email, domain and name keywords. For gemsedu.com and emirates.net.ae I compared the full address, because those domains are shared.
- Duplicates inside the run (ids, emails, schools).
- NoPhD, and no PhD/doctoral/دكتوراه wording in subject, body, subject_ar or body_ar.
- Language for each school type.
- subject_ar/body_ar faithful to the English.
- Every achievement checked against scripts/cv_content.py (Arabic is the reference).
- Org fact checked against research.json (fact/about/url). For id 22 I also fetched the source page.
- Opening "أنا عامر عبد الجليل"/"I am Amer Abdeljalil". Qatar mentioned with no year or duration.
- No surname in the body, no "من الأردن". No em/en dashes, "!", spam words or written signature.
- Structure: greeting, 1 paragraph, 2 bullets, closing line.
- MX lookup for every final domain (dns.google). All 36 distinct domains have MX.

log_tool check: no match for any of the 40. Ledger/queue: no prior contact with any of these emails or domains. The name matches are all different institutions:
- Al Itihad schools (ittihad.edu.jo, Jordan) is not Al Ittihad Jumeira (1).
- Far Eastern Private School (feps.ae) is not Elite Private School (eps.ae) (9).
- Bloomington Academy is not Bloom Nurseries (21).
- The Springfield Primary School (Qatar) is not Spring Fields Preschools (23).
- Al Rabeeh Academy (alrabeehacademy.ae, approved 8/12) is not Al Rabeeh School (alrabeeh.sch.ae) (25).
- National School Ajman / Woodlem American School (woodlemaps.ae) is a sister school, not Woodlem Park (woodlempark.ae) (26).
- GEMS Wellington School Qatar (registrar_wsq) and GEMS Wellington International (reception_wis) are not GEMS Wellington Dubai Hills (registrar_wdh) (29).
- New Millennium School Bahrain is not GEMS New Millennium Dubai Hills (31).
- Brighton College Al Ain (ready 9/12) and Brighton International Academy Qatar are sister or unrelated schools, not Brighton College Dubai (33).
- Leaders Training Centre, Future Leaders and Qatar Leadership Academy are not Leaders Private School (36).
- St Mary's School Fujairah is not St Mary's Muhaisnah (38) or St Mary's Dubai (42).
- Several "Grammar" schools are not Abu Dhabi Grammar School (40).

Inside the run: no duplicate ids or emails. Ids 5 (Repton Abu Dhabi) and 14 (Repton Al Barsha) are two different Cognita schools. Ids 28–31 use four different gemsedu.com school addresses. Ids 36 and 42 use different emirates.net.ae addresses.
All 40 are UAE schools or nurseries, all cv = NoPhD, and no PhD wording anywhere.

## Dropped by research (5, confirmed)
- 8 Cranleigh: only Aldar corporate customercare@ and accounts@ addresses; no school address.
- 11 Sharjah English School: careers page says emailed CVs are not accepted (TES only). Note: Inclusion Teacher vacancy on TES, deadline 04/01/2027. Tell the user so he can apply via the link.
- 20 Kid's Island Nursery: closed (stated on its site).
- 24 Manzanita School: a US school (Los Angeles), not UAE.
- 44 Riverston School: no MX and site dead.

## Arabic texts (AR, NoPhD)
- 1 Al Ittihad Private School Jumeira (info@ipsjumeira.com): PASS. "من مرحلة ما قبل الروضة" is supported by research "about". American curriculum. AR follows the brief, which lists this school as Arabic.
- 6 Abu Obaida Ibn Al Jarrah (admissions@abuobaidaschool.com): PASS. UAE MOE curriculum, so AR is correct. Weak recipient (admissions is the only email on the site).
- 18 Rosary School (admin2@rosaryuae.com): PASS. UAE MOE curriculum, so AR is correct.
- 41 Al Nahda National School Girls (generaladmin@nahdaschools.com): PASS. AR follows the brief. The address is published on the careers page for admin/HR.

## English texts (EN, NoPhD, subject_ar/body_ar checked)
- 2 Little Lambs Nursery (info@nurserylittlelambs.com): PASS with a minor fix. "a SEN" changed to "an SEN" for consistency with the run (review_fixes.json).
- 3 Lycée Louis Massignon (assdir@llm.education): PASS. French school: EN is allowed by the brief. The recipient is the secondary secretariat. A spontaneous application form exists on the recruitment page.
- 4 Primus Private School (info@primusschool.sch.ae): PASS. "Pre-KG" in the English matches the school's KG start ("الروضة" in research and body_ar).
- 5 Repton Abu Dhabi (admissions@reptonabudhabi.org): PASS. Weak recipient (admissions only). Jobs are on TES/Cognita.
- 7 New Academy School (admissions@newacademyschool.com): PASS. Weak recipient (admissions). The careers page has a form.
- 9 Elite Private School (info@eps.ae): PASS with a minor fix ("an SEN"). The careers page also has a form.
- 10 Bright Beginnings Nursery (mehairba@brightbeginnings.ae): PASS. This is the official address of the Mohammed Bin Zayed City/Mehairba branch. "ADHD workshop in Amman, rated Excellent" matches the CV (Royal Hall, Amman).
- 12 Dovecote Nursery (admissions.albarsha@dovecotenursery.org): PASS. body_ar adds "مركز" before المبتكرون, which is harmless.
- 13 Dubai Carmel School (info@dubaicarmelschool.com): PASS with a minor fix ("an SEN").
- 14 Repton Al Barsha / Foremarke (info@reptonalbarsha.org): PASS with an URGENT note. Vacancy "Learning Support Assistant - Immediate start". The subject uses the vacancy title with its plain hyphen. **The TES deadline is TODAY (10/12/2026) and applications go through TES only.** Tell the user now so he can apply on TES. The email comes from the yello directory, not the official site (domain has MX).
- 15 Kids Kingdom Nursery (enquiry.IMPZ@kidskingdom.ae): PASS. This is the official address of the IMPZ branch.
- 16 Ladybird Nursery (info.albarsha@ladybirdnursery.ae): PASS. The careers page also has a form.
- 17 Mosaic Nursery (operations@mosaicnursery.com): PASS with a minor fix ("an SEN"). The careers page asks for CVs at operations@, so this is the best recipient.
- 19 Jumeira Baccalaureate School (admissionsadmin@jbschool.ae): PASS. Head of Inclusion bwilliams@jbschool.ae is published if the user prefers. Hiring is through the Taaleem portal.
- 21 Bloom Nurseries (admissions@bloomnurseries.ae): PASS with a minor fix ("an SEN"). The careers page names this address for CVs.
- 22 Arcadia School (info@arcadia.sch.ae): PASS. Vacancy "Teaching Assistant - Primary SEN Department - January 2027 Start" (TES, deadline 30/12/2026). The subject shortens it and the closing line names it correctly. "Advise on planning" was checked on the source page and is there verbatim. Suggest the user also applies on TES.
- 23 Spring Fields Preschools (administration@springfieldspreschools.com): PASS.
- 25 Al Rabeeh School (admins@alrabeeh.sch.ae): PASS. British/BSME school, so EN is correct even though the brief guessed AR. "No vacancies" page.
- 26 Woodlem Park School (admissions@woodlempark.ae): PASS. The email is from a directory, but the domain is the school's own and has MX (the site's info@ domain has no DNS). Sister school woodlemaps.ae is ready in the queue from 9/12. Possible same-group HR.
- 27 Pristine Private School (careers@pristineschool.com): PASS (PRIORITY). Vacancy "Learning Support Assistant", deadline 26/12/2026. The subject uses the title. Suggest the user also applies via careers.pristinegroup.ae.
- 28 GEMS Metropole (pre_mts@gemsedu.com): PASS (PRIORITY) with a note. Vacancy "Years 4–5 Mainstream Inclusion/SEND Teacher - August 2027". The subject uses "Years 4-5" with a plain hyphen, which is fine. GEMS accepts applications only through its portal, so the user should apply there too. The recipient is the parent relations address, not HR.
- 29 GEMS Wellington Dubai Hills (registrar_wdh@gemsedu.com): FAIL, fixable. The closing line says "a Inclusion Teacher". Fix in review_fixes.json: "an Inclusion Teacher". Everything else passes. PASS once the fix is applied.
- 30 GEMS Founders Al Mizhar (registrar_gfm@gemsedu.com): PASS. Weak recipient (registrar). GEMS portal.
- 31 GEMS New Millennium Dubai Hills (pre_nms@gemsedu.com): PASS. "Courses and workshops in behavior modification at AAU and Petra" matches the CV and the wording allowed in CLAUDE.md. The email comes from Edarabia, but it is the school's own gemsedu address.
- 32 South View School (careers@southview.ae): PASS. Official careers address (the old domain has no MX).
- 33 Brighton College Dubai (careers@brightoncollegedubai.ae): PASS. Official careers address. Sister school Brighton College Al Ain is ready in the queue (9/12) under its own address.
- 34 Amity School Dubai (careers@amitydubai.ae): PASS. Official careers address.
- 35 School of Research Science (infoprimary@srs.ae): PASS with a note. No email on the official site. The address is from Edarabia; the domain has MX (Proofpoint).
- 36 Leaders Private School Sharjah (lpsadmin@emirates.net.ae): PASS. CBSE, English-medium, so EN is correct. The address is published on the official site.
- 37 The Model School Abu Dhabi (info@themodel.ae): PASS. A Google Form on the careers link is an alternative.
- 38 St Mary's Catholic High School Muhaisnah (info-smm@smgeducation.org): PASS with a minor fix ("an SEN").
- 39 ICS Al Danah (aldanah@icschools.ae): PASS.
- 40 Abu Dhabi Grammar School Canada (principal@agsgrmmr.sch.ae): PASS. The careers page asks for CVs at principal@ (role address).
- 42 St Mary's Catholic High School Dubai (maryscol@emirates.net.ae): PASS. ISP address, but it is published on the official site.
- 43 Al Ain English Speaking School (school@aaess.sch.ae): PASS.
- 45 Delhi Private School Dubai (principal@dpsdubai.com): PASS. No HR address. Principal@ is published on the contact page. The portal accepts registrations for future vacancies.

## Fixes proposed (review_fixes.json; texts.json was NOT edited)
1. id 29: "a Inclusion Teacher" changed to "an Inclusion Teacher" (required).
2. ids 2, 9, 13, 17, 21, 38: "a SEN" changed to "an SEN" (consistency with ids 12, 15, 31, 39). This is optional but recommended.

## Notes for the caller and user
- Deadlines and links: **14 Repton Al Barsha LSA closes TODAY (TES only)**; 27 Pristine LSA closes 26/12; 22 Arcadia SEN TA closes 30/12 (TES); 28 GEMS Metropole Inclusion/SEND Teacher (GEMS portal, no deadline); 11 Sharjah English School Inclusion Teacher closes 04/01/2027 (TES only, dropped from email).
- Distribution: all 40 are UAE; there are no Qatar targets in this batch. This goes against the Qatar-first weighting, so tell the user and suggest "تقديم بحث قطر".
- Weak or general recipients (admissions/registrar/reception/parent relations): 5, 6, 7, 12, 19, 21, 26, 28, 30, 31. Directory-sourced (own domain, MX OK): 14, 26, 31, 35.
- Possible same-group HR overlap: 26 (Woodlem group), 33 (Brighton College group), 5 and 14 (both Cognita Repton).
- Careers portals or forms worth using too: 3, 7, 9, 16, 19, 22, 27, 28, 30, 37, 45.

OVERALL: 40 texts: PASS 39 (6 of them with an optional "an SEN" fix), FAIL 1 (id 29, simple article fix in review_fixes.json; PASS once applied). No prior contact by email, domain or school in the log, ledger or desk queue. No duplicates in the run. No PhD wording. All achievements match cv_content.py. Every org fact has a research.json source. All domains have MX. No dashes, "!", spam words, surname or signature in the bodies.

RESULT: PASS after applying review_fixes.json (id 29 required).
