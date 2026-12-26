# Review: 2026-12-11_0755_email

Reviewer: independent (I did not write these texts). Checks:
- log_tool check (final email + name) for both kept targets and the dropped one. Final email = research better_email if set, otherwise the first address in selection (cleaned).
- output/pipeline_ledger.json and the desk copies (output/runs/_sync/desk_round/queue, 627 docs, and output/desk/export, today's files), searched by full address, domain and name keywords (eim.ae, newdubainursery, New Dubai Nursery, _win@, winchesterschool, Winchester School, kingsdubai, kings-edu, Kings School).
- Duplicates inside the run (ids, emails, schools).
- NoPhD, and no PhD/doctoral/دكتوراه wording in subject, body, subject_ar or body_ar.
- Language for each school type.
- subject_ar/body_ar faithful to the English.
- Every achievement checked against scripts/cv_content.py (Arabic is the reference).
- Org fact checked against research.json (fact/url). Both source pages fetched; all facts found on the page.
- Opening "I am Amer Abdeljalil"/"أنا عامر عبد الجليل". Qatar mentioned with no year or duration.
- No surname in the body, no "من الأردن". No em/en dashes, "!", spam words or written signature (script scan of all fields).
- Structure: greeting, 1 paragraph, 2 bullets, closing line (both).
- MX lookup for every final domain (dns.google). Both domains have MX: eim.ae (emirates.net.ae), gemsedu.com (outlook.com).

log_tool check: no match for ndn@eim.ae, principal_win@gemsedu.com or reception@kingsdubai.com. Ledger/queue: no prior contact with either final address or school. Name/domain matches are different institutions:
- 3 The Winchester School Jebel Ali (principal_win) is not GEMS Winchester School Dubai (careers_wsd), GEMS Winchester Abu Dhabi (registrar_wsa) or GEMS Winchester Fujairah (info_wsf), all ready from the 0745 run today. Different schools and addresses; same GEMS tenant and central HR.
- Kings (dropped id 1): the only ledger hit is careers@kings-edu.com (Kings School Al Barsha, bounced 8/12), which supports the drop.

Inside the run: no duplicate ids or emails. Both are UAE schools/nurseries, cv = NoPhD, and there is no PhD wording anywhere.

## Dropped by research (1, confirmed)
- 1 Kings' School Dubai: reception@kingsdubai.com is a directory (yello) address that is not on the official site, and the Kings central careers address careers@kings-edu.com bounced 8/12. No official alternative. Apply through the TES employer page (https://www.tes.com/jobs/employer/kings-school-dubai-1069797).

## English texts (EN, NoPhD, subject_ar/body_ar checked)
- 2 New Dubai Nursery (ndn@eim.ae): PASS. The file address was duplicated with a stray backslash; cleaned to ndn@eim.ae, which is published on newdubainursery.com/contact (verified). Fact verified on /about: "founded in September 1985" and "2–6 Age range"; the page also lists a Special Needs Educator in the team, which matches the role in the subject. Both bullets match cv_content (formal/informal tests + IEP for each student; Al-Mubtakiroun behavior modification and shadow teacher preparation). Language: selection said AR, but this is a British EYFS nursery and research classed it as international, so EN is acceptable; the user may prefer AR. Note: ages 2 to 6 only, so the role fit is limited (shadow teacher / special needs educator is the right ask). Published WhatsApp 971566990985 exists if the user wants it later.
- 3 The Winchester School Jebel Ali (principal_win@gemsedu.com): PASS. The two file addresses were named personal addresses; replaced with principal_win@gemsedu.com, which I decoded from the site footer (Cloudflare-protected email) on the official site. Fact verified on /About-Us/Inclusion: "teaching the National Curriculum for England ... since September, 2003", an "Inclusion Team", and a "Head of Inclusion" (Pallavi Mallick, so "ترأسه رئيسة" is correct). "Jebel Ali" is in the school's official name. Both bullets match cv_content (full inclusion first time in a public school; 10% resource room reduction 2018 to 2022; the year here is the CV achievement, not Qatar). No inclusion vacancy listed now; GEMS central portal is the other route.

## Fixes proposed (review_fixes.json; texts.json was NOT edited)
None.

## Notes for the caller and user
- Kings' School Dubai (dropped): TES only.
- Distribution: both are UAE. No Qatar targets in this batch. Tell the user and suggest "تقديم بحث قطر".
- Same-group overlap: 3 is a fourth GEMS Winchester school today (with WSD, WSA, WSF from 0745), all into one GEMS Microsoft 365 tenant. Consider spreading them over days.
- Portals worth using too: GEMS careers portal for 3.

OVERALL: 2 texts: PASS 2, FAIL 0. 1 drop confirmed. No prior contact by email, address or school in the log, ledger or desk copies. No duplicates in the run. No PhD wording. All achievements match cv_content.py. Both org facts verified on the live page. Both domains have MX. No dashes, "!", spam words, surname or signature in the bodies.

RESULT: PASS (no fixes).
