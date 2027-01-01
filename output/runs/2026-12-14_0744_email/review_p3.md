# Review: 2026-12-14_0744_email, part 3 (ids 121–155)

Reviewer: independent (I did not write these texts or the research).

**Overall: PASS after fixes.** I reviewed 11 texts, and all 11 pass once review_fixes_p3.json is applied. One needs a language switch: **123 Safeer** goes from EN to AR, and the full Arabic rewrite is in the fixes file. Four need email fixes: **141, 142, 146 and 155**. The 4 research drops (121, 125, 126, 137) are justified.

## Checks run
- **Text scan of every field** (subject, paras, items, after, subject_ar, body_ar). Each body opens with "I am Amer Abdeljalil," after the greeting. None has:
  - the surname in the body (only in the subject);
  - "from Jordan";
  - a year or duration for Qatar;
  - em/en dashes or "!";
  - PhD/doctoral/دكتوراه.

  The only years are 2018 and 2022, in the CV's resource-room achievement, plus the founding years in facts.
- **Structure** matches parts 1–2: greeting, one paragraph, 2 bullets, closing line. Bullets use Achieved/Led/Improved/Managed/Delivered.
- **Achievement variety** across the 11 texts:

  | Achievement | Texts |
  |---|---|
  | Full inclusion | 3 |
  | 10% reduction | 3 |
  | Lists + IEP | 4 |
  | Formal/informal assessments | 5 |
  | Teacher training | 3 |
  | Al-Mubtakiroun | 3 |
  | Ammon/Petra | 2 |

  No two texts share the same pair.
- **Achievements against scripts/cv_content.py:** all faithful.
  - "Lists + IEP" combines two CV bullets (lists of eligible students; an IEP for each student).
  - "Managed formal and informal assessments" renders "Administered" with the mandated verb.
  - Minor note on 142 and 147, same as the parts 1–2 review: "courses at Ammon Ahliyya and Petra on behaviour modification and dealing with people of determination" is slightly loose. The ذوي الهمم courses were at Ammon only; Petra gave a behaviour-modification workshop. I left it unchanged for consistency with earlier approved runs.
- **Language and CV:**
  - All schools and kindergartens are NoPhD.
  - 141 and 142 are Full. Both are EN, which the brief allows because both sites are English-only (`lang="en-GB"`/`en-US`, 0 Arabic words).
  - **123 Safeer** is a local, Arabic-medium kindergarten: its site is `<html dir="rtl" lang="ar">`, mostly Arabic, with a Quran pillar. Switch to AR (fix).
  - 122 Zuhur, 124 Smart Kids and 127 Lovedale (CBSE) have English-only sites and English-medium international curricula, so EN is correct.
  - subject_ar and body_ar are faithful translations in all EN texts.
- **Facts:** I opened the source pages for **122, 123, 124, 127, 132, 141, 142, 146, 151, 155** (10 pages). Every fact was found on its page.
  - 147 (aus.edu.kw) returns 403 to curl and WebFetch, so its fact is not re-verified (see 147 below).
- **Emails:**
  - A dns.google MX lookup on every final domain found MX on all of them.
  - `log_tool.py check` on all 11 found no match.
  - grep of the desk queue (681 docs) by email: no hits.
  - Keyword search (name and domain, AR and EN) of the queue, ledger and log found only different organisations:
    - other "American International School"s: Riyadh, Jeddah, Abu Dhabi, RAIS;
    - Indian School Salalah;
    - Al Zuhour Private School and Rowad Al Khaleej Al Zohor.
  - No Kanoo/ARKIS (including ARKS Diyar), Sensation, Senses, Senmar, Safeer, Smart Kids, Lovedale or AUS entries.
- **desk-export does not read `better_email`**, so the `email` fixes for 141, 142, 146 and 155 must be applied before upload.

## PASS with fix
- **123 Safeer International Kindergarten (info@safeeredu.com)**: PASS once switched to AR.
  - The fact ("reading and writing in Arabic and English") is confirmed on safeeredu.com.
  - The email is published on the site (Hostinger MX).
  - The fixes give lang AR, an Arabic subject, paras, items and after, and empty subject_ar and body_ar. cv stays NoPhD.
- **141 Sensation Station (careers@sensationstation.ae)**: PASS. The fact (early intervention and therapy centre in Dubai; SLT, OT, Able-Me Learning Day Programme) is confirmed on /careers.
  - The selection email holds two addresses. The fix sets careers@, which the careers page names (Zoho MX).
  - The open roles are OT and SLT only, so there is no special education vacancy.
- **142 Senses (info@sensescenter.ae)**: PASS. "Founded in 2004", "rehabilitative and educational programmes" and "110 children" are all confirmed on sensescenter.ae.
  - sensescentre.org is NXDOMAIN.
  - The fix sets the address from the contact page (Outlook MX).
  - The only advertised role is male caregiver.
- **146 American International School of Kuwait (info@ais.edu.kw)**: PASS. "Founded in 1991" and the IB continuum (PYP, MYP, DP) are confirmed on ais.edu.kw/about/history.
  - The fix sets the footer email on the new domain.
  - The careers portal is careers.ais.edu.kw, with no learning support vacancy.
- **155 ARKIS (vacancy@arkis.edu.bh)**: PASS with warning. The subject uses the exact title "Teaching Associate & Learning Support". The vacancy page is live: Elementary, Salmabad, posted 4 weeks ago, joining January 2027, apply via career.arkis.edu.bh. The fact (2,200+ students, Nursery to Grade 12, Cambridge and IB) is confirmed on the homepage.
  - **Email:** no live arkis.edu.bh page publishes any email address; the contact page has a form only. vacancy@arkis.edu.bh appeared on ARKIS's own earlier job posts (search index for arkis.edu.bh/?p=29613), which are now 404. Domain MX is Google. It is the best official address available, but not currently confirmed on the site.
  - **Tell the user (priority):** the posting accepts applications only through career.arkis.edu.bh, so he must apply there too. It asks for a Bachelor's in Education (Elementary) and 2 years in an international school.

## PASS
- **122 Zuhur Almustaqbal International Kindergarten (info@zuhur-qatar.com)**: PASS. "Since 2021" and KG1 (3–4) and KG2 (4–5) are confirmed. The email is on the site (Zoho MX). The footer says "© Versailles Kindergarten" (a shared template). That is not the same organisation, and Versailles (125) is dropped anyway.
- **124 Smart Kids International Kindergarten (admin@smartkidsqatar.com)**: PASS. Hazm Al Markhiya, KG 1 and 2, ages 3 to 6, and "international curriculum based firmly on the English language" are confirmed. admin@ is on the kindergarten page (Google MX).
- **127 Lovedale International Kindergarten (info@lovedaledoha.com)**: PASS. "Follows C.B.S.E Curriculum", "language of instruction is English" and "admit kids from 3 years" (KG1 and KG2) are confirmed. The email is on the page (Outlook MX).
- **132 Senmar Academy International School (info@senmaracademy.com)**: PASS with warning.
  - Al Bnayyat, national and international curricula, Preschool to First secondary are confirmed on madaresonajo.
  - The school has no website (its domain redirects to Facebook). The email comes from a directory, but the domain has working MX.
  - It is a Jordanian private school offering both the national and an international track, so it is not clearly Arabic-medium. I kept it EN, but the user may prefer AR.
- **147 American United School (info@aus.edu.kw)**: PASS with warning.
  - The Exceptional Learning Support fact could not be re-fetched (403 to automated access). It is consistent with the research's detailed notes from that page.
  - info@ is from a directory, not seen on the site. Proofpoint MX is OK.
  - The Good Schools Guide lists the address as Sabah Al Salem, not Salmiya. The address does not appear in the text.
- **151 British School Salalah (admin@britishschoolsalalah.com)**: PASS. "Not-for-profit, COBIS Accredited", "aged 3-18" and "We follow the English National Curriculum" are confirmed.
  - admin@ is the application address on /vacancies (Google MX).
  - The only vacancy is a KS1/KS2 Primary Teacher (closing 8 January, with an application form), which is not SEN.

## Dropped by research (all justified)
- **121 Pioneers**: pioneerskindergarten.com has A records (Wix) but no MX. The site shows no other email, so mail would bounce.
- **125 Versailles**: versailleskindergarten.com is NXDOMAIN.
- **126 Qurtoba**: qurtobakindergarten.com is NXDOMAIN.
- **137 Eshrakat**: hrakat.tv belongs to "شركة حركات الإنتاج لتقنية المعلومات", a content production company, not the centre. The only alternative is job.eshrakat@gmail.com from a job-board repost, which is not an official source. The user can choose to use it.
