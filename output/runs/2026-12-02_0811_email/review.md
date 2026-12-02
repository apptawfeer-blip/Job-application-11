OVERALL: PASS

Reviewer (independent) - run 2026-12-02_0811_email - 7 kept, 1 dropped, 0 failed.

Checks run: log_tool.py check (email + name) for all 8 = no match; ledger + desk queue (260 files) scanned for email/domain/name; MX checked via DNS for education.qa, tskqatar.com (Google), newworldschool.com.sa, jssisdubai.com, kbs-edu.com, durschool.com (Outlook) = all OK; no em/en dash, no "!", no PhD words, no Qatar year/duration; all openings "أنا عامر عبد الجليل" / "I am Amer Abdeljalil"; 5 lines each; all cv NoPhD (schools/KG).

| id | org | result | notes |
|---|---|---|---|
| 1 | Al Faisal Private Kindergarten (Qatar) | PASS | AR, NoPhD. Fact from mdares.ai (no official site). Not the same as AL Faisal International Academy (sent earlier, different domain). |
| 2 | Al khazamaa Private kindergarten (Qatar) | DROPPED | Same org as id 3 (other branch email); kept only id 3 to avoid two messages. |
| 3 | Al Khazamaa Private Kindergarten (Qatar) | PASS | AR, NoPhD. Directory data inconsistent about branch (warn kept). |
| 4 | The Springfield Kindergarten, Al Wakra (file name "Haql Al Rabee") (Qatar) | PASS | EN (Indian, English-medium). Email changed to adminw@tskqatar.com from official site (phone matches file). Note: sister-named "The Springfield Primary School (TSPS)" was emailed 26/11 (admin@tspsqatar.com); different domain and entity (kindergarten), so not counted as duplicate, but user should know. |
| 5 | Al-Dur Al-Manthour School (Jordan) | PASS (fixed) | AR, NoPhD. Fixed achievement wording to CV: "خفّضت نسبة التحاق... بطرق تدريس بديلة وإبداعية" (was "حسّنت طرق التدريس..."). Careers page with upload form: durschool.com/ar/Careers/amman (only math vacancy). |
| 6 | New World International School, Al Khobar (Saudi) | PASS | EN, NoPhD. Email academic@newworldschool.com.sa (contact page says send CVs there). |
| 7 | JSS International School, Dubai (UAE) | PASS (fixed) | EN, NoPhD. Fixed first item to CV wording "Reduced resource room enrollment by 10%... through alternative and creative teaching methods" + body_ar. Email careers@jssisdubai.com (careers page; no vacancies now). |
| 8 | Kuwait Bilingual School (Kuwait) | PASS (fixed) | EN (IB bilingual). Fact reworded to research ("was founded in Al Jahra in 1998"), "Managed" -> "Administered" assessments (CV wording), body_ar synced. Email hrkbs1@kbs-edu.com (official contact page). Online application form at kbs-edu.com/careers/. |
- id 4 removed by coordinator: adminw@tskqatar.com dropped on 1/12 as Springfield group duplicate (TSPS).
