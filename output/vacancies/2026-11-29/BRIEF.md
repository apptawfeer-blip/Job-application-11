# Brief: research + application text for job links the user sent (29/11/2026)

Candidate: Amer Abdeljalil AlSaaideh, special education specialist. Repo: /home/user/Job-application-11.
Read FIRST: CLAUDE.md (rules), .claude/skills/taqdeem/SKILL.md section "أسلوب عامر" (writing style, mandatory) and the
vacancy rules, scripts/cv_content.py (the ONLY source of facts about Amer). Never mention anything not in the CV.
Schools and universities: NEVER mention the PhD (cv = "NoPhD"). Centres/organisations: cv = "Full".

For each job number assigned to you (jobs.txt: n|title|url|deadline as given by user):
1. Open the posting (WebFetch, or scripts/research/pw_fetch.js with Playwright if blocked). LinkedIn/jooble/bayt may
   block: then search the web for the same vacancy on the school's own careers page, TES, Teachaway, Taaleem/GEMS/Aldar
   careers portals. Record what you could and could not open. Do not guess.
2. Extract: exact job title, organisation, city, country (one of Qatar, Saudi, UAE, Kuwait, Jordan, Oman, Bahrain),
   deadline, start date, contract, key requirements (QTS/teaching licence, degree, years, curriculum, language, gender).
3. How to apply: "portal" (TES/Bayt/LinkedIn/ATS/school careers form) or "email" ONLY if an application email is
   published in the posting or on the organisation's official site (give the source URL). Never invent or guess an
   email. Give the best direct apply link (prefer the organisation's own careers/ATS page over aggregators).
4. Fit for Amer (honest): strong / possible / weak, with Arabic notes on what matches and what is missing
   (e.g. QTS required, UK curriculum experience, senior-leadership level, assistant-level role below his profile,
   Arabic speaker required = plus). Still prepare text for every job; the user decides.
5. Duplicate check: run `python3 scripts/log_tool.py check --name "<org>" --email "<email if any>"` and report
   prior contact (date, method) if found.
6. Write the application text in ENGLISH (postings are English), following "أسلوب عامر" + humanizer rules: start with
   who he is; mention the job title exactly as in the posting; ONE true descriptive fact about the organisation
   (from its site, with source) or none; 2 bullets of achievements from the CV with action verbs (Achieved/Led/
   Managed/Delivered/Improved); close: "I am applying for the <exact title> role. My CV is attached, and I am
   available for an interview at any time." No signature (added automatically). 4-7 short lines + 2 bullets.
   Bullets as lines starting with "- ". No em dashes, no flattery, no motives he did not state.
   Also a faithful Arabic translation (body_ar) and Arabic subject (subject_ar).
   Subject format: "Application | <Exact Job Title>, <Short Org> | Amer AlSaaideh".
7. about_ar: 2-3 Arabic sentences about the organisation (public sources only) + about_url.

Output: write a JSON list to output/vacancies/2026-11-29/part_<K>.json, one object per job:
{n, title, org, city, country, type ("مدرسة"|"جامعة"|"مركز"|"شركة توظيف"), posting_url, opened (true/false + what
blocked), deadline, start, requirements:[...], apply_method:"portal"|"email"|"both", apply_url, apply_email,
apply_email_source, fit:"strong|possible|weak", fit_notes_ar, prior_contact, fact, fact_source, about_ar, about_url,
lang:"EN", cv:"NoPhD"|"Full", subject, body, subject_ar, body_ar}
Do not send anything, do not touch the desk/ArtifactData, do not commit. Reply with a 3-line summary only.
