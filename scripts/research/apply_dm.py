"""Apply decision-maker / mobile research results to a country targets file.
usage: python3 scripts/research/apply_dm.py <Country> <in.json> <out.json>
  in.json  = the list given to the researcher ([{row, name, ...}], row = value of column '#')
  out.json = researcher output: [{row, name, mobile, whatsapp_confirmed, mobile_source, email_new, email_source,
             decision_maker:{name,title,contact,source}, notes}]
Rules: fills WhatsApp (col 5) only if empty, email (col 6) only if empty (else adds it to notes),
decision-maker name/title/contact + source go to notes (col 15), notes starting 'NOT RELEVANT' -> column 14
'مستبعد – غير ذي صلة' (only if column 14 is empty). Never overwrites existing values."""
import json, sys, datetime, openpyxl

country, fin, fout = sys.argv[1:4]
names = {x["row"]: x["name"] for x in json.load(open(fin))}
res = json.load(open(fout))
p = f"output/targets/Targets_{country}.xlsx"
wb = openpyxl.load_workbook(p); ws = wb.worksheets[0]
byname = {}
for r in range(2, ws.max_row + 1):
    byname.setdefault(ws.cell(r, 2).value, r)
day = datetime.date.today().strftime("%d/%m")
c = dict(mobiles=0, emails=0, decision_makers=0, excluded=0, missing=0)
for x in res:
    r = byname.get(names.get(x.get("row")) or x.get("name"))
    if not r: c["missing"] += 1; continue
    note = x.get("notes") or ""
    if note.startswith("NOT RELEVANT"):
        if not ws.cell(r, 14).value:
            ws.cell(r, 14).value = f"مستبعد – غير ذي صلة (فحص {day})"; c["excluded"] += 1
        continue
    add = []
    if x.get("mobile") and not ws.cell(r, 5).value:
        ws.cell(r, 5).value = x["mobile"]; c["mobiles"] += 1
        kind = "مؤكد – رابط واتساب في الموقع" if x.get("whatsapp_confirmed") else "جوال – غالباً واتساب"
        ws.cell(r, 17).value = f"{kind} ({x.get('mobile_source') or ''})"
    e = x.get("email_new")
    if e:
        if not ws.cell(r, 6).value: ws.cell(r, 6).value = e; c["emails"] += 1
        elif e not in str(ws.cell(r, 6).value):
            add.append(f"إيميل رسمي إضافي: {e} ({x.get('email_source') or ''})"); c["emails"] += 1
    k = x.get("decision_maker") or {}
    if k.get("name"):
        add.append(f"صاحب القرار: {k['name']} – {k.get('title') or ''}"
                   + (f" – {k['contact']}" if k.get("contact") else "") + f" (المصدر: {k.get('source') or ''})")
        c["decision_makers"] += 1
    if "DUPLICATE" in note: add.append("مكرر مع صف آخر لنفس الجهة")
    if add:
        old = ws.cell(r, 15).value or ""
        ws.cell(r, 15).value = (old + " | " if old else "") + " | ".join(add)
wb.save(p)
print(country, c)
