# مراجعة مستقلة – تشغيل 2026-12-20_0751_email

المراجع: مساعد مستقل لم يشارك في الاختيار أو البحث أو الكتابة.
المصادر: CLAUDE.md، SKILL.md (المراجع المستقل + أسلوب عامر)، docs/style_edits_log.md، scripts/cv_content.py والشهادات، selection.json، research.json، texts.json (21 رسالة)، الدفتر output/pipeline_ledger.json، ونسخة طابور المكتب output/runs/_sync/desk/queue (861 مستنداً)، وتشغيل 2026-12-20_0744_email (لا تداخل بين التشغيلين).

**النتيجة العامة: PASS (21 رسالة، 0 محذوفة، 0 إصلاحات).**

## البنود

| البند | النتيجة |
|---|---|
| 1. التكرار | PASS. `log_tool.py check` على الـ21: لا تطابق حقيقي. التطابقات التقريبية جهات مختلفة: 4 مدارس أكسفورد عمّان (oxfordschools.edu.jo) ≠ The Oxford School دبي (oxford.sch.ae)؛ 15 Gulf English School الكويت (ges.edu.kw) ≠ The Gulf English School قطر (gulfenglishschool.com)؛ 10 Bright Minds جدة ≠ Bright Minds Kindergarten قطر؛ 31 Amman Baccalaureate School (abs.edu.jo) ≠ American Baccalaureate School الكويت (abs.edu.kw). 12 و13 (ند الشبا: nas.iscs.sch.ae وnas.ascs.sch.ae) فرعان مستقلان بإيميلين مختلفين عن فرعي مويلح ومليحة المرسل لهما في 06/12؛ مقبولان كمدرستين مختلفتين. لا نطاق مكرر في الدفتر أو طابور المكتب. |
| 2. المدارس والجامعة بلا دكتوراه | PASS. كل الـ21 مدارس أو جامعة: cv = NoPhD، ولا ذكر للدكتوراه في الموضوع أو النص أو body_ar. |
| 3. الإنجازات والوقائع | PASS. كل الإنجازات من cv_content.py والشهادات (الدمج الكلي، خفض 10%، قوائم الطلبة وIEP، الاختبارات، تدريب المعلمين، المبتكرون، ورشة ADHD، مساقات اليرموك، دورات عمّان الأهلية والبتراء). معلومة الجهة مطابقة لـ fact في research.json ولها url. تحققت من 33: موقع gis.sch.sa عنوانه "Al-Kon International School" وعنوانه شارع حائل بجدة. |
| 4. الإيميل وMX | PASS. إيميل واحد لكل رسالة مطابق لـ selection.json، وكل النطاقات لها MX (dns.google، 20/12). |
| 5. اللغة | PASS. عربي: مدارس كلية السعادة، أكسفورد، العصرية (الأردن، برامج وطنية)، جامعة ظفار. إنجليزي: المدارس الدولية (أمريكية، بريطانية، IB، باكستانية، كامبريدج). كل رسالة إنجليزية لها subject_ar وbody_ar أمينان. |
| 6. أسلوب عامر | PASS. البداية "أنا عامر عبد الجليل"/"I am Amer Abdeljalil" بعد التحية، بلا السعايدة في النص وبلا "من الأردن"، قطر بلا مدة ولا سنة، معلومة وصفية واحدة، لا مديح ولا رغبات، 5 أسطر لكل رسالة، لا شرطات طويلة ولا تعجب ولا سبام. |
| 7. الصلة / إيران | PASS. لا جهة إيرانية. كلها مدارس أو جامعة فيها قسم تربية. |

## ملاحظات للمستخدم (ليست FAIL)

- 20 جامعة ظفار: لا برنامج تربية خاصة فيها، والوظائف الأكاديمية المعلنة تشترط الدكتوراه. فرصة ضعيفة.
- 33 الكون: المعلومة عن الجهة قليلة (العنوان فقط) لأن الموقع لا يعرض غيرها.
- إيميلات غير ظاهرة في موقع الجهة لكنها على نطاقها مع MX: 2، 8، 9، 32. ومعلومات من أدلة (مدارسنا، Edarabia) لا من موقع الجهة: 1، 3، 7، 9، 10، 16، 31، 32، 35. موقع 1 (تقارب) و16 (أكاديمية باكستان) لا يعملان، لكن نطاق الإيميل يستقبل بريداً.

## نتيجة كل رسالة

| id | الجهة | الدولة | الإيميل | النتيجة |
|---|---|---|---|---|
| 1 | Taqaroob International School | الأردن | info@taqarob.com | PASS |
| 2 | Aqaba International School | الأردن | info@aqabais.edu.jo | PASS |
| 3 | مدارس كلية السعادة | الأردن | info@saadahschools.edu.jo | PASS |
| 4 | مدارس أكسفورد | الأردن | info@oxfordschools.edu.jo | PASS |
| 5 | المدارس العصرية | الأردن | info@asriyya.edu.jo | PASS |
| 6 | Durat Al Sharq International School | السعودية | info@duratalsharq.com | PASS |
| 7 | Future Generation International School | السعودية | admin@fgischool.com | PASS |
| 8 | Makers Learning School International | السعودية | admin@mls.com.sa | PASS |
| 9 | Al Wadi International School | السعودية | admin@alwadischool.com | PASS |
| 10 | Bright Minds International School | السعودية | info@brightmindsschool.com | PASS |
| 11 | Al Basma British School | الإمارات | jobs@albasmaschool.ae | PASS |
| 12 | ISCS Nad Al Sheba | الإمارات | info@nas.iscs.sch.ae | PASS |
| 13 | ASCS Nad Al Sheba | الإمارات | info@nas.ascs.sch.ae | PASS |
| 15 | Gulf English School | الكويت | info@ges.edu.kw | PASS |
| 16 | Pakistan Academy School | الكويت | info@pas-kw.com | PASS |
| 20 | جامعة ظفار | عُمان | info@du.edu.om | PASS (ملاحظة) |
| 31 | Amman Baccalaureate School | الأردن | info@abs.edu.jo | PASS |
| 32 | Advanced Generations International Schools | السعودية | info@ags.edu.sa | PASS |
| 33 | Al-Kon International School | السعودية | info@gis.sch.sa | PASS (ملاحظة) |
| 34 | Manthena American School | الإمارات | info@mas-sharjah.ae | PASS |
| 35 | Pakistan English School | الكويت | info@peskuwait.com | PASS |

التوزيع: الأردن 6، السعودية 7، الإمارات 4، الكويت 3، عُمان 1. لا رسائل لقطر ولا للبحرين في هذا التشغيل.
