# أدوات البحث عن الجهات (Research tools)

تُشغَّل من مجلد مؤقت (scratchpad) وتُخرج JSON بصيغة `{"targets":[...], "unreachable":[...]}` ثم تُستورد بـ
`python3 scripts/targets_tool.py import --country <Country> --file <json>` (يمنع التكرار ويُثري الصفوف الموجودة).

| الأداة | المصدر | الدول |
|---|---|---|
| `mj_scrape.py out.json` | madaresonajo.com (مدارس، مراكز تربية خاصة، جامعات، تدريب) | الأردن |
| `ed_scrape.py <country-slug> out.json` | edarabia.com (مدارس، جامعات، تدريب، SEN) | كل الدول |
| `yello.py <host> <cats> out.json` ثم `y2imp.py in out` | أدلة الصفحات الصفراء: jordanyp.com, saudiayp.com, yello.ae, qataryello.com, kuwaityello.com, omanyp.com, bahrainyellow.com | كل الدول |
| `dh_scrape.py <last_page> outdir` | disability-hub.com Arab World Directory (يفك تشفير الإيميلات) | الخليج |
| `parse_sayidaty.py in.html out.json` | دليل سيدتي لمراكز ذوي الاحتياجات | السعودية |
| `build_import.py <country-slug> out.json in1.json ...` | يحوّل مخرجات madaresona/edarabia لصيغة الاستيراد | — |
| `enrich.py in.json out.json` | يزور موقع كل جهة وصفحة "اتصل بنا" لاستخراج الإيميل/الهاتف/واتساب | — |
| `txt.py file.html [marker] [len]` | عرض نص صفحة للفحص اليدوي | — |

لإثراء الصفوف الناقصة: `targets_tool.py export-missing --country X --file miss.json` ← `enrich.py miss.json enr.json` ← `import`.

مصادر استُخدمت أيضاً (يدوياً عبر البحث): QNL (قطر)، منصة حياة/تواصل (السعودية)، abadc.com.sa (دليل الاحتياجات الخاصة – عدة دول)، specialneedsuae.com، مواقع وأدلة متفرقة (موثقة في عمود "مصدر المعلومة").

## أرقام الجوال وأصحاب القرار (بطلب المستخدم 28/11)
الهدف: أرقام جوال/واتساب إضافية للمراكز والمدارس، واسم صاحب القرار (مالك/مؤسس/مدير/مدير مدرسة/رئيس قسم التربية الخاصة/HR) ومنصبه.
1. `wa_scan.py` على الصفوف بلا جوال (`export-web --only-no-mobile`) ← `apply-scan`.
2. مساعد بحث لكل دولة على الصفوف عالية الصلة بلا جوال (60 في الدفعة): موقع الجهة، Google Business، صفحاتها الرسمية، الأدلة الحكومية (قطر: دليل "يُسر" – وزارة التنمية الاجتماعية، وهو أفضل مصدر للجوال). الناتج `[{row,name,mobile,whatsapp_confirmed,mobile_source,email_new,decision_maker:{name,title,contact,source},notes}]`.
3. `python3 scripts/research/apply_dm.py <Country> in.json out.json`: الجوال في عمود 5 (إن كان فارغاً)، وصاحب القرار والمصدر في عمود الملاحظات 15، و`NOT RELEVANT` ← استبعاد في العمود 14. لا يستبدل أي قيمة موجودة.
- **حدود:** أرقام مهنية منشورة علناً فقط مع رابط المصدر. لا مواقع بيع بيانات، ولا أرقام شخصية من حسابات خاصة، ولا تخمين. لا تواصل مع أحد أثناء البحث.
- WebFetch يفشل في كثير من هذه المواقع؛ curl يعمل غالباً.

## الواتساب
| الأداة/الأمر | ماذا يفعل |
|---|---|
| `targets_tool.py whatsapp --country X` | يحوّل كل رقم إلى صيغة دولية، يصنّف الجوال كـ "غالباً واتساب" ويملأ عمود الواتساب وعمود "حالة الواتساب" |
| `targets_tool.py export-web --country X --file f.json [--only-no-mobile]` | يصدّر الصفوف التي لها موقع |
| `wa_scan.py <Country> in.json out.json` | يزور الموقع وصفحات اتصل بنا: روابط wa.me/api.whatsapp (مؤكد)، أرقام الجوال، روابط فيسبوك/إنستغرام/لينكدإن/X/تيك توك |
| `targets_tool.py apply-scan --country X --file out.json` | يطبق النتائج على الملف (لا يستبدل المؤكد) |

قيود: فيسبوك وإنستغرام يتطلبان تسجيل دخول (لا تُقرأ آلياً)، والبحث بالاسم في محركات البحث عائده ضعيف جداً – التفاصيل في `output/issues_log.xlsx`.
