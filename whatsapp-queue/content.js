// بيشتغل جوا web.whatsapp.com: بياخد الرسالة من الطابور، بيستنى المحادثة تفتح، وبيكبس إرسال.
(() => {
  if (window.top !== window) return;

  const sleep = (ms) => new Promise(r => setTimeout(r, ms));
  const rand = (a, b) => a + Math.random() * (b - a);
  const $ = (sel, root = document) => root.querySelector(sel);

  function composeBox() {
    return $('#main footer [contenteditable="true"]') ||
      $('footer [contenteditable="true"][role="textbox"]') ||
      $('[contenteditable="true"][data-tab="10"]');
  }

  function sendButton() {
    const scope = $('#main footer') || $('#main') || document;
    const el = $('button[aria-label="Send"], button[aria-label="إرسال"], [data-testid="send"], [data-testid="compose-btn-send"], span[data-icon="send"], span[data-icon="wds-ic-send-filled"]', scope);
    return el ? (el.closest('button, [role="button"]') || el) : null;
  }

  function invalidDialog() {
    const dialogs = document.querySelectorAll('[role="dialog"], [data-animate-modal-popup="true"]');
    for (const d of dialogs) {
      if (/invalid|isn.t on WhatsApp|not on WhatsApp|غير صالح|ليس على واتساب|غير مسجل/i.test(d.innerText || '')) return d;
    }
    return null;
  }

  function isQrScreen() {
    return !!($('canvas[aria-label*="QR" i]') || $('canvas[aria-label*="Scan" i]') || $('div[data-ref] canvas') || $('[data-testid="qrcode"]'));
  }

  function pressEnter(el) {
    el.focus();
    for (const type of ['keydown', 'keypress', 'keyup']) {
      el.dispatchEvent(new KeyboardEvent(type, { key: 'Enter', code: 'Enter', keyCode: 13, which: 13, bubbles: true, cancelable: true }));
    }
  }

  async function waitPendingClear() {
    const t = Date.now();
    while (Date.now() - t < 20000) {
      if (!$('#main span[data-icon="msg-time"]')) return;
      await sleep(500);
    }
  }

  async function send() {
    const deadline = Date.now() + 90000;
    let qrSince = null;
    while (Date.now() < deadline) {
      const dlg = invalidDialog();
      if (dlg) {
        const btn = dlg.querySelector('button');
        if (btn) btn.click();
        return { ok: false, code: 'invalid', error: 'الرقم مش على واتساب أو غير صحيح' };
      }
      if (isQrScreen()) {
        qrSince = qrSince || Date.now();
        if (Date.now() - qrSince > 20000) return { ok: false, code: 'not_logged_in' };
      } else qrSince = null;

      const box = composeBox();
      if (box && box.textContent.trim().length > 0) {
        await sleep(rand(1000, 2500)); // شوية تأخير زي الإنسان
        const btn = sendButton();
        if (btn) btn.click(); else pressEnter(box);
        const t = Date.now();
        while (Date.now() - t < 15000) {
          await sleep(500);
          const b = composeBox();
          if (!b || b.textContent.trim() === '') {
            await waitPendingClear();
            await sleep(1500);
            return { ok: true };
          }
        }
        return { ok: false, code: 'not_sent', error: 'الرسالة انكتبت بس ما قدرت أكبس إرسال' };
      }
      await sleep(500);
    }
    return { ok: false, code: 'timeout', error: 'المحادثة ما فتحت بالوقت' };
  }

  async function main() {
    let job;
    try { job = await chrome.runtime.sendMessage({ type: 'ready' }); } catch (e) { return; }
    if (!job || !job.id) return;
    let result;
    try { result = await send(); } catch (e) { result = { ok: false, code: 'error', error: String(e) }; }
    try { await chrome.runtime.sendMessage({ type: 'result', id: job.id, ...result }); } catch (e) { /* الخلفية رح تعالجها بالـ watchdog */ }
  }

  main();
})();
