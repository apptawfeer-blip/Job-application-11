// طابور واتساب: الخلفية. كل تعديل على الطابور بيمر من هون وبالترتيب (lock)
// عشان ما يصير تضارب بين صفحة التحكم وعملية الإرسال.

const DEFAULTS = {
  minDelay: 45,   // أقل فاصل بين رسالتين (ثواني)
  maxDelay: 90,   // أكبر فاصل (ثواني)
  perHour: 30,    // حد أقصى بالساعة
  perDay: 150,    // حد أقصى باليوم
  countryCode: '' // رمز الدولة للأرقام اللي بتبلش بصفر
};
const WATCHDOG_MIN = 4;   // إذا الرسالة علقت أكتر من هيك بنعتبرها فشلت
const MIN_ALARM_MS = 30000; // كروم ما بيقبل منبه أقل من 30 ثانية

let chain = Promise.resolve();
function locked(fn) {
  const p = chain.then(fn, fn);
  chain = p.catch(() => {});
  return p;
}

async function load() {
  const s = await chrome.storage.local.get(['queue', 'settings', 'running', 'current', 'waTabId', 'info', 'nextAt']);
  return {
    queue: s.queue || [],
    settings: { ...DEFAULTS, ...(s.settings || {}) },
    running: !!s.running,
    current: s.current || null,
    waTabId: s.waTabId ?? null,
    info: s.info || '',
    nextAt: s.nextAt || null
  };
}
const save = (patch) => chrome.storage.local.set(patch);

function buildUrl(job) {
  return 'https://web.whatsapp.com/send?phone=' + encodeURIComponent(job.phone) +
    '&text=' + encodeURIComponent(job.text) + '&type=phone_number&app_absent=0';
}

function schedule(ms, info) {
  const when = Date.now() + Math.max(ms, MIN_ALARM_MS);
  chrome.alarms.create('next', { when });
  return save({ nextAt: when, info: info || '' });
}

function randomDelay(settings) {
  const a = Math.max(30, Number(settings.minDelay) || 30);
  const b = Math.max(a, Number(settings.maxDelay) || a);
  return (a + Math.random() * (b - a)) * 1000;
}

async function ensureTab(st) {
  if (st.waTabId != null) {
    try {
      const t = await chrome.tabs.get(st.waTabId);
      if (t && t.url && t.url.startsWith('https://web.whatsapp.com')) return t.id;
    } catch (e) { /* التاب انسكر */ }
  }
  const tabs = await chrome.tabs.query({ url: 'https://web.whatsapp.com/*' });
  let tab = tabs[0];
  if (!tab) tab = await chrome.tabs.create({ url: 'https://web.whatsapp.com/', pinned: true, active: false });
  await save({ waTabId: tab.id });
  return tab.id;
}

function processNext() {
  return locked(async () => {
    const st = await load();
    if (!st.running || st.current) return;
    const now = Date.now();
    const s = st.settings;
    const sent = st.queue.filter(i => i.status === 'sent' && i.sentAt);
    const hour = sent.filter(i => now - i.sentAt < 3600e3);
    const day = sent.filter(i => now - i.sentAt < 86400e3);
    if (hour.length >= s.perHour) {
      const wait = Math.min(...hour.map(i => i.sentAt)) + 3600e3 - now + 5000;
      return schedule(wait, 'وصلت حد الساعة (' + s.perHour + ')، رح أكمل لحالي بعد شوي');
    }
    if (day.length >= s.perDay) {
      const wait = Math.min(...day.map(i => i.sentAt)) + 86400e3 - now + 5000;
      return schedule(wait, 'وصلت حد اليوم (' + s.perDay + ')، رح أكمل لحالي بعدين');
    }
    const job = st.queue.find(i => i.status === 'pending');
    if (!job) {
      await chrome.alarms.clear('next');
      return save({ running: false, nextAt: null, info: 'خلص الطابور ✔' });
    }
    let tabId;
    try { tabId = await ensureTab(st); }
    catch (e) { return save({ running: false, info: 'ما قدرت أفتح واتساب ويب: ' + e.message }); }

    job.status = 'sending';
    job.attempts = (job.attempts || 0) + 1;
    job.error = '';
    await save({
      queue: st.queue,
      current: { id: job.id, tabId, dispatched: false, startedAt: now },
      nextAt: null,
      info: 'عم بعت لـ ' + job.phone
    });
    chrome.alarms.create('watchdog', { delayInMinutes: WATCHDOG_MIN });
    await chrome.tabs.update(tabId, { url: buildUrl(job) });
  });
}

function finish(id, result) {
  return locked(async () => {
    const st = await load();
    if (!st.current || st.current.id !== id) return;
    const item = st.queue.find(i => i.id === id);
    let running = st.running;
    let info = '';
    if (item) {
      if (result.ok) {
        item.status = 'sent';
        item.sentAt = Date.now();
        item.error = '';
      } else if (result.code === 'not_logged_in') {
        item.status = 'pending';
        running = false;
        info = 'واتساب ويب مش مسجل دخول. امسح الـ QR من موبايلك وبعدين اكبس "ابدأ".';
      } else {
        item.status = 'failed';
        item.error = result.error || result.code || 'خطأ';
      }
    }
    await chrome.alarms.clear('watchdog');
    await save({ queue: st.queue, current: null, running, info });
    if (running) await schedule(randomDelay(st.settings), 'الرسالة الجاية بعد فاصل عشوائي');
  });
}

chrome.runtime.onMessage.addListener((msg, sender, sendResponse) => {
  (async () => {
    switch (msg.type) {
      case 'ready': { // سكربت واتساب جاهز وبيسأل إذا في رسالة إله
        const job = await locked(async () => {
          const st = await load();
          if (!st.current || st.current.dispatched || !sender.tab || sender.tab.id !== st.current.tabId) return null;
          const item = st.queue.find(i => i.id === st.current.id);
          if (!item) return null;
          st.current.dispatched = true;
          await save({ current: st.current });
          return { id: item.id, phone: item.phone, text: item.text };
        });
        return job;
      }
      case 'result':
        await finish(msg.id, msg);
        return true;
      case 'add':
        return locked(async () => {
          const st = await load();
          st.queue.push(...msg.items.map(it => ({
            id: crypto.randomUUID(), phone: it.phone, text: it.text,
            status: 'pending', attempts: 0, addedAt: Date.now()
          })));
          await save({ queue: st.queue });
          return st.queue.length;
        });
      case 'remove':
        return locked(async () => {
          const st = await load();
          if (st.current && st.current.id === msg.id) return false;
          await save({ queue: st.queue.filter(i => i.id !== msg.id) });
          return true;
        });
      case 'retry':
        return locked(async () => {
          const st = await load();
          st.queue.forEach(i => { if ((msg.id ? i.id === msg.id : true) && i.status === 'failed') { i.status = 'pending'; i.error = ''; } });
          await save({ queue: st.queue });
          return true;
        });
      case 'clear':
        return locked(async () => {
          const st = await load();
          const busy = st.current ? st.current.id : null;
          const keep = st.queue.filter(i => i.id === busy || (msg.which === 'sent' ? i.status !== 'sent' : false));
          await save({ queue: keep });
          return true;
        });
      case 'settings':
        return locked(async () => {
          const st = await load();
          await save({ settings: { ...st.settings, ...msg.settings } });
          return true;
        });
      case 'start':
        await locked(() => save({ running: true, info: 'بلّشنا…' }));
        await processNext();
        return true;
      case 'pause':
        await locked(async () => {
          await chrome.alarms.clear('next');
          await save({ running: false, nextAt: null, info: 'موقّف' });
        });
        return true;
      case 'sendNow': // تخطي الانتظار
        await chrome.alarms.clear('next');
        await processNext();
        return true;
    }
  })().then(sendResponse, (e) => sendResponse({ error: String(e) }));
  return true;
});

chrome.alarms.onAlarm.addListener((a) => {
  if (a.name === 'next') processNext();
  if (a.name === 'watchdog') {
    load().then(st => { if (st.current) finish(st.current.id, { ok: false, code: 'timeout', error: 'علقت، ما وصلني تأكيد الإرسال' }); });
  }
});

// لو كروم انسكر وهو بنص رسالة، رجعها للطابور
chrome.runtime.onStartup.addListener(() => locked(async () => {
  const st = await load();
  if (st.current) {
    const it = st.queue.find(i => i.id === st.current.id);
    if (it && it.status === 'sending') it.status = 'pending';
    await save({ queue: st.queue, current: null });
  }
  if (st.running) await schedule(MIN_ALARM_MS, 'رجعنا نكمل بعد إعادة تشغيل كروم');
}));

chrome.action.onClicked.addListener(() => {
  chrome.tabs.create({ url: chrome.runtime.getURL('dashboard.html') });
});
