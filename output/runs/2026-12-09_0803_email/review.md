# Review: 2026-12-09_0803_email

Reviewer: independent (did not write these texts). Checks:
- log_tool check (email + name) for all 5 kept targets.
- output/pipeline_ledger.json and the desk queue copy (output/runs/_sync/desk/queue, 579 docs), searched by email, domain, school name and group name (LEAMS, Britus). Run 2026-12-09_0745_email ignored.
- Duplicates inside the run: none.
- NoPhD, and no PhD/doctoral/دكتوراه wording anywhere: none.
- Language for each school type.
- subject_ar/body_ar faithful to the English.
- Every achievement checked against scripts/cv_content.py.
- Org fact checked against research.json (fact/url/about).
- Opening "I am Amer Abdeljalil"/"أنا عامر عبد الجليل". Qatar mentioned with no year or duration. No surname in the body.
- No dashes (— –), "!", spam words or written signature. Length is greeting + 1 paragraph + 2 bullets + closing line.
- MX lookup (dns.google): feps.ae, javn.ae, oxford.sch.ae, sheffield-school.com are on Outlook; seps-auh.com is on Google. All OK.

log_tool check: no match for any of the 5. Ledger/queue: no earlier contact with any of these schools, emails or domains. The "Oxford" matches are different schools: Oxford English School (Qatar, edisonqatar.com) and The Oxford Academy (Kuwait, oxford-alshayaschools.com).

## Dropped by research (confirmed)
- 3 Kids Island Nursery: closed, according to its official site.

## Texts (all UAE schools, EN, NoPhD)
- 1 Far Eastern Private School (jobs@feps.ae): PASS with note. This is a vacancy text. It uses "Inclusion Head" exactly as advertised, and the closing says the post was advertised on the careers page. It makes no claim beyond the CV: it says nothing about UAE labour law and claims no head-of-department experience. The fact (Philippine curriculum in Sharjah since 2001) matches research. EN is correct for a Philippine-curriculum school that teaches in English. Note for the user: the ad asks for a CV, recent photos and a cover letter, and no photo is attached. The post was published 30/03/2026 and may already be filled. The ad also asks for knowledge of UAE labour laws, which is not in the CV.
- 2 Jebel Ali Village Nursery (careers@javn.ae): PASS with note. British EYFS, so EN is correct. The Al-Mubtakiroun bullet (behaviour modification and shadow teacher preparation) matches the CV. Weak fit: a pre-school nursery with no SEN vacancy at the moment.
- 4 Sunrise English Private School (school@seps-auh.com): PASS (fixed). CBSE English-medium, so EN is acceptable (the same was accepted in earlier reviews). The 10% bullet was changed from "Improved teaching methods in the resource room, which reduced..." to "Improved teaching in the resource room with alternative and creative methods, which reduced...". It now matches the CV and body_ar. Note: academic hiring goes through an online form on the careers page, and school@ is a general inbox.
- 5 The Oxford School (info@oxford.sch.ae): PASS (fixed) with note. This is a vacancy text. It uses "SEN Teacher" as advertised on the LEAMS Education careers page, with SENDCO as the second option, which is also advertised there. The claims stay within the CV. Petra was a single workshop, but the "behavior modification training at AAU and Petra" wording is accurate. The greeting "Dear The Oxford School Hiring Team" was changed to "Dear Hiring Team at The Oxford School". Notes: LEAMS takes applications through a Recruiterbox form, so the user should apply through the link too. A sister LEAMS school, Apple International Community School, was sent an application on 5/12 that cited the LEAMS "Special Educator" vacancy. LEAMS HR may see both. The email and school are different, so this is not a duplicate. The Indian Academy Dubai (LEAMS) is saved in Excel, not sent.
- 6 The Sheffield Private School (recruitments@sheffield-school.com): PASS (fixed). The greeting "Dear The Sheffield Private School Hiring Team" was changed to "Dear Hiring Team at The Sheffield Private School". The AAU bullet (behaviour modification, protocols for people of determination) matches the CV. Britus International School Bahrain (same group, sent 2/12) is a different school with a different email.

## Fixes applied (texts.json)
1. id 4: the 10% bullet now says "with alternative and creative methods", which matches the CV and body_ar.
2. ids 5, 6: the greeting "Dear The ..." was changed to "Dear Hiring Team at The ...". body_ar did not need any change.

## Notes for the caller and user
- All 5 are UAE. There are no Qatar targets in this run, which goes against the Qatar-first weighting.
- Vacancies (priority): id 1 FEPS Inclusion Head. The ad wants photos and a cover letter; there is no deadline and the post may be filled. id 5 LEAMS SEN Teacher/SENDCO: also apply through the Recruiterbox link.
- id 4 SEPS: there is also an online careers form.

OVERALL: 5 texts. PASS 0, PASS with note 2 (1, 2), PASS (fixed) 3 (4, 5, 6), FAIL 0. No duplicates. No PhD wording. All achievements match cv_content.py. All org facts are sourced in research.json. All domains have MX.

RESULT: PASS
Issues/fixes: (1) id 4 bullet made faithful to the CV; (2) ids 5, 6 greeting grammar fixed; (3) id 1: the ad wants photos and a cover letter, and the post may be filled; tell the user; (4) id 5: same LEAMS HR as AICS (sent 5/12); also apply via the Recruiterbox link; (5) batch is all UAE (Qatar weighting).
