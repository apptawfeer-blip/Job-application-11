# مراجعة مستقلة – تشغيل 2026-12-20_0744_email

المراجع: مساعد مستقل لم يشارك في الاختيار أو البحث أو الكتابة.
المصادر: CLAUDE.md، SKILL.md (المراجع المستقل + أسلوب عامر)، docs/style_edits_log.md، scripts/cv_content.py والشهادات، selection.json، research.json، texts.json (25 رسالة)، الدفتر output/pipeline_ledger.json (919 سطراً)، ونسخة طابور المكتب output/runs/_sync/desk/queue (861 مستنداً).

**النتيجة العامة: PASS (25 رسالة، 0 محذوفة، 5 إصلاحات صغيرة).**

## البنود

| البند | النتيجة |
|---|---|
| 1. التكرار | PASS. `log_tool.py check` على الـ25: لا تطابق حقيقي. التطابقات التقريبية جهات مختلفة: 29 (الشويفات دبي، iscdubai.sabis.net) ≠ الشويفات الدوحة/مسقط/عمّان/المنامة/DIP؛ 30 (New Pakistan، الكويت) ≠ Pakistan International School (السعودية)؛ 44 (Pakistan School البحرين، pakistanschool.org) ≠ Pakistan School Muscat (pakistanschool.edu.om). مقارنة النطاقات والأسماء مع الدفتر وطابور المكتب: لا نطاق مكرر. 27 Beaconhouse Al Khaleej (الإمارات) ≠ Beaconhouse Al Khuwair (عُمان). 33 ESG (esg-alshayaschools) ≠ Oxford Academy وIAK من مجموعة الشايع (نطاقات ومدارس مختلفة). |
| 2. المدارس والجامعة بلا دكتوراه | PASS. 24 رسالة (مدارس + جامعة الشرقية) cv = NoPhD ولا ذكر للدكتوراه في الموضوع أو النص أو body_ar. 23 مركز النجمة (مركز تربية خاصة) Full و"طالب دكتوراه" مسموح. |
| 3. الإنجازات والوقائع | PASS. كل الإنجازات من cv_content.py: الدمج الكلي، خفض التحاق غرفة المصادر 10% (2018–2022)، قوائم الطلبة وIEP، الاختبارات الرسمية وغير الرسمية، تدريب المعلمين، المبتكرون (تعديل السلوك، معلمو الظل/التوحد)، ورشة ADHD بتقييم ممتاز، دورات عمّان الأهلية والبتراء، مساقات اليرموك والإشراف الميداني. معلومة الجهة في كل رسالة مطابقة لـ fact في research.json ولها url. |
| 4. الإيميل وMX | PASS. إيميل واحد لكل رسالة مطابق لـ selection.json، وكل النطاقات لها MX (dns.google، 20/12). نطاقات تختلف عن اسم الموقع لكنها منشورة في موقع الجهة: 37 info@myeduzone.org (ظاهر في upsschools.edu.om، تحققت)، 46 info@iqraprivateschool.bh (pakurduschool.com يعرض الآن موقع Iqra Private School، تحققت). |
| 5. اللغة | PASS. عربي: ريادة (برنامج وطني)، التربية النموذجية، النجمة، المستقبل والأوائل وجلوبال ثنائية اللغة (الكويت)، المتحدة الخاصة (عُمان)، جامعة الشرقية. إنجليزي: المدارس الأمريكية/البريطانية/IB/الهندية/الباكستانية/SABIS. كل رسالة إنجليزية لها subject_ar وbody_ar بنفس الأسطر والمعنى. |
| 6. أسلوب عامر | PASS. كل الرسائل تبدأ بعد التحية بـ"أنا عامر عبد الجليل"/"I am Amer Abdeljalil"، بلا السعايدة في النص وبلا "من الأردن"، وقطر بصيغة "عملت في قطر" بلا مدة ولا سنة. معلومة وصفية واحدة بلا مديح. لا رغبات شخصية. 5 أسطر لكل رسالة. لا شرطات طويلة ولا علامات تعجب ولا كلمات سبام. |
| 7. الصلة / إيران | PASS. لا جهة إيرانية. كل الجهات مدارس أو مركز تربية خاصة أو جامعة فيها قسم تربية. |

## الإصلاحات (في texts.json وselection.json)

1. **21 AIS Al-Sulaimaniah:** حذف رمز ® من "SABIS®"، وتصحيح القواعد: "Abdulaziz International Schools, Al-Sulaimaniah opened in 1999 and follows" ← "Abdulaziz International Schools in Al-Sulaimaniah opened in 1999 and follow".
2. **29 ISC Dubai:** "Dear The International School of Choueifat, Dubai Hiring Team" ← "Dear International School of Choueifat Dubai Hiring Team"؛ حذف ® من "SABIS® Network"؛ تحية body_ar ← "فريق التوظيف في المدرسة الدولية بالشويفات في دبي المحترمين".
3. **33 ESG:** "Dear The English School for Girls Hiring Team" ← "Dear English School for Girls Hiring Team".
4. **25 و33 (selection.json):** توحيد الإيميل بأحرف صغيرة: Info@ags.ae ← info@ags.ae، Info@Esg-Alshayaschools.Com ← info@esg-alshayaschools.com (نفس العنوان).

## ملاحظات للمستخدم (ليست FAIL)

- 43 جامعة الشرقية: لا برنامج تربية خاصة فيها، والوظائف الأكاديمية تشترط غالباً الدكتوراه، والتقديم الأساسي عبر بوابة الوظائف. فرصة ضعيفة.
- 46: الاسم في ملف الدولة Pakistan Urdu School والرسالة موجهة إلى Iqra Private School (الموقع القديم يعرضها الآن). الأرجح أنها الاسم الجديد، لكنه استنتاج.
- 21 و29 من شبكة SABIS (أُرسل سابقاً لخمس مدارس شويفات أخرى)، وتوظيف الشبكة عبر careers.sabis.net.
- إيميلات غير ظاهرة في موقع الجهة لكنها على نطاقها مع MX: 11، 13، 34. ومعلومات من أدلة لا من موقع الجهة: 12، 15، 21، 30، 44.

## نتيجة كل رسالة

| id | الجهة | الدولة | الإيميل | النتيجة |
|---|---|---|---|---|
| 10 | American Excellence Schools | الأردن | info@aes.edu.jo | PASS |
| 11 | American University School of the Middle East | الأردن | info@sau.edu.jo | PASS |
| 12 | Iepec Academy International School | الأردن | info@iepec.edu.jo | PASS |
| 13 | International Participatory Schools | الأردن | info@studyplaykg.com | PASS |
| 15 | مدرسة ريادة الدولية | الأردن | info@reyada-internationalschool.com | PASS |
| 17 | مدارس التربية النموذجية – الريان | السعودية | info@trbyh.edu.sa | PASS |
| 18 | Delhi Public School Riyadh | السعودية | info@dpsriyadh.org | PASS |
| 20 | Jeddah Grammar International School | السعودية | jobs@jgis-sa.com | PASS |
| 21 | Abdulaziz International Schools – Al-Sulaimaniah | السعودية | info@aissulaimaniah.sabis.net | PASS (بعد إصلاح) |
| 23 | مركز النجمة | الإمارات | info@alnajmacenter.com | PASS (Full، مركز) |
| 25 | American Gulf School | الإمارات | info@ags.ae | PASS (بعد توحيد الإيميل) |
| 26 | Sabari Indian School | الإمارات | careers@sisdubai.com | PASS |
| 27 | Beaconhouse Al Khaleej International School | الإمارات | info@beaconhouse-azr.ac.ae | PASS |
| 28 | Al Durrah International School | الإمارات | info@aldurrahint.ae | PASS |
| 29 | International School of Choueifat Dubai | الإمارات | info@iscdubai.sabis.net | PASS (بعد إصلاح) |
| 30 | New Pakistan International School | الكويت | info@npiskuwait.com | PASS |
| 31 | American School of Ahmadi | الكويت | info@asa-kw.com | PASS |
| 32 | مدرسة المستقبل ثنائية اللغة للبنات | الكويت | info.girls@fbs.edu.kw | PASS |
| 33 | English School for Girls | الكويت | info@esg-alshayaschools.com | PASS (بعد إصلاح) |
| 34 | مدرسة الأوائل ثنائية اللغة | الكويت | admin@alawaelbs.com | PASS |
| 36 | أكاديمية جلوبال ثنائية اللغة | الكويت | recruitment@gba.edu.kw | PASS |
| 37 | المدارس المتحدة الخاصة – العذيبة | عُمان | info@myeduzone.org | PASS |
| 43 | جامعة الشرقية | عُمان | info@asu.edu.om | PASS (ملاحظة) |
| 44 | Pakistan School Bahrain | البحرين | info@pakistanschool.org | PASS |
| 46 | Iqra Private School (Pakistan Urdu School) | البحرين | info@iqraprivateschool.bh | PASS (ملاحظة) |

التوزيع: الأردن 5، السعودية 4، الإمارات 7، الكويت 6، عُمان 2، البحرين 2. لا رسائل لقطر في هذا التشغيل.
