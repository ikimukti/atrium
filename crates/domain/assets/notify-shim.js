// Injected into every service view. Collects web notifications into a queue that Rust drains
// via eval_with_callback; the page gets no Tauri IPC access.
(() => {
  if (window.__atrium) return;
  // Bounded until the next drain (every second): a page cannot pile up notifications.
  const MAX_QUEUED = 50;
  const q = [], live = new Map();
  // Filled in by the core per account (issue #15): notifications are only
  // granted on the service's own/app hosts, and never while muted. Any
  // other origin gets 'denied' and its notifications are dropped.
  const ALLOWED_HOSTS = __ATRIUM_NOTIFY_HOSTS__;
  const MUTED = __ATRIUM_NOTIFY_MUTED__;
  const allowedHere = () => !MUTED && ALLOWED_HOSTS.some((pattern) => {
    const host = location.hostname.toLowerCase();
    return pattern.startsWith('*.')
      ? host === pattern.slice(2) || host.endsWith(pattern.slice(1))
      : host === pattern;
  });
  let seq = 0;
  const push = (title, o, obj) => {
    if (!allowedHere()) return;
    const id = ++seq;
    if (obj) live.set(id, obj);
    if (q.length >= MAX_QUEUED) live.delete(q.shift().id);
    q.push({ id, title: String(title), body: (o && o.body) || '', tag: (o && o.tag) || null, ts: Date.now() });
  };
  class N extends EventTarget {
    constructor(title, o = {}) { super(); this.title = title; this.body = o.body || ''; this.tag = o.tag || ''; this.onclick = null; push(title, o, this); }
    close() {}
    static get permission() { return allowedHere() ? 'granted' : 'denied'; }
    static requestPermission(cb) { const p = allowedHere() ? 'granted' : 'denied'; if (cb) cb(p); return Promise.resolve(p); }
  }
  // Not writable/configurable: tauri-plugin-notification injects its own window.Notification into
  // every webview (calling IPC that service pages may not use). Whichever script runs later, ours wins.
  Object.defineProperty(window, 'Notification', { value: N, writable: false, configurable: false });
  const SWR = window.ServiceWorkerRegistration;
  if (SWR) SWR.prototype.showNotification = function (t, o) { push(t, o, null); return Promise.resolve(); };
  window.__atrium = {
    q, probe: null,
    drain() { return q.splice(0, q.length); },
    click(id) { const n = live.get(id); if (n) { window.focus(); if (n.onclick) n.onclick(new Event('click')); n.dispatchEvent(new Event('click')); } },
  };
  // Embedded WKWebViews silently drop clicks on <a target="_blank"> (no navigation, no new-window
  // request), while window.open() reaches the app's new-window handler. Re-route such clicks the
  // page did not handle itself; the app then applies its link policy (system browser / app window).
  document.addEventListener('click', (e) => {
    if (e.defaultPrevented || e.button !== 0) return;
    const a = e.target instanceof Element ? e.target.closest('a[href]') : null;
    if (!a || !/^https?:/i.test(a.href)) return;
    const newWindow = (a.target && a.target !== '_self' && a.target !== '_top' && a.target !== '_parent') || e.metaKey;
    if (!newWindow) return;
    e.preventDefault();
    window.open(a.href, '_blank', 'noopener');
  });
})();
