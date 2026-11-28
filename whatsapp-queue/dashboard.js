const $ = (id) => document.getElementById(id);
const send = (msg) => chrome.runtime.sendMessage(msg);
const DEFAULTS = { minDelay: 45, maxDelay: 90, perHour: 30, perDay: 150, countryCode: '' };
const STATUS = { pending: 'بالانتظار', sending: 'عم ينبعت…', sent: 'انبعتت ✔', failed: 'فشلت ✖' };

function toLatinDigits(s) {
  return s.replace(/[٠-٩]/g, d => '٠١٢٣٤٥٦٧٨٩'.indexOf(d)).replace(/[۰-۹]/g, d => '۰۱۲۳۴۵۶۷۸۹'.indexOf(d));
}

function normalizePhone(raw, cc) {
  let p = toLatinDigits(String(raw)).replace(/[^\d+]/g, '');
  if (p.startsWith('+')) p = p.slice(1);
  else if (p.startsWith('00')) p = p.slice(2);
  else if (p.startsWith('0') && cc) p = cc.replace(/\D/g, '') + p.replace(/^0+/, '');
  p = p.replace(/\D/g, '');
  return p.length >= 8 && p.length <= 15 ? p : null;
}

function splitLine(line) {
  return line.split(/[,،;\t]/).map(s => s.trim());
}

function parseNumbers(text) {
  const lines = text.split(/\r?\n/).map(l => l.trim()).filter(Boolean);
  if (!lines.length) return [];
  let headers = null;
  const first = splitLine(lines[0]);
  if (!/\d{6,}/.test(toLatinDigits(first[0])) && first.length > 1) {
    headers = first.map(h => h.toLowerCase());
    lines.shift();
  }
  return lines.map(line => {
    const cols = splitLine(line);
    const vars = {};
    if (headers) headers.forEach((h, i) => { if (i > 0) vars[h] = cols[i] || ''; });
    else vars.name = cols.slice(1).join(' ');
    return { raw: cols[0], vars };
  });
}

function fill(template, vars) {
  return template.replace(/\{\s*([^{}]+?)\s*\}/g, (m, k) => {
    const key = k.toLowerCase();
    return key in vars ? vars[key] : m;
  }).replace(/[ \t]+([،,.!؟?])/g, '$1');
}

async function addToQueue() {
  const template = $('template').value.trim();
  if (!template) return msg('addMsg', 'اكتب نص الرسالة أول.');
  const { queue = [], settings = {} } = await chrome.storage.local.get(['queue', 'settings']);
  const cc = (settings.countryCode || '').trim();
  const existing = new Set(queue.filter(i => i.status !== 'failed').map(i => i.phone));
  const items = [], bad = [];
  let dup = 0;
  for (const row of parseNumbers($('numbers').value)) {
    const phone = normalizePhone(row.raw, cc);
    if (!phone) { bad.push(row.raw); continue; }
    if ($('dedupe').checked && existing.has(phone)) { dup++; continue; }
    existing.add(phone);
    items.push({ phone, text: fill(template, row.vars) });
  }
  if (items.length) await send({ type: 'add', items });
  let m = 'انضاف ' + items.length + ' للطابور.';
  if (dup) m += ' تجاهلت ' + dup + ' مكرر.';
  if (bad.length) m += ' أرقام مش مفهومة: ' + bad.join('، ');
  msg('addMsg', m);
  if (items.length) $('numbers').value = '';
}

function msg(id, text) { $(id).textContent = text; }

function esc(s) { const d = document.createElement('div'); d.textContent = s; return d.innerHTML; }

let lastState = {};
async function render() {
  const st = await chrome.storage.local.get(['queue', 'running', 'info', 'nextAt', 'settings']);
  lastState = st;
  const q = st.queue || [];
  const now = Date.now();
  const count = (s) => q.filter(i => i.status === s).length;
  $('cPending').textContent = count('pending') + count('sending');
  $('cSent').textContent = count('sent');
  $('cFailed').textContent = count('failed');
  $('cHour').textContent = q.filter(i => i.sentAt && now - i.sentAt < 3600e3).length;
  $('cDay').textContent = q.filter(i => i.sentAt && now - i.sentAt < 86400e3).length;

  const pill = $('status');
  pill.textContent = st.running ? 'شغّال' : 'موقّف';
  pill.className = 'pill' + (st.running ? ' on' : '');
  renderInfo();

  $('empty').style.display = q.length ? 'none' : 'block';
  $('rows').innerHTML = q.map((i, n) => `
    <tr>
      <td>${n + 1}</td>
      <td class="num">+${esc(i.phone)}</td>
      <td class="msg">${esc(i.text.length > 160 ? i.text.slice(0, 160) + '…' : i.text)}</td>
      <td class="st-${i.status}">${STATUS[i.status] || i.status}${i.error ? `<span class="err">${esc(i.error)}</span>` : ''}${i.sentAt ? `<span class="muted" style="display:block;font-size:12px;margin:0">${new Date(i.sentAt).toLocaleTimeString('ar')}</span>` : ''}</td>
      <td>${i.status === 'failed' ? `<button class="small" data-retry="${i.id}">↻</button>` : ''}${i.status !== 'sending' ? `<button class="small danger" data-del="${i.id}">حذف</button>` : ''}</td>
    </tr>`).join('');
}

function renderInfo() {
  const st = lastState;
  let t = st.info || '';
  if (st.running && st.nextAt) {
    const sec = Math.max(0, Math.round((st.nextAt - Date.now()) / 1000));
    const mm = Math.floor(sec / 60), ss = sec % 60;
    t += (t ? ' — ' : '') + 'الرسالة الجاية بعد ' + (mm ? mm + ' د ' : '') + ss + ' ث';
  }
  $('info').textContent = t;
}

async function loadSettings() {
  const { settings = {} } = await chrome.storage.local.get('settings');
  const s = { ...DEFAULTS, ...settings };
  for (const k of Object.keys(DEFAULTS)) $(k).value = s[k];
}

async function saveSettings() {
  const s = {
    minDelay: Math.max(30, +$('minDelay').value || 30),
    maxDelay: Math.max(30, +$('maxDelay').value || 30),
    perHour: Math.max(1, +$('perHour').value || 1),
    perDay: Math.max(1, +$('perDay').value || 1),
    countryCode: $('countryCode').value.replace(/\D/g, '')
  };
  if (s.maxDelay < s.minDelay) s.maxDelay = s.minDelay;
  await send({ type: 'settings', settings: s });
  await loadSettings();
  msg('savedMsg', 'انحفظت ✔');
  setTimeout(() => msg('savedMsg', ''), 2000);
}

$('start').onclick = () => send({ type: 'start' });
$('pause').onclick = () => send({ type: 'pause' });
$('sendNow').onclick = () => send({ type: 'sendNow' });
$('add').onclick = addToQueue;
$('retryAll').onclick = () => send({ type: 'retry' });
$('clearSent').onclick = () => send({ type: 'clear', which: 'sent' });
$('clearAll').onclick = () => { if (confirm('أكيد بدك تمسح كل الطابور؟')) send({ type: 'clear', which: 'all' }); };
$('saveSettings').onclick = saveSettings;
$('rows').onclick = (e) => {
  const r = e.target.dataset.retry, d = e.target.dataset.del;
  if (r) send({ type: 'retry', id: r });
  if (d) send({ type: 'remove', id: d });
};

// احفظ النص المكتوب عشان ما يضيع لو سكرت الصفحة
try { $('template').value = localStorage.getItem('template') || ''; } catch (e) {}
$('template').oninput = () => { try { localStorage.setItem('template', $('template').value); } catch (e) {} };

chrome.storage.onChanged.addListener(render);
setInterval(renderInfo, 1000);
loadSettings();
render();
