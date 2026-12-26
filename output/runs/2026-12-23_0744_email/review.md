# مراجعة مستقلة – تشغيل 2026-12-23_0744_email

المراجع: مساعد مستقل لم يشارك في الاختيار أو البحث أو الكتابة.
المصادر: CLAUDE.md، SKILL.md (المراجع المستقل + أسلوب عامر)، docs/style_edits_log.md، scripts/cv_content.py، selection.json (60 جهة)، research.json (60 إدخالاً، 27 منها drop من الباحث)، texts.json (33 رسالة)، الدفتر output/pipeline_ledger.json (1032 سطراً)، نسخة طابور المكتب output/runs/_sync/desk/queue (110 مستندات)، ملفات output/desk/export، ونصوص التشغيلات السابقة output/runs/*_email، والتشغيل الموازي 2026-12-23_0752_email.

**النتيجة العامة: PASS (33 رسالة، لا حذف، 7 إصلاحات صغيرة).**

## البنود

| البند | النتيجة |
|---|---|
| 1. التكرار | PASS. شغّلت `log_tool.py check` على الـ33 بالإيميل المستخدم فعلاً (better_email إن وُجد) وباسم الجهة: لا تطابق بالإيميل. التطابقات التقريبية بالاسم لجهات مختلفة ونطاقات مختلفة: 25 IIS الجبيل (iisjubail.org) ≠ IIS الرياض (iisriyadh.com، 04/12)؛ 36 ليوا المشرف (lism.ae) ≠ ليوا الدولية العين (liwaschool.com، 12/12). قارنت كل إيميل ونطاق مع الدفتر وطابور المكتب وملفات التصدير ونصوص كل التشغيلات السابقة (1872 مفتاح إيميل/نطاق): لا تطابق. نطاقات فرعية لشبكات مدارس، والمدارس مختلفة: 38 sisaljada.sabis.net و39 sisruwais.sabis.net (وفي 0752: aisalwadi.sabis.net) ≠ مدارس الشويفات المرسل لها؛ 40 layyah.ascs.sch.ae ≠ مليحة (ascs.sch.ae) وند الشبا (nas.ascs.sch.ae)؛ 42 كريتيف البريطانية (cbsabudhabi.com، مجموعة PACE) ≠ PACE International وPACE British في الطابور. **بين التشغيلين 0744 و0752: لا نطاق مشترك.** الباحث استبعد بحق المكرر: 1 UCA، 17 (مكرر 2)، 31 سريلانكا جدة، 46 و53 و56 (موجودة في المكتب). |
| 2. الدكتوراه / نسخة السيرة | PASS. 31 رسالة لجهات غير جامعية (مدارس ومركز أستاذنا) cv = NoPhD، ولا كلمة دكتوراه/PhD/doctoral في الموضوع أو النص أو body_ar. الجامعتان 57 AUK و59 IUK صُحّحتا من الكاتب بحق من NoPhD إلى Full، و"PhD student" / "طالب دكتوراه" فيهما مسموح. |
| 3. الإنجازات والوقائع | PASS. كل الإنجازات موجودة في cv_content.py: الدمج الكلي لأول مرة في مدرسة حكومية، خفض التحاق غرفة المصادر 10% (2018–2022)، قوائم الطلبة وIEP، الاختبارات الرسمية وغير الرسمية، تدريب المعلمين على الإعاقات الخمس، الدراسة العلمية وتوصياتها لإدارة المدرسة، ورشة ADHD لأولياء الأمور في عمّان (ممتاز)، المبتكرون (تعديل السلوك وإعداد معلمي الظل)، دورات عمّان الأهلية والبتراء، مساقات اليرموك والإشراف الميداني، أبحاث Scopus، الخدمات التعليمية والعلاجية والبرامج الفردية في قطر. معلومة الجهة في كل رسالة مطابقة لـ fact/about في research.json ولها url. 16 العهد: "قدّمت دورات في تعديل السلوك والتعامل مع ذوي الهمم" مطابق لشهادات عمّان الأهلية. |
| 4. الإيميل وMX | PASS. فحصت MX لكل النطاقات الـ33 عبر dns.google (23/12): كلها تستقبل بريداً. النطاقات الميتة استبعدها الباحث قبل الكتابة (13، 15، 20، 21، 22، 23، 24، 27، 52، 55)، و12 (إيميل دليل مدارسنا). لا إيميل مجاني. أفضل إيميلات رسمية من الموقع: 9 recruitment@montessori.edu.jo، 10 hr@pns.edu.jo، 28 career@gis.edu.sa، 30 info@mariya.edu.sa، 33 info@randschools.edu.sa، 41 hr@cityamericanschool.ae، 42 reception@cbsabudhabi.com، 45 careers@saisabudhabi.com. إيميلات غير ظاهرة في موقع رسمي ومعلَّمة في warn: 11 AICSK، 14 أدريا (الموقع لا يفتح)، 16 العهد (النطاق القديم)، 18 الحكمة، 29 ماداك، 48 عجمان الأمريكية (خطر ارتداد بسيط). |
| 5. اللغة | PASS. عربي للمدارس المحلية الأردنية ومركز أستاذنا. إنجليزي للدولية: الأمريكية/البريطانية/IB/الهندية/سابيس/المدارس الدولية في السعودية والإمارات، والجامعتان في الكويت (AUK أمريكية النظام، IUK بالإنجليزية). 9 MMS حُوّلت من AR إلى EN بحق (مدرسة IB وصفحة توظيف بالإنجليزية). 35 بريق الأذهان كُتبت بالعربية والاختيار EN: الموقع كله عربي ولا منهج دولي محدد، مقبول مع warn. كل رسالة إنجليزية لها subject_ar وbody_ar أمينان بنفس الأسطر والمعنى. |
| 6. أسلوب عامر | PASS بعد الإصلاحات. كل الرسائل تبدأ بعد التحية بـ"أنا عامر عبد الجليل"/"I am Amer Abdeljalil"، بلا السعايدة داخل النص وبلا "من الأردن"؛ قطر دائماً "عملت في قطر"/"I also worked in Qatar" بلا مدة ولا سنة. معلومة وصفية واحدة بلا مديح ولا ربط بمشاعره. لا رغبات شخصية. 5 أسطر لكل رسالة (تحية، فقرة، نقطتان، سطر الوظيفة). لا علامات تعجب ولا كلمات سبام. الشرطات الطويلة الوحيدة كانت في body_ar (أُصلحت). |
| 7. الصلة / إيران | PASS. لا جهة إيرانية. الباحث استبعد غير ذي الصلة بحق: 3 Classolution، 4 Muhakat، 5 Hello World Kids، 6 KTS، 7 Stem Cells Arabia، 54 Harmony Academy (رقص وموسيقى)، 32 المدرسة الألمانية (تدريس بالألمانية)، 19 الباكستانية بالخبر (للجنسية الباكستانية فقط)، 58 بوكس هيل و60 جامعة مسقط (بلا برامج تربية). 57 AUK بلا قسم تربية، والرسالة موجهة بحق لمركز التعليم المستمر (فرصة ضعيفة، انظر الملاحظات). |

## الإصلاحات

1. **36، 38، 39، 40، 45، 51 (body_ar):** حذف الشرطة الطويلة من التحية العربية: "مدرسة ليوا الدولية – المشرف" ← "مدرسة ليوا الدولية في المشرف"، وكذلك "سابيس الدولية في الجادة"، "سابيس الدولية في الرويس"، "للعلوم الإبداعية في اللية"، "الشارقة الأمريكية الدولية في أبوظبي"، "ذا سيتي سكول الدولية في الشارقة".
2. **51 The City School International Sharjah:** "Dear The City School International Sharjah Hiring Team," ← "Dear Hiring Team at The City School International Sharjah," (نفس إصلاح 22/12 لـ The English School).

## المحذوف

- لا شيء من texts.json. (المستبعد قبل الكتابة 27 جهة، أسبابها في research.json: مكرر، نطاق ميت، غير ذي صلة.)

## ملاحظات للمستخدم (ليست FAIL)

- **لا رسالة لقطر في هذا التشغيل** (الإمارات 15، الأردن 8، السعودية 8، الكويت 2). إن نفدت جهات قطر الجاهزة يُقترح "تقديم بحث قطر".
- تقديم عبر بوابات/نماذج إضافة للإيميل: 9 MMS (تشترط 3 سنوات في برنامج IB وإنجليزية قريبة من اللغة الأم، فالفرصة أضعف)، 10 فيلادلفيا (نموذج طلب لـ hr@)، 11 AICSK (نموذج لا يضم التربية الخاصة)، 16 العهد، 26 IPS، 30 ماريا (hiring.mariya.edu.sa)، 33 رند، 38 و39 بوابة SABIS، 42 بوابة PACE، 47 ويلز (شروط مؤهل بريطاني وخبرة 4 سنوات لترخيص ADEK).
- **تذكير: وظيفة SPECIAL EDUCATOR في PACE International School (الشارقة) آخر موعد 31/12/2026 عبر بوابة PACE** (من مراجعة 22/12).
- فرص ضعيفة: 57 AUK (لا قسم تربية)، 59 IUK (قسم اضطرابات التواصل لا تربية خاصة)، المدارس الهندية 25، 37، 43، 50 (توظف غالباً من الجالية)، 36 (وظيفة الدمج في مجموعة ليوا للمواطنين فقط).
- معلومات من أدلة لا من موقع الجهة: 14 أدريا (مدارسنا)، 29 ماداك (إديوكيشن عربية).

## نتيجة كل رسالة

| id | الجهة | الدولة | الإيميل | اللغة/السيرة | النتيجة |
|---|---|---|---|---|---|
| 2 | مدرسة البيان | الأردن | info@albayanschool.edu.jo | AR/NoPhD | PASS |
| 8 | مركز أستاذنا لتنمية المهارات | الأردن | info@ostathna.com | AR/NoPhD | PASS |
| 9 | Modern Montessori School | الأردن | recruitment@montessori.edu.jo | EN/NoPhD | PASS |
| 10 | مدرسة فيلادلفيا الوطنية | الأردن | hr@pns.edu.jo | AR/NoPhD | PASS |
| 11 | مدارس الثقافة العربية الإسلامية AICSK | الأردن | info@aicsk.edu.jo | AR/NoPhD | PASS (warn) |
| 14 | مدرسة أدريا | الأردن | info@adria.edu.jo | AR/NoPhD | PASS (warn: الموقع لا يفتح) |
| 16 | مدارس العهد الدولية | الأردن | info@alahedschool.com | AR/NoPhD | PASS (warn) |
| 18 | مدارس الحكمة | الأردن | admin@hikmehschool.com | AR/NoPhD | PASS (warn) |
| 25 | International Indian School Jubail | السعودية | info@iisjubail.org | EN/NoPhD | PASS |
| 26 | International Programs School | السعودية | admin@ipsksa.com | EN/NoPhD | PASS |
| 28 | Gulf International School | السعودية | career@gis.edu.sa | EN/NoPhD | PASS |
| 29 | Madac International Schools | السعودية | info@madac.edu.sa | EN/NoPhD | PASS (warn) |
| 30 | Mariya International Schools | السعودية | info@mariya.edu.sa | EN/NoPhD | PASS |
| 33 | Rand Schools | السعودية | info@randschools.edu.sa | EN/NoPhD | PASS |
| 34 | Victory International Schools | السعودية | info@victoryschools.net | EN/NoPhD | PASS |
| 35 | مدرسة بريق الأذهان العالمية | السعودية | info@sparkminds.edu.sa | AR/NoPhD | PASS (لغة عربية مبررة) |
| 36 | Liwa International School Al Mushrif | الإمارات | info@lism.ae | EN/NoPhD | PASS (بعد إصلاح body_ar) |
| 37 | Private International English School (Bhavans) | الإمارات | info@bhavansabudhabi.com | EN/NoPhD | PASS |
| 38 | SABIS International School Aljada | الإمارات | info@sisaljada.sabis.net | EN/NoPhD | PASS (بعد إصلاح body_ar) |
| 39 | SABIS International School Ruwais | الإمارات | info@sisruwais.sabis.net | EN/NoPhD | PASS (بعد إصلاح body_ar) |
| 40 | ASCS Al Layyah | الإمارات | info@layyah.ascs.sch.ae | EN/NoPhD | PASS (بعد إصلاح body_ar) |
| 41 | City American School | الإمارات | hr@cityamericanschool.ae | EN/NoPhD | PASS |
| 42 | Creative British School | الإمارات | reception@cbsabudhabi.com | EN/NoPhD | PASS |
| 43 | Dunes International School | الإمارات | info@dunesinternationalschool.com | EN/NoPhD | PASS |
| 44 | SAMA American Private School | الإمارات | info@samaschool.ae | EN/NoPhD | PASS |
| 45 | SAIS Abu Dhabi | الإمارات | careers@saisabudhabi.com | EN/NoPhD | PASS (بعد إصلاح body_ar) |
| 47 | Wales International School | الإمارات | info@walesschool.com | EN/NoPhD | PASS |
| 48 | Ajman American Private School | الإمارات | info@ajmanamericanschool.com | EN/NoPhD | PASS (warn: غير منشور) |
| 49 | Al Rushed American Private School | الإمارات | info@alrushedsch.ae | EN/NoPhD | PASS |
| 50 | East Point Indian International School | الإمارات | info@eastpoint.ae | EN/NoPhD | PASS |
| 51 | The City School International Sharjah | الإمارات | info@thecityschoolsharjah.ae | EN/NoPhD | PASS (بعد إصلاح التحية وbody_ar) |
| 57 | American University of Kuwait | الكويت | info@auk.edu.kw | EN/Full | PASS (جامعة) |
| 59 | International University of Kuwait | الكويت | info@iuk.edu.kw | EN/Full | PASS (جامعة) |
