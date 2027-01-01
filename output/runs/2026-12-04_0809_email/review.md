OVERALL: PASS

Independent review, run 2026-12-04_0809_email. 14 selected; 9 kept, all PASS; 5 dropped at research (not reviewed as texts); 0 FAIL.

Checks done for each kept text: no duplicate in output/pipeline_ledger.json, in output/runs/_sync/desk/queue/*.json (email, domain, name) or in log_tool.py check; schools and universities use cv NoPhD with no PhD words; every achievement exists in scripts/cv_content.py; the org fact matches research and has a url; opens with "I am Amer Abdeljalil" / "أنا عامر عبد الجليل"; no flattery, guessing or personal wishes; Qatar mentioned with no year or duration; language fits the org type; no em/en dash, no "!", no spam; 5 lines; body_ar faithful for EN; MX ok for every email domain (dns.google).

| id | org | result | notes |
|---|---|---|---|
| 1 | Orient Civilization Schools | DROPPED | Research: the only email belongs to the madaresonajo directory, and there is no official email. |
| 2 | Ramas School and Kindergarten | DROPPED | Research: the email ramas@gmsil.com has a typo and there is no official site. |
| 3 | Sago School | PASS | AR. schools@sagoworld.com (Google MX), listed only in the directory because the site is "coming soon". |
| 4 | مدارس القلعة الحجازية الأهلية والدولية | PASS | Lang changed EN to AR (Saudi local/private school). Email set to info@qhs.edu.sa from the official Linktree; press@linktr.ee removed. |
| 5 | Pakistan International School Jeddah (English Section) | PASS | EN. Email set to principal@pisjes.edu.sa (official contact page). Careers portal has no teaching vacancy. |
| 6 | Andalus International Schools | PASS | EN. agomaa@as.sch.sa is a staff email from Edarabia (MX ok, site dead). Warn kept: it might not reach HR. |
| 7 | Dubai International Academy, Al Barsha | PASS | VACANCY: Learning Support Teacher. Email set to diab.careers@diabarsha.com; the subject carries the job title as the page requires. Fix: en dash removed from body_ar. |
| 8 | Ajyal International School - Al Falah | PASS | EN. Email set to hr@ajyalfalah.sch.ae (careers page: no vacancies, CVs kept on file). Different campus from Ajyal MBZ (sent 2/12). Fix: en dash removed from body_ar. |
| 9 | Dubai British School Jumeirah Park | PASS | EN. Only admissions@ is published; hiring runs through the Taaleem portal (no SEN job at the moment). Fix: "Led training" changed to "Delivered training" to match the CV ("Trained"), AR updated too. |
| 10 | International College of Engineering and Management | DROPPED | Research: engineering and management college with no education programs. |
| 11 | Sohar University | PASS | AR, NoPhD, no PhD words. Email set to suinfo@su.edu.om (official). jobs.su.edu.om shows 0 jobs. |
| 12 | Sur University College | DROPPED | Research: domain suc.edu.om is dead (NXDOMAIN, no MX). |
| 13 | Noor Al Diyar Private School | PASS | Lang changed AR to EN (Cambridge, English medium). Email set to hr@nooraldiyar.com (careers page). |
| 14 | Al Moalem Institute | DROPPED | Research: vocational training (accounting, safety, engineering) with no education programs. |
