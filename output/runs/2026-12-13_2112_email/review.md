# Review: 2026-12-13_2112_email

Reviewer: independent (I did not write these texts). Checks:
- Final email = research better_email if set, otherwise the first address in selection. log_tool check (final email + name) for all 20 kept targets: no match for any.
- Desk queue copy (output/runs/_sync/desk/queue, 662 docs) and output/pipeline_ledger.json, searched by email, domain and name keywords (English and Arabic). No prior contact with any of these organisations. Name hits are different organisations: Autism Center (Kuwait/Saudi/Oman/UAE centres), Saudi Bahraini Institute for the Blind, Noor Al Khaleej / Al Noor UAE, Oman Autism Society, German International School Jeddah, The Scholars School (UAE), Redwood/other Montessori nurseries. The 15 earlier qf.org.qa addresses are other QF schools (Qatar Academy, Awsaj, Warif, TLC, Ability Friendly, etc.); Renad Academy has never been contacted. The single ds-doha hit is an about_url inside the Step by Step Qatar doc, not a contact.
- MX lookup (dns.google) for all 20 final domains: all have MX. leokannerqa.com also has a dummy msv1.invalid backup record next to its valid Outlook MX (harmless).
- NoPhD for all schools (4, 15–26) and no PhD/doctoral/دكتوراه in subject, paras, items, after, subject_ar or body_ar. Centres/societies 1, 5, 8, 10 mention "طالب دكتوراه" once each (allowed); 2, 3, 7, 9 do not mention it.
- Language: Arabic for the 9 Qatari centres/societies, English for the international schools and Renad Academy (Qatar Foundation).
- Every bullet checked against scripts/cv_content.py (Arabic is the reference): full inclusion first time in a public school, resource room lists + IEP per student, 10% reduction 2018–2022, formal/informal assessments, research study + recommendations, training general and inclusion teachers, Al-Mubtakiroun (behaviour modification, ASD teacher prep, shadow teacher prep), Ammon Ahliyya and Petra courses, ADHD parents workshop (Excellent), MOBAK at Al-Amal Center Mutah. All supported.
- Opening "أنا عامر عبد الجليل" / "I am Amer Abdeljalil" in all 20. Qatar mentioned with no year or duration. No surname in body, no "من الأردن", no em/en dashes, "!", spam words or written signature (script scan of all fields). Structure: greeting, 1 paragraph, 2 bullets, closing line (all 20). subject_ar/body_ar faithful in all EN items.
- Source pages fetched for ids 1, 2, 4, 5, 8, 15, 16, 18, 20, 22, 24, 25, 26 (13 pages). Every fact was found on its page. id 17 (doha.aia.qa) is behind a Cloudflare JS check and could not be fetched.

IMPORTANT for desk-export: `_desk_rows` takes `to` from selection `email` (first address) and does NOT read research `better_email`. For ids 4, 20, 24 the `to` must be replaced before upload (listed in review_fixes.json with field "to"):
- 4: info@qf.org.qa -> renadacademy@qf.org.qa
- 20: info@ds-doha.de -> application@ds-doha.de
- 24: info@dohabritishschool.com -> recruitment@dohabritishschool.com

## Dropped by research (6, confirmed)
- 6 Al Sanabel: the current site is a psychiatry/dental clinic. Not relevant.
- 11 Aman: protection centre for victims of violence, not disability. Not relevant.
- 12 Doha International Center for Special Needs: dicspecialneeds.qa has no DNS/MX, and no official alternative. Phone +974 4469 2920 only.
- 14 Glory Center: gloryqatar.com has no DNS/MX, no site. Mobile +974 3042 5244 (WhatsApp possible, on user request only).
- 23 Alashbal International School: yapisdoha.com NXDOMAIN, no official email.
(13 is not in the research list.)

## Arabic texts (AR, Full)
- 1 Qatar Autism Center and Special Needs (info@qacsn.com): PASS. Opened October 2010; early intervention, sensory integration and "preparation for inclusion in schools" all confirmed on qacsn.com/en. Note: the site says the team holds postgraduate degrees (Amer has the MA).
- 2 Family Hope Center (info@familyhope.qa): PASS. IBCCES Certified Autism Center and Down Syndrome Center of Excellence confirmed (valid to April 2030).
- 3 Qatar Social and Cultural Center for the Blind (info@blind.gov.qa): PASS. Fact from the official services page. Weak fit: a social/cultural club for blind members (mostly adults), so the trainer role is the realistic one, and the text asks for it.
- 5 Shafallah Center (info@shafallah.org.qa): PASS. Founded 1999, intellectual disability and autism up to age 21, confirmed on shafallah.org.qa/ar. MOBAK bullet matches the CV.
- 7 Al Noor Center for the Blind (info@alnoor.org.qa): PASS. Own site returns 502; fact and email from the government Yusr directory (MSDF), and the domain has MX. Acceptable.
- 8 Leo Kanner Center (info@leokannerqa.com): PASS. ABA, ADHD and the group Early Intervention Program confirmed on leokannerqa.com.
- 9 QSRN (info@qsrn.org): PASS. Fact from the official "affiliated centres" page.
- 10 Qatari Autism Society (info@autism.org.qa): PASS with warning. The address is from the Mada directory and is not on the society's (old, 2017) site; the site's own autism.com.qa has no MX, while autism.org.qa has MX. Official domain, so not a free-mail suspect, but higher bounce risk. Family society: trainer role, which the text asks for.

## English texts (EN, NoPhD, subject_ar/body_ar checked)
- 4 Renad Academy (renadacademy@qf.org.qa, needs `to` fix): PASS. "Three differentiated curriculum pathways" confirmed on qf.org.qa. Correctly NoPhD (school for autistic children). The selection file still says cv Full, but desk-export uses the cv from texts.json (NoPhD), so the _S CV is attached.
- 15 M.E.S Indian School (info@mesqatar.org): PASS. Established 1974, CBSE affiliated, confirmed on mesqatar.org history page.
- 16 MES International School (info@mesisqatar.com): FAIL, drop. Same employer as id 15. Its own site is headed "M.E.S INDIAN SCHOOL" and greets "from M.E.S Indian School, Abu Hamour Br.", and both campuses use the one career form (mesqatar.org/career-form). Two near-identical applications to the same school group would look like spam. Keep 15 (main school), drop 16. Optional: the user can mention both campuses through the shared career form.
- 17 Arab International Academy Doha (info@aia.qa): PASS. Page not fetchable (Cloudflare), fact taken from research. info@ chosen over the named a.sabah@ address, which is correct. Note: Arabic-identity IB school; EN is within the rule (IB).
- 18 Northview International School (info@northview.school): PASS. Founded 2022, American curriculum Pre-K to Grade 11, confirmed.
- 19 Al Wataniya International School (info@awisdoha.com): PASS. Jobs page accepts speculative CVs.
- 20 German International School Doha (application@ds-doha.de, needs `to` fix): PASS with fix. The fact sentence ("sets out its approach to inclusion on its Fördern und fordern page") describes a web page, not the school. The page says the school is "auf dem Weg zur Inklusion" and has a support network, "Das Fördernetz". Exact replacement in review_fixes.json (paras[1] and body_ar). Low hiring chance (German-medium school).
- 21 The Scholars International School (info@scholarsqatar.com): PASS with warning. Site shows a Plesk default page; email and fact (CBSE, KG1 to Grade 4) are from Edarabia. The domain has live MX (Outlook). Minor fix: greeting "Dear The Scholars..." changed to "Dear Scholars International School Hiring Team,".
- 22 Gheras International School (info@gherasschool.com): PASS. "Established in 2015" and Cambridge International accreditation (2016) confirmed.
- 24 Doha British School (recruitment@dohabritishschool.com, needs `to` fix): PASS. Ain Khaled inclusion team (SENCO Lead, SENCO/EAL, Learning Support Assistants) confirmed. Recruitment address from Join Our Team page. The school also asks for an online form: tell the user.
- 25 Al Nebras International School / The Montessori Way (info@montessoriway.qa): PASS. "Only AMS and IMC member Montessori school in Doha" confirmed; the site names itself Al Nebras International School (preschool + elementary), so the greeting is right.
- 26 Bright Future International School (info@bfis.qa): PASS. "Individual follow-up plans for students who need extra help" confirmed on bfis.qa/learning-support.

## Result
19 PASS (2 with text fixes: 20, 21; 3 need the `to` fix: 4, 20, 24), 1 FAIL (16, same employer as 15: drop). Weak-fit / higher-risk notes: 3, 10, 20, 21.
