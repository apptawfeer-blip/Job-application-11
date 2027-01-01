# Review: 2026-12-09_0745_email

Reviewer: independent (did not write these texts). Checks:
- log_tool check (email + name) for all 28 kept targets.
- output/pipeline_ledger.json (entries from this run ignored) and the desk queue copy (output/runs/_sync/desk/queue, 551 docs), searched by email, domain and name keywords.
- Duplicates inside the run.
- NoPhD, and no PhD/doctoral/دكتوراه wording anywhere.
- Language for each school type.
- subject_ar/body_ar faithful to the English.
- Every achievement checked against scripts/cv_content.py (Arabic is the reference).
- Org fact checked against research.json (fact/url/about).
- Opening "أنا عامر عبد الجليل"/"I am Amer Abdeljalil".
- Qatar mentioned with no year or duration.
- No surname in the body. No dashes, "!", spam words or written signature.
- Subject format and length (greeting + 1 paragraph + 2 bullets + closing line).
- MX lookup for every domain (dns.google). All 28 domains have MX.

log_tool check: no match for any of the 28. Ledger/queue: no prior contact with any of these schools, emails or domains. The name and domain matches all turned out to be different institutions (details below).
All 28 texts are UAE schools or centres; all cv = NoPhD except Manzil Center (Full, centre). No PhD wording in any field.

## Dropped by research (12, confirmed)
- 1 Prince Mugrin, 2 KFUPM, 3 Sulaiman Al Rajhi, 5 Fakeeh: no education/special education programme.
- 4 Tabuk: duplicate (dart@ut.edu.sa already in the desk queue).
- 20 Himayah KG: personal Dubai Police email.
- 27 ENS Dubai: personal email, and same organisation as id 19.
- 28 Fifth Dimension: no DNS.
- 35 Sharjah English School: TES only, emailed CVs not accepted.
- 36 EM Normandie: business school.
- 38 Al Ameer: duplicate of id 25.
- 39 Alpha School: domain no longer belongs to the school.

## UAE international schools (EN, NoPhD, subject_ar/body_ar checked)
- 6 King's InterHigh (contact@kingsinterhigh.co.uk): PASS (fixed). The second bullet said courses in behaviour modification and on people of determination were given at both AAU and Petra. Petra was only a behaviour modification workshop. It now reads "...at Al-Ahliyya Amman University, and a behavior modification workshop at the University of Petra." body_ar was changed to match. Note: this is an online UK school, not a UAE campus. Hiring goes through the Inspired portal.
- 7 Al Zuhour Private School (reception@alzuhourschool.com): PASS. American curriculum, so EN is correct.
- 8 NLCS Dubai (reception@nlcsdubai.ae): PASS. IB school. Careers page has "Current Opportunities".
- 9 The Hope English School (contactus@thehopeenglishschool.com): PASS.
- 10 Jebel Ali School (jaschool@jebelalischool.org): PASS. Hiring via the Taaleem portal; no SEN vacancy now.
- 11 Oaktree Primary (admissions@oaktreeprimary.com): PASS. Weak recipient: admissions is the only email on the site.
- 12 Ambassador Kindergarten (careers@ambassadoreducation.org): PASS with note. This is the group careers email. Sister schools Ambassador School Dubai and Sharjah are already approved in the queue (8/12) under their own careers@ emails. Ambassador International Academy (aiadubai.com, sent 2/12) is a different school. HR may be the same people, so the user may choose to skip this one.
- 13 Ghaf Private School (info@ghafschool.com): PASS. The school asks for a form plus 3 references on its careers page.
- 14 Brighton College Al Ain (admissions@brightoncollegealain.ae): PASS. Weak recipient (admissions only). Ledger "Brighton International Academy" (Qatar, brighton.qa) is a different school.
- 15 MSB Private School (info@msbdubai.com): PASS.
- 16 Al Mawakeb Al Khawaneej (amk@almawakeb.sch.ae): PASS. American curriculum, so EN is correct. Hiring via careers.amsi.ae.
- 17 Cedar School (admissions@cedarschool.ae): PASS. Weak recipient (admissions only).
- 22 Renaissance School (admissions@renaissanceschool.ae): PASS (fixed). body_ar bullet was missing "with alternative methods"; added "بأساليب بديلة". Weak: the official site is under maintenance, so the fact and email come from Edarabia.
- 23 Safa Community School (reception@safacommunityschool.com): PASS. "Works with parents and teachers" is supported by research "about" (inclusion page).
- 24 St Mary's Catholic High School Fujairah (cbse.support@smchfujuae.com): PASS (fixed). The bullet "..., with an IEP for each student" was changed to "..., and built an IEP for each student" to match the CV and body_ar. Weak recipient: CBSE support address, the only one published.
- 25 Al Ameer English School (mail@alameerschool.com): PASS (fixed). body_ar was missing "بأساليب بديلة"; added. The only copy is in this batch (id 38 dropped). Ledger matches on "الأمير" are unrelated Saudi entities.
- 26 Dubai Schools Al Barsha (reception@dubaischools-albarsha.ae): PASS (fixed). "a Inclusion Teacher" changed to "an Inclusion Teacher". American NYSED curriculum, so EN is acceptable.
- 29 National School Ajman / Woodlem American School (info@woodlemaps.ae): PASS (fixed). Same IEP bullet fix as id 24. Note: the name on the official site (nsajman.com) is now Woodlem American School. The text uses that name.
- 30 Horizon English School Town Square (admissions@horizontownsquare.com): PASS. New campus opening Aug 2027, with "Register interest" on the careers page; suggest the user also registers there. The email comes from a directory, but its domain is the school's own. Ledger "Horizon International School" (hisdubai.ae) is a different school.
- 31 Rugby School Dubai (admissions@rugbyschooldubai.ae): PASS (fixed). "a Inclusion" changed to "an Inclusion". Weak recipient (admissions only).
- 32 Yasmina British Academy (PRE@yasminabritishacademy.ae): PASS. The old domain has no MX; the email used is the only one on the official site (registration). Hiring usually goes through the Aldar portal.
- 33 Elite English School (ees@eliteenglishschool.com): PASS with note. CBSE English-medium, so EN is correct. The site is behind Cloudflare, so the email and fact come from Edarabia. "Behavior modification training at AAU and Petra" is accurate.
- 34 GEMS Royal Dubai School (PRE_RDS@gemsedu.com): PASS. Many other GEMS schools are in the ledger/queue, but each has its own school address (registrar_*, reception_*, hr_uis...). No duplicate.
- 37 Odyssey Nursery (careers@odysseynursery.com): PASS with note. Weak relevance: a Reggio Emilia nursery with no SEN services listed.
- 40 Arab Unity School (info@arabunityschool.ae): PASS. The contact page routes recruitment to info@. British/Cambridge curriculum, so EN is correct.

## UAE Arabic texts
- 18 New World Private School (reception@nwps.ae): PASS with EMAIL NOTE. MOE + IB curriculum, so AR is acceptable (flagged in warn). reception@nwps.ae comes from Edarabia and does not appear on the official site. The site shows only info@nwps.ae (checked by fetch). I set research better_email = info@nwps.ae. Recommend switching the selection email to info@nwps.ae before export. The site is outdated and contains injected spam.
- 19 Emirates National Schools Sharjah (careers@ctr.ens.sch.ae): PASS with note. MX ok (Mimecast). The email comes from a 2020 third-party job post, not the official site, which timed out. The fact comes from Edarabia. A Nov 2026 article mentions interviews@ctr.ens.sch.ae. AR is acceptable for this national school, though it is IB and largely English-medium. ENS Dubai (27) was dropped, so this is the only ENS message.
- 21 Manzil Center (management@manzil.ae): PASS. Centre, so cv Full. No PhD in the text. Role: specialist / programme supervisor / behaviour modification.

## Fixes applied
1. texts.json id 6: Petra inflation removed (AAU courses vs Petra workshop), in both the item and body_ar.
2. texts.json ids 26, 31: "a Inclusion" changed to "an Inclusion".
3. texts.json ids 22, 25: body_ar bullet made faithful ("بأساليب بديلة" added).
4. texts.json ids 24, 29: IEP bullet wording ("and built an IEP for each student") made faithful to the CV and body_ar.
5. research.json id 18: better_email = info@nwps.ae (official), with a warn note. selection.json was not changed. The caller should switch the email.

## Notes for the caller and user
- Distribution: all 28 kept texts are UAE. The 5 Saudi universities were dropped and there are no Qatar targets. This is against the Qatar-first weighting; tell the user and suggest "تقديم بحث قطر" if Qatar is exhausted.
- Weak or general recipients (admissions/registration/reception/support): 11, 14, 17, 22, 24, 31, 32, plus 18 (switch to info@), 19 (third-party source) and 33 (directory).
- Possible same-HR overlap: 12 (Ambassador group careers email; sister schools are already approved).
- Careers portals or forms worth using too: 6, 10, 13, 14, 16, 30 (register interest), 32.

OVERALL: 28 texts: PASS 16, PASS (fixed) 7 (6, 22, 24, 25, 26, 29, 31), PASS with note 5 (12, 18, 19, 33, 37), FAIL 0. No duplicates by email, domain or same school against log, ledger or queue. No PhD wording; all achievements match cv_content.py; all org facts have a research.json source; all domains have MX.

RESULT: PASS
Issues/fixes: (1) id 6 Petra inflation fixed; (2) ids 26, 31 article fixed; (3) ids 22, 25 body_ar fidelity fixed; (4) ids 24, 29 IEP wording fixed; (5) id 18: switch reception@nwps.ae to info@nwps.ae (official) before export; (6) batch is all UAE, so warn the user about the Qatar weighting; (7) weak recipients listed above.
