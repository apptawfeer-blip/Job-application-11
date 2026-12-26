# مراجعة مستقلة – تشغيل 2026-12-23_0752_email

المراجع: مساعد مستقل لم يشارك في الاختيار أو البحث أو الكتابة.
المصادر: CLAUDE.md، SKILL.md (المراجع المستقل + أسلوب عامر)، docs/style_edits_log.md، scripts/cv_content.py، selection.json (45 جهة)، research.json (45 إدخالاً، 9 منها drop من الباحث)، texts.json (36 رسالة)، الدفتر output/pipeline_ledger.json (1032 سطراً)، نسخة طابور المكتب output/runs/_sync/desk/queue (110 مستندات)، ملفات output/desk/export، ونصوص التشغيلات السابقة output/runs/*_email، والتشغيل الموازي 2026-12-23_0744_email.

**النتيجة العامة: PASS (36 رسالة، لا حذف، 2 إصلاحان صغيران).**

## البنود

| البند | النتيجة |
|---|---|
| 1. التكرار | PASS. شغّلت `log_tool.py check` على الـ36 بالإيميل المستخدم فعلاً (better_email إن وُجد) وباسم الجهة: لا تطابق بالإيميل. التطابقات التقريبية بالاسم لجهات مختلفة: 3 السباقون (alsabaqoon.com) ≠ UCA الأردن (reg@uca.edu.jo)؛ 31 بني ياس (adbips.com) و38 SIPS ≠ National Private School عُمان (npschool.net)؛ 45 ليوا للبنات (lisg.ae) ≠ ليوا الدولية العين (liwaschool.com، 12/12) وليوا المشرف (lism.ae، تشغيل 0744 اليوم) – مدارس مختلفة من المجموعة نفسها بنطاقات مختلفة. قارنت كل إيميل ونطاق مع الدفتر وطابور المكتب وملفات التصدير ونصوص كل التشغيلات السابقة: لا تطابق. نطاقات فرعية لشبكات: 16 aisalwadi.sabis.net ≠ سابيس الجادة والرويس (0744) والشويفات؛ 33 IIS الشارقة و37 PACE Springfield (مجموعة PACE) ≠ PACE International وPACE British في الطابور وكريتيف البريطانية (0744). **بين التشغيلين 0744 و0752: لا نطاق مشترك.** الباحث استبعد بحق 25 الأمم العالمية جدة (موجودة في المكتب). |
| 2. الدكتوراه / نسخة السيرة | PASS. كل الجهات الـ36 مدارس، cv = NoPhD، ولا كلمة دكتوراه/PhD/doctoral في الموضوع أو النص أو body_ar. |
| 3. الإنجازات والوقائع | PASS. كل الإنجازات موجودة في cv_content.py (الدمج الكلي، خفض التحاق غرفة المصادر 10%، قوائم الطلبة وIEP، الاختبارات، تدريب المعلمين، الدراسة وتوصياتها، ورشة ADHD، المبتكرون، دورات عمّان الأهلية وورشة البتراء). 29 و34 و41 تقول بدقة "courses at Al-Ahliyya Amman University and a behavior modification workshop at the University of Petra" مطابق للسيرة. معلومة الجهة في كل رسالة مطابقة لـ fact/about في research.json ولها url. |
| 4. الإيميل وMX | PASS. فحصت MX لكل النطاقات الـ36 عبر dns.google (23/12): كلها تستقبل بريداً. النطاقات الميتة استبعدها الباحث (4، 5، 9، 13، 17، 27، 40). لا إيميل مجاني. أفضل إيميلات رسمية من الموقع: 29 cv@abaqalilm.com، 30 administrator@inspire.edu.sa، 37 info@pacespringfield.com، 43 hrisf2020@isf.sch.ae (صفحة الوظائف)، 38 HrBasma1107@sipsbr.onmicrosoft.com (منشور في صفحة الوظائف الرسمية، نطاق Microsoft 365 للمدرسة؛ info@sips.ae بديل منشور إن فضّل المستخدم نطاق المدرسة). إيميلات غير ظاهرة في موقع رسمي ومعلَّمة في warn: 7 الدرة الشريفة، 8 الفارس، 14 المجد (الموقع لا يعمل)، 19 الفارابي، 28 يسر (الموقع لا يعمل، **احتمال ارتداد أعلى**)، 39 سبرينغديل. 32: الإيميل الثاني admissions@gisaajman.com نطاقه خطأ ولم يُستخدم. |
| 5. اللغة | PASS. عربي للمدارس المحلية الأردنية الـ11. إنجليزي للمدارس الدولية في السعودية والإمارات (أمريكية، بريطانية، IB، هندية، أسترالية، سابيس، PACE). كل رسالة إنجليزية لها subject_ar وbody_ar أمينان. |
| 6. أسلوب عامر | PASS بعد الإصلاحات. كل الرسائل تبدأ بعد التحية بـ"أنا عامر عبد الجليل"/"I am Amer Abdeljalil"، بلا السعايدة داخل النص وبلا "من الأردن"؛ قطر "عملت في قطر"/"I also worked in Qatar" بلا مدة ولا سنة. معلومة وصفية واحدة. لا رغبات شخصية. 5 أسطر لكل رسالة. لا شرطات طويلة ولا علامات تعجب ولا كلمات سبام. |
| 7. الصلة / إيران | PASS. لا جهة إيرانية. الباحث استبعد 22 شركة المساند (توريد ومقاولات). كل الجهات المتبقية مدارس. |

## الإصلاحات

1. **23 Wisdom International School:** المعلومة كانت رسالة المدرسة ("states its mission as challenging and motivating each student to achieve his or her full potential")، وهي ترديد لشعار. استبدلتها بمعلومة وصفية من البحث نفسه (about، wisdom.sch.sa): "Wisdom International School is a private school in Al Sulaymania, Riyadh." مع body_ar المطابق ("مدرسة الحكمة العالمية مدرسة خاصة في حي السليمانية بالرياض.")، وحدّثت fact في research.json.
2. **41 VISS Khorfakkan:** "Dear Victoria International School of Sharjah, Khorfakkan Hiring Team," ← "Dear Hiring Team at Victoria International School of Sharjah, Khorfakkan,"، وفي body_ar: "...في الشارقة (فرع خورفكان) المحترمين،".

## المحذوف

- لا شيء من texts.json. (المستبعد قبل الكتابة 9 جهات، أسبابها في research.json.)

## ملاحظات للمستخدم (ليست FAIL)

- **فرصة عمل معلنة – أولوية: 2 المدارس العمرية (عمّان):** "معلم دعم وتمكين - دولي" (منشورة 18/03/2026: https://www.omareyah.edu.jo/ar/node/2472) و"تعليم مساند - عمان" (منشورة 04/04/2024، قديمة: https://www.omareyah.edu.jo/ar/node/1507)، بلا موعد نهائي، والتقديم الرسمي بنموذج إلكتروني في الموقع. يُنصح بالتقديم عبر النموذج إضافة للإيميل. الرسالة تذكر المسميين كما في الإعلان؛ يجب أن تُصدَّر بـ priority (vacancy مسجّل في research.json).
- **تذكير: وظيفة SPECIAL EDUCATOR في PACE International School (الشارقة) آخر موعد 31/12/2026 عبر بوابة PACE** (ذكرها الباحث في 33 و37).
- **لا رسالة لقطر في هذا التشغيل** (الأردن 11، السعودية 11، الإمارات 14). يُقترح "تقديم بحث قطر" إن نفدت جهات قطر الجاهزة.
- تقديم عبر نماذج/بوابات إضافة للإيميل: 1 المحمدية، 3 السباقون، 10 الحصاد، 12 الجزيرة (jobs.jss.edu.jo)، 16 بوابة SABIS، 20 ندى (Work at NIS)، 21 رضوى، 26 الفرسان، 30 إنسباير، 34 الكمال، 37 بوابة PACE.
- فرص أضعف: 45 ليوا للبنات (قد تفضّل معلمات، ووظيفة الدمج في المجموعة للمواطنين فقط)، المدارس الهندية 32، 33، 36، 39، 42، 43 (شواغرها الحالية بلا تربية خاصة).
- معلومات من أدلة لا من موقع الجهة: 7 و8 و14 (مدارسنا)، 19 و28 (إديوكيشن عربية).

## نتيجة كل رسالة

| id | الجهة | الدولة | الإيميل | اللغة/السيرة | النتيجة |
|---|---|---|---|---|---|
| 1 | مدارس وروضة المحمدية | الأردن | info@msk.edu.jo | AR/NoPhD | PASS |
| 2 | المدارس العمرية | الأردن | info@omareyah.edu.jo | AR/NoPhD | PASS (وظيفة معلنة – أولوية) |
| 3 | أكاديمية السباقون التعليمية | الأردن | info@alsabaqoon.com | AR/NoPhD | PASS |
| 6 | روضة ومدارس الراجح | الأردن | info@alrajih.edu.jo | AR/NoPhD | PASS |
| 7 | مدارس الدرة الشريفة | الأردن | info@durraschools.com | AR/NoPhD | PASS (warn) |
| 8 | مدارس الفارس | الأردن | info@alfarisschools.edu.jo | AR/NoPhD | PASS (warn) |
| 10 | مدارس الحصاد التربوي | الأردن | info@hts.edu.jo | AR/NoPhD | PASS |
| 11 | أكاديمية الحفاظ | الأردن | info@alhoffaz.com | AR/NoPhD | PASS |
| 12 | مدارس الجزيرة | الأردن | info@jss.edu.jo | AR/NoPhD | PASS |
| 14 | أكاديمية المجد | الأردن | info@mnajo.com | AR/NoPhD | PASS (warn: لا موقع يعمل) |
| 15 | مدارس التنوير | الأردن | info@tans.edu.jo | AR/NoPhD | PASS |
| 16 | Abdulaziz International School Al Wadi (SABIS) | السعودية | info@aisalwadi.sabis.net | EN/NoPhD | PASS |
| 18 | Al-Reeyada International School | السعودية | info@alreeyada-school.com | EN/NoPhD | PASS |
| 19 | Alfarabi International School | السعودية | admin@alfarabischool.com | EN/NoPhD | PASS (warn) |
| 20 | Nada International School | السعودية | info@nadaschool.edu.sa | EN/NoPhD | PASS |
| 21 | Radhwa International School | السعودية | info@radhwa.org | EN/NoPhD | PASS |
| 23 | Wisdom International School | السعودية | admin@wisdom.sch.sa | EN/NoPhD | PASS (بعد استبدال المعلومة) |
| 24 | Al-Etehaad International School | السعودية | info@etehaad.edu.sa | EN/NoPhD | PASS |
| 26 | Al Forsan International Schools | السعودية | info@fis.edu.sa | EN/NoPhD | PASS |
| 28 | Yusr International Schools | السعودية | info@yusr.edu.sa | EN/NoPhD | PASS (warn: خطر ارتداد أعلى) |
| 29 | Abaq Al Ilm International School | السعودية | cv@abaqalilm.com | EN/NoPhD | PASS |
| 30 | Inspire International Academy | السعودية | administrator@inspire.edu.sa | EN/NoPhD | PASS |
| 31 | Baniyas International Private School | الإمارات | info@adbips.com | EN/NoPhD | PASS |
| 32 | Global Indian School Ajman | الإمارات | info@gisajman.com | EN/NoPhD | PASS |
| 33 | India International School Sharjah | الإمارات | info@iiss.ae | EN/NoPhD | PASS |
| 34 | Al Kamal American Private International School | الإمارات | info@akaisramtha.com | EN/NoPhD | PASS |
| 35 | American Private School of Kalba | الإمارات | info@apskalba.com | EN/NoPhD | PASS |
| 36 | Grace Valley Indian School | الإمارات | info@gvisalain.com | EN/NoPhD | PASS |
| 37 | PACE Springfield International School | الإمارات | info@pacespringfield.com | EN/NoPhD | PASS |
| 38 | Sharjah International Private School | الإمارات | HrBasma1107@sipsbr.onmicrosoft.com | EN/NoPhD | PASS (إيميل الموارد البشرية المنشور) |
| 39 | Springdale Indian School | الإمارات | info@springdaleindianschool.com | EN/NoPhD | PASS (warn) |
| 41 | Victoria International School of Sharjah, Khorfakkan | الإمارات | info@visskhf.ae | EN/NoPhD | PASS (بعد إصلاح التحية) |
| 42 | Al Sabah Indian Private School | الإمارات | info@alsabahschool.com | EN/NoPhD | PASS |
| 43 | Indian School Fujairah | الإمارات | hrisf2020@isf.sch.ae | EN/NoPhD | PASS |
| 44 | Khalifah Al Hamzah American School | الإمارات | info@khas.sch.ae | EN/NoPhD | PASS |
| 45 | Liwa International School for Girls | الإمارات | info@lisg.ae | EN/NoPhD | PASS |
