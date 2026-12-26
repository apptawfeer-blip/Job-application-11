# مراجعة مستقلة – تشغيل 2026-12-22_0744_email

المراجع: مساعد مستقل لم يشارك في الاختيار أو البحث أو الكتابة.
المصادر: CLAUDE.md، SKILL.md (المراجع المستقل + أسلوب عامر)، docs/style_edits_log.md، scripts/cv_content.py، selection.json (70 جهة)، research.json (70 إدخالاً، 9 منها drop من الباحث)، texts.json (61 رسالة)، الدفتر output/pipeline_ledger.json (969 سطراً)، نسخة طابور المكتب output/runs/_sync/desk/queue (908 مستندات)، واختيارات التشغيلات السابقة output/runs/*/selection.json.

**النتيجة العامة: PASS (59 رسالة، حذف 2، 5 إصلاحات صغيرة).**

## البنود

| البند | النتيجة |
|---|---|
| 1. التكرار | PASS بعد حذف 59. شغّلت `log_tool.py check` على الـ61 (بالإيميل المستخدم فعلاً، أي better_email إن وُجد). التطابقات التقريبية لجهات مختلفة: 2 Educare (eia.qa) و26 الجمعية الأرثوذكسية (oes.org.jo) ≠ UCA الأردن (reg@uca.edu.jo)؛ 46 IAS دبي (ias-dubai.ae) ≠ International Academic School أبوظبي (ias.sch.ae، 07/12)؛ 56 The English School (tes.edu.kw) ≠ Kuwait English School (kes.edu.kw، 03/12) وThe English Academy (tea.edu.kw)؛ 63 النور الكويت (alnoorkuwait.com) ≠ Al Noor International السعودية (alnoor.edu.sa)؛ 57 UCA الكويت (uca.edu.kw) ≠ UCA الأردن (uca.edu.jo)، ولم يُصدر لها log_tool تطابقاً. نطاقات مشتركة لمجموعات أو وزارة، والجهات مختلفة: education.qa (4، 9)، qf.org.qa (15 إجادة ≠ أكاديميات مؤسسة قطر المرسل لها)، nais.qa (3 كومباس ≠ نورد أنجليا الخور 28/11). **تكرار حقيقي: 59 Gulf English School الكويت (info@ges.edu.kw)** موجودة في تشغيل 2026-12-20_0751_email (id 15) ومعتمدة في المكتب (approved 21/12)، فحُذفت. 68 جامعة مسقط ظهرت أيضاً في 20/12 واستُبعدت هناك (انظر البند 7). |
| 2. الدكتوراه / نسخة السيرة | PASS. 56 رسالة لجهات غير جامعية (مدارس، حضانات، مراكز، إجادة، FSHN، NELL) cv = NoPhD، ولا كلمة دكتوراه/PhD/doctoral في الموضوع أو النص أو body_ar. الجامعات 16 UKM قطر و69 كلية البريمي و70 كلية بيان cv = Full و"طالب دكتوراه" مسموح. الكاتب صحّح بحق: 1 سند و15 إجادة و67 FSHN من Full إلى NoPhD، و17 باك شمع (مدرسة مسجلة في الملف خطأً "جامعة") إلى NoPhD، و16 و69 و70 من NoPhD إلى Full. |
| 3. الإنجازات والوقائع | PASS. كل الإنجازات موجودة في cv_content.py: الدمج الكلي، خفض التحاق غرفة المصادر 10% (2018–2022)، قوائم الطلبة وIEP، الاختبارات الرسمية وغير الرسمية، تدريب المعلمين على الإعاقات الخمس، الدراسة العلمية وتوصياتها لإدارة المدرسة، ورشة ADHD لأولياء الأمور في عمّان (ممتاز)، المبتكرون (تعديل السلوك، معلمو الظل والتوحد)، دورات عمّان الأهلية والبتراء، مساقات اليرموك والإشراف الميداني، أبحاث Scopus، الخدمات التعليمية والعلاجية والبرامج الفردية في قطر. معلومة الجهة في كل رسالة مطابقة لـ fact/about في research.json ولها url (بعض الرسائل اختصرت المعلومة دون إضافة). 16: "مركز التطوير المهني" موجود في البحث. |
| 4. الإيميل وMX | PASS. فحصت MX لكل الـ61 عبر dns.google (22/12): كلها تستقبل بريداً. النطاقات الميتة استبعدها الباحث قبل الكتابة (32، 33، 42، 43، 65). لا إيميل مجاني. الإيميلات غير المؤكدة من موقع رسمي معلَّمة في warn: 7 جيجلز، 13 ماري بوبينز (خطر متوسط)، 31 SIS (الموقع مركون، خطر متوسط)، 64 KABS، 46 (MX فيه خادم غير صالح، قد يرتد). أفضل إيميلات رسمية استُخدمت: 11 cv@، 20 hr-office@، 25 hr@، 39 careers@misd.edu.sa، 47 careers@، 49 info@alitqanamericanschool.com، 60 jobs@، 70 info@bayancollege.edu.om. |
| 5. اللغة | PASS. عربي للجهات المحلية: سند، الحضانات المحلية، المدرسة المصرية، مدارس الأردن الوطنية، NELL، المدارس الكويتية ثنائية اللغة، FSHN، جامعات عُمان. إنجليزي للدولية: الأمريكية/البريطانية/IB/الهندية/الباكستانية/الفلبينية/الأسترالية، الحضانات البريطانية والفرنسية، إجادة (مؤسسة قطر)، UKM (جامعة ماليزية). كل رسالة إنجليزية لها subject_ar وbody_ar بنفس عدد الأسطر والمعنى. |
| 6. أسلوب عامر | PASS. كل الرسائل تبدأ بعد التحية بـ"أنا عامر عبد الجليل"/"I am Amer Abdeljalil"، بلا السعايدة داخل النص وبلا "من الأردن"؛ قطر دائماً "عملت في قطر"/"I also worked in Qatar" بلا مدة ولا سنة. معلومة وصفية واحدة بلا مديح ولا ربط بمشاعره. لا رغبات شخصية. 5 أسطر لكل رسالة. لا شرطات طويلة ولا علامات تعجب ولا رموز ® ولا كلمات سبام. |
| 7. الصلة / إيران | PASS بعد حذف 68. لا جهة إيرانية. الباحث استبعد 58 Harmony Academy (أكاديمية رقص وفنون) و38 المدرسة الباكستانية بالخبر (وظائفها لحاملي الجنسية الباكستانية) و66 (مكرر 61) و29 (مكرر UCA الأردن). **68 جامعة مسقط حُذفت:** بلا برامج تربية، واستُبعدت للسبب نفسه في 20/12. |

## الإصلاحات

1. **56 The English School:** "Dear The English School Hiring Team," ← "Dear Hiring Team at The English School," (التحية العربية في body_ar سليمة).
2. **61 NES الكويت:** المعلومة كانت شعار المدرسة ("the 'I am an NES student' code is central to everything the school does")، وهي أقرب لترديد شعار. استبدلتها بمعلومة وصفية من البحث نفسه (about، neskt.com): "The New English School in Jabriya follows a British curriculum and has a full-time careers counsellor for its secondary students." مع body_ar المطابق، وحدّثت fact في research.json.
3. **31 SIS (selection.json):** توحيد الإيميل بأحرف صغيرة: ADMIN@SISKSA.COM, INFO@SISKSA.COM ← admin@sisksa.com, info@sisksa.com.
4. **20 ساندس (research.json):** better_email بأحرف صغيرة: Hr-office@ ← hr-office@sandsacademy.edu.jo (نفس العنوان).
5. **حذف 59 و68** من texts.json مع drop: true وdrop_reason في research.json.

## المحذوف

- **59 Gulf English School الكويت (info@ges.edu.kw):** تكرار، معتمدة في المكتب من تشغيل 2026-12-20_0751_email.
- **68 جامعة مسقط (info@muscatuniversity.edu.om):** جهة غير ذات صلة (لا برامج تربية)، استُبعدت سابقاً في 20/12. يُقترح تعليمها بالعمود 14 "مستبعد – جامعة بلا برامج تربية" حتى لا تُختار مرة ثالثة.

## ملاحظات للمستخدم (ليست FAIL)

- **44 PACE International School (الشارقة): وظيفة معلنة Special Educator، آخر موعد 31/12/2026، والتقديم الرسمي عبر بوابة PACE فقط (Login to Apply).** يُنصح بالتقديم عبر الرابط قبل 31/12 إضافة للإيميل: https://paceeducation.com/careers/index.php?page=job&id=173 . يجب أن تُصدَّر بـ priority.
- فرص ضعيفة: 37 المدرسة الفلبينية بجدة (مدرسة جالية)؛ 69 كلية البريمي (لا تربية خاصة، لا وظائف شاغرة)؛ 30 NELL (مركز تدريب)؛ 67 FSHN (جهة صحية، الصلة عبر ABA).
- معلومات من أدلة لا من موقع الجهة: 2، 5، 7، 13، 19، 31، 34، 52، 64.
- تقديم عبر بوابات إضافة للإيميل: 3 نورد أنجليا، 6 ISP (Workday)، 15 بوابة مؤسسة قطر، 46 Athena، 50 Global Schools، 16 نموذج UKM. 60 الدانة تطلب نموذج توظيف مع السيرة.
- 4 و9 على نطاق وزارة التعليم القطرية education.qa (عناوين مدارس مستقلة، كما في الإرسالات السابقة).

## نتيجة كل رسالة

| id | الجهة | الدولة | الإيميل | اللغة/السيرة | النتيجة |
|---|---|---|---|---|---|
| 1 | مركز سند | قطر | info@sanadcenter.com | AR/NoPhD | PASS |
| 2 | Educare International Academy | قطر | info@eia.qa | EN/NoPhD | PASS |
| 3 | Compass International School Doha | قطر | info.mk@nais.qa | EN/NoPhD | PASS |
| 4 | Doha Modern Indian School | قطر | dmis@education.qa | EN/NoPhD | PASS |
| 5 | Tiny Town British Nursery | قطر | info@tinytown.com.qa | EN/NoPhD | PASS |
| 6 | Durham School for Girls Doha | قطر | info@durhamqatar.com | EN/NoPhD | PASS |
| 7 | Giggles Day Care | قطر | info@my-giggles.com | AR/NoPhD | PASS (warn) |
| 8 | Petits Pas | قطر | info@petitspasqatar.com | EN/NoPhD | PASS |
| 9 | المدرسة المصرية للغات | قطر | egyptian@education.qa | AR/NoPhD | PASS |
| 10 | Koala Nursery | قطر | info@koalanursery.com.qa | AR/NoPhD | PASS |
| 11 | Fun First Nursery | قطر | cv@funfirstnursery.com | EN/NoPhD | PASS |
| 12 | Creative Child Nursery | قطر | info@creativechildnursery.com | AR/NoPhD | PASS |
| 13 | Mary Poppins Nursery | قطر | manager@marypoppins.me | AR/NoPhD | PASS (warn: خطر متوسط) |
| 14 | Moony Land Nursery | قطر | support@moonylandnursery.com | AR/NoPhD | PASS |
| 15 | إجادة لتطوير المدارس (مؤسسة قطر) | قطر | ejadah@qf.org.qa | EN/NoPhD | PASS |
| 16 | UKM Qatar | قطر | info@ukm.edu.qa | EN/Full | PASS (جامعة) |
| 17 | Pak Shama School | قطر | info-primary@pssmb.com | EN/NoPhD | PASS |
| 18 | المدرسة المعمدانية | الأردن | info@baptist.edu.jo | AR/NoPhD | PASS |
| 19 | King's Academy | الأردن | info@kingsacademy.edu.jo | EN/NoPhD | PASS |
| 20 | أكاديمية ساندس الوطنية | الأردن | hr-office@sandsacademy.edu.jo | AR/NoPhD | PASS (بعد توحيد الإيميل) |
| 21 | أكاديمية التحالف الأردنية | الأردن | info@aaj.edu.jo | AR/NoPhD | PASS |
| 22 | المدارس العربية النموذجية | الأردن | info@ams.edu.jo | AR/NoPhD | PASS |
| 23 | أكاديمية بناة الغد | الأردن | info@baa.edu.jo | AR/NoPhD | PASS |
| 24 | كلية دي لا سال | الأردن | info@lasallejordan.org | AR/NoPhD | PASS |
| 25 | New English School | الأردن | hr@nes.edu.jo | EN/NoPhD | PASS |
| 26 | جمعية الثقافة والتعليم الأرثوذكسية | الأردن | info@oes.org.jo | AR/NoPhD | PASS |
| 27 | روضة المعارف | الأردن | info@rams.edu.jo | AR/NoPhD | PASS |
| 28 | كلية تراسنطة | الأردن | info@terrasanta.edu.jo | AR/NoPhD | PASS |
| 30 | أكاديمية برنامج نيل | الأردن | info@nellprogram.com | AR/NoPhD | PASS (مركز تدريب) |
| 31 | Success International Schools | السعودية | admin@sisksa.com | EN/NoPhD | PASS (بعد توحيد الإيميل؛ warn) |
| 34 | Learning Tree International School | السعودية | info@learningtree.edu.sa | EN/NoPhD | PASS |
| 35 | Madinat Al-Oloum International School | السعودية | info@mois.edu.sa | EN/NoPhD | PASS |
| 36 | Al Sahafa International School | السعودية | info@alsahafaschool.edu.sa | EN/NoPhD | PASS |
| 37 | International Philippine School Jeddah | السعودية | info@ipsjksa.com | EN/NoPhD | PASS (ملاحظة) |
| 39 | Al-Majd International School | السعودية | careers@misd.edu.sa | EN/NoPhD | PASS |
| 40 | Al Moattasem International School | السعودية | info@almoattasemschool.com | EN/NoPhD | PASS |
| 41 | Al-Omam International School | السعودية | info@alomam.edu.sa | EN/NoPhD | PASS |
| 44 | PACE International School | الإمارات | info@pacesharjah.com | EN/NoPhD | PASS (وظيفة معلنة، أولوية) |
| 45 | Mirdif American School | الإمارات | info@mirdifamericanschool.ae | EN/NoPhD | PASS |
| 46 | International Academic School Dubai | الإمارات | info@ias-dubai.ae | EN/NoPhD | PASS (warn: MX) |
| 47 | PACE British School | الإمارات | careers@pacebritish.com | EN/NoPhD | PASS |
| 48 | Indian Excellent Private School | الإمارات | info@iessharjah.com | EN/NoPhD | PASS |
| 49 | Alitqan American School | الإمارات | info@alitqanamericanschool.com | EN/NoPhD | PASS |
| 50 | Emirates American School | الإمارات | info@easuae.com | EN/NoPhD | PASS |
| 51 | Taryam American Private School | الإمارات | info@tapschool.ae | EN/NoPhD | PASS |
| 52 | Cloud British Private School | الإمارات | info@cloudbritishschool.com | EN/NoPhD | PASS |
| 53 | Fairgreen International School | الإمارات | info@fairgreen.ae | EN/NoPhD | PASS |
| 54 | Frontline International School | الإمارات | info@frontlineschool.ae | EN/NoPhD | PASS |
| 55 | Australian International School Dubai | الإمارات | info@aisdubai.ae | EN/NoPhD | PASS |
| 56 | The English School | الكويت | admin@tes.edu.kw | EN/NoPhD | PASS (بعد إصلاح) |
| 57 | أكاديمية الحضارات العالمية | الكويت | admin@uca.edu.kw | AR/NoPhD | PASS |
| 59 | Gulf English School | الكويت | info@ges.edu.kw | EN/NoPhD | **FAIL: مكرر ← حُذفت** |
| 60 | مدرسة الدانة يونيفرسال | الكويت | jobs@aldanahbsk.net | AR/NoPhD | PASS |
| 61 | New English School | الكويت | admin@neskt.org | EN/NoPhD | PASS (بعد إصلاح) |
| 62 | مدرسة الرسالة ثنائية اللغة | الكويت | info@resalaschool.com | AR/NoPhD | PASS |
| 63 | مدرسة النور ثنائية اللغة | الكويت | info@alnoorkuwait.com | AR/NoPhD | PASS |
| 64 | أكاديمية الكويت ثنائية اللغة | الكويت | info@kabs.academy | AR/NoPhD | PASS (warn) |
| 67 | مجموعة FSHN الصحية | الكويت | info@fshnkuwait.org | AR/NoPhD | PASS (ملاحظة) |
| 68 | جامعة مسقط | عُمان | info@muscatuniversity.edu.om | AR/Full | **FAIL: غير ذات صلة، استُبعدت 20/12 ← حُذفت** |
| 69 | كلية البريمي الجامعية | عُمان | info@buc.edu.om | AR/Full | PASS (ملاحظة) |
| 70 | كلية بيان | عُمان | info@bayancollege.edu.om | AR/Full | PASS |

التوزيع بعد الحذف (59): قطر 17، الأردن 12، الإمارات 12، السعودية 8، الكويت 8، عُمان 2. لا رسائل للبحرين في هذا التشغيل. الحد اليومي اليوم 50 (الدرجة 2 منذ 22/12)، والعدد مناسب لـ cap + احتياط.
