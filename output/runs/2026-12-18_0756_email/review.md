**Overall: PASS. All 9 texts pass (ids 2, 5, 6, 8, 9, 10, 11, 12, 13). No fixes and no drops (review_fixes.json is `[]`).** Research had already dropped 5 targets (1, 3, 4, 7, 14): their email domains have no MX and there is no official alternative. Those drops are correct and have no texts.

# Review: 2026-12-18_0756_email (14 targets, 9 texts)

Reviewer: independent (I did not select, research or write these).

## Checks run
- **Duplicates**: I ran `log_tool.py check` on every final email and name (better_email where set, otherwise the selection email). I also checked the replaced originals: info@littleacademynursery.com / "Little Academy Nursery", info@edugates-school.edu.sa and info@montessorioman.com. No matches.
  - I grepped pipeline_ledger.json, all files in output/runs/_sync/desk/queue/*.json and output/desk/export/2026-12-18-0745-*.json for every domain and name. I also searched applications_log.xlsx.
  - The only hit: "EDUGATES" appears in the about text of International School of Oman (queue 2026-12-01-0744-email-28, hr@isooman.com, sent 02/12). The text says ISO was started in 2008 under EduGates management. It is a different school in a different country on a different domain, so not a duplicate.
  - Pakistan schools sent before (Muscat, Jeddah, Riyadh, Ajman) are different schools on different domains from ISP Kuwait.
- **MX** (dns.google): every final domain has MX.
  - germankindergartendoha.com and villakinderwelt.com: Outlook and rzone.
  - twylanursery.qa: Google.
  - littlesteamersqa.com: Outlook. The old littleacademynursery.com also has MX.
  - edugates-school.edu.sa, alwuroodschool.org and thebrainworkshop.com: own mail servers.
  - starzuae.com: Outlook.
  - isp.edu.kw: Google.
  - montessorioman.com: Zoho.
  - twylanursery.com, the site listed in the file, has no MX and is not used.
- **better_email**: each replacement was checked live on the official site.
  - 6: info@littlesteamersqa.com, on littlesteamersqa.com.
  - 8: hr@edugates-school.edu.sa, in the official site footer.
  - 13: admin@montessorioman.com, the only email on the site.
- **Scan of every field**: I scanned subject, paras, items, after, subject_ar and body_ar.
  - Every body starts with "I am Amer Abdeljalil" or "أنا عامر عبد الجليل" right after the greeting.
  - None has: em/en dashes, "!", spam words, PhD/doctoral/دكتوراه, "من الأردن", or the surname in the body. The surname appears only in the subject, as the format requires.
  - Qatar always appears as "worked in Qatar as a special education specialist" / "عملت في قطر أخصائياً للتربية الخاصة", with no year or duration.
  - Every text has exactly 2 bullets, and every bullet starts with an allowed verb.
  - Every text is 4 to 6 lines without the bullets.
  - All 7 EN texts have subject_ar and body_ar. They are faithful translations, with the same paragraphs, the same 2 bullets and nothing added.
- **CV / NoPhD**: all nurseries, kindergartens and schools (2, 5, 6, 8, 9, 12, 13) are NoPhD. The two special-needs centres (10, 11) are Full and do not mention a PhD.
- **Achievements**: all match scripts/cv_content.py. They cover:
  - full inclusion;
  - the 10% reduction (2018 to 2022) through alternative methods;
  - the target student lists plus an IEP for each student (two CV bullets, combined faithfully as in earlier runs);
  - formal and informal assessments;
  - teacher training on the five disability types;
  - Al-Mubtakiroun (behaviour modification and shadow teacher preparation);
  - the Ammon Ahliyya and Petra behaviour-modification and ذوي الهمم courses and workshop;
  - the ADHD parents' workshop (Excellent).
- **Facts**: I re-checked each one live at its research url.
  - 2: Al Hilal, science-based, Reggio Emilia and Montessori, ages 3 to 7, English and German groups.
  - 6: "Since 2006 ... Founded as Little Academy Nursery". Infant Steamers starts at 3 months, and the STEAM programme runs from Infant to Pre-K.
  - 8: Ash Shati, Jeddah, PreK to Grade 12.
  - 9: "Jeddah's First Private CBSE School · Since 1997". curl gets a mod_security block, but the page loads with browser headers.
  - 10: "Since 2005", personalised one-on-one programmes for people who struggle with learning.
  - 11: "Since 2006 ... aged 1 to 18 years".
  - 12: founded 1975, Abraq Khaitan, English medium.
  - 13: established 1994, bilingual Montessori, ages 2 to 5.5, Athaibah.

## Special items
- **id 11 Stars (vacancy)**: starzuae.com/careers lists "Special Educator", plus a separate "Special Educator (Emirati Nationals Only)" listing.
  - The subject "طلب توظيف | Special Educator | عامر السعايدة" uses the exact advertised title, and the closing names "Special Educator (أخصائي تربية خاصة) المعلنة في موقعكم".
  - The text is AR, as the brief asks for UAE centres. desk-export should set `priority: true`. There is no deadline.
  - Research suggests also applying through the site form.
- **id 5 Twyla (limited)**: the fact comes from the mdares.ai directory, and I confirmed it live: Pearl, Porto Arabia, "Apply the British EYFS curriculum".
  - info@twylanursery.qa is the email in the directory's schema data. It could not be confirmed on the official site, which sits behind Incapsula, and the .com in the file is dead.
  - The domain is the nursery's own and has Google MX. This is the same accepted case as the earlier info@ addresses on an organisation's own domain taken from a directory, so I kept it. Flag it as limited for the user.
- **id 6 Little Steamers**: littleacademy.net now serves littlesteamersqa.com, which says "Founded as Little Academy Nursery" and has the same phones (+974 4411 0027 / 5043 6846) as the targets row. It is the same nursery after a name change.
  - No earlier send to "Little Academy" (by name or littleacademynursery.com) or "Little Steamers" in the log, the ledger, the desk queue or the 0745 export.
  - The text is EN because the site is English-first and the Pre-K programme is Scholastic.
- **id 2 Villa Kinderwelt**: info@germankindergartendoha.com is published on villakinderwelt.com, in the footer of the maintenance page. The domain is different, but the address is official and has MX. EN is correct for an English and German kindergarten.

## Per id
| id | org | result |
|---|---|---|
| 2 | Villa Kinderwelt Bilingual Kindergarten | PASS (email on another domain, published on the official site, MX OK) |
| 5 | Twyla Nursery | PASS (limited: directory fact verified; .qa email from directory, own domain, MX OK) |
| 6 | Little Steamers Nursery (ex Little Academy) | PASS (same nursery, no earlier send; info@littlesteamersqa.com from official site) |
| 8 | EduGates International School | PASS (hr@ from official site; not ISO Oman) |
| 9 | New Al Wurood International School | PASS |
| 10 | The Brain Workshop | PASS (AR, Full) |
| 11 | Stars for Special Abilities & Early Intervention | PASS (vacancy Special Educator, exact title, priority) |
| 12 | International School of Pakistan Kuwait | PASS |
| 13 | Montessori Oman Private School | PASS (EN: bilingual, English site) |

The Qatar nurseries (2, 5, 6) have no female-staff-only statement on their sites. As in earlier runs, the user decides on that risk.

**Final verdict: PASS for 9 of 9 texts. 0 fixes, 0 drops.**
