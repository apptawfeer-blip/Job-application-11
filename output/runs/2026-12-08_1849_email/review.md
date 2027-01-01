# Review: 2026-12-08_1849_email

Reviewer: independent (did not write these texts). Checks: log_tool check (email + name) for every target; output/pipeline_ledger.json and desk queue copy (output/runs/_sync/desk/queue, 525 docs) by email, domain and name keywords; duplicates inside this run (no domain repeats); NoPhD and no PhD/doctoral/دكتوراه words; language (local Saudi universities AR / international UAE schools EN); subject_ar/body_ar faithful; every achievement against scripts/cv_content.py (Arabic reference); org fact against research.json (fact/url); opening "أنا عامر عبد الجليل"/"I am Amer Abdeljalil"; Qatar without year/duration; no surname in body; no dashes, "!", spam words or written signature; subject format; vacancy title; email syntax (all 25 valid).

log_tool check: no match for any of the 25. All cv = NoPhD; no PhD wording in any field.

## Saudi universities (AR)
- id 4 University of Tabuk (dart@ut.edu.sa): PASS. College of Education and Arts contact email from official contact page; lecturer hiring goes through gate.ut.edu.sa.
- id 5 Imam Abdulrahman Bin Faisal University (cedd.se@iau.edu.sa): PASS (fixed: item said courses in behaviour modification and people of determination at both AAU and Petra; Petra was only a 2-hour behaviour modification workshop, now "...في جامعة عمّان الأهلية، وورشة في فنيات تعديل السلوك في جامعة البتراء."). Weak: research limited (site returned 502), fact is basic (the college has a special education department); email from the department page via search results.
- id 6 University of Hafr Al Batin (Hr.maf@uhb.edu.sa): PASS. Recruitment department email from official HR page (old uohb.edu.sa address has no MX).
- id 7 Aljouf University (coledub@ju.edu.sa): PASS (fixed: same AAU/Petra split as id 5).
- id 8 Dar Al Hekma University (jobs@dah.edu.sa): PASS (fixed: same AAU/Petra split as id 5). Note: mainly a women's university; current vacancies not in special education.
- id 12 Najran University (edu-college@nu.edu.sa): PASS.
- id 13 Northern Borders University (ucs-edu@nbu.edu.sa): PASS. Weak recipient: college contact email aimed mainly at student enquiries; careers portal careers.nbu.edu.sa exists.
- id 16 Taif University (eduquality@tu.edu.sa): PASS (fixed: same AAU/Petra split as id 5). Weak recipient: the only email on the college contact page, but it belongs to the quality unit.
- id 17 University of Hail (ced@uoh.edu.sa): PASS. Hiring mainly via HR / Jadarat.

## UAE schools (EN, subject_ar/body_ar checked)
- id 22 Newlands School Dubai (jobs@newlandsschool.ae): PASS.
- id 23 JSS Private School (hr@jsspsdubai.com): PASS. Ledger/queue name match "JSS International School, Dubai" (careers@jssisdubai.com, sent) is a different school of the same group, different domain and email.
- id 25 Providence English Private School (career@pepsschool.ae): PASS. "behavior modification courses and workshops at AAU and Petra" is accurate (AAU behaviour modification skills course + Petra workshop). Posted vacancies ask for UAE experience.
- id 26 Dwight School Dubai (admissions@dwight.ae): PASS. Weak recipient: admissions only, no HR email published; jobs posted on the site or TES only (no vacancy now).
- id 27 The Royal Academy Ajman (contactus@royalacademyajman.com): PASS (fixed: greeting "Dear The Royal Academy Hiring Team," to "Dear Royal Academy Hiring Team,"). Weak recipient: general contactus@, the only email on the site; official hiring is via a form on the careers page. Indian CBSE school, EN correct. Queue "Royal" matches (Royal Flight School, RGS Guildford) are unrelated.
- id 28 Smart Vision School (hr@svschool.ae): PASS.
- id 29 Kings' School Al Barsha (careers@kings-edu.com): PASS (fixed: vacancy title made exact. Subject now "Application | Learning Support Assistants & Classroom Learning Assistants (KEDLAS2018), Kings' Al Barsha | Amer AlSaaideh"; closing line names "Learning Support Assistants & Classroom Learning Assistants role (Ref. KEDLAS2018)"; subject_ar/body_ar updated to match; body_ar "القاعة الملكية" changed to "قاعة الرويال" as in the CV). PRIORITY vacancy (standing advert, no deadline); can also apply via kings.webhr.co. careers@ is central for the three Kings schools (Nad Al Sheba id 24 dropped as duplicate); kings-edu.com not in ledger/queue.
- id 31 The Bloomington Academy (contactus@thebloomingtonacademy.com): PASS. General contact email (only one on the official site).
- id 32 Ambassador School Dubai (careers@ambassadorschool.com): PASS. Sister of id 37 (different school and email). Ledger "Ambassador International Academy" (aiadubai.com) is a different school.
- id 33 Capital School Dubai (info@capitalschooluae.com): PASS with note. Weak recipient: info@ comes from a directory and does not appear on the school site; the only address on the official site is admissions@capitalschooluae.com (MX ok). Suggest switching to admissions@ before export. Hiring via Tes. Ledger "Capital School" is the Bahrain school (capitalschoolbahrain.com), different.
- id 34 Ajman Academy (employment@ajmanacademy.com): PASS. Careers page says no vacancies now.
- id 35 Al Rabeeh Academy (hr@alrabeehacademy.ae): PASS. Old advert asks for a passport from an English-speaking country; may not apply.
- id 37 Ambassador School Sharjah (careers@sharjahambassadorschool.com): PASS. Sister of id 32.
- id 38 Al Salam Community School (careers@alsalamcommunity.ae): PASS. Queue "Assalam/Al-Salam" matches are Qatar schools, unrelated.
- id 39 Citizens School (recruitment@citizens.me): PASS.
- id 40 The First Academy Ajman (registration@firstacademy.org): PASS with note. Weak: research limited (official site behind Cloudflare), fact and email from the Edarabia directory; registration@ is an admissions address. Queue "First Assalam School" is unrelated.

## Fixes applied to texts.json
1. ids 5, 7, 8, 16: Petra inflation removed (AAU courses vs Petra workshop split).
2. id 29: exact vacancy title in subject, closing line, subject_ar, body_ar; body_ar hall name matches CV.
3. id 27: greeting article removed.

OVERALL: PASS. 25 texts: PASS 19, PASS (fixed) 6, FAIL 0. No duplicates by email, domain or same school; no PhD wording; all achievements match cv_content.py; all org facts have a research.json source. Weak recipients for the user to know about: 26, 27, 31, 33 (consider admissions@), 40, plus 13 and 16 (college contact/quality unit) and 5 (limited research).
