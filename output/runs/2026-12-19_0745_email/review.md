# مراجعة مستقلة – تشغيل 2026-12-19_0745_email

المراجع: مساعد مستقل لم يشارك في الاختيار أو البحث أو الكتابة.
المصادر: CLAUDE.md، SKILL.md (المراجع المستقل + أسلوب عامر)، scripts/cv_content.py، research.json، selection.json، texts.json، 45 ملف تصدير في output/desk/export، output/desk/assets.json، الدفتر، ونسخة طابور المكتب output/runs/_sync/desk/queue (816 مستنداً).

## النتيجة العامة لكل بند

| البند | النتيجة |
|---|---|
| 1. الإنجازات من السيرة فقط | PASS. كل الإنجازات موجودة في cv_content.py أو الشهادات (الدمج الكلي، خفض التحاق غرفة المصادر 10% بين 2018 و2022، قوائم الطلبة وIEP، الاختبارات الرسمية وغير الرسمية، تدريب المعلمين، المبتكرون، ورشة ADHD بتقييم ممتاز، MOBAK في مركز الأمل، دورات تعديل السلوك في عمّان الأهلية والبتراء). "خمس سنوات" في وزارة التربية مطابقة (04/2018 إلى 01/2025). أفعال مثل Managed/Led/أدرت/قدت صياغة مسموحة ولا تضيف وقائع. |
| 2. المدارس والحضانات بلا دكتوراه، والسيرة _S والاسم نظيف | PASS بعد إصلاحين (67 و77، تفاصيلهما تحت). كل الرسائل بنوع «مدرسة» (36) تستخدم الآن ملف _S.pdf، ولا ذكر للدكتوراه في الموضوع أو النص أو body_ar. send_name نظيف في الـ45 كلها (Amer_AlSaaideh_CV_Arabic.pdf أو Amer_AlSaaideh_CV_English.pdf) ومطابق للغة. |
| 3. اللغة | PASS. العربية للمراكز والجمعيات والمدارس المحلية (QFSW، علّم لأجل قطر، الرواد، قمم الحياة، الوطنية الخاصة، الفلاح، الهدى، مراكز الإمارات، جمعية رعاية الطفل والأمومة). الإنجليزية للمدارس الدولية (بريطانية، أمريكية، IB، هندية، باكستانية، سريلانكية، فلبينية، حضانات بريطانية في قطر)، وللجهات الدولية (EAA، NECC). كل رسالة إنجليزية لها subject_ar وbody_ar مطابقان للنص. ملاحظة: مدارس الكويت ثنائية اللغة (MABS، أجيال، الغانم، أسباير) مدارس خاصة بمنهج أمريكي، وكُتبت بالإنجليزية، وهذا مقبول. |
| 4. أسلوب عامر | PASS. كل الرسائل تبدأ بـ"أنا عامر عبد الجليل" / "I am Amer Abdeljalil" (بلا السعايدة وبلا "من الأردن" في النص). معلومة واحدة وصفية عن الجهة ولها مصدر في research.json. لا مجاملة ولا تخمين ولا رغبات شخصية. قطر بصيغة "عملت في قطر" / "I also worked in Qatar" بلا مدة ولا سنة. لا شرطات طويلة ولا كلمات سبام. الطول 5 أسطر غير فارغة لكل رسالة. |
| 5. الإيميل والجهة | PASS. كل إيميل على نطاق الجهة أو منشور في صفحتها الرسمية مع فحص MX (التفاصيل في warn). الإيميلات على نطاق يختلف عن الموقع منشورة في الموقع نفسه حسب البحث: NECC (info-adclinic@necc-consulting.org)، شريفة يتيم (reception@sycr.ae)، الهدى (Info@alhuda.edu.om، الموقع alhudasmart.org)، ماي سكول (info@myschool.edu.om، الموقع myschooloman.com)، أجيال (careers@ajialholding.com من صفحة الوظائف). لا جهة إيرانية. كل الجهات مدارس أو حضانات أو مراكز تربية خاصة وتأهيل أو جمعيات ذات صلة. |
| 6. التكرار | PASS. `log_tool.py check` على الـ45: لا تطابق حقيقي. ظهر تطابق تقريبي على كلمات عامة فقط (EAA ← UCA، National Private School ← مدارس أخرى فيها "International Private School"). الدفتر لا يحوي هذه النطاقات إلا في هذا التشغيل. مقارنة الأسماء والنطاقات مع طابور المكتب: لا تطابق (التشابهات Al Yasmina وAspire Indian وSri Lankan International وPhilippine International School-Qatar جهات أخرى). |
| 7. الحالة | PASS. 41 رسالة `ready` و4 `reserve` (34، 39، 44، 57). لا شيء `approved`. الأولوية `priority: true` لرسالتين لهما وظيفة معلنة: 33 (الحمراء) و63 (أوستن). |

## الإصلاحات التي أجريتها (في ملفات التصدير وtexts.json)

1. **67 – Al Karamah School for Special Needs (الإمارات):** مدرسة، فلا دكتوراه. حذفت "وطالب دكتوراه في التربية الخاصة" من body وbody_orig وtexts.json، وغيّرت cv إلى NoPhD، وcv_url إلى Amer_AlSaaideh_CV_Arabic_S.pdf (/_blob/f0792c8801f8e5b3784a5446a1421f9b)، وحدّثت warn.
2. **77 – Children & Mothers Welfare Society (البحرين):** نوعها في ملف الدولة «مدرسة» والرسالة تتقدم لمعهد الأمل (مدرسة تربية خاصة)، والسيرة المرفقة كانت الكاملة (فيها الدكتوراه). غيّرت cv إلى NoPhD وcv_url إلى Arabic_S. النص لم يتغير (لا ذكر للدكتوراه فيه أصلاً).
3. **58 – The Learning Caravan:** "Dear The Learning Caravan International School Hiring Team" ← "Dear Learning Caravan International School Hiring Team" (body وbody_orig وtexts.json).
4. **74 – The Sultan's School:** "Dear The Sultan's School Hiring Team" ← "Dear Sultan's School Hiring Team" (body وbody_orig وtexts.json).

ملاحظة للمنفّذ: سطرا الدفتر لـ67 و77 (pipeline_ledger.json) ما زالا يقولان cv = Full؛ لم أعدّل الدفتر.

## ملاحظات للمستخدم (ليست FAIL)

- 12 علّم لأجل قطر: البرنامج للمواطنين والمقيمين في قطر، والتقديم الأساسي عبر الموقع، فالفرصة ضعيفة.
- 14 EAA: عملها التعليم في الأزمات أكثر من التربية الخاصة.
- 33 الحمراء: وظيفة معلنة، والجنسية السعودية مفضلة، والتقديم الأساسي عبر Apply Now في الموقع.
- 63 أوستن: وظيفة معلنة (معلم تربية خاصة)، والرسالة بالعربية والمسمى كما في الإعلان.
- 58 TLC و74 مدرسة السلطان و71 أجيال: صفحات التوظيف تطلب مستندات إضافية (تصديق الشهادة، رسالة تغطية وصورة، الشهادات والرخصة).
- 79 المدرسة الفلبينية: وظائفها تشترط رخصة فلبينية (PRC)، فالفرصة ضعيفة.
- رسائل معلوماتها من أدلة لا من موقع الجهة (about_limited): 06، 07، 08، 31، 34، 38، 39، 44، 57، 67.
- التوزيع: قطر 6، الأردن 5، السعودية 8، الإمارات 8، الكويت 8، عُمان 6، البحرين 4. قطر أقل من النصف المستهدف.

## نتيجة كل رسالة

| doc | الجهة | النتيجة |
|---|---|---|
| 06 | Carousel Nursery (قطر) | PASS |
| 07 | Royal Kids Nursery (قطر) | PASS |
| 08 | Eldertree Nursery (قطر) | PASS |
| 09 | QFSW (قطر) | PASS (سيرة كاملة، جمعية) |
| 12 | Teach For Qatar | PASS (ملاحظة) |
| 14 | Education Above All | PASS (سيرة كاملة، منظمة) |
| 28 | أكاديمية الرواد الدولية (الأردن) | PASS |
| 30 | American Digital School (الأردن) | PASS |
| 31 | قمم الحياة العالمية (السعودية) | PASS |
| 32 | Thamer International (السعودية) | PASS |
| 33 | Al Hamraa International (السعودية) | PASS (أولوية) |
| 34 | Al Yasmin International (السعودية) | PASS (reserve) |
| 38 | قرية سند (الإمارات) | PASS |
| 39 | Jahra Pakistani School (الكويت) | PASS (reserve) |
| 40 | KIES (الكويت) | PASS |
| 41 | MABS (الكويت) | PASS |
| 42 | New Gulf Indian School (الكويت) | PASS |
| 43 | National Private School (عُمان) | PASS |
| 44 | Apple Green (عُمان) | PASS (reserve) |
| 45 | Sri Lankan School Muscat (عُمان) | PASS |
| 47 | Al Rawabi (البحرين) | PASS |
| 50 | Al Falah (البحرين) | PASS |
| 52 | British International Academy (الأردن) | PASS |
| 54 | Levant International (الأردن) | PASS |
| 55 | Marshall International (الأردن) | PASS |
| 56 | Jeddah International School (السعودية) | PASS |
| 57 | Coral International (السعودية) | PASS (reserve) |
| 58 | The Learning Caravan (السعودية) | PASS بعد الإصلاح |
| 59 | KKIS (السعودية) | PASS |
| 61 | Gifted Mind (الإمارات) | PASS |
| 63 | Austin Center (الإمارات) | PASS (أولوية) |
| 64 | Wings Rehabilitation (الإمارات) | PASS |
| 66 | NECC Abu Dhabi (الإمارات) | PASS |
| 67 | Al Karamah School (الإمارات) | PASS بعد الإصلاح (NoPhD) |
| 68 | Sharifa Yateem Center (الإمارات) | PASS |
| 69 | Puzzle Rehabilitation (الإمارات) | PASS |
| 70 | Gulf Indian School (الكويت) | PASS |
| 71 | Ajial Bilingual (الكويت) | PASS |
| 72 | AlGhanim Bilingual (الكويت) | PASS |
| 73 | Aspire Bilingual (الكويت) | PASS |
| 74 | The Sultan's School (عُمان) | PASS بعد الإصلاح |
| 75 | Al-Huda Private School (عُمان) | PASS |
| 76 | MySchool Oman | PASS |
| 77 | Children & Mothers Welfare Society (البحرين) | PASS بعد الإصلاح (NoPhD) |
| 79 | Philippine School Bahrain | PASS |

RESULT: PASS
