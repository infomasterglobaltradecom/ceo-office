/* المكتب التنفيذي / Executive Office — app */
const CONFIG = {
  url: 'https://oyqnirmxqucwvorhiyme.supabase.co',
  key: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im95cW5pcm14cXVjd3ZvcmhpeW1lIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTc1MzY1NTMsImV4cCI6MjExMzExMjU1M30.4sxpXTSmOEXR8XY0sWmwvEh39rXqtibjrMF6f7nz63g',
};
const TZ = 'Asia/Riyadh';
const params = new URLSearchParams(location.search);
const DEMO = params.has('demo');
const VERSION = 20; // the same number as ?v= in index.html and V in sw.js

/* ------------------------------------------------------------------ language */
let LANG = (() => { try { return localStorage.getItem('lang') === 'en' ? 'en' : 'ar'; } catch (e) { return 'ar'; } })();
const isAr = () => LANG === 'ar';
const T = (ar, en) => (LANG === 'ar' ? ar : en);
function applyLang() {
  document.documentElement.lang = LANG;
  document.documentElement.dir = isAr() ? 'rtl' : 'ltr';
  document.title = T('المكتب التنفيذي', 'Executive Office');
}
applyLang();

/* ------------------------------------------------------------------ icons */
/* ------------------------------------------------------------------ icons */
const P = {
  open: '<path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/>',
  send: '<path d="M21 3L10 14M21 3l-7 18-4-7-7-4 18-7z"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
  list: '<path d="M9 6h11M9 12h11M9 18h11"/><path d="M4 6l1 1 2-2M4 12l1 1 2-2M4 18l1 1 2-2"/>',
  cal: '<rect x="3" y="4.5" width="18" height="16" rx="3"/><path d="M3 9.5h18M8 2.5v4M16 2.5v4"/>',
  stamp: '<path d="M9 13V9.5a3 3 0 1 1 6 0V13"/><path d="M4 17.5h16v2.5H4zM5 13h14l1 4.5H4z"/>',
  doc: '<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M9 13h6M9 17h4"/>',
  gear: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>',
  bell: '<path d="M6 8a6 6 0 1 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.9 1.9 0 0 0 3.4 0"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
  moon: '<path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z"/>',
  play: '<path d="M7 4.5v15l12-7.5z"/>',
  x: '<path d="M6 6l12 12M18 6L6 18"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  pin: '<path d="M12 21s7-6.2 7-12a7 7 0 1 0-14 0c0 5.8 7 12 7 12z"/><circle cx="12" cy="9" r="2.5"/>',
  link: '<path d="M10 14a4.5 4.5 0 0 0 6.4 0l3-3a4.5 4.5 0 0 0-6.4-6.4l-1 1"/><path d="M14 10a4.5 4.5 0 0 0-6.4 0l-3 3a4.5 4.5 0 0 0 6.4 6.4l1-1"/>',
  chevR: '<path d="M9 6l6 6-6 6"/>',
  chevL: '<path d="M15 6l-6 6 6 6"/>',
  search: '<circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/>',
  out: '<path d="M15 4h3a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-3M10 17l-5-5 5-5M5 12h11"/>',
  eye: '<path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
  eyeOff: '<path d="M3 3l18 18M10.6 5.1A10.7 10.7 0 0 1 12 5c6.4 0 10 7 10 7a17 17 0 0 1-3.2 4M6.6 6.6A17 17 0 0 0 2 12s3.6 7 10 7a10 10 0 0 0 5.4-1.6M9.9 9.9a3 3 0 0 0 4.2 4.2"/>',
  edit: '<path d="M4 20h4L19 9a2.8 2.8 0 0 0-4-4L4 16z"/><path d="M13.5 6.5l4 4"/>',
  trash: '<path d="M4 7h16M10 11v6M14 11v6M6 7l1 12a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2l1-12M9 7V4h6v3"/>',
  clip: '<path d="M20.5 11.5l-8.3 8.3a5.3 5.3 0 0 1-7.5-7.5l8.6-8.6a3.6 3.6 0 0 1 5.1 5.1l-8.5 8.5a1.8 1.8 0 0 1-2.6-2.6l7.8-7.8"/>',
  archive: '<rect x="3" y="4" width="18" height="5" rx="1"/><path d="M5 9v10a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V9M10 13h4"/>',
  restore: '<path d="M4 12a8 8 0 1 0 2.4-5.7M4 4v4h4"/>',
  download: '<path d="M12 4v11M7 10l5 5 5-5M5 20h14"/>',
  file: '<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5"/>',
  history: '<path d="M3.5 12a8.5 8.5 0 1 0 2.6-6.1L3.5 8.3M3.5 3.8v4.5H8"/><path d="M12 7.5V12l3 2"/>',
  alert: '<path d="M12 3l9.5 17h-19z"/><path d="M12 10v4M12 17.5v.5"/>',
  spark: '<path d="M12 3l2.2 6.3L20.5 12l-6.3 2.2L12 20.5l-2.2-6.3L3.5 12l6.3-2.7z"/>',
  users: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0M16 4.5a3.5 3.5 0 0 1 0 7M21.5 20a6.5 6.5 0 0 0-4-6"/>',
  phone: '<path d="M5 3h4l2 5-2.5 1.5a11 11 0 0 0 6 6L16 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 5a2 2 0 0 1 2-2"/>',
  plane: '<path d="M10.5 13.5L3 11l1.5-1.5 7.5.8L17 5a2 2 0 0 1 3 3l-5.3 5 .8 7.5L14 22l-2.5-7.5L8 18v3l-1.5 1-1-4-4-1L2.5 15h3z"/>',
  flag: '<path d="M5 21V4M5 4h11l-2 4 2 4H5"/>',
  heart: '<path d="M12 20s-8-4.6-8-10.5A4.5 4.5 0 0 1 12 7a4.5 4.5 0 0 1 8 2.5C20 15.4 12 20 12 20z"/>',
  calm: '<circle cx="12" cy="12" r="9"/><path d="M8.5 14.5a4.5 4.5 0 0 0 7 0M9 9.5h.01M15 9.5h.01"/>',
  bolt: '<path d="M13 2L4 14h7l-1 8 9-12h-7z"/>',
  block: '<circle cx="12" cy="12" r="9"/><path d="M5.6 5.6l12.8 12.8"/>',
  star: '<path d="M12 3l2.7 5.6 6.1.8-4.5 4.3 1.1 6.1L12 17l-5.4 2.8 1.1-6.1-4.5-4.3 6.1-.8z"/>',
  refresh: '<path d="M20 11a8 8 0 0 0-14.6-4.5M4 5v4h4M4 13a8 8 0 0 0 14.6 4.5M20 19v-4h-4"/>',
};
const ic = (n, cls = '') => `<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${P[n] || ''}</svg>`;

const brandMark = (cls = 'brand-mark') => `<svg class="${cls}" viewBox="0 0 48 48" aria-hidden="true"><rect x="1.5" y="1.5" width="45" height="45" rx="14" fill="#1C1814" stroke="url(#bmg)" stroke-opacity=".6"/><path d="M6 36 L16.5 21.5 L21.5 27.5 L28.5 15.5 L42 36 Z" fill="url(#bmg)" opacity=".16"/><path class="ridge-front" d="M6 36 L16.5 21.5 L21.5 27.5 L28.5 15.5 L42 36" fill="none" stroke="url(#bmg)" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/><circle cx="35.5" cy="12.5" r="3" fill="url(#bmg)"/></svg>`;
P.globe = '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/>';
P.volume = '<path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z"/><path d="M15.5 9a4 4 0 0 1 0 6M18 6.5a7.5 7.5 0 0 1 0 11"/>';
P.mute = '<path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z"/><path d="M16 9.5l5 5M21 9.5l-5 5"/>';

/* ------------------------------------------------------------------ utils */
class UserError extends Error {}
const $ = (s, r = document) => r.querySelector(s);
const esc = (v) => String(v ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const nowISO = () => new Date().toISOString();
const uid = () => (crypto.randomUUID ? crypto.randomUUID() : 'id-' + Math.random().toString(36).slice(2));

const LOC = () => (isAr() ? 'ar-SA-u-ca-gregory-nu-latn' : 'en-GB');
const LOC_TIME = () => (isAr() ? 'ar-SA-u-nu-latn' : 'en-US');
const dKey = (d = new Date()) => new Intl.DateTimeFormat('en-CA', { timeZone: TZ, year: 'numeric', month: '2-digit', day: '2-digit' }).format(d);
const todayKey = () => dKey();
const keyToDate = (k) => { const [y, m, d] = k.split('-').map(Number); return new Date(Date.UTC(y, m - 1, d, 12)); };
const addDays = (k, n) => { const t = keyToDate(k); t.setUTCDate(t.getUTCDate() + n); return t.toISOString().slice(0, 10); };
const diffDays = (a, b) => Math.round((keyToDate(a) - keyToDate(b)) / 864e5);
const riyadhHour = () => Number(new Intl.DateTimeFormat('en-GB', { timeZone: TZ, hour: '2-digit', hour12: false }).format(new Date()));
const fmtDay = (k, opts = { weekday: 'long', day: 'numeric', month: 'long' }) => new Intl.DateTimeFormat(LOC(), { ...opts, timeZone: 'UTC' }).format(keyToDate(k));
const fmtHijri = (d = new Date()) => new Intl.DateTimeFormat(isAr() ? 'ar-SA-u-ca-islamic-umalqura-nu-latn' : 'en-u-ca-islamic-umalqura', { day: 'numeric', month: 'long', year: 'numeric', timeZone: TZ }).format(d);
const fmtHijriMonth = (k) => new Intl.DateTimeFormat(isAr() ? 'ar-SA-u-ca-islamic-umalqura-nu-latn' : 'en-u-ca-islamic-umalqura', { month: 'long', year: 'numeric', timeZone: 'UTC' }).format(keyToDate(k));
const fmtTime = (iso) => new Intl.DateTimeFormat(LOC_TIME(), { hour: 'numeric', minute: '2-digit', timeZone: TZ }).format(new Date(iso));
const fmtClock = (t) => { if (!t) return ''; const [h, m] = t.split(':').map(Number); return new Intl.DateTimeFormat(LOC_TIME(), { hour: 'numeric', minute: '2-digit', timeZone: 'UTC' }).format(new Date(Date.UTC(2000, 0, 1, h, m))); };
const timeOf = (iso) => new Intl.DateTimeFormat('en-GB', { timeZone: TZ, hour: '2-digit', minute: '2-digit', hour12: false }).format(new Date(iso));
const fmtNum = (n) => new Intl.NumberFormat('en-US', { maximumFractionDigits: 2 }).format(n);
function relTime(iso) {
  const rtf = new Intl.RelativeTimeFormat(isAr() ? 'ar-u-nu-latn' : 'en', { numeric: 'auto' });
  const s = (new Date(iso) - Date.now()) / 1000; const a = Math.abs(s);
  if (a < 50) return T('الآن', 'just now');
  if (a < 3600) return rtf.format(Math.round(s / 60), 'minute');
  if (a < 86400) return rtf.format(Math.round(s / 3600), 'hour');
  // from a day on, count calendar days in Riyadh: 39 hours ago can still be "yesterday"
  return rtf.format(diffDays(dKey(new Date(iso)), todayKey()) || (s < 0 ? -1 : 1), 'day');
}
// only web links may be opened from stored data
const safeUrl = (u) => (/^https?:\/\//i.test(u || '') ? u : '');
function plural(n, f) { // Arabic forms: [zero, one, two, few, many]
  if (n === 0) return f[0];
  if (n === 1) return f[1];
  if (n === 2) return f[2];
  const m = n % 100;
  return `${n} ${m >= 3 && m <= 10 ? f[3] : f[4]}`;
}
// N(n, arabicForms, [enZero, enOne, enMany])
const N = (n, ar, en) => (isAr() ? plural(n, ar) : n === 0 ? en[0] : n === 1 ? en[1] : `${n} ${en[2]}`);
const joinList = (arr) => arr.length <= 1 ? arr.join('') : isAr() ? arr.slice(0, -1).join('، ') + ' و' + arr[arr.length - 1] : arr.slice(0, -1).join(', ') + ' and ' + arr[arr.length - 1];
function dueLabel(t) {
  if (!t.due_date) return { text: T('بدون موعد', 'No due date'), cls: 'dim' };
  const d = diffDays(t.due_date, todayKey());
  const time = t.due_time ? ' ' + fmtClock(t.due_time) : '';
  if (t.status === 'done') return { text: fmtDay(t.due_date, { day: 'numeric', month: 'long' }), cls: '' };
  if (d < 0) return { text: d === -1 ? T('متأخرة منذ أمس', 'Overdue since yesterday') : T('متأخرة ', 'Overdue ') + N(-d, ['', 'يوماً', 'يومين', 'أيام', 'يوماً'], ['', '1 day', 'days']), cls: 'late' };
  if (d === 0) return { text: T('اليوم', 'Today') + time, cls: 'soon' };
  if (d === 1) return { text: T('غداً', 'Tomorrow') + time, cls: '' };
  if (d < 7) return { text: fmtDay(t.due_date, { weekday: 'long' }) + time, cls: '' };
  return { text: fmtDay(t.due_date, { day: 'numeric', month: 'long' }), cls: '' };
}
function hash(str) { let h = 2166136261; for (const c of str) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619); } return (h >>> 0) / 4294967295; }

/* ------------------------------------------------------------------ state */
const S = {
  user: null, profile: null, profiles: [], members: null,
  companies: [], tasks: [], events: [], reports: [], approvals: [], notifications: [], email_alerts: [], ai_questions: [], ai_state: null, email_links: {}, linksOk: false,
  ui: {
    filter: { company: 'all', status: 'open', owner: null, q: '' },
    todayScope: null, apprTab: 'pending',
    calMonth: todayKey().slice(0, 7), calSel: todayKey(),
    animatedRidge: false, notifOpen: false, authMode: 'login',
  },
};
const isCEO = () => S.profile?.role === 'ceo';
const co = (id) => S.companies.find((c) => c.id === id);
const coColor = (id) => co(id)?.color || '#C9A24B';
const coLabel = (c, short = true) => {
  if (!c) return T('عام', 'General');
  if (isAr()) return short ? c.short || c.name : c.name;
  return short ? c.short_en || c.name_en || c.short || c.name : c.name_en || c.name;
};
const coName = (id, short = true) => coLabel(co(id), short);
const initialOf = (p) => ((firstName(p) || p?.email || '?').replace(/^(د\.|Dr\.)\s*/, '').trim() || '?').charAt(0);
// a person's photo if they added one, otherwise the first letter of their name
const faceHTML = (p, cls = 'avatar', letter) => (p?.avatar ? `<span class="${cls} has-img"><img src="${esc(p.avatar)}" alt=""></span>` : `<span class="${cls}">${esc(letter || initialOf(p))}</span>`);
const displayName = (p) => (p ? (isAr() ? p.full_name : p.name_en || p.full_name) || '' : '');
const firstName = (p) => { const n = displayName(p).trim(); if (!n) return ''; const parts = n.split(/\s+/); return parts[0].endsWith('.') && parts[1] ? parts[0] + ' ' + parts[1] : parts[0]; };
const eaProfile = () => S.profiles.find((p) => p.role === 'ea' && !p.removed_at);
const pendingInv = () => S.members?.invites?.[0] || null;
const isOpen = (t) => t.status !== 'done';
const mineRole = () => (isCEO() ? 'ceo' : 'ea');
const ownerTag = (t) => (t.owner === 'ea' ? `<span class="owner-tag">${isCEO() ? T('عند المديرة', 'With assistant') : T('مهمتي', 'Mine')}</span>` : '');
// put a row in its live list, or in the archive when it carries archived_at
function place(t, row) {
  if (!ARCH.includes(t)) return upsert(S[t], row);
  if (row.archived_at) { S[t] = S[t].filter((x) => x.id !== row.id); upsert(S.arch[t], row); }
  else { S.arch[t] = S.arch[t].filter((x) => x.id !== row.id); upsert(S[t], row); }
}
const findAny = (t, id) => S[t].find((x) => x.id === id) || (S.arch?.[t] || []).find((x) => x.id === id);
let fcLen = -1, fcMap = new Map();
const fileCount = (id) => { if (fcLen !== S.task_files.length) { fcMap = new Map(); S.task_files.forEach((f) => fcMap.set(f.task_id, (fcMap.get(f.task_id) || 0) + 1)); fcLen = S.task_files.length; } return fcMap.get(id) || 0; };
const fmtSize = (b) => (b >= 1048576 ? (b / 1048576).toFixed(1) + ' MB' : Math.max(1, Math.round((b || 0) / 1024)) + ' KB');
function upsert(list, row) { const i = list.findIndex((x) => x.id === row.id); if (i >= 0) list[i] = { ...list[i], ...row }; else list.push(row); }
const PRI = { urgent: 0, high: 1, normal: 2, low: 3 };
const leadText = (m, by = false) => (m === 60 ? T(by ? 'بساعة' : 'ساعة', '1 hour') : (by && isAr() ? 'بـ' : '') + N(m, ['', 'دقيقة', by ? 'دقيقتين' : 'دقيقتان', 'دقائق', 'دقيقة'], ['', '1 min', 'min']));
// an appointment that came from Calendly: its time and guest are Calendly's; the notes, the company and the files are ours
const isCal = (e) => !!e && e.source === 'calendly';
const CAL_ACC = () => ({ seven: T('جبال سبعة', 'Seven Mountains'), master: T('ماستر جلوبال تريد', 'Master Global Trade') });
const guestOf = (e) => e.guest_name || e.guest_email || e.title;
const calLink = (e) => { const m = /^calendly:([0-9a-f-]{36})$/.exec(e.ext_key || ''); return m && e.booked_by !== 'us' ? `https://calendly.com/app/scheduled_events/user/me?period=${new Date(e.starts_at).getTime() > Date.now() ? 'upcoming' : 'past'}&uuid=${m[1]}` : ''; };
// after a recorded meeting Calendly mails a recap and action items; the hourly run keeps them on the appointment
const followupsOf = (e) => (Array.isArray(e?.followups) ? e.followups.filter((f) => f && f.text) : []);
const hasRecap = (e) => !!(e && (e.recap || followupsOf(e).length));
// a task made from a follow-up carries the follow-up's words and the meeting's name in its details: that is how it is recognised later
const followupDone = (e, f) => [...S.tasks, ...(S.arch?.tasks || [])].some((t) => (t.details || '').includes(f.text) && (t.details || '').includes(`«${guestOf(e)}»`));
function followupTask(e, i) {
  const f = followupsOf(e)[i]; if (!e || !f) return;
  const day = fmtDay(dKey(new Date(e.starts_at)), { day: 'numeric', month: 'long', year: 'numeric' });
  taskSheet(null, { title: f.who === 'them' ? `${T('متابعة: ', 'Follow up: ')}${f.text}` : f.text, details: `${f.text}\n— من متابعات اجتماع «${guestOf(e)}» (${day})`, company: e.company_id || '', due: '', owner: isCEO() ? 'ceo' : 'ea' });
}
function recapHTML(e) {
  if (!hasRecap(e)) return '';
  const all = followupsOf(e), row = (f) => { const i = all.indexOf(f); return `<li><span dir="auto">${esc(f.text)}</span>${followupDone(e, f)
    ? `<span class="fu-done">${ic('list')}${T('أُضيفت إلى المهام', 'Added to tasks')}</span>`
    : `<button type="button" class="btn btn-ghost btn-sm" data-act="fu-task" data-id="${e.id}" data-i="${i}">${ic('plus')}${f.who === 'them' ? T('مهمة متابعة', 'Follow-up task') : T('حوّلها إلى مهمة', 'Make it a task')}</button>`}</li>`; };
  const ours = all.filter((f) => f.who !== 'them'), theirs = all.filter((f) => f.who === 'them');
  return `<section class="mt-recap">
      <h5>${T('ملخص الاجتماع', 'Meeting recap')}</h5>
      ${e.recap ? `<p dir="auto">${esc(e.recap)}</p>` : ''}
      ${ours.length ? `<h6>${T('علينا', 'On our side')}</h6><ul class="mt-fu">${ours.map(row).join('')}</ul>` : ''}
      ${theirs.length ? `<h6>${T('ننتظر منهم', 'Waiting on them')}</h6><ul class="mt-fu">${theirs.map(row).join('')}</ul>` : ''}
    </section>`;
}
const REPEAT = () => ({ daily: T('يومياً', 'Daily'), weekly: T('أسبوعياً', 'Weekly'), monthly: T('شهرياً', 'Monthly') });
function sortTasks(a, b) {
  if (a.status === 'doing' && b.status !== 'doing') return -1;
  if (b.status === 'doing' && a.status !== 'doing') return 1;
  const ad = a.due_date || '9999-12-31', bd = b.due_date || '9999-12-31';
  if (ad !== bd) return ad < bd ? -1 : 1;
  if (PRI[a.priority] !== PRI[b.priority]) return PRI[a.priority] - PRI[b.priority];
  return (a.due_time || '99') < (b.due_time || '99') ? -1 : 1;
}

/* ------------------------------------------------------------------ sound */
const RINGS = 2; // how many times the chime sounds for a new alert, two seconds apart
const Sound = {
  ctx: null, pending: false,
  enabled() { try { return localStorage.getItem('sound') !== 'off'; } catch (e) { return true; } },
  setEnabled(on) { try { localStorage.setItem('sound', on ? 'on' : 'off'); } catch (e) { /* ignore */ } },
  ensure() { if (!this.ctx) { const AC = window.AudioContext || window.webkitAudioContext; if (AC) this.ctx = new AC(); } return this.ctx; },
  unlock() {
    const c = this.ensure(); if (!c) return;
    if (c.state === 'suspended') c.resume().catch(() => {});
    if (this.pending) setTimeout(() => { if (c.state === 'running' && this.pending) { this.pending = false; this.chime(); } }, 60);
  },
  play(force = false) {
    if (!force && !this.enabled()) return;
    const c = this.ensure(); if (!c) return;
    if (c.state === 'running') return this.chime();
    c.resume().catch(() => {});
    setTimeout(() => { if (c.state === 'running') this.chime(); else this.pending = true; }, 120);
  },
  timers: [],
  ring() {
    if (!this.enabled() || this.timers.length) return;
    this.play();
    for (let i = 1; i < RINGS; i++) this.timers.push(setTimeout(() => { if (this.ctx?.state === 'running') this.chime(); if (i === RINGS - 1) this.timers = []; }, i * 2000));
  },
  hush() { this.timers.forEach(clearTimeout); this.timers = []; this.pending = false; },
  chime() {
    // soft three-note bell: C5 – E5 – G5, gentle attack and long fade
    const c = this.ctx, t0 = c.currentTime + 0.03;
    const master = c.createGain(); master.gain.value = 0.14;
    const lp = c.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 2600;
    master.connect(lp); lp.connect(c.destination);
    [[523.25, 0], [659.25, 0.16], [783.99, 0.32]].forEach(([f, d]) => {
      const s = t0 + d;
      const g = c.createGain(); g.connect(master);
      g.gain.setValueAtTime(0.0001, s);
      g.gain.exponentialRampToValueAtTime(0.85, s + 0.025);
      g.gain.exponentialRampToValueAtTime(0.0001, s + 2.2);
      const o = c.createOscillator(); o.type = 'sine'; o.frequency.value = f; o.connect(g);
      const g2 = c.createGain(); g2.gain.value = 0.16; g2.connect(g);
      const o2 = c.createOscillator(); o2.type = 'sine'; o2.frequency.value = f * 2.005; o2.connect(g2);
      o.start(s); o2.start(s); o.stop(s + 2.3); o2.stop(s + 2.3);
    });
  },
};
['pointerdown', 'keydown', 'touchend'].forEach((ev) => window.addEventListener(ev, () => Sound.unlock(), { passive: true }));

/* ------------------------------------------------------------------ motion: gold circle on the ridge */
const Motion = {
  f: 0.97, pause: 0, lastPeak: -1, raf: 0, last: 0, ctx: null,
  DUR: 85000,
  enabled() { try { return localStorage.getItem('motion') !== 'off'; } catch (e) { return true; } },
  setEnabled(on) { try { localStorage.setItem('motion', on ? 'on' : 'off'); } catch (e) { /* ignore */ } },
  attach() {
    const wrap = document.querySelector('.ridge-wrap');
    if (!wrap || !this.enabled()) { this.stop(); return; }
    const fp = wrap.querySelector('.rg-front');
    if (!fp) { this.stop(); return; }
    const L = fp.getTotalLength();
    const peaks = (wrap.dataset.peaks || '').split(',').filter(Boolean).map((v) => v.split(':').map(Number));
    const peakS = peaks.map(([x, y]) => { let best = 0, bd = 1e9; for (let t = 0; t <= L; t += 3) { const pt = fp.getPointAtLength(t); const d = Math.abs(pt.x - x) + Math.abs(pt.y - y) * 0.3; if (d < bd) { bd = d; best = t; } } return best; });
    this.ctx = { wrap, fp, L, W: +wrap.dataset.w, H: +wrap.dataset.h, peakS, tr: wrap.querySelector('.rg-traveler'), tp: wrap.querySelector('.rg-trail'), tp2: wrap.querySelector('.rg-trail2'), pulse: wrap.querySelector('.rg-pulse') };
    this.lastPeak = -1;
    if (!this.raf) { this.last = performance.now(); this.raf = requestAnimationFrame((t) => this.frame(t)); }
  },
  stop() { if (this.raf) cancelAnimationFrame(this.raf); this.raf = 0; },
  frame(now) {
    const c = this.ctx;
    if (!c || !c.wrap.isConnected) { this.raf = 0; return; }
    const dt = Math.min(64, now - this.last); this.last = now;
    const dir = isAr() ? -1 : 1; // Arabic: right to left, English: left to right
    if (this.pause > 0) this.pause -= dt; else this.f += dir * dt / this.DUR;
    if (this.f < 0) { this.f = 1; this.lastPeak = -1; }
    if (this.f > 1) { this.f = 0; this.lastPeak = -1; }
    const s = this.f * c.L;
    if (this.pause <= 0) c.peakS.forEach((ps, k) => { if (this.lastPeak !== k && Math.abs(s - ps) < 2.5) { this.lastPeak = k; if (Math.random() < 0.45) this.pause = 1500 + Math.random() * 1700; } });
    const p = c.fp.getPointAtLength(s);
    const w = c.wrap.clientWidth, h = c.wrap.clientHeight;
    const px = (p.x / c.W) * w, py = (p.y / c.H) * h - 1;
    const edge = Math.max(0, Math.min(1, s / 60, (c.L - s) / 60));
    c.tr.style.transform = `translate(${px.toFixed(1)}px,${py.toFixed(1)}px)`;
    c.tr.style.opacity = edge.toFixed(2);
    const k = ((now / 1000) % 2.5) / 2.5;
    c.pulse.setAttribute('r', (5 + k * 12).toFixed(2)); c.pulse.setAttribute('opacity', (0.7 * (1 - k)).toFixed(2));
    const tl = c.L * 0.05, tl2 = c.L * 0.13;
    const off = (len) => (dir < 0 ? -s : -(s - len)).toFixed(1);
    c.tp.setAttribute('opacity', (0.9 * edge).toFixed(2)); c.tp.setAttribute('stroke-dasharray', `${tl} ${c.L + tl}`); c.tp.setAttribute('stroke-dashoffset', off(tl));
    c.tp2.setAttribute('opacity', (0.35 * edge).toFixed(2)); c.tp2.setAttribute('stroke-dasharray', `${tl2} ${c.L + tl2}`); c.tp2.setAttribute('stroke-dashoffset', off(tl2));
    this.raf = requestAnimationFrame((t) => this.frame(t));
  },
};

const chimedKey = () => 'chimed:' + (S.profile?.id || 'x');
function chimedSet() { try { return new Set(JSON.parse(localStorage.getItem(chimedKey()) || '[]')); } catch (e) { return new Set(); } }
function markChimed(ids) { const s = chimedSet(); ids.forEach((i) => s.add(String(i))); try { localStorage.setItem(chimedKey(), JSON.stringify([...s].slice(-400))); } catch (e) { /* ignore */ } }
// Alerts once per notification: the chime rings twice (RINGS) plus one banner; red rings stay on the bell until it is opened
function alertNew(list, { summary = false } = {}) {
  const seen = chimedSet();
  const fresh = list.filter((n) => !n.read_at && !seen.has(String(n.id)));
  if (!fresh.length) return;
  markChimed(fresh.map((n) => n.id));
  Sound.ring();
  if (summary && fresh.length > 1) banner({ title: T('لديك تنبيهات جديدة', 'New alerts'), body: N(fresh.length, ['', 'تنبيه واحد', 'تنبيهان', 'تنبيهات', 'تنبيهاً'], ['', '1 alert', 'alerts']) + T(' منذ آخر زيارة', ' since your last visit'), kind: 'summary' });
  else fresh.slice(0, 3).forEach((n) => banner(n));
}

/* ------------------------------------------------------------------ data layer */
let sb = null;
const TABLES = ['companies', 'tasks', 'events', 'reports', 'approvals', 'notifications', 'email_alerts', 'ai_questions', 'task_files', 'item_files'];
// files hang on a task (table task_files) or on an approval request or a calendar event (table item_files)
const FKEY = { task: 'task_id', approval: 'approval_id', event: 'event_id' };
const filesOf = (kind, id) => (kind === 'task' ? S.task_files : S.item_files || []).filter((f) => f[FKEY[kind]] === id);
const allFiles = () => [...S.task_files, ...(S.item_files || [])];
// nothing is ever deleted: these three are archived instead, and kept in S.arch
const ARCH = ['tasks', 'events', 'approvals'];
// files that can be attached to a task
const FILE_TYPES = { pdf: 'application/pdf', png: 'image/png', jpg: 'image/jpeg', jpeg: 'image/jpeg', webp: 'image/webp', gif: 'image/gif', heic: 'image/heic', heif: 'image/heif', xls: 'application/vnd.ms-excel', xlsx: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet', csv: 'text/csv', doc: 'application/msword', docx: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document' };
const FILE_MAX = 25 * 1048576;
const FILE_ACCEPT = Object.keys(FILE_TYPES).map((e) => '.' + e).join(',') + ',image/*,application/pdf';
const fileExt = (name) => ((name || '').match(/\.([A-Za-z0-9]{1,8})$/) || [0, ''])[1].toLowerCase();
const fileMime = (file) => (Object.values(FILE_TYPES).includes(file.type) ? file.type : FILE_TYPES[fileExt(file.name)] || '');

const PROFILE_COLS = 'id,email,role,full_name,name_en,created_at,removed_at,remind_min';
// counts local saves and live changes, so a catch-up that raced with one of them is thrown away and repeated
let mut = 0;
function sbApi() {
  const chk = ({ data, error }) => { if (error) throw error; return data; };
  return {
    async loadAll({ light = false } = {}) {
      const since = addDays(todayKey(), -120);
      // a background catch-up leaves the photos out: they are large, and a changed photo arrives by itself
      const pc = light ? PROFILE_COLS : '*';
      const [me, profiles, companies, tasks, events, reports, approvals, notifications] = await Promise.all([
        sb.from('profiles').select(pc).eq('id', S.user.id).maybeSingle(),
        sb.from('profiles').select(pc),
        sb.from('companies').select('*').order('sort'),
        sb.from('tasks').select('*').or(`status.neq.done,done_at.gte.${since}`).limit(2000),
        sb.from('events').select('*').gte('starts_at', since).order('starts_at').limit(2000),
        sb.from('reports').select('*').order('report_date', { ascending: false }).limit(90),
        sb.from('approvals').select('*').order('created_at', { ascending: false }).limit(300),
        sb.from('notifications').select('*').order('created_at', { ascending: false }).limit(60),
      ]);
      const opt = async (q) => { const r = await q; return r.error ? null : r.data; };
      const [email_alerts, ai_questions, ai_state] = await Promise.all([
        opt(sb.from('email_alerts').select('*').order('received_at', { ascending: false }).limit(300)),
        opt(sb.from('ai_questions').select('*').order('created_at', { ascending: false }).limit(1000)),
        opt(sb.from('ai_state').select('*').maybeSingle()),
      ]);
      const task_files = await opt(sb.from('task_files').select('*').order('created_at').limit(5000));
      const item_files = await opt(sb.from('item_files').select('*').order('created_at').limit(5000));
      const email_links = await opt(sb.from('email_links').select('key,url'));
      const mine = chk(me);
      const profile = mine && !mine.removed_at ? mine : null;
      let members = null;
      if (profile?.role === 'ceo') { const r = await sb.rpc('list_members'); members = r.error ? null : r.data; }
      return { profile, members, profiles: chk(profiles), companies: chk(companies), tasks: chk(tasks), events: chk(events), reports: chk(reports), approvals: chk(approvals), notifications: chk(notifications), email_alerts: email_alerts || [], ai_questions: ai_questions || [], ai_state, email_links, task_files: task_files || [], item_files: item_files || [] };
    },
    async insert(t, row) { mut++; try { return chk(await sb.from(t).insert(row).select().single()); } finally { mut++; } },
    async update(t, id, patch) { mut++; try { return chk(await sb.from(t).update(patch).eq('id', id).select().single()); } finally { mut++; } },
    async one(t, id) { return chk(await sb.from(t).select('*').eq('id', id).maybeSingle()); },
    async upload(kind, id, file) {
      const ext = fileExt(file.name), path = `${id}/${uid()}${ext ? '.' + ext : ''}`, mime = fileMime(file);
      chk(await sb.storage.from('task-files').upload(path, file, { contentType: mime, upsert: false }));
      mut++; try { return chk(await sb.from(kind === 'task' ? 'task_files' : 'item_files').insert({ [FKEY[kind]]: id, path, name: file.name.slice(0, 200), mime, size: file.size }).select().single()); } finally { mut++; }
    },
    async fileUrls(paths) { const r = await sb.storage.from('task-files').createSignedUrls(paths, 3600); if (r.error) throw r.error; return r.data.map((x) => x.signedUrl); },
    async log(task_id, action, note = null) { await sb.from('task_log').insert({ task_id, action, note }); },
    async logs(taskId) { return chk(await sb.from('task_log').select('action,note,by,at').eq('task_id', taskId).order('at', { ascending: false }).limit(300)); },
    async readAll() { mut++; try { await sb.from('notifications').update({ read_at: nowISO() }).is('read_at', null).eq('recipient', S.profile.id); } finally { mut++; } },
    async rpc(name, args) { return chk(await sb.rpc(name, args)); },
  };
}

// demo only: the date of a recurring task's next round (the database works it out for real)
function nextRound(due, repeat) {
  const today = todayKey(); let d = due || today;
  if (repeat === 'daily') return addDays(d > today ? d : today, 1);
  if (repeat === 'weekly') { do { d = addDays(d, 7); } while (d <= today); return d; }
  const [y, m, day] = (due || today).split('-').map(Number); let n = 1, k;
  do { const t = new Date(Date.UTC(y, m - 1 + n, 1, 12)), last = new Date(Date.UTC(t.getUTCFullYear(), t.getUTCMonth() + 1, 0, 12)).getUTCDate(); t.setUTCDate(Math.min(day, last)); k = t.toISOString().slice(0, 10); n++; } while (k <= today);
  return k;
}
function demoApi() {
  const role = params.get('demo') === 'ea' ? 'ea' : 'ceo';
  const db = demoSeed();
  const me = db.profiles.find((p) => p.role === role);
  if (params.has('noea')) db.profiles = db.profiles.filter((p) => p.role !== 'ea');
  const demoInv = params.has('invites') ? [
    { email: 'sara@example.com', name: 'سارة', code: 'demo1a2b3c4d5e6f', invited_at: new Date(Date.now() - 3 * 36e5).toISOString(), opened_at: new Date(Date.now() - 36e5).toISOString() },
    { email: 'mona@example.com', name: 'منى', code: 'demo6f5e4d3c2b1a', invited_at: new Date(Date.now() - 26 * 36e5).toISOString(), opened_at: null },
  ] : [];
  const demoEyes = demoEyesSeed(db);
  db.email_alerts = demoEyes.alerts; db.ai_questions = demoEyes.questions; db.task_files = []; db.item_files = []; const blobs = {};
  db.task_log = db.tasks.flatMap((t) => [{ task_id: t.id, action: 'create', note: null, by: 'u-ea', at: new Date(Date.now() - 3 * 864e5).toISOString() }, ...(t.postpone_count ? [{ task_id: t.id, action: 'tomorrow', note: null, by: 'u-ceo', at: new Date(Date.now() - 864e5).toISOString() }] : []), ...(t.done_at ? [{ task_id: t.id, action: 'done', note: null, by: 'u-ceo', at: t.done_at }] : [])]);
  const demoMembers = () => ({
    members: db.profiles.filter((p) => !p.removed_at).map((p) => ({ id: p.id, email: p.email, role: p.role, name: p.full_name, name_en: p.name_en, joined_at: new Date(Date.now() - 2 * 864e5).toISOString(), last_sign_in_at: new Date(Date.now() - 3 * 864e5).toISOString(), last_seen_at: p.role === 'ceo' ? nowISO() : new Date(Date.now() - 43 * 6e4).toISOString() })),
    invites: demoInv.map((x) => ({ ...x })),
  });
  return {
    async loadAll() { return { profile: me, members: role === 'ceo' ? demoMembers() : null, ai_state: demoEyes.state, ...JSON.parse(JSON.stringify({ profiles: db.profiles, companies: db.companies, tasks: db.tasks, events: db.events, reports: db.reports, approvals: db.approvals, notifications: db.notifications.filter((n) => n.recipient === me.id), email_alerts: db.email_alerts, ai_questions: db.ai_questions, task_files: db.task_files, item_files: db.item_files })) }; },
    async insert(t, row) { const r = { id: uid(), created_at: nowISO(), ...row }; if (t === 'ai_questions') Object.assign(r, { asked_by: me.id, status: 'pending' }); if (t === 'tasks') Object.assign(r, { postpone_count: 0, status: r.status || 'todo', created_by: me.id }); if (t === 'approvals') { r.status = 'pending'; r.requested_by = me.id; } if (t === 'reports') r.created_by = me.id; db[t].push(r); return { ...r }; },
    async update(t, id, patch) {
      const r = db[t].find((x) => x.id === id), was = r.status; Object.assign(r, patch); if (t === 'approvals' && patch.status) r.decided_at = nowISO();
      if (t === 'tasks' && r.repeat) { // what the database does for a recurring task
        if (r.status === 'done' && was !== 'done' && !r.repeat_child) { const kid = { ...r, id: uid(), status: 'todo', done_at: null, started_at: null, postpone_count: 0, archived_at: null, due_date: nextRound(r.due_date, r.repeat), repeat_child: null, repeat_from: r.id, created_at: nowISO() }; db.tasks.push(kid); r.repeat_child = kid.id; }
        else if (was === 'done' && r.status !== 'done' && r.repeat_child) { const kid = db.tasks.find((x) => x.id === r.repeat_child); if (kid && kid.status === 'todo' && !kid.archived_at && !kid.postpone_count) { kid.archived_at = nowISO(); r.repeat_child = null; } }
      }
      return { ...r };
    },
    async one(t, id) { const r = db[t].find((x) => x.id === id); return r ? { ...r } : null; },
    async upload(kind, id, file) { const path = `${id}/${uid()}.${fileExt(file.name)}`; blobs[path] = URL.createObjectURL(file); const r = { id: uid(), [FKEY[kind]]: id, path, name: file.name, mime: fileMime(file), size: file.size, uploaded_by: me.id, created_at: nowISO() }; db[kind === 'task' ? 'task_files' : 'item_files'].push(r); return { ...r }; },
    async fileUrls(paths) { return paths.map((x) => blobs[x] || ''); },
    async log(task_id, action, note = null) { db.task_log.push({ task_id, action, note, by: me.id, at: nowISO() }); },
    async logs(taskId) { return db.task_log.filter((l) => l.task_id === taskId).map((l) => ({ ...l })).reverse(); },
    async readAll() { db.notifications.forEach((n) => { if (n.recipient === me.id) n.read_at = n.read_at || nowISO(); }); },
    async rpc(name, a = {}) {
      if (name === 'list_members') return demoMembers();
      if (name === 'invite_member') { const code = 'demo' + Math.random().toString(16).slice(2, 14); demoInv.unshift({ email: a.p_email.toLowerCase(), name: a.p_name, code, invited_at: nowISO(), opened_at: null }); return { status: 'invited', code }; }
      if (name === 'remove_member') { const e = a.p_email.toLowerCase(); const i = demoInv.findIndex((x) => x.email === e); if (i >= 0) { demoInv.splice(i, 1); return 'invite_cancelled'; } const pr = db.profiles.find((x) => x.email === e); if (pr) pr.removed_at = nowISO(); return 'removed'; }
      return null;
    },
  };
}

function demoEyesSeed(db) {
  const ea = db.profiles.find((p) => p.role === 'ea'), h = (n) => new Date(Date.now() - n * 36e5).toISOString();
  const A = (id, mailbox, level, hrs, title, sender, summary, needed) => ({ id, message_key: id, mailbox, level, title, sender, summary, needed, received_at: h(hrs), open_url: 'https://mail.google.com/', status: 'new', created_at: h(hrs) });
  const t = new Date(); t.setUTCHours(4, 25, 0, 0);
  return {
    alerts: [
      A('al1', 'company', 'critical', 2, 'عميل يطلب عرض سعر قبل الخميس', 'شركة الأفق للتوريد', 'يطلبون عرض سعر لـ 40 طناً قبل الخميس، وإلا سيعتمدون مورداً آخر.', 'إرسال عرض السعر قبل الخميس'),
      A('al2', 'gmail', 'critical', 11, 'السجل التجاري ينتهي بعد 14 يوماً', 'وزارة التجارة', 'السجل التجاري لإحدى المؤسسات ينتهي قريباً. التجديد إلكتروني ويحتاج سداد الرسوم.', 'التجديد قبل نهاية المهلة'),
      A('al3', 'hotmail', 'important', 20, 'ملحق عقد أسعار 2027 بانتظار التوقيع', 'Hotelbeds', 'أرسلوا ملحق أسعار الغرف لعام 2027 للمراجعة والتوقيع، دون موعد نهائي محدد.', 'مراجعة الملحق وتوقيعه'),
      A('al4', 'company', 'important', 50, 'فاتورة شحن مستحقة 18,500 درهم', 'شركة النقل السريع', 'فاتورة شحن نوفمبر مستحقة الدفع قريباً.', 'اعتماد الدفع'),
    ],
    questions: [
      { id: 'q1', created_at: h(14), asked_by: ea?.id, question: 'راجع بريد آخر شهرين: ما رسائل العملاء التي لم نرد عليها؟', status: 'answered', answered_at: h(3),
        answer: 'وجدت 3 رسائل من عملاء بلا رد:', items: [{ title: 'شركة الأفق: طلب عرض سعر', detail: '6 ديسمبر' }, { title: 'مكتب الرواد: سؤال عن شروط الدفع', detail: '28 نوفمبر' }, { title: 'مؤسسة البيان: طلب موعد اجتماع', detail: '12 نوفمبر' }] },
    ],
    state: { id: 1, last_run_at: t.toISOString(), next_run_at: null, schedule: '07:25,16:25', last_status: 'ok', cal_run_at: new Date(Date.now() - 22 * 6e4).toISOString(), cal_status: 'ok', mailboxes: [
      { key: 'gmail', label: 'جيميل الشخصي', label_en: 'Personal Gmail', email: 'personal@example.com', status: 'connected' },
      { key: 'company', label: 'بريد الشركة', label_en: 'Company email', email: 'company@example.com', status: 'connected' },
      { key: 'sevenm', label: 'بريد جبال سبعة', label_en: 'Seven Mountains', email: 'hotel@example.com', status: 'connected' },
      { key: 'hotmail', label: 'هوتميل', label_en: 'Hotmail', email: 'other@example.com', status: 'connected' }] },
  };
}
function demoSeed() {
  const T = todayKey();
  const ceo = { id: 'u-ceo', role: 'ceo', full_name: 'المدير التنفيذي', name_en: 'Dr. CEO', email: 'ceo@example.com' };
  const ea = { id: 'u-ea', role: 'ea', full_name: 'المديرة التنفيذية', name_en: 'Executive Assistant', email: 'ea@example.com' };
  const C = [
    ['فندق جبال سبعة', 'جبال سبعة', '#D4AF37', 'Seven Mountains Hotel', 'Seven Mountains'], ['أثر وحجر للتعدين', 'أثر وحجر', '#E8A87C', 'Athar wa Hajar Mining', 'Athar wa Hajar'], ['ماستر جلوبال تريد', 'ماستر جلوبال', '#60A5FA', 'Master Global Trade', 'Master Global'],
    ['سمارت تالنت', 'سمارت تالنت', '#A78BFA', 'Smart Talent', 'Smart Talent'], ['سبيدي فليت', 'سبيدي فليت', '#34D399', 'Speedy Fleet', 'Speedy Fleet'], ['أبدا للابتعاث', 'أبدا', '#F472B6', 'ABDA Study Abroad', 'ABDA'],
    ['منصة التداول', 'البوت', '#2DD4BF', 'Trading Platform', 'The Bot'], ['الأبحاث الأكاديمية', 'الأبحاث', '#FBBF24', 'Academic Research', 'Research'], ['شخصي وعائلي', 'شخصي', '#F87171', 'Personal & Family', 'Personal'],
  ].map(([name, short, color, name_en, short_en], i) => ({ id: 'c' + i, name, short, color, name_en, short_en, sort: (i + 1) * 10, archived: false }));
  const t = (c, title, due, o = {}) => ({ id: uid(), company_id: 'c' + c, title, details: o.details || null, priority: o.p || 'normal', status: o.s || 'todo', owner: o.owner || 'ceo', due_date: due === null ? null : addDays(T, due), due_time: o.time || null, postpone_count: o.pc || 0, started_at: o.s === 'doing' ? nowISO() : null, done_at: o.done != null ? new Date(Date.now() - o.done * 864e5).toISOString() : null, created_by: 'u-ea', created_at: nowISO(), updated_at: nowISO() });
  const tasks = [
    t(0, 'اعتماد أسعار موسم الربيع على قنوات الحجز', -2, { p: 'urgent', pc: 1, details: 'الأسعار المقترحة مرفقة من مدير الإيرادات، تحتاج اعتماداً قبل فتح الحجز.' }),
    t(0, 'مراجعة تقرير الإشغال الأسبوعي', 0, { p: 'high', time: '13:00' }),
    t(0, 'التعاقد مع مورد الإفطار الجديد', 3),
    t(1, 'متابعة طلب الرخصة مع الوزارة', -1, { p: 'high', pc: 2 }),
    t(1, 'مراجعة عرض المستشار الجيولوجي', 4),
    t(2, 'مراجعة أداء إعلانات المتجر', 0, { time: '18:00' }),
    t(2, 'تجديد رخصة المنطقة الحرة', 10, { p: 'high' }),
    t(3, 'مراجعة عقود العمالة الجديدة', 0, { s: 'doing', p: 'high' }),
    t(4, 'مراجعة القوائم المالية للربع', 5),
    t(5, 'اعتماد حملة القبول للفصل القادم', 1, { p: 'high' }),
    t(6, 'مراجعة أرباح الأسبوع', 0),
    t(7, 'إرسال البحث للمجلة بعد التعديلات', -4, { pc: 3 }),
    t(8, 'تجديد استمارة السيارة', 2, { p: 'low' }),
    t(0, 'حجز تذاكر رحلة دبي', 0, { owner: 'ea', time: '12:00' }),
    t(2, 'تجهيز ملف اجتماع الشركاء', 1, { owner: 'ea' }),
    t(3, 'تحديث جدول الاجتماعات الأسبوعي', 0, { owner: 'ea', s: 'done', done: 0 }),
    t(0, 'الرد على عرض شركة السفر', -1, { s: 'done', done: 1 }),
    t(2, 'رفع فواتير الشهر', -2, { s: 'done', done: 2 }),
    t(5, 'مكالمة وكيل الجامعة', -3, { s: 'done', done: 3 }),
    t(1, 'توقيع محضر الشركاء', -3, { s: 'done', done: 3 }),
    t(6, 'إيقاف عملة متعثرة', -5, { s: 'done', done: 5 }),
    t(8, 'موعد طبيب الأسنان', -6, { s: 'done', done: 6 }),
  ];
  const at = (day, hm) => `${addDays(T, day)}T${hm}:00+03:00`;
  const events = [
    { id: uid(), title: 'اجتماع إدارة الفندق', kind: 'meeting', starts_at: at(0, '11:00'), ends_at: at(0, '12:00'), meeting_url: 'https://zoom.us', company_id: 'c0', location: null, notes: null },
    { id: uid(), title: 'مكالمة مستشار التعدين', kind: 'call', starts_at: at(0, '16:30'), ends_at: at(0, '17:00'), company_id: 'c1', location: null, notes: null },
    { id: uid(), title: 'اجتماع الشركاء', kind: 'meeting', starts_at: at(1, '10:00'), ends_at: at(1, '11:30'), company_id: 'c3', location: 'دبي', notes: null },
    { id: uid(), title: 'رحلة الرياض ← دبي', kind: 'travel', starts_at: at(1, '07:15'), ends_at: null, company_id: null, location: 'مطار الملك خالد', notes: null },
    { id: uid(), title: 'آخر موعد لتقديم الإقرار', kind: 'deadline', starts_at: at(6, '09:00'), ends_at: null, company_id: 'c2', location: null, notes: null },
    { id: 'cal-1', title: 'Omar Haddad — 30 Minute Meeting', kind: 'meeting', starts_at: at(0, '23:00'), ends_at: at(0, '23:45'), meeting_url: 'https://zoom.us/j/1234567890', company_id: 'c0', location: 'Zoom', notes: null,
      source: 'calendly', ext_key: 'calendly:11111111-2222-4333-8444-555555555555', account: 'seven', booked_by: 'guest', guest_name: 'Omar Haddad', guest_email: 'omar@nordlicht-travel.example', guest_tz: 'Central European Time',
      topic: '30 Minute Meeting', guest_note: 'We run winter group tours and would like contracted rates for 2027.', brief: 'مدير تعاقدات في شركة سياحة ألمانية (Nordlicht Travel). يريد أسعاراً تعاقدية لمجموعات شتاء 2027. راسلكم الشهر الماضي يسأل عن طاقة الفندق.' },
    { id: 'cal-2', title: 'Salma Idris — Meeting with the CEO', kind: 'meeting', starts_at: at(1, '17:00'), ends_at: at(1, '17:30'), meeting_url: 'https://zoom.us/j/2345678901', company_id: 'c3', location: 'Zoom', notes: null,
      source: 'calendly', ext_key: 'calendly:22222222-3333-4444-8555-666666666666', account: 'master', booked_by: 'guest', guest_name: 'Salma Idris', guest_email: 'salma.idris@example.com', guest_tz: 'Africa/Cairo',
      topic: 'Meeting with the CEO', guest_note: null, brief: 'حجزت موعداً مع الرئيس التنفيذي دون أن تكتب سبباً. لا مراسلات سابقة معها في بريد الشركة.', change_note: 'طلبت تأجيله يوماً' },
    { id: 'cal-4', title: 'Mira Costa — 30 Minute Meeting', kind: 'meeting', starts_at: at(-1, '16:30'), ends_at: at(-1, '17:00'), meeting_url: null, company_id: 'c0', location: 'Zoom', notes: null,
      source: 'calendly', ext_key: 'calendly:44444444-5555-4666-8777-888888888888', account: 'seven', booked_by: 'guest', guest_name: 'Mira Costa', guest_email: 'mira@atlas-events.example', guest_tz: 'Europe/Lisbon', topic: '30 Minute Meeting',
      brief: 'منسقة فعاليات في شركة برتغالية تسأل عن استضافة مؤتمر صغير في الربيع.', recap: 'ناقشنا استضافة مؤتمر من 40 مشاركاً في مارس لثلاث ليالٍ. طلبت سعراً شاملاً للإقامة والقاعة والوجبات. لم يُحدَّد سعر في الاجتماع، واتفقنا على إرسال عرض خلال أسبوع.',
      followups: [{ who: 'us', text: 'أرسل عرض سعر شامل للإقامة والقاعة والوجبات' }, { who: 'us', text: 'تأكد من توفر 20 غرفة في مارس' }, { who: 'them', text: 'ترسل التواريخ النهائية وعدد المشاركين' }], recap_at: at(-1, '17:20') },
    { id: 'cal-3', title: 'Harbor Systems: Online Demo — Daniel Brooks', kind: 'meeting', starts_at: at(2, '10:30'), ends_at: at(2, '11:00'), meeting_url: null, company_id: 'c0', location: 'Google Meet', notes: null, archived_at: at(0, '08:00'),
      source: 'calendly', ext_key: 'calendly:seven:demo', account: 'seven', booked_by: 'us', guest_name: 'Daniel Brooks', guest_email: null, guest_tz: null, topic: 'Harbor Systems: Online Demo', brief: 'عرض تجريبي لنظام إدارة الحجوزات حجزتَه أنت عندهم.', change_note: 'اعتذروا لتعارض في جدولهم' },
  ];
  const approvals = [
    { id: uid(), company_id: 'c0', title: 'صرف دفعة مقاول صيانة الفندق', details: 'الدفعة الثانية من أصل ثلاث، بعد استلام أعمال التكييف.', amount: 18500, currency: 'SAR', urgency: 'urgent', status: 'pending', requested_by: 'u-ea', created_at: new Date(Date.now() - 2 * 36e5).toISOString() },
    { id: uid(), company_id: 'c2', title: 'اشتراك أداة تحليل الإعلانات', details: 'اشتراك شهري، يمكن إلغاؤه في أي وقت.', amount: 1200, currency: 'AED', urgency: 'normal', status: 'pending', requested_by: 'u-ea', created_at: new Date(Date.now() - 20 * 36e5).toISOString() },
    { id: uid(), company_id: null, title: 'تذاكر رحلة دبي', details: 'درجة أعمال، ذهاب وعودة.', amount: 2350, currency: 'SAR', urgency: 'normal', status: 'approved', ceo_note: 'موافق', decided_at: nowISO(), requested_by: 'u-ea', created_at: new Date(Date.now() - 30 * 36e5).toISOString() },
  ];
  const reports = [
    { id: uid(), report_date: addDays(T, -1), summary: 'يوم منتج، أُغلقت ثلاث مهام وبقي ملف الرخصة معلقاً.', accomplished: '- الرد على عرض شركة السفر\n- رفع فواتير الشهر إلى المحاسب\n- تأكيد اجتماع الشركاء', pending: '- متابعة الرخصة مع الوزارة', blockers: 'الوزارة لم ترد على البريد منذ يومين.', mood: 'good', created_by: 'u-ea', created_at: new Date(Date.now() - 18 * 36e5).toISOString(), seen_at: null },
    { id: uid(), report_date: addDays(T, -2), summary: 'يوم مزدحم بالمكالمات.', accomplished: '- مكالمة وكيل الجامعة\n- توقيع محضر الشركاء', pending: '', blockers: '', mood: 'busy', created_by: 'u-ea', created_at: new Date(Date.now() - 42 * 36e5).toISOString(), seen_at: nowISO() },
  ];
  const notifications = [
    { id: 1, recipient: 'u-ceo', kind: 'approval_new', title: 'طلب موافقة جديد', body: 'صرف دفعة مقاول صيانة الفندق', link: 'approval:x', read_at: null, created_at: new Date(Date.now() - 2 * 36e5).toISOString() },
    { id: 2, recipient: 'u-ceo', kind: 'report_new', title: 'تقرير يومي جديد', body: 'يوم منتج، أُغلقت ثلاث مهام وبقي ملف الرخصة معلقاً.', link: 'report:x', read_at: null, created_at: new Date(Date.now() - 18 * 36e5).toISOString() },
    { id: 3, recipient: 'u-ea', kind: 'task_done', title: 'تم إنجاز مهمة', body: 'الرد على عرض شركة السفر', link: 'task:x', read_at: null, created_at: new Date(Date.now() - 24 * 36e5).toISOString() },
  ];
  return { profiles: [ceo, ea], companies: C, tasks, events, approvals, reports, notifications };
}


let api = DEMO ? demoApi() : null;

const ORDER = { reports: (a, b) => (a.report_date < b.report_date ? 1 : -1), ai_questions: (a, b) => (a.created_at < b.created_at ? 1 : -1) };
async function loadData(opts = {}) {
  let d;
  for (let i = 0; i < 3; i++) { const m0 = mut; d = await api.loadAll(opts); if (!opts.light || m0 === mut) break; }
  if (opts.light) { // keep the photos already on this device
    const pic = new Map(S.profiles.map((x) => [x.id, x.avatar]));
    (d.profiles || []).forEach((x) => { x.avatar = pic.get(x.id) ?? null; });
    if (d.profile) d.profile.avatar = S.profile?.avatar ?? null;
  }
  S.profile = d.profile; S.profiles = d.profiles || []; S.members = d.members || null; S.ai_state = d.ai_state || null;
  for (const k of TABLES) S[k] = d[k] || [];
  S.arch = {};
  for (const t of ARCH) { S.arch[t] = S[t].filter((x) => x.archived_at); S[t] = S[t].filter((x) => !x.archived_at); }
  S.linksOk = Array.isArray(d.email_links);
  S.email_links = isCEO() && S.linksOk ? Object.fromEntries(d.email_links.map((x) => [x.key, x.url])) : {};
  S.notifications.sort((a, b) => (a.created_at < b.created_at ? 1 : -1));
  if (S.ui.filter.owner == null) S.ui.filter.owner = isCEO() ? 'mine' : 'all';
  if (S.ui.todayScope == null) S.ui.todayScope = isCEO() ? 'mine' : 'all';
}

let channel = null;
function subscribe() {
  if (DEMO || !sb) return;
  channel = sb.channel('office-' + S.profile.id);
  channel.on('postgres_changes', { event: '*', schema: 'public', table: 'profiles' }, (p) => { if (p.new?.id) { mut++; upsert(S.profiles, p.new); if (p.new.id === S.profile.id) Object.assign(S.profile, p.new); softRender(); } });
  channel.on('postgres_changes', { event: '*', schema: 'public', table: 'ai_state' }, (p) => { if (p.new && p.new.id) { mut++; S.ai_state = p.new; softRender(); } });
  ['tasks', 'approvals', 'reports', 'events', 'companies', 'email_alerts', 'ai_questions', 'task_files', 'item_files'].forEach((t) =>
    channel.on('postgres_changes', { event: '*', schema: 'public', table: t }, (p) => {
      mut++;
      if (p.eventType === 'DELETE') S[t] = S[t].filter((x) => x.id !== p.old.id);
      else place(t, p.new);
      if (ORDER[t]) S[t].sort(ORDER[t]); // a new report or question goes to the top, where the page expects it
      softRender();
    }));
  if (isCEO() && S.linksOk) channel.on('postgres_changes', { event: '*', schema: 'public', table: 'email_links' }, (p) => { if (p.new?.key) { S.email_links[p.new.key] = p.new.url; softRender(); } });
  channel.on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'notifications', filter: `recipient=eq.${S.profile.id}` }, (p) => {
    mut++;
    if (!S.notifications.some((n) => n.id === p.new.id)) S.notifications.unshift(p.new);
    alertNew([p.new]);
    if (p.new.kind === 'member_joined') refreshMembers();
    softRender();
  });
  // when the live link drops and comes back, whatever changed in between is fetched again
  channel.subscribe((status) => { if (status === 'SUBSCRIBED') { if (rtDown) resync(true); rtDown = false; } else rtDown = true; });
}
let rtDown = false, lastSync = Date.now(), syncing = false, hiddenAt = 0;
// catch up after sleep, lost internet or a dropped live link (photos are kept, not downloaded again)
async function resync(force = false) {
  if (DEMO || !sb || !S.profile || syncing || navigator.onLine === false) return;
  if (!force && Date.now() - lastSync < 60000) return;
  syncing = true;
  try {
    await loadData({ light: true });
    lastSync = Date.now();
    if (!S.profile) { leave('removed'); return; }
    alertNew(S.notifications, { summary: true });
    softRender();
    if (isCEO() && route().id === 'settings') refreshMembers(); // the visits made in the meantime too
  } catch (e) { console.error(e); } finally { syncing = false; }
}
// the account was removed, or the session ended: back to the sign-in page with a clear line
async function leave(why) {
  if (S.leaving) return; S.leaving = true;
  try { sessionStorage.setItem('bye', why); } catch (e) { /* ignore */ }
  if (why === 'removed') { try { await sb.auth.signOut({ scope: 'local' }); } catch (e) { /* ignore */ } }
  location.hash = ''; location.reload();
}
window.addEventListener('online', () => { resync(true); checkVersion(true); });

/* ------------------------------------------------------------------ a new version was published */
let newVersion = 0, lastVerCheck = 0, lastActive = Date.now(), updTimer = 0;
['pointerdown', 'keydown', 'wheel', 'touchstart'].forEach((ev) => window.addEventListener(ev, () => { lastActive = Date.now(); }, { passive: true }));
async function checkVersion(force = false) {
  if (DEMO || newVersion || navigator.onLine === false || (!force && Date.now() - lastVerCheck < 4 * 60000)) return;
  lastVerCheck = Date.now();
  try {
    const html = await fetch('index.html?ts=' + Date.now(), { cache: 'no-store' }).then((r) => (r.ok ? r.text() : ''));
    const m = html.match(/app\.js\?v=(\d+)/);
    if (!m || Number(m[1]) <= VERSION) return;
    newVersion = Number(m[1]);
    showUpdateBar();
    clearInterval(updTimer); updTimer = setInterval(autoUpdate, 20000); autoUpdate();
  } catch (e) { /* offline: the next check tries again */ }
}
function showUpdateBar() {
  if (!newVersion || $('#update-bar')) return;
  const el = document.createElement('div'); el.id = 'update-bar'; el.className = 'update-bar'; el.setAttribute('role', 'status');
  el.innerHTML = `${ic('refresh')}<span>${T('يوجد تحديث جديد للمكتب', 'A new version of the office is ready')}</span><button class="btn btn-gold btn-sm" type="button" data-act="update-now">${T('حدّث الآن', 'Update now')}</button>`;
  document.body.appendChild(el);
}
// text typed in the page itself and not sent yet (passwords aside: a password manager may fill those by itself)
const pageDirty = () => { const app = $('#app'); if (!S.profile || !app) return false; const k = keepUI(app); return Object.keys(k.vals).some((id) => { const el = document.getElementById(id); return el && el.type !== 'password'; }); };
// the page updates itself only when nothing would be lost: no open form, nothing typed, and nobody using it right now
function autoUpdate() {
  if (!newVersion || sheetEl || typingNow() || pageDirty()) return;
  let tried = 0; try { const [v, t] = (sessionStorage.getItem('upd') || '').split(':'); if (Number(v) === newVersion) tried = Number(t) || 0; } catch (e) { /* ignore */ }
  if (tried && Date.now() - tried < 15 * 60000) return; // reloaded for this version a moment ago and still old: wait; the button still works
  if (document.visibilityState === 'hidden' || Date.now() - lastActive > 90000) applyUpdate();
}
function applyUpdate() {
  if (!newVersion) return;
  S.leaving = true;
  try { sessionStorage.setItem('upd', newVersion + ':' + Date.now()); } catch (e) { /* ignore */ }
  const go = () => location.replace(location.pathname + '?u=' + newVersion + location.hash);
  const reg = navigator.serviceWorker && navigator.serviceWorker.getRegistration ? navigator.serviceWorker.getRegistration() : Promise.resolve(null);
  reg.then((r) => (r ? r.update() : null)).catch(() => {}).then(go);
}
// leaving the page with unsaved text: the browser asks first
window.addEventListener('beforeunload', (e) => { if (!S.leaving && S.profile && (sheetDirty() || pageDirty())) { e.preventDefault(); e.returnValue = ''; } });
function demoVisits() {
  const now = Date.now(), m = 60000, ea = (S.profiles.find((p) => p.role === 'ea') || {}).id, ceo = S.profile?.id;
  const v = (u, startAgoMin, lenMin, device) => ({ user_id: u, started_at: new Date(now - startAgoMin * m).toISOString(), last_ping_at: new Date(now - (startAgoMin - lenMin) * m).toISOString(), device });
  return [v(ceo, 30, 30, 'desktop'), v(ea, 95, 52, 'desktop'), v(ea, 1500, 75, 'mobile'), v(ea, 1700, 20, 'desktop')];
}
// time on the site, from the visits the heartbeat records (one ping a minute while the page is in front)
const visitMs = (v) => new Date(v.last_ping_at) - new Date(v.started_at) + 60000;
function durText(ms) {
  const mins = Math.max(1, Math.round(ms / 60000)), h = Math.floor(mins / 60), mm = mins % 60;
  const H = (n) => plural(n, ['', T('ساعة', '1 hour'), T('ساعتان', '2 hours'), T('ساعات', 'hours'), T('ساعة', 'hours')]);
  const M = (n) => plural(n, ['', T('دقيقة', '1 min'), T('دقيقتان', '2 min'), T('دقائق', 'min'), T('دقيقة', 'min')]);
  return h ? (mm ? `${H(h)} ${T('و', 'and')} ${M(mm)}` : H(h)) : M(mins);
}
function activityOf(id) {
  if (!S.visits) return null;
  const mine = S.visits.filter((v) => v.user_id === id);
  const week0 = Date.now() - 7 * 864e5;
  const sum = (list) => list.reduce((a, v) => a + visitMs(v), 0);
  const last = mine[0] || null;
  return {
    visits: mine, last,
    lastPing: last ? last.last_ping_at : null,
    online: !!last && Date.now() - new Date(last.last_ping_at) < 150000,
    today: sum(mine.filter((v) => dKey(new Date(v.last_ping_at)) === todayKey())),
    week: sum(mine.filter((v) => new Date(v.last_ping_at) >= week0)),
    weekDays: new Set(mine.filter((v) => new Date(v.last_ping_at) >= week0).map((v) => dKey(new Date(v.started_at)))).size,
  };
}
const clockOf = (iso) => fmtTime(iso);
// heartbeat: tells the office "I'm here" once a minute while the page is open and in front
const HB_DEVICE = /Mobi|Android|iPhone|iPad/i.test(navigator.userAgent) ? 'mobile' : 'desktop';
function heartbeat() {
  if (DEMO || !sb || !S.profile || document.visibilityState !== 'visible') return;
  sb.rpc('heartbeat', { p_device: HB_DEVICE }).then(() => {}, () => {});
  if (isCEO() && route().id === 'settings' && !sheetEl) refreshVisits();
}
document.addEventListener('visibilitychange', () => {
  if (document.visibilityState === 'hidden') { hiddenAt = Date.now(); return; }
  heartbeat();
  if (hiddenAt && Date.now() - hiddenAt > 90000) resync(true);
  checkVersion();
});
const VISIT_COLS = 'user_id,started_at,last_ping_at,device';
// the full users picture: on opening Settings, on Refresh, and after an invite or a removal
async function refreshMembers() {
  if (!isCEO()) return;
  try {
    S.members = await api.rpc('list_members');
    if (!DEMO && sb) {
      const [r, v] = await Promise.all([sb.from('profiles').select(PROFILE_COLS), sb.from('user_visits').select(VISIT_COLS).gte('last_ping_at', new Date(Date.now() - 30 * 864e5).toISOString()).order('started_at', { ascending: false }).limit(3000)]);
      if (!r.error) { const pic = new Map(S.profiles.map((x) => [x.id, x.avatar])); S.profiles = r.data.map((x) => ({ ...x, avatar: pic.get(x.id) ?? null })); }
      S.visits = v.error ? null : v.data;
    } else S.visits = demoVisits();
  } catch (e) { console.error(e); }
  if (!sheetEl) softRender();
}
// the minute tick on Settings: only visits that moved in the last minutes, then only the users list is redrawn
async function refreshVisits() {
  if (!isCEO() || DEMO || !sb) return;
  if (!S.visits) return refreshMembers();
  try {
    const r = await sb.from('user_visits').select(VISIT_COLS).gte('last_ping_at', new Date(Date.now() - 6 * 60000).toISOString()).order('started_at', { ascending: false }).limit(60);
    if (r.error) return;
    const key = (v) => v.user_id + '|' + v.started_at, map = new Map(S.visits.map((v) => [key(v), v]));
    r.data.forEach((v) => map.set(key(v), v));
    S.visits = [...map.values()].sort((a, b) => (a.started_at < b.started_at ? 1 : -1));
    drawUsersList();
  } catch (e) { console.error(e); }
}
function drawUsersList() {
  const box = $('#users-list'); if (!box || sheetEl) return;
  const a = document.activeElement, sel = window.getSelection ? window.getSelection() : null;
  if ((a && a.tagName === 'INPUT' && box.contains(a)) || (sel && !sel.isCollapsed && sel.anchorNode && box.contains(sel.anchorNode))) return; // leave a selection alone
  const keep = keepUI(box);
  box.innerHTML = usersListHTML();
  restoreUI(box, keep);
}
/* keep what is being typed, the focused field and any opened list when the page redraws itself */
function keepUI(root) {
  const k = { vals: {}, open: [], scroll: {}, focus: null };
  root.querySelectorAll('input[id], textarea[id]').forEach((el) => {
    if (['file', 'hidden', 'checkbox', 'radio'].includes(el.type) || el.readOnly) return;
    if (el.value !== el.defaultValue) k.vals[el.id] = el.value;
  });
  root.querySelectorAll('details[data-k][open]').forEach((d) => { k.open.push(d.dataset.k); const o = d.querySelector('ol'); if (o && o.scrollTop) k.scroll[d.dataset.k] = o.scrollTop; });
  const a = document.activeElement;
  if (a && a.id && root.contains(a) && (a.tagName === 'INPUT' || a.tagName === 'TEXTAREA')) {
    k.focus = { id: a.id };
    try { k.focus.s = a.selectionStart; k.focus.e = a.selectionEnd; } catch (e) { /* some fields have no caret */ }
  }
  return k;
}
function restoreUI(root, k) {
  const byId = (id) => root.querySelector('#' + CSS.escape(id));
  Object.entries(k.vals).forEach(([id, v]) => { const el = byId(id); if (el && !el.readOnly) el.value = v; });
  k.open.forEach((key) => { const d = root.querySelector(`details[data-k="${CSS.escape(key)}"]`); if (d) { d.open = true; const o = d.querySelector('ol'); if (o && k.scroll[key]) o.scrollTop = k.scroll[key]; } });
  if (k.focus) { const el = byId(k.focus.id); if (el) { el.focus({ preventScroll: true }); try { if (k.focus.s != null) el.setSelectionRange(k.focus.s, k.focus.e); } catch (e) { /* ignore */ } } }
}
let rt = null, lastType = 0, softWait = false;
const TYPE_IDLE = 12000;
const typingNow = () => { const a = document.activeElement; return !!a && (a.tagName === 'INPUT' || a.tagName === 'TEXTAREA') && !a.readOnly && !!a.closest('#app') && Date.now() - lastType < TYPE_IDLE; };
// redraw after a change that came from outside (the other user, a timer): never in the middle of typing
const softRender = () => {
  clearTimeout(rt);
  rt = setTimeout(() => {
    if (typingNow()) { softWait = true; rt = setTimeout(softRender, TYPE_IDLE - (Date.now() - lastType) + 150); return; }
    softWait = false; render();
  }, 120);
};
document.addEventListener('focusin', (e) => { if (e.target.closest && e.target.closest('#app') && (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA')) lastType = Date.now(); });
document.addEventListener('focusout', () => { if (softWait) softRender(); });
let lastNarrow = window.innerWidth < 760;
window.addEventListener('resize', () => { const n = window.innerWidth < 760; if (n !== lastNarrow) { lastNarrow = n; softRender(); } });

/* ------------------------------------------------------------------ backdrop */
function drawBackdrop() {
  const W = 1600, H = 1000;
  const sets = [{ x: 1380, y: 110, n: 15, r0: 36, dr: 30, s: 1.3 }, { x: 140, y: 930, n: 13, r0: 46, dr: 36, s: 2.7 }, { x: 900, y: 1150, n: 6, r0: 160, dr: 44, s: 4.1 }];
  let paths = '';
  for (const c of sets) {
    for (let k = 0; k < c.n; k++) {
      const r = c.r0 + k * c.dr; const pts = [];
      for (let i = 0; i < 64; i++) {
        const a = (i / 64) * Math.PI * 2;
        const rr = r * (1 + 0.13 * Math.sin(3 * a + c.s + k * 0.28) + 0.07 * Math.sin(5 * a - k * 0.21 + c.s * 2) + 0.035 * Math.sin(9 * a + c.s));
        pts.push({ x: c.x + Math.cos(a) * rr * 1.12, y: c.y + Math.sin(a) * rr });
      }
      pts.push(pts[0], pts[1], pts[2]);
      const op = (0.11 - k * 0.006).toFixed(3);
      paths += `<path d="${smooth(pts)}" fill="none" stroke="rgba(201,162,75,${Math.max(0.025, op)})" stroke-width="${k % 5 === 0 ? 1.4 : 0.9}"/>`;
    }
  }
  $('#backdrop').innerHTML = `<svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid slice">${paths}</svg>`;
}
function smooth(pts, k = 1) {
  let d = `M${pts[0].x.toFixed(1)},${pts[0].y.toFixed(1)}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[i - 1] || pts[i], p1 = pts[i], p2 = pts[i + 1], p3 = pts[i + 2] || p2;
    const c1x = p1.x + ((p2.x - p0.x) / 6) * k, c1y = p1.y + ((p2.y - p0.y) / 6) * k;
    const c2x = p2.x - ((p3.x - p1.x) / 6) * k, c2y = p2.y - ((p3.y - p1.y) / 6) * k;
    d += ` C${c1x.toFixed(1)},${c1y.toFixed(1)} ${c2x.toFixed(1)},${c2y.toFixed(1)} ${p2.x.toFixed(1)},${p2.y.toFixed(1)}`;
  }
  return d;
}

/* ------------------------------------------------------------------ ridge hero */
function ridgeHTML(stats) {
  const comps = S.companies.filter((c) => !c.archived);
  const narrow = window.innerWidth < 760;
  const W = narrow ? 560 : 1000, H = 230, base = H - 4, n = Math.max(comps.length, 1), step = W / n;
  const hMin = narrow ? 30 : 44, hRange = narrow ? 70 : 116;
  const max = Math.max(4, ...comps.map((c) => stats[c.id]?.open || 0));
  const peaks = comps.map((c, i) => {
    const open = stats[c.id]?.open || 0;
    const pos = step * (i + 0.5);
    const x = (isAr() ? W - pos : pos) + (hash(c.id) - 0.5) * step * 0.18;
    const y = base - (hMin + (open / max) * hRange) - hash(c.id + 'y') * 10;
    return { c, x, y, open, late: stats[c.id]?.late || 0, i };
  }).sort((a, b) => a.x - b.x);
  const layer = (pk, edge, k = 0.62) => {
    const pts = [{ x: -10, y: base - edge }];
    pk.forEach((p, j) => {
      const hgt = base - p.y, r1 = hash(p.c.id + 'a' + edge), r2 = hash(p.c.id + 'b' + edge), r3 = hash(p.c.id + 'c' + edge);
      pts.push({ x: p.x - step * 0.3, y: p.y + hgt * (0.62 + r1 * 0.12) });
      pts.push({ x: p.x - step * (0.17 + r2 * 0.04), y: p.y + hgt * (0.34 + r3 * 0.12) });
      pts.push({ x: p.x - step * 0.12, y: p.y + hgt * (0.3 + r1 * 0.06) });
      pts.push({ x: p.x - step * 0.05, y: p.y + hgt * 0.1 });
      pts.push({ x: p.x, y: p.y });
      pts.push({ x: p.x + step * 0.06, y: p.y + hgt * (0.16 + r2 * 0.08) });
      pts.push({ x: p.x + step * (0.12 + r3 * 0.04), y: p.y + hgt * (0.33 + r1 * 0.1) });
      pts.push({ x: p.x + step * (0.17 + r3 * 0.04), y: p.y + hgt * (0.27 + r2 * 0.1) });
      pts.push({ x: p.x + step * 0.29, y: p.y + hgt * (0.66 + r3 * 0.1) });
      if (j < pk.length - 1) pts.push({ x: (p.x + pk[j + 1].x) / 2, y: base - 12 - r2 * 16 });
    });
    pts.push({ x: W + 10, y: base - edge });
    return smooth(pts, k);
  };
  const back1 = peaks.map((p, j) => ({ ...p, x: p.x + step * 0.5, y: base - (base - peaks[(j + 3) % peaks.length].y) * 0.72 - 18 }));
  const back2 = peaks.map((p, j) => ({ ...p, x: p.x - step * 0.28, y: base - (base - peaks[(j + 5) % peaks.length].y) * 0.92 - 26 }));
  const front = layer(peaks, 22), b1 = layer(back1, 30), b2 = layer(back2, 40);
  const close = (d) => `${d} L${W + 10},${H + 5} L-10,${H + 5} Z`;
  const svg = `<svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="none" aria-hidden="true">
    <defs>
      <linearGradient id="rgStroke" x1="0" x2="1"><stop offset="0" stop-color="#8A6A2A"/><stop offset=".35" stop-color="#EBCB7E"/><stop offset=".7" stop-color="#C9A24B"/><stop offset="1" stop-color="#8A6A2A"/></linearGradient>
      <linearGradient id="rgFill" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#C9A24B" stop-opacity=".34"/><stop offset=".55" stop-color="#7A5C24" stop-opacity=".16"/><stop offset="1" stop-color="#14110E" stop-opacity="0"/></linearGradient>
      <linearGradient id="rgBack" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2C251D"/><stop offset="1" stop-color="#1A1612"/></linearGradient>
    </defs>
    <path class="ridge-back" d="${close(b2)}" fill="url(#rgBack)" opacity=".7"/>
    <path class="ridge-back" d="${b2}" fill="none" stroke="rgba(201,162,75,.16)" stroke-width="1" vector-effect="non-scaling-stroke"/>
    <path class="ridge-back" d="${close(b1)}" fill="url(#rgBack)"/>
    <path class="ridge-back" d="${b1}" fill="none" stroke="rgba(201,162,75,.28)" stroke-width="1.2" vector-effect="non-scaling-stroke"/>
    <path class="ridge-fill" d="${close(front)}" fill="url(#rgFill)"/>
    <path class="ridge-front rg-front" d="${front}" fill="none" stroke="url(#rgStroke)" stroke-width="2.2" stroke-linejoin="round" vector-effect="non-scaling-stroke"/>
    <path class="rg-trail2" d="${front}" fill="none" stroke="#EBCB7E" stroke-width="3.2" stroke-linecap="round" opacity="0"/>
    <path class="rg-trail" d="${front}" fill="none" stroke="#FFF1C9" stroke-width="3.4" stroke-linecap="round" opacity="0"/>
  </svg>`;
  const labels = peaks.map((p) => `<button class="peak-label" data-act="peak" data-id="${p.c.id}" style="right:${((W - p.x) / W) * 100}%;top:${((p.y - 6) / H) * 100}%;--i:${p.i}" aria-label="${esc(coLabel(p.c, false))}: ${p.open}">
      ${p.late ? '<i></i>' : ''}<b class="${p.open ? '' : 'zero'}">${p.open}</b><small>${esc(coLabel(p.c))}</small></button>`).join('');
  const traveler = `<div class="rg-traveler" aria-hidden="true"><svg viewBox="-22 -22 44 44"><circle class="rg-pulse" r="5" fill="none" stroke="#EBCB7E" stroke-width="1.1"/><circle r="5" fill="url(#coreG)"/></svg></div>`;
  return `<div class="ridge-wrap" data-w="${W}" data-h="${H}" data-peaks="${peaks.map((p) => p.x.toFixed(1) + ':' + p.y.toFixed(1)).join(',')}"><div class="sun" style="${isAr() ? 'left' : 'right'}:18%"></div>${svg}${labels}${traveler}</div>`;
}

/* ------------------------------------------------------------------ derived */
function scopeTasks(scope) { return S.tasks.filter((t) => (scope === 'all' ? true : t.owner === mineRole())); }
function computeToday(scope) {
  const Tk = todayKey();
  const list = scopeTasks(scope).filter(isOpen);
  const overdue = list.filter((t) => t.due_date && t.due_date < Tk).sort(sortTasks);
  const today = list.filter((t) => t.due_date === Tk).sort(sortTasks);
  const soon = list.filter((t) => t.due_date && t.due_date > Tk && t.due_date <= addDays(Tk, 3)).sort(sortTasks);
  const doneToday = S.tasks.filter((t) => t.status === 'done' && t.done_at && dKey(new Date(t.done_at)) === Tk);
  const events = S.events.filter((e) => dKey(new Date(e.starts_at)) === Tk).sort((a, b) => (a.starts_at < b.starts_at ? -1 : 1));
  const pending = S.approvals.filter((a) => a.status === 'pending').sort((a, b) => (a.urgency === b.urgency ? (a.created_at < b.created_at ? 1 : -1) : a.urgency === 'urgent' ? -1 : 1));
  return { overdue, today, soon, doneToday, events, pending };
}
function companyStats() {
  const Tk = todayKey(), st = {};
  for (const t of S.tasks) {
    if (!t.company_id || !isOpen(t)) continue;
    const s = (st[t.company_id] ||= { open: 0, late: 0 });
    s.open++; if (t.due_date && t.due_date < Tk) s.late++;
  }
  return st;
}
const unreadReports = () => S.reports.filter((r) => !r.seen_at).length;
const reportToday = () => S.reports.find((r) => r.report_date === todayKey());
const unreadNotifs = () => S.notifications.filter((n) => !n.read_at).length;
// inline !important so the rings still pulse when the device asks for reduced motion (he wants them to pulse)
const bellRings = () => { const d = (Date.now() % 2600) / 1000, a = (x) => `animation:bellRing 2.6s cubic-bezier(.2,.6,.35,1) -${x.toFixed(2)}s infinite !important`; return `<span class="bell-rings" aria-hidden="true"><i style="${a(d)}"></i><i style="${a((d + 1.3) % 2.6)}"></i></span>`; };

/* ------------------------------------------------------------------ shell */
const ROUTES = () => [
  { id: 'today', label: T('اليوم', 'Today'), icon: 'sun' },
  { id: 'tasks', label: T('المهام', 'Tasks'), icon: 'list' },
  { id: 'calendar', label: T('التقويم', 'Calendar'), icon: 'cal' },
  { id: 'approvals', label: T('الموافقات', 'Approvals'), icon: 'stamp' },
  { id: 'reports', label: T('التقارير', 'Reports'), icon: 'doc' },
  { id: 'eyes', label: 'AI Eyes', icon: 'eye' },
];
function route() {
  const h = location.hash.startsWith('#/') ? location.hash.slice(2) : 'today';
  const [id, q] = h.split('?');
  return { id: ROUTES().some((r) => r.id === id) || id === 'settings' ? id : 'today', q: new URLSearchParams(q || '') };
}
function navCounts() {
  const d = computeToday('mine');
  const all = computeToday('all');
  return {
    today: { n: d.overdue.length, hot: d.overdue.length > 0 },
    tasks: { n: scopeTasks('mine').filter(isOpen).length },
    calendar: { n: all.events.length },
    approvals: { n: all.pending.length, hot: isCEO() && all.pending.length > 0 },
    reports: isCEO() ? { n: unreadReports(), hot: unreadReports() > 0 } : { n: reportToday() ? 0 : 1, hot: false },
    eyes: (() => { const fresh = S.email_alerts.filter((a) => a.status === 'new'); return { n: fresh.length, hot: fresh.some((a) => a.level === 'critical') }; })(),
  };
}
const brandText = () => `<div class="brand-text"><b>${T('المكتب التنفيذي', 'Executive Office')}</b><span>Master Global</span></div>`;
const langBtn = () => `<button class="lang-btn" data-act="lang" aria-label="${T('English', 'العربية')}" title="${T('English', 'العربية')}">${isAr() ? 'EN' : 'ع'}</button>`;
function shellHTML(r, body) {
  const nc = navCounts();
  const me = S.profile;
  const initial = (firstName(me).replace(/^(د\.|Dr\.)\s*/, '') || '?').charAt(0);
  const un = unreadNotifs();
  const role = isCEO() ? T('الرئيس التنفيذي', 'Chief Executive') : T('المديرة التنفيذية', 'Executive Assistant');
  return `<div class="shell">
    <aside class="sidebar">
      <div class="brand">${brandMark()}${brandText()}</div>
      <nav class="nav">${ROUTES().map((x) => `<a href="#/${x.id}" class="${r.id === x.id ? 'on' : ''}">${ic(x.icon)}<span>${x.label}</span>${nc[x.id].n ? `<span class="count ${nc[x.id].hot ? 'hot' : ''}">${nc[x.id].n}</span>` : ''}</a>`).join('')}</nav>
      <div class="side-foot">
        <nav class="nav"><a href="#/settings" class="${r.id === 'settings' ? 'on' : ''}">${ic('gear')}<span>${T('الإعدادات', 'Settings')}</span></a></nav>
        <div class="me">${faceHTML(me, 'avatar', initial)}<div><b>${esc(displayName(me) || me.email)}</b><span>${role}</span></div></div>
      </div>
    </aside>
    <main class="main">
      <header class="topbar">
        <div class="brand">${brandMark()}${brandText()}</div>
        <div class="top-actions">
          ${DEMO ? `<a class="btn btn-ghost btn-sm" href="?demo=${isCEO() ? 'ea' : 'ceo'}">${isCEO() ? T('عرض المديرة', 'Assistant view') : T('عرض المدير', 'CEO view')}</a>` : ''}
          <button class="btn btn-gold btn-sm top-add" data-act="quick-add">${ic('plus')}${T('إضافة', 'Add')}</button>
          ${langBtn()}
          <button class="icon-btn bell-btn" data-act="notif-toggle" aria-label="${T('التنبيهات', 'Alerts')}">${un ? bellRings() : ''}${ic('bell')}${un ? `<span class="badge">${un}</span>` : ''}</button>
          <a class="icon-btn" href="#/settings" aria-label="${T('الإعدادات', 'Settings')}">${faceHTML(me, 'avatar', initial)}</a>
        </div>
      </header>
      <div id="view">${body}</div>
    </main>
    <nav class="tabbar">${ROUTES().map((x) => `<a href="#/${x.id}" class="tab ${r.id === x.id ? 'on' : ''}">${ic(x.icon)}<span>${x.label}</span>${nc[x.id].hot ? '<i class="dot"></i>' : ''}</a>`).join('')}</nav>
    <button class="fab" data-act="quick-add" aria-label="${T('إضافة', 'Add')}">${ic('plus')}</button>
  </div>`;
}

function render() {
  if (!S.profile) return;
  const r = route();
  const views = { today: viewToday, tasks: viewTasks, calendar: viewCalendar, approvals: viewApprovals, reports: viewReports, eyes: viewEyes, settings: viewSettings };
  const y = window.scrollY, app = $('#app'), keep = render.last === r.id ? keepUI(app) : null;
  app.innerHTML = shellHTML(r, views[r.id](r));
  if (keep) restoreUI(app, keep);
  if (app.querySelector('.card-files')) signLinks(app);
  if (render.last === r.id) window.scrollTo(0, y);
  render.last = r.id;
  if (S.ui.notifOpen) renderNotifPanel();
  if (r.id === 'reports' && isCEO()) markReportsSeen();
  Motion.attach();
}

/* ------------------------------------------------------------------ components */
function taskHTML(t, { actions = true } = {}) {
  const due = dueLabel(t);
  const doing = t.status === 'doing', arch = !!t.archived_at, nf = fileCount(t.id);
  return `<article class="task ${doing ? 'is-doing' : ''} ${t.status === 'done' ? 'is-done' : ''} ${arch ? 'is-archived' : ''}" style="--c:${esc(coColor(t.company_id))}">
    <div class="task-row">
      ${arch ? `<span class="check arch" aria-hidden="true">${ic('archive')}</span>` : `<button class="check" data-act="${t.status === 'done' ? 'task-reopen' : 'task-done'}" data-id="${t.id}" aria-label="${t.status === 'done' ? T('إعادة فتح', 'Reopen') : T('تم', 'Done')}">${ic('check')}</button>`}
      <div class="task-body" data-act="task-open" data-id="${t.id}">
        <h4 dir="auto">${esc(t.title)}</h4>
        <div class="meta">
          <span class="co" style="--c:${esc(coColor(t.company_id))}"><span class="cdot"></span>${esc(coName(t.company_id))}</span>
          <span class="${due.cls}">${ic('clock')}${esc(due.text)}</span>
          ${doing ? `<span class="doing-pill">${T('قيد التنفيذ', 'In progress')}</span>` : ''}
          ${t.status === 'waiting' ? `<span class="owner-tag">${T('بانتظار طرف آخر', 'Waiting on others')}</span>` : ''}
          ${ownerTag(t)}
          ${t.repeat && REPEAT()[t.repeat] ? `<span class="rep-tag" title="${T('مهمة متكررة', 'Recurring task')}">${ic('refresh')}${REPEAT()[t.repeat]}</span>` : ''}
          ${nf ? `<span class="att" title="${T('مرفقات', 'Attachments')}">${ic('clip')}${nf}</span>` : ''}
          ${arch ? `<span class="arch-tag">${T('في الأرشيف', 'Archived')}</span>` : ''}
          ${t.postpone_count >= 2 && isOpen(t) ? `<span class="post-note">${T('أُجّلت ', 'Postponed ')}${N(t.postpone_count, ['', 'مرة', 'مرتين', 'مرات', 'مرة'], ['', 'once', 'times'])}</span>` : ''}
        </div>
      </div>
      ${t.priority === 'urgent' ? `<span class="prio prio-urgent">${T('عاجل', 'Urgent')}</span>` : t.priority === 'high' ? `<span class="prio prio-high">${T('مهم', 'High')}</span>` : ''}
    </div>
    ${arch ? `<div class="task-actions"><button class="act" data-act="task-restore" data-id="${t.id}">${ic('restore')}${T('استرجاع من الأرشيف', 'Restore')}</button></div>` : actions && isOpen(t) ? `<div class="task-actions">
      <button class="act act-done" data-act="task-done" data-id="${t.id}">${T('تم', 'Done')}</button>
      <button class="act" data-act="task-tomorrow" data-id="${t.id}">${ic('moon')}${T('للغد', 'Tomorrow')}</button>
      ${doing ? '' : `<button class="act act-start" data-act="task-start" data-id="${t.id}">${ic('play')}${T('نبدأ الآن', 'Start now')}</button>`}
    </div>` : ''}
  </article>`;
}
const emptyHTML = (text, btn) => `<div class="empty">${ic('spark')}<div>${text}</div>${btn || ''}</div>`;
const CUR = () => ({ SAR: T('ر.س', 'SAR'), AED: T('د.إ', 'AED'), USD: '$', EGP: T('ج.م', 'EGP') });
const ST = () => ({ pending: ['st-pending', T('بانتظار القرار', 'Awaiting decision')], approved: ['st-approved', T('تمت الموافقة', 'Approved')], rejected: ['st-rejected', T('مرفوض', 'Rejected')], info: ['st-info', T('مطلوب توضيح', 'Needs info')] });
function approvalHTML(a) {
  const st = ST()[a.status];
  const arch = !!a.archived_at;
  const decide = !arch && isCEO() && (a.status === 'pending' || a.status === 'info');
  return `<article class="appr ${a.urgency === 'urgent' && a.status === 'pending' ? 'urgent' : ''}">
    <div class="appr-top"><span class="co-tag" style="--c:${esc(coColor(a.company_id))}"><span class="cdot"></span>${esc(coName(a.company_id))}</span>
      <span>${a.urgency === 'urgent' && a.status === 'pending' ? `<span class="urgent-flag">${T('عاجل', 'Urgent')}</span> ` : ''}${relTime(a.created_at)}</span></div>
    <h4 dir="auto">${esc(a.title)}</h4>
    ${a.details ? `<p dir="auto">${esc(a.details)}</p>` : ''}
    ${a.amount != null ? `<div class="amount"><span>${fmtNum(a.amount)}</span><small>${esc(CUR()[a.currency] || a.currency || '')}</small></div>` : ''}
    ${filesOf('approval', a.id).length ? `<div class="files card-files" data-files>${filesOf('approval', a.id).map((f) => fileChip(f)).join('')}</div>` : ''}
    ${a.ceo_note ? `<div class="appr-note"><span class="dim">${T('ملاحظة المدير: ', 'CEO note: ')}</span><span dir="auto">${esc(a.ceo_note)}</span></div>` : ''}
    ${decide ? `<div class="appr-actions">
        <button class="btn btn-gold" data-act="appr-decide" data-v="approved" data-id="${a.id}">${ic('check')}${T('موافقة', 'Approve')}</button>
        <button class="btn btn-danger" data-act="appr-decide" data-v="rejected" data-id="${a.id}">${T('رفض', 'Reject')}</button>
        <button class="btn btn-ghost" data-act="appr-decide" data-v="info" data-id="${a.id}">${T('استفسار', 'Ask')}</button>
      </div>` : `<div style="margin-top:12px;display:flex;justify-content:space-between;align-items:center"><span class="status-chip ${st[0]}">${st[1]}</span>${arch ? `<span class="arch-tag">${T('في الأرشيف', 'Archived')}</span><button class="link-btn" data-act="appr-restore" data-id="${a.id}">${T('استرجاع', 'Restore')}</button>` : ''}${!arch && (a.status === 'approved' || a.status === 'rejected') ? `<button class="link-btn" data-act="appr-archive" data-id="${a.id}">${T('أرشفة', 'Archive')}</button>` : ''}${arch ? '' : a.status === 'pending' && !isCEO() ? `<button class="link-btn" data-act="appr-edit" data-id="${a.id}">${T('تعديل', 'Edit')}</button>` : ''}${!arch && a.status === 'info' && !isCEO() ? `<button class="link-btn" data-act="appr-resubmit" data-id="${a.id}">${T('أعيدي الإرسال', 'Resubmit')}</button>` : ''}</div>`}
  </article>`;
}
const KIND = () => ({ meeting: ['users', T('اجتماع', 'Meeting')], call: ['phone', T('مكالمة', 'Call')], travel: ['plane', T('سفر', 'Travel')], deadline: ['flag', T('موعد نهائي', 'Deadline')], personal: ['heart', T('شخصي', 'Personal')] });
function eventHTML(e) {
  const now = Date.now(), s = new Date(e.starts_at).getTime(), en = e.ends_at ? new Date(e.ends_at).getTime() : s + 36e5;
  const state = en < now ? 'past' : s <= now ? 'now' : '';
  const k = KIND()[e.kind], cal = isCal(e);
  return `<div class="ev ${state} ${e.archived_at ? 'cancelled' : ''}" data-act="ev-open" data-id="${e.id}">
    <div class="ev-time">${fmtTime(e.starts_at)}${e.ends_at ? `<small>${fmtTime(e.ends_at)}</small>` : ''}</div>
    <div class="ev-card" style="--c:${esc(coColor(e.company_id))}"><h5 dir="auto">${esc(cal ? guestOf(e) : e.title)}</h5>
      ${cal && e.topic ? `<p class="ev-topic" dir="auto">${esc(e.topic)}</p>` : ''}${cal && e.brief ? `<p class="ev-brief" dir="auto">${esc(e.brief)}</p>` : ''}
      <div class="meta">${e.archived_at ? `<span class="arch-tag">${T('ملغى', 'Cancelled')}</span>` : ''}${cal ? `<span class="cal-tag">${ic('cal')}${T('كالندلي', 'Calendly')}</span>${hasRecap(e) ? `<span class="cal-tag">${ic('doc')}${T('ملخص الاجتماع', 'Recap')}</span>` : ''}` : `<span>${ic(k?.[0] || 'cal')}${k?.[1] || ''}</span>`}${e.company_id ? `<span class="co" style="--c:${esc(coColor(e.company_id))}"><span class="cdot"></span>${esc(coName(e.company_id))}</span>` : ''}${e.location ? `<span dir="auto">${ic('pin')}${esc(e.location)}</span>` : ''}${filesOf('event', e.id).length ? `<span class="att" title="${T('مرفقات', 'Attachments')}">${ic('clip')}${filesOf('event', e.id).length}</span>` : ''}${safeUrl(e.meeting_url) ? `<a href="${esc(safeUrl(e.meeting_url))}" target="_blank" rel="noopener" onclick="event.stopPropagation()">${ic('link')}${T('رابط الاجتماع', 'Meeting link')}</a>` : ''}</div>
    </div></div>`;
}
const MOOD = () => ({ great: ['star', T('يوم ممتاز', 'Great day')], good: ['calm', T('يوم جيد', 'Good day')], busy: ['bolt', T('ضغط عمل', 'Busy day')], blocked: ['block', T('يوجد تعطّل', 'Blocked')] });
function reportHTML(r, { full = true } = {}) {
  const m = MOOD()[r.mood] || MOOD().good;
  const sec = (title, txt) => (txt && txt.trim() ? `<div class="report-sec"><h6>${title}</h6><p dir="auto">${esc(txt)}</p></div>` : '');
  return `<article class="report ${!r.seen_at && isCEO() ? 'unread' : ''}">
    <div class="report-head"><h4>${!r.seen_at && isCEO() ? '<span class="new-dot"></span> ' : ''}${esc(fmtDay(r.report_date))}</h4><span class="mood">${ic(m[0])}${m[1]}</span></div>
    ${r.summary ? `<p dir="auto" style="margin:0;font-size:15.5px">${esc(r.summary)}</p>` : ''}
    ${full ? sec(T('ما أُنجز', 'Done'), r.accomplished) + sec(T('ما زال معلقاً', 'Still pending'), r.pending) + sec(T('عوائق تحتاج تدخلك', 'Blockers needing you'), r.blockers) : ''}
    ${!isCEO() && r.report_date === todayKey() ? `<div style="margin-top:12px"><button class="link-btn" data-act="report-edit" data-id="${r.id}">${T('تعديل التقرير', 'Edit report')}</button></div>` : ''}
  </article>`;
}
function pulseHTML() {
  const Tk = todayKey(); const days = [];
  for (let i = 6; i >= 0; i--) days.push(addDays(Tk, -i));
  const counts = days.map((d) => S.tasks.filter((t) => t.status === 'done' && t.done_at && dKey(new Date(t.done_at)) === d).length);
  const max = Math.max(1, ...counts);
  const total = counts.reduce((a, b) => a + b, 0);
  return `<div class="pulse-chart">${days.map((d, i) => `<div title="${counts[i]}"><span style="height:${Math.max(4, (counts[i] / max) * 40)}px;${d === Tk ? '' : 'opacity:.6'}"></span><small>${Number(d.slice(8))}</small></div>`).join('')}</div>
    <p class="dim" style="margin:8px 0 0;font-size:13px">${T('أُنجزت ', '')}${N(total, ['لا مهام', 'مهمة واحدة', 'مهمتان', 'مهام', 'مهمة'], ['No tasks', '1 task', 'tasks'])}${T(' خلال آخر 7 أيام.', ' done in the last 7 days.')}</p>`;
}

/* ------------------------------------------------------------------ views */
// the nearest appointment in the coming day: who, what about, when, and the way in
function nextMeetHTML(e) {
  const live = new Date(e.starts_at).getTime() <= Date.now(), cal = isCal(e), join = safeUrl(e.meeting_url);
  return `<section class="panel next-meet" style="--c:${esc(coColor(e.company_id))}" data-act="ev-open" data-id="${e.id}">
    <div class="panel-head"><h2 class="h-section">${live ? T('اجتماع جارٍ الآن', 'Meeting in progress') : T('الاجتماع القادم', 'Next meeting')}</h2>${live ? '' : `<span class="nm-when">${esc(relTime(e.starts_at))}</span>`}</div>
    <h3 dir="auto">${esc(cal ? guestOf(e) : e.title)}</h3>
    ${cal && e.topic ? `<p class="nm-topic" dir="auto">${esc(e.topic)}</p>` : ''}${cal && e.brief ? `<p class="nm-brief" dir="auto">${esc(e.brief)}</p>` : ''}
    <div class="nm-foot"><span>${esc(fmtDay(dKey(new Date(e.starts_at)), { weekday: 'long' }))} ${fmtTime(e.starts_at)}${e.ends_at ? ` – ${fmtTime(e.ends_at)}` : ''}</span>${join ? `<a class="btn btn-gold btn-sm" href="${esc(join)}" target="_blank" rel="noopener" onclick="event.stopPropagation()">${ic('link')}${T('دخول الاجتماع', 'Join')}</a>` : ''}</div>
  </section>`;
}
function viewToday() {
  const scope = S.ui.todayScope;
  const d = computeToday(scope);
  const Tk = todayKey();
  const hour = riyadhHour();
  const fn = firstName(S.profile);
  const greet = (hour < 12 ? T('صباح الخير', 'Good morning') : T('مساء الخير', 'Good evening')) + (fn ? T('، ', ', ') + fn : '');
  const parts = [];
  if (d.overdue.length) parts.push(`<b>${N(d.overdue.length, ['', 'مهمة متأخرة', 'مهمتان متأخرتان', 'مهام متأخرة', 'مهمة متأخرة'], ['', '1 overdue task', 'overdue tasks'])}</b>`);
  if (d.today.length) parts.push(`<b>${N(d.today.length, ['', 'مهمة لليوم', 'مهمتان لليوم', 'مهام لليوم', 'مهمة لليوم'], ['', '1 task due today', 'tasks due today'])}</b>`);
  if (d.events.length) parts.push(`<b>${N(d.events.length, ['', 'موعد واحد', 'موعدان', 'مواعيد', 'موعداً'], ['', '1 appointment', 'appointments'])}</b>${T(' في التقويم', '')}`);
  if (d.pending.length) parts.push(isCEO()
    ? `<b>${N(d.pending.length, ['', 'طلب ينتظر قرارك', 'طلبان ينتظران قرارك', 'طلبات تنتظر قرارك', 'طلباً ينتظر قرارك'], ['', '1 request awaiting your decision', 'requests awaiting your decision'])}</b>`
    : `<b>${N(d.pending.length, ['', 'طلب بانتظار القرار', 'طلبان بانتظار القرار', 'طلبات بانتظار القرار', 'طلباً بانتظار القرار'], ['', '1 request awaiting a decision', 'requests awaiting a decision'])}</b>`);
  let summary = parts.length ? `${T('لديك ', 'You have ')}${joinList(parts)}.` : T('لا شيء متأخر ولا مستحق اليوم. يوم هادئ.', 'Nothing overdue or due today. A calm day.');
  if (!isCEO() && !reportToday()) summary += T(' ولم يُرفع تقرير اليوم بعد.', " Today's report hasn't been sent yet.");
  const reviewN = reviewList().length;
  const anim = !S.ui.animatedRidge; S.ui.animatedRidge = true;
  const latestReport = S.reports[0];
  const eaOpen = S.tasks.filter((t) => t.owner === 'ea' && isOpen(t)).length;
  const cst = companyStats();

  const hero = `<section class="hero ${anim ? 'ridge-anim' : ''}">
    <div class="hero-head">
      <h1 class="greet">${esc(greet)}</h1>
      <div class="dates"><span>${esc(fmtDay(Tk))}</span><span>${esc(fmtHijri())}</span></div>
      <p class="summary">${summary}</p>
      <div class="hero-cta">
        ${reviewN ? `<button class="btn btn-gold" data-act="review-start">${ic('spark')}${T('راجع غير المنجز', 'Review unfinished')} (${reviewN})</button>` : ''}
        <div class="seg" role="tablist"><button class="${scope === 'mine' ? 'on' : ''}" data-act="today-scope" data-v="mine">${T('مهامي', 'Mine')}</button><button class="${scope === 'all' ? 'on' : ''}" data-act="today-scope" data-v="all">${T('الكل', 'All')}</button></div>
      </div>
    </div>
    ${ridgeHTML(cst)}
    <div class="legend">${S.companies.filter((c) => !c.archived).map((c) => `<button data-act="peak" data-id="${c.id}" style="--c:${esc(c.color)}"><span class="cdot"></span>${esc(coLabel(c))} <em>${cst[c.id]?.open || 0}</em></button>`).join('')}</div>
  </section>`;

  const apprBlock = d.pending.length ? `<section>
      <div class="panel-head"><h2 class="h-section">${isCEO() ? T('يحتاج قرارك', 'Needs your decision') : T('بانتظار قرار المدير', 'Awaiting CEO decision')} <span class="count ${isCEO() ? 'hot' : ''}">${d.pending.length}</span></h2><a class="link-btn" href="#/approvals">${T('كل الطلبات', 'All requests')}</a></div>
      <div class="task-list">${d.pending.slice(0, 3).map(approvalHTML).join('')}</div></section>` : '';
  const overdueBlock = d.overdue.length ? `<section>
      <div class="panel-head"><h2 class="h-section">${T('متأخرة', 'Overdue')} <span class="count hot">${d.overdue.length}</span></h2></div>
      <div class="task-list">${d.overdue.map((t) => taskHTML(t)).join('')}</div></section>` : '';
  const todayBlock = `<section>
      <div class="panel-head"><h2 class="h-section">${T('مهام اليوم', 'Due today')} <span class="count">${d.today.length}</span></h2><button class="link-btn" data-act="new-task" data-due="0">${T('+ مهمة لليوم', '+ Task for today')}</button></div>
      <div class="task-list">${d.today.length ? d.today.map((t) => taskHTML(t)).join('') : emptyHTML(d.doneToday.length ? `${T('أنجزت ', 'You finished ')}${N(d.doneToday.length, ['', 'مهمة واحدة', 'مهمتين', 'مهام', 'مهمة'], ['', '1 task', 'tasks'])}${T(' اليوم. لا شيء آخر مستحق.', ' today. Nothing else is due.')}` : T('لا مهام مستحقة اليوم.', 'No tasks due today.'))}</div></section>`;
  const soonBlock = d.soon.length ? `<section>
      <div class="panel-head"><h2 class="h-section">${T('الأيام الثلاثة القادمة', 'Next three days')} <span class="count">${d.soon.length}</span></h2><a class="link-btn" href="#/tasks">${T('كل المهام', 'All tasks')}</a></div>
      <div class="task-list">${d.soon.slice(0, 5).map((t) => taskHTML(t, { actions: false })).join('')}</div></section>` : '';

  const inviteNudge = isCEO() && !eaProfile() ? `<section class="panel invite-nudge"><div class="panel-head"><h2 class="h-section">${pendingInv() ? T('الدعوة بانتظار المديرة', 'Invite awaiting your assistant') : T('ادعُ المديرة التنفيذية', 'Invite your assistant')}</h2></div><p class="muted" style="margin:0 0 12px;font-size:14px">${pendingInv() ? T('أُنشئت الدعوة ولم تدخل بعد. يمكنك إعادة إرسالها.', "The invite is ready but she hasn't joined yet. You can send it again.") : T('رابط دعوة واحد ترسله لها، فتضع كلمة مرورها وتبدأ ترتيب مهامك.', 'Send her one invite link; she sets her own password and starts organizing your tasks.')}</p><a class="btn btn-line btn-block" href="#/settings">${ic('users')}${pendingInv() ? T('عرض الدعوة', 'View invite') : T('إنشاء الدعوة', 'Create invite')}</a></section>` : '';
  const nowMs = Date.now();
  const nextEv = S.events.filter((e) => new Date(e.ends_at || e.starts_at).getTime() > nowMs && new Date(e.starts_at).getTime() - nowMs < 24 * 36e5).sort((a, b) => (a.starts_at < b.starts_at ? -1 : 1))[0];
  const nextBlock = nextEv ? nextMeetHTML(nextEv) : '';
  const evBlock = `<section class="panel">
      <div class="panel-head"><h2 class="h-section">${T('مواعيد اليوم', "Today's schedule")}</h2><button class="link-btn" data-act="new-event">${T('+ موعد', '+ Event')}</button></div>
      ${d.events.length ? `<div class="timeline">${d.events.map(eventHTML).join('')}</div>` : `<p class="dim" style="margin:0">${T('لا مواعيد اليوم.', 'No events today.')}</p>`}</section>`;
  const repBlock = `<section class="panel">
      <div class="panel-head"><h2 class="h-section">${isCEO() ? T('آخر تقرير من المديرة', "Assistant's latest report") : T('تقرير اليوم', "Today's report")}</h2><a class="link-btn" href="#/reports">${T('التقارير', 'Reports')}</a></div>
      ${!isCEO() && !reportToday() ? `<p class="muted" style="margin:0 0 12px">${T('لم يُرفع تقرير اليوم بعد. يُجهَّز تلقائياً مما أُنجز اليوم.', "Today's report hasn't been sent. It is pre-filled from what was done today.")}</p><button class="btn btn-gold btn-block" data-act="new-report">${ic('doc')}${T('اكتبي تقرير اليوم', "Write today's report")}</button>`
        : latestReport ? reportHTML(isCEO() ? latestReport : reportToday() || latestReport, { full: false }) : `<p class="dim" style="margin:0">${T('لم تصل تقارير بعد.', 'No reports yet.')}</p>`}</section>`;
  const pulseBlock = `<section class="panel"><div class="panel-head"><h2 class="h-section">${T('نبض الإنجاز', 'Progress pulse')}</h2></div>${pulseHTML()}
      ${isCEO() && eaOpen ? `<p class="muted" style="margin:10px 0 0;font-size:13.5px">${T('المديرة تتابع ', 'Your assistant is following ')}${N(eaOpen, ['', 'مهمة واحدة', 'مهمتين', 'مهام', 'مهمة'], ['', '1 open task', 'open tasks'])}${T(' مفتوحة. ', '. ')}<a href="#/tasks?owner=other">${T('اعرضها', 'Show')}</a></p>` : ''}</section>`;

  return `${hero}
    <div class="today-grid">
      <div class="stack">${apprBlock}${overdueBlock}${todayBlock}${soonBlock}</div>
      <div class="stack">${inviteNudge}${nextBlock}${evBlock}${repBlock}${pulseBlock}</div>
    </div>`;
}

function viewTasks(r) {
  const f = S.ui.filter;
  if (r.q.get('c')) { f.company = r.q.get('c'); f.status = 'open'; history.replaceState(null, '', '#/tasks'); }
  if (r.q.get('owner')) { f.owner = r.q.get('owner'); history.replaceState(null, '', '#/tasks'); }
  const ownerOpts = isCEO() ? [['mine', T('مهامي', 'Mine')], ['other', T('عند المديرة', 'With assistant')], ['all', T('الكل', 'All')]] : [['other', T('مهام المدير', "CEO's tasks")], ['mine', T('مهامي', 'Mine')], ['all', T('الكل', 'All')]];
  const comps = S.companies.filter((c) => !c.archived);
  return `<h1 class="page-title">${T('المهام', 'Tasks')}</h1>
    <p class="page-sub">${T('مرتبة حسب الجهة، والأقرب موعداً أولاً.', 'Grouped by company, nearest due date first.')}</p>
    <div class="toolbar">
      <div class="search">${ic('search')}<input id="taskSearch" type="search" dir="auto" placeholder="${T('ابحث في المهام', 'Search tasks')}" value="${esc(f.q)}" autocomplete="off"></div>
      <div style="display:flex;flex-wrap:wrap;gap:10px">
        <div class="seg">${ownerOpts.map(([v, l]) => `<button class="${f.owner === v ? 'on' : ''}" data-act="f-owner" data-v="${v}">${l}</button>`).join('')}</div>
        <div class="seg">${[['open', T('مفتوحة', 'Open')], ['done', T('منجزة', 'Done')], ['all', T('الكل', 'All')], ['archived', T('الأرشيف', 'Archive')]].map(([v, l]) => `<button class="${f.status === v ? 'on' : ''}" data-act="f-status" data-v="${v}">${l}</button>`).join('')}</div>
        <button class="btn btn-gold btn-sm" data-act="new-task">${ic('plus')}${T('مهمة جديدة', 'New task')}</button>
      </div>
      <div class="chips"><button class="chip ${f.company === 'all' ? 'on' : ''}" data-act="f-company" data-v="all">${T('كل الجهات', 'All companies')}</button>${comps.map((c) => `<button class="chip ${f.company === c.id ? 'on' : ''}" style="--c:${esc(c.color)}" data-act="f-company" data-v="${c.id}"><span class="cdot"></span>${esc(coLabel(c))}</button>`).join('')}</div>
    </div>
    <div id="taskGroups">${taskGroupsHTML()}</div>`;
}
function filteredTasks() {
  const f = S.ui.filter, q = f.q.trim().toLowerCase();
  return (f.status === 'archived' ? S.arch.tasks : S.tasks).filter((t) => {
    if (f.status === 'open' && !isOpen(t)) return false;
    if (f.status === 'done' && isOpen(t)) return false;
    if (f.owner === 'mine' && t.owner !== mineRole()) return false;
    if (f.owner === 'other' && t.owner === mineRole()) return false;
    if (f.company !== 'all' && t.company_id !== f.company) return false;
    if (q && !(`${t.title} ${t.details || ''}`.toLowerCase().includes(q))) return false;
    return true;
  });
}
function ringHTML(done, total, color) {
  const pct = total ? done / total : 0, r = 18, c = 2 * Math.PI * r;
  return `<svg class="ring" viewBox="0 0 44 44"><circle cx="22" cy="22" r="${r}" fill="none" stroke="#30291F" stroke-width="4"/><circle cx="22" cy="22" r="${r}" fill="none" stroke="${esc(color)}" stroke-width="4" stroke-linecap="round" stroke-dasharray="${(c * pct).toFixed(1)} ${c.toFixed(1)}" transform="rotate(-90 22 22)"/><text x="22" y="26" text-anchor="middle">${Math.round(pct * 100)}%</text></svg>`;
}
function taskGroupsHTML() {
  const list = filteredTasks();
  if (!list.length) return emptyHTML(S.ui.filter.q ? T('لا نتائج لهذا البحث.', 'No results for this search.') : S.ui.filter.status === 'archived' ? T('لا مهام في الأرشيف.', 'No archived tasks.') : T('لا مهام في هذا العرض.', 'No tasks in this view.'), `<button class="btn btn-line btn-sm" data-act="new-task">${ic('plus')}${T('أضف مهمة', 'Add a task')}</button>`);
  const since = Date.now() - 30 * 864e5;
  const groups = [...S.companies, { id: null, name: 'عام', short: 'عام', name_en: 'General', short_en: 'General', color: '#C9A24B' }]
    .map((c) => ({ c, items: list.filter((t) => (t.company_id || null) === c.id).sort(S.ui.filter.status === 'archived' ? (a, b) => (a.archived_at < b.archived_at ? 1 : -1) : S.ui.filter.status === 'done' ? (a, b) => (a.done_at < b.done_at ? 1 : -1) : sortTasks) }))
    .filter((g) => g.items.length);
  return `<div class="co-groups">${groups.map(({ c, items }) => {
    const all = S.tasks.filter((t) => (t.company_id || null) === c.id);
    const done30 = all.filter((t) => t.status === 'done' && t.done_at && new Date(t.done_at) > since).length;
    const open = all.filter(isOpen).length;
    const sub = isAr()
      ? `${plural(open, ['لا مهام مفتوحة', 'مهمة مفتوحة', 'مهمتان مفتوحتان', 'مهام مفتوحة', 'مهمة مفتوحة'])}، وأُنجز ${plural(done30, ['لا شيء', 'مهمة', 'مهمتان', 'مهام', 'مهمة'])} خلال 30 يوماً`
      : `${N(open, [], ['No open tasks', '1 open task', 'open tasks'])}, ${done30} done in 30 days`;
    return `<section class="co-group" style="--c:${esc(c.color)}">
      <div class="co-head">${ringHTML(done30, done30 + open, c.color)}<h3>${esc(coLabel(c, false))}<small>${sub}</small></h3>
      <button class="icon-btn" data-act="new-task" data-company="${c.id || ''}" aria-label="${T('مهمة جديدة', 'New task')}">${ic('plus')}</button></div>
      <div class="task-list">${items.map((t) => taskHTML(t)).join('')}</div></section>`;
  }).join('')}</div>`;
}

// the hourly run stamps the time it last brought Calendly's appointments in
function calSyncHTML() {
  const at = S.ai_state?.cal_run_at, stale = !!at && Date.now() - new Date(at).getTime() > 3 * 36e5;
  return `<p class="cal-sync ${stale ? 'warn' : ''}">${ic('refresh')}<span>${at
    ? `${T('مواعيد كالندلي لحسابَي جبال سبعة وماستر جلوبال تريد تدخل هذا التقويم تلقائياً. آخر تحديث: ', 'Calendly appointments of the Seven Mountains and Master Global Trade accounts arrive in this calendar automatically. Last update: ')}${esc(relTime(at))}${stale ? T('، ولم يتكرر منذ مدة.', '; it has not run for a while.') : '.'}`
    : T('ربط مواعيد كالندلي لحسابَي جبال سبعة وماستر جلوبال تريد جاهز، ولم يبدأ التحديث التلقائي بعد.', 'The link to the Calendly appointments of the Seven Mountains and Master Global Trade accounts is ready; automatic updates have not started yet.')}</span></p>`;
}
function viewCalendar() {
  const first = `${S.ui.calMonth}-01`;
  const startDow = keyToDate(first).getUTCDay(); // 0 = Sunday
  const start = addDays(first, -startDow);
  const Tk = todayKey();
  const days = [];
  for (let i = 0; i < 42; i++) days.push(addDays(start, i));
  const evBy = {}, tkBy = {};
  S.events.forEach((e) => (evBy[dKey(new Date(e.starts_at))] ||= []).push(e));
  S.tasks.filter((t) => t.due_date && isOpen(t)).forEach((t) => (tkBy[t.due_date] ||= []).push(t));
  const monthName = new Intl.DateTimeFormat(LOC(), { month: 'long', year: 'numeric', timeZone: 'UTC' }).format(keyToDate(first));
  const sel = S.ui.calSel;
  const selEv = (evBy[sel] || []).sort((a, b) => (a.starts_at < b.starts_at ? -1 : 1));
  const selTk = (tkBy[sel] || []).sort(sortTasks);
  const selCx = S.arch.events.filter((e) => dKey(new Date(e.starts_at)) === sel).sort((a, b) => (a.starts_at < b.starts_at ? -1 : 1));
  const dows = isAr() ? ['أحد', 'اثنين', 'ثلاثاء', 'أربعاء', 'خميس', 'جمعة', 'سبت'] : ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const weeks = days[35].slice(0, 7) === S.ui.calMonth ? 6 : 5;
  const prevIc = isAr() ? 'chevR' : 'chevL', nextIc = isAr() ? 'chevL' : 'chevR';
  return `<div class="cal-head">
      <h2>${esc(monthName)}<small>${esc(fmtHijriMonth(addDays(first, 14)))}</small></h2>
      <div class="cal-nav"><button class="icon-btn" data-act="cal-move" data-v="-1" aria-label="${T('الشهر السابق', 'Previous month')}">${ic(prevIc)}</button><button class="btn btn-ghost btn-sm" data-act="cal-today">${T('اليوم', 'Today')}</button><button class="icon-btn" data-act="cal-move" data-v="1" aria-label="${T('الشهر التالي', 'Next month')}">${ic(nextIc)}</button></div>
    </div>
    ${calSyncHTML()}
    <div class="cal-layout">
      <div class="panel" style="padding:12px">
        <div class="cal-grid">${dows.map((d) => `<div class="cal-dow">${d}</div>`).join('')}
        ${days.slice(0, weeks * 7).map((k) => {
          const dots = [...(evBy[k] || []).map((e) => coColor(e.company_id)), ...(tkBy[k] || []).map((t) => coColor(t.company_id))].slice(0, 6);
          return `<button class="cal-day ${k.slice(0, 7) !== S.ui.calMonth ? 'out' : ''} ${k === Tk ? 'today' : ''} ${k === sel ? 'sel' : ''}" data-act="cal-day" data-v="${k}" aria-label="${esc(fmtDay(k))}"><b>${Number(k.slice(8))}</b><span class="cal-dots">${dots.map((c) => `<i style="--c:${esc(c)}"></i>`).join('')}</span></button>`;
        }).join('')}</div>
      </div>
      <div class="stack">
        <div class="panel-head" style="margin:0"><h2 class="h-section">${esc(fmtDay(sel))}</h2><button class="btn btn-gold btn-sm" data-act="new-event" data-date="${sel}">${ic('plus')}${T('موعد', 'Event')}</button></div>
        <section><h3 class="dim" style="font-size:14px;font-weight:500;margin:0 0 8px">${T('المواعيد', 'Events')}</h3>
          ${selEv.length ? `<div class="timeline">${selEv.map(eventHTML).join('')}</div>` : `<p class="dim" style="margin:0">${T('لا مواعيد في هذا اليوم.', 'No events on this day.')}</p>`}
          ${selCx.length ? `<h3 class="dim" style="font-size:13px;font-weight:500;margin:14px 0 8px">${T('مواعيد ملغاة', 'Cancelled events')}</h3><div class="timeline">${selCx.map(eventHTML).join('')}</div>` : ''}</section>
        <section><h3 class="dim" style="font-size:14px;font-weight:500;margin:0 0 8px">${T('مهام مستحقة', 'Tasks due')}</h3>
          ${selTk.length ? `<div class="task-list">${selTk.map((t) => taskHTML(t)).join('')}</div>` : `<p class="dim" style="margin:0">${T('لا مهام مستحقة.', 'No tasks due.')}</p>`}</section>
      </div>
    </div>`;
}

function viewApprovals() {
  const tab = S.ui.apprTab;
  const list = (tab === 'archived' ? S.arch.approvals : S.approvals.filter((a) => (tab === 'pending' ? a.status === 'pending' || a.status === 'info' : a.status === 'approved' || a.status === 'rejected')))
    .sort((a, b) => (a.created_at < b.created_at ? 1 : -1));
  const pend = S.approvals.filter((a) => a.status === 'pending' || a.status === 'info').length;
  return `<h1 class="page-title">${T('الموافقات', 'Approvals')}</h1>
    <p class="page-sub">${isCEO() ? T('كل طلب يصلك هنا، والقرار بضغطة واحدة.', 'Every request lands here; decide with one tap.') : T('ارفعي الطلب هنا، ويصلك قرار المدير فور اتخاذه.', "Submit requests here; the CEO's decision appears as soon as it's made.")}</p>
    <div style="display:flex;flex-wrap:wrap;gap:10px;justify-content:space-between;margin-bottom:16px">
      <div class="seg"><button class="${tab === 'pending' ? 'on' : ''}" data-act="appr-tab" data-v="pending">${T('بانتظار القرار', 'Pending')} ${pend ? `(${pend})` : ''}</button><button class="${tab === 'done' ? 'on' : ''}" data-act="appr-tab" data-v="done">${T('تم البت', 'Decided')}</button><button class="${tab === 'archived' ? 'on' : ''}" data-act="appr-tab" data-v="archived">${T('الأرشيف', 'Archive')}</button></div>
      <button class="btn btn-gold btn-sm" data-act="new-approval">${ic('plus')}${T('طلب موافقة', 'Approval request')}</button>
    </div>
    <div class="co-groups" style="grid-template-columns:repeat(auto-fill,minmax(min(320px,100%),1fr))">${list.length ? list.map(approvalHTML).join('') : emptyHTML(tab === 'pending' ? T('لا طلبات بانتظار القرار.', 'No pending requests.') : tab === 'archived' ? T('لا طلبات في الأرشيف.', 'No archived requests.') : T('لا طلبات منتهية بعد.', 'No decided requests yet.'))}</div>`;
}

function viewReports() {
  const today = reportToday();
  return `<h1 class="page-title">${T('التقارير اليومية', 'Daily reports')}</h1>
    <p class="page-sub">${isCEO() ? T('خلاصة يوم المديرة: ما أُنجز، وما بقي، وما يحتاج تدخلك.', "Your assistant's day: what's done, what's pending, and what needs you.") : T('تقرير قصير في نهاية كل يوم، يُجهَّز تلقائياً من المهام المنجزة.', 'A short end-of-day report, pre-filled from completed tasks.')}</p>
    ${!isCEO() ? `<div style="margin-bottom:16px"><button class="btn btn-gold" data-act="${today ? 'report-edit' : 'new-report'}" ${today ? `data-id="${today.id}"` : ''}>${ic('doc')}${today ? T('عدّلي تقرير اليوم', "Edit today's report") : T('اكتبي تقرير اليوم', "Write today's report")}</button></div>` : ''}
    <div class="co-groups" style="grid-template-columns:repeat(auto-fill,minmax(min(340px,100%),1fr))">${S.reports.length ? S.reports.map((r) => reportHTML(r)).join('') : emptyHTML(T('لم تصل تقارير بعد.', 'No reports yet.'))}</div>`;
}
let seenTimer = null;
function markReportsSeen() {
  const unseen = S.reports.filter((r) => !r.seen_at);
  if (!unseen.length) return;
  clearTimeout(seenTimer);
  seenTimer = setTimeout(async () => {
    for (const r of unseen) { try { const row = await api.update('reports', r.id, { seen_at: nowISO() }); upsert(S.reports, row); } catch (e) { /* ignore */ } }
  }, 2500);
}

const inviteLink = (code) => `${location.origin}${location.pathname}?invite=${code}`;
function inviteMsg(inv) {
  return `مرحباً${inv.name ? ' ' + inv.name : ''}،\nأدعوكِ للانضمام إلى المكتب التنفيذي لترتيب المهام والمواعيد والموافقات والتقرير اليومي.\nافتحي الرابط التالي وضعي كلمة المرور لحسابك:\n${inviteLink(inv.code)}`;
}
const fmtStamp = (iso) => (iso ? new Intl.DateTimeFormat(LOC_TIME(), { day: 'numeric', month: 'short', hour: 'numeric', minute: '2-digit', timeZone: TZ }).format(new Date(iso)) : '');
function userRowHTML(x) {
  const isMe = x.id && x.id === S.profile.id;
  const name = (isAr() ? x.name : x.name_en || x.name) || x.email;
  if (x.code !== undefined) {
    const opened = !!x.opened_at, msg = inviteMsg(x);
    return `<div class="user-row">
      <div class="u-head"><span class="u-av">${ic('clock')}</span><div class="u-id"><b dir="auto">${esc(name)}</b><span class="ltr-field">${esc(x.email)}</span></div></div>
      <div class="u-status"><span class="status-chip ${opened ? 'st-info' : 'st-pending'}">${opened ? T('فُتح الرابط — لم يُنشأ الحساب بعد', 'Link opened — account not created yet') : T('بانتظار فتح الرابط', 'Waiting for the link to be opened')}</span></div>
      <dl class="u-meta"><div><dt>${T('أُرسلت الدعوة', 'Invited')}</dt><dd>${esc(fmtStamp(x.invited_at))}</dd></div><div><dt>${T('فُتح الرابط', 'Link opened')}</dt><dd>${opened ? esc(fmtStamp(x.opened_at)) : T('لم يُفتح بعد', 'Not yet')}</dd></div></dl>
      <div class="field" style="margin:10px 0 0"><span class="lbl">${T('رابط الدعوة', 'Invite link')}</span><input class="input" readonly value="${esc(inviteLink(x.code))}" style="direction:ltr;text-align:left;font-size:13px" onclick="this.select()"></div>
      <div class="u-actions">
        <a class="btn btn-gold btn-sm" href="https://wa.me/?text=${encodeURIComponent(msg)}" target="_blank" rel="noopener">${ic('phone')}${T('واتساب', 'WhatsApp')}</a>
        <a class="btn btn-line btn-sm" href="mailto:${encodeURIComponent(x.email)}?subject=${encodeURIComponent('دعوة للمكتب التنفيذي')}&body=${encodeURIComponent(msg)}">${ic('doc')}${T('البريد', 'Email')}</a>
        <button class="btn btn-ghost btn-sm" data-act="invite-copy" data-email="${esc(x.email)}">${ic('link')}${T('نسخ', 'Copy')}</button>
        <button class="btn btn-ghost btn-sm u-del" data-act="member-remove" data-email="${esc(x.email)}" data-label="${esc(T('دعوة', 'invite for') + ' ' + name)}">${ic('trash')}${T('إلغاء الدعوة', 'Cancel invite')}</button>
      </div></div>`;
  }
  const ceo = x.role === 'ceo';
  return `<div class="user-row">
    <div class="u-head">${faceHTML(S.profiles.find((p) => p.id === x.id), 'u-av' + (ceo ? ' ceo' : ''), (name || '?').replace(/^د\.\s*/, '').trim().charAt(0))}<div class="u-id"><b dir="auto">${esc(name)}</b><span class="ltr-field">${esc(x.email)}</span></div></div>
    <div class="u-status"><span class="status-chip st-approved">${ceo ? (isMe ? T('أنت — المدير التنفيذي', 'You — CEO') : T('المدير التنفيذي', 'CEO')) : T('قُبلت الدعوة — الحساب مفعّل', 'Invite accepted — account active')}</span></div>
    ${memberActivityHTML(x)}
    ${ceo ? '' : `<div class="u-actions"><button class="btn btn-ghost btn-sm u-del" data-act="member-remove" data-email="${esc(x.email)}" data-label="${esc(name)}">${ic('trash')}${T('حذف المستخدم', 'Delete user')}</button></div>`}
  </div>`;
}
function memberActivityHTML(x) {
  const a = activityOf(x.id);
  const seen = [a?.lastPing, x.last_seen_at, x.last_sign_in_at].filter(Boolean).sort().pop();
  const lastSeen = a?.online ? `<span class="online"><i></i>${T('متصل الآن', 'Online now')}</span>`
    : seen ? `${esc(relTime(seen))}<small>${esc(fmtStamp(seen))}</small>` : T('لم يدخل بعد', 'Not yet');
  const none = `<span class="dim">${T('لا بيانات بعد', 'No data yet')}</span>`;
  const dev = (d) => (d === 'mobile' ? T('جوال', 'Phone') : T('كمبيوتر', 'Computer'));
  return `<dl class="u-meta">
      <div><dt>${T('آخر ظهور', 'Last seen')}</dt><dd>${lastSeen}</dd></div>
      <div><dt>${T('مدة آخر زيارة', 'Last visit')}</dt><dd>${a?.last ? `${esc(durText(visitMs(a.last)))}<small><bdi>${esc(clockOf(a.last.started_at))}</bdi> – <bdi>${esc(clockOf(a.last.last_ping_at))}</bdi> · ${dev(a.last.device)}</small>` : none}</dd></div>
      <div><dt>${T('الوقت اليوم', 'Time today')}</dt><dd>${a?.today ? esc(durText(a.today)) : a && !(seen && dKey(new Date(seen)) === todayKey()) ? T('لم يدخل اليوم', 'Not today') : none}</dd></div>
      <div><dt>${T('آخر 7 أيام', 'Last 7 days')}</dt><dd>${a?.week ? `${esc(durText(a.week))}<small>${T('في ' + plural(a.weekDays, ['', 'يوم واحد', 'يومين', 'أيام', 'يوماً']), `on ${a.weekDays} day(s)`)}</small>` : none}</dd></div>
      <div><dt>${T('أنشأ الحساب', 'Joined')}</dt><dd>${esc(fmtStamp(x.joined_at))}</dd></div>
    </dl>
    ${a?.visits.length ? `<details class="u-visits" data-k="v:${esc(x.id)}"><summary>${T(`سجل الزيارات (${a.visits.length})`, `Visit log (${a.visits.length})`)}</summary><ol>${a.visits.slice(0, 30).map((v) => `<li><span>${esc(fmtDay(dKey(new Date(v.started_at)), { weekday: 'short', day: 'numeric', month: 'short' }))}</span><span class="vt"><bdi>${esc(clockOf(v.started_at))}</bdi> – <bdi>${esc(clockOf(v.last_ping_at))}</bdi></span><b>${esc(durText(visitMs(v)))}</b><small>${dev(v.device)}</small></li>`).join('')}</ol></details>` : ''}`;
}
function usersListHTML() {
  const m = S.members;
  const rows = m ? [...(m.members || []), ...(m.invites || [])] : [];
  return m ? `<div class="user-list">${rows.map(userRowHTML).join('')}</div>` : `<p class="dim" style="margin:0 0 12px">${T('تعذّر تحميل قائمة المستخدمين. اضغط تحديث.', "Couldn't load the users list. Press refresh.")}</p>`;
}
function usersPanelHTML() {
  const head = `<div class="panel-head"><h2 class="h-section">${T('المستخدمون', 'Users')}</h2><button class="icon-btn" data-act="members-refresh" aria-label="${T('تحديث', 'Refresh')}" title="${T('تحديث', 'Refresh')}">${ic('refresh')}</button></div>`;
  const list = `<div id="users-list">${usersListHTML()}</div>`;
  const form = `<div class="u-invite"><h3 class="h-sub">${T('دعوة مستخدم جديد', 'Invite a new user')}</h3>
    <form class="form" data-form="ea"><div class="field"><label for="ean">${T('الاسم', 'Name')}</label><input class="input" id="ean" name="name" dir="auto" required></div><div class="field"><label for="eae">${T('البريد', 'Email')}</label><input class="input ltr-field" id="eae" name="email" type="email" required></div><p class="err" data-err></p><div class="form-actions"><button class="btn btn-gold" type="submit">${ic('users')}${T('إنشاء الدعوة', 'Create invite')}</button></div></form>
    <p class="dim" style="margin:10px 0 0;font-size:13px">${T('لا يدخل المكتب إلا من تدعوه أنت، ببريده وكلمة مرور يضعها بنفسه. رابط الدعوة يعمل مرة واحدة، والحذف يقطع الدخول فوراً. «آخر ظهور» والمدة تُحسب من فتح الموقع فعلياً، دقيقة بدقيقة، ما دامت الصفحة أمام المستخدم.', 'Only people you invite can enter, with their email and a password they set. An invite link works once, and deleting a user cuts their access at once. Last seen and time are measured minute by minute while the page is open in front of the user.')}</p></div>`;
  return `<section class="panel" id="users-panel">${head}${list}${form}</section>`;
}

/* ------------------------------------------------------------------ AI Eyes */
const boxLabel = (key) => { const b = (S.ai_state?.mailboxes || []).find((x) => x.key === key); return b ? (isAr() ? b.label : b.label_en || b.label) : key; };
function whenText(iso) {
  if (!iso) return '';
  const k = dKey(new Date(iso)), tk = todayKey();
  if (k === tk) return T('اليوم ', 'Today ') + fmtTime(iso);
  if (k === addDays(tk, -1)) return T('أمس ', 'Yesterday ') + fmtTime(iso);
  if (k === addDays(tk, 1)) return T('غداً ', 'Tomorrow ') + fmtTime(iso);
  return fmtStamp(iso);
}
function nextRunISO() {
  const st = S.ai_state;
  if (st?.next_run_at && new Date(st.next_run_at) > new Date()) return st.next_run_at;
  const slots = (st?.schedule || '07:25,16:25').split(',').map((x) => x.trim()).filter(Boolean).sort();
  const tk = todayKey();
  for (const day of [tk, addDays(tk, 1)]) for (const t of slots) { const iso = `${day}T${t}:00+03:00`; if (new Date(iso) > new Date()) return iso; }
  return null;
}
const nextRunText = () => whenText(nextRunISO());
// the hourly answers run leaves its minute in ai_state.note; if it has not run for 3 hours it is taken as off
function answerMinute() {
  try { const n = JSON.parse((S.ai_state && S.ai_state.note) || 'null'), m = n ? Number(n.answer_minute) : NaN, last = n && n.answers_last_run ? new Date(n.answers_last_run).getTime() : 0; return Number.isInteger(m) && m >= 0 && m < 60 && Date.now() - last < 3 * 3600e3 ? m : null; } catch (e) { return null; }
}
// when the next answer can be expected: the next hourly answers run, or the next mail check, whichever is first
function nextAnswerISO() {
  const next = nextRunISO(), m = answerMinute();
  if (m == null) return next;
  const t = new Date(); t.setUTCSeconds(0, 0); if (t.getUTCMinutes() >= m) t.setUTCHours(t.getUTCHours() + 1); t.setUTCMinutes(m);
  const hm = timeOf(t.toISOString()); // the two runs just before a mail check are skipped: the mail check answers then
  const iso = (hm >= '06:45' && hm <= '07:10') || (hm >= '15:45' && hm <= '16:10') ? new Date(t.getTime() + 30 * 60000).toISOString() : t.toISOString();
  return next && new Date(next) < new Date(iso) ? next : iso;
}
const nextAnswerText = () => whenText(nextAnswerISO());
// Gmail opens a thread only by its hex id; turn 'thread-f:<decimal>' links into '#all/<hex>'
const mailUrl = (u) => { const m = (u || '').match(/#all\/thread-f:(\d+)/); if (!m) return u || ''; try { return u.replace(/#all\/thread-f:\d+.*$/, '#all/' + BigInt(m[1]).toString(16)); } catch (e) { return u; } };
const alertLink = (a) => (isCEO() ? safeUrl(mailUrl(S.email_links['a:' + a.id] || a.open_url)) : '');
const itemLink = (q, it, i) => (isCEO() ? safeUrl(mailUrl(S.email_links[`q:${q.id}:${i}`] || it.url)) : '');
function alertText(a) { return [a.summary, a.needed && T('المطلوب: ', 'Needed: ') + a.needed, a.sender && T('من: ', 'From: ') + a.sender].filter(Boolean).join('\n'); }
function openFromAlert(a, to) {
  const title = a.title, details = alertText(a);
  if (to === 'today' || to === 'tasks') taskSheet(null, { title, details, due: to === 'today' ? todayKey() : '', owner: isCEO() ? 'ceo' : 'ea', priority: a.level === 'critical' ? 'urgent' : 'high' });
  else if (to === 'calendar') eventSheet(null, todayKey(), { title, notes: details });
  else approvalSheet(null, { title, details, urgency: a.level === 'critical' ? 'urgent' : 'normal' });
  const form = sheetEl?.querySelector('form'); if (form && !form.dataset.id && form.querySelector('[name=title]')?.value === title) { form.dataset.alert = a.id; form.dataset.to = to; }
}
const MOVE_TO = () => [['today', 'sun', T('اليوم', 'Today')], ['tasks', 'list', T('المهام', 'Tasks')], ['calendar', 'cal', T('التقويم', 'Calendar')], ['approvals', 'stamp', T('الموافقات', 'Approvals')]];
function alertCardHTML(a) {
  const crit = a.level === 'critical';
  const done = a.status !== 'new';
  const doneLbl = a.status === 'moved' ? T('نُقلت إلى ', 'Moved to ') + (MOVE_TO().find((m) => m[0] === a.moved_to)?.[2] || '') : T('مُخفاة', 'Hidden');
  return `<article class="eye-card ${crit ? 'crit' : 'imp'} ${done ? 'done' : ''}">
    <div class="eye-top"><span class="lvl">${crit ? T('حرج', 'Critical') : T('مهم', 'Important')}</span><span class="box">${esc(boxLabel(a.mailbox))}</span><time>${esc(whenText(a.received_at || a.created_at))}</time></div>
    <h3 dir="auto">${esc(a.title)}</h3>${a.sender ? `<p class="from" dir="auto">${T('من: ', 'From: ')}${esc(a.sender)}</p>` : ''}
    ${a.summary ? `<p class="sum" dir="auto">${esc(a.summary)}</p>` : ''}
    ${a.needed ? `<p class="need">${ic('spark')}<span dir="auto">${T('المطلوب: ', 'Needed: ')}${esc(a.needed)}</span></p>` : ''}
    ${done ? `<div class="eye-done-row"><span class="status-chip ${a.status === 'moved' ? 'st-approved' : 'st-info'}">${esc(doneLbl)}</span><button class="link-btn" data-act="eye-restore" data-id="${a.id}">${T('إرجاعها للقائمة', 'Put back')}</button></div>`
      : `<div class="moves"><span class="lbl">${T('انقلها إلى', 'Move to')}</span><div class="mv">${MOVE_TO().map(([to, icn, l]) => `<button data-act="eye-move" data-id="${a.id}" data-to="${to}">${ic(icn)}${l}</button>`).join('')}</div></div>`}
    <div class="eye-foot">${alertLink(a) ? `<a href="${esc(alertLink(a))}" target="_blank" rel="noopener">${ic('open')}${T('فتح الرسالة', 'Open email')}</a>` : ''}${done ? '' : `<button data-act="eye-dismiss" data-id="${a.id}">${ic('x')}${T('تجاهل', 'Dismiss')}</button>`}</div>
  </article>`;
}
function askPanelHTML() {
  const qs = S.ai_questions.slice(0, 6);
  const who = (id) => { const p = S.profiles.find((x) => x.id === id); return p ? (p.id === S.profile.id ? T('أنت', 'You') : displayName(p) || p.email) : ''; };
  const chips = [T('راجع بريد آخر شهر', 'Review the last month'), T('راجع آخر شهرين', 'Review the last two months'), T('ما الذي ينتظر ردي؟', 'What is waiting for my reply?'), T('الفواتير والمطالبات المستحقة', 'Invoices and payments due')];
  const thread = qs.map((q) => `<div class="q"><small>${esc(who(q.asked_by))} — ${esc(whenText(q.created_at))}</small><span dir="auto">${esc(q.question)}</span></div>
    ${q.status === 'answered' ? `<div class="a"><small>${T('كلود', 'Claude')} — ${esc(whenText(q.answered_at))}</small><div dir="auto" class="a-txt">${esc(q.answer || '')}</div>${(q.items || []).length ? `<ol>${q.items.map((it, i) => `<li><span dir="auto">${esc(it.title)}${it.detail ? ` (${esc(it.detail)})` : ''}</span>${itemLink(q, it, i) ? ` <a href="${esc(itemLink(q, it, i))}" target="_blank" rel="noopener">${T('فتح', 'Open')}</a>` : ''} <button class="link-btn" data-act="eye-item" data-q="${q.id}" data-i="${i}">${T('انقلها لمهمة', 'Make it a task')}</button></li>`).join('')}</ol>` : ''}</div>`
      : q.status === 'failed' ? `<div class="a dim">${T('تعذّر الرد على هذا السؤال. اكتبه مرة أخرى.', "Claude couldn't answer this one. Ask again.")}</div>`
      : `<div class="a pending">${T('بانتظار الرد. أقرب موعد ', 'Waiting for the answer. Next run ')}${esc(nextAnswerText())}</div>`}`).join('');
  const boxes = (S.ai_state?.mailboxes || []).map((b) => `<div class="bx"><div><b>${esc(isAr() ? b.label : b.label_en || b.label)}</b><span class="ltr">${esc(b.email)}</span></div><span class="st ${b.status === 'connected' ? 'ok' : b.status === 'error' ? 'bad' : 'wait'}">${b.status === 'connected' ? T('متصل', 'Connected') : b.status === 'error' ? T('تعذّر فحصه آخر مرة', 'Failed at the last check') : T('بانتظار الربط', 'Not linked yet')}</span></div>`).join('');
  return `<section class="ask"><h2>${ic('spark')}${T('اسأل كلود عن بريدك', 'Ask Claude about your email')}</h2><p class="note">${answerMinute() == null ? T('يقرأ كلود كل صناديقك ويرد هنا في الفحص القادم ', 'Claude reads all your mailboxes and answers here at the next check, ') : T('يقرأ كلود كل صناديقك ويرد هنا خلال ساعة تقريباً. أقرب موعد ', 'Claude reads all your mailboxes and answers here within about an hour. Next run ')}${esc(nextAnswerText())}.</p>
    <form class="form" data-form="ask"><textarea class="textarea" id="askq" name="question" dir="auto" maxlength="2000" placeholder="${T('مثال: راجع بريد آخر شهرين وأعطني ما ينتظر ردي', 'e.g. Review the last two months and list what is waiting for my reply')}"></textarea>
    <div class="qchips">${chips.map((c) => `<button type="button" data-act="ask-chip" data-v="${esc(c)}">${esc(c)}</button>`).join('')}</div><p class="err" data-err></p>
    <button class="btn btn-gold btn-block" type="submit">${ic('send')}${T('أرسل السؤال', 'Send question')}</button></form>
    ${thread ? `<div class="thread">${thread}</div>` : ''}
    ${S.ai_questions.length ? `<button class="link-btn log-open" data-act="eye-log">${ic('history')}${S.ui.eyesLog ? T('إخفاء سجل الطلبات', 'Hide the request log') : T(`سجل كل الطلبات (${S.ai_questions.length})`, `Full request log (${S.ai_questions.length})`)}</button>` : ''}
    ${boxes ? `<div class="boxes"><h3>${T('الصناديق التي يراقبها', 'Mailboxes it watches')}</h3>${boxes}</div>` : ''}</section>`;
}
// every request sent to Claude, who sent it and when; the database refuses deletes and edits
function aiLogHTML() {
  const who = S.ui.logWho || 'all';
  const people = [...new Set(S.ai_questions.map((q) => q.asked_by))].map((id) => S.profiles.find((p) => p.id === id)).filter(Boolean);
  const nameOf = (p) => (p ? (p.id === S.profile.id ? T('أنا', 'Me') : displayName(p) || p.email) : T('مستخدم سابق', 'Former user'));
  const list = S.ai_questions.filter((q) => who === 'all' || q.asked_by === who).slice().sort((a, b) => (a.created_at < b.created_at ? 1 : -1));
  const stat = (q) => (q.status === 'answered' ? ['ok', T('تم الرد', 'Answered')] : q.status === 'failed' ? ['bad', T('تعذّر الرد', 'Failed')] : ['wait', T('بانتظار الرد', 'Waiting')]);
  const chip = (v, label, n) => `<button class="chip ${who === v ? 'on' : ''}" data-act="log-who" data-v="${v}">${esc(label)} ${n}</button>`;
  return `<section class="ai-log">
    <div class="log-head"><h2>${ic('history')}${T('سجل طلبات كلود', 'Claude request log')}</h2>
      <p class="note">${T('كل طلب أُرسل لكلود، ومن أرسله ومتى. السجل محفوظ دائماً، ولا يستطيع أي مستخدم حذفه أو تعديله.', 'Every request sent to Claude, who sent it and when. The log is kept for good; no user can delete or edit it.')}</p></div>
    <div class="chips">${chip('all', T('الكل', 'All'), S.ai_questions.length)}${people.map((p) => chip(p.id, nameOf(p), S.ai_questions.filter((q) => q.asked_by === p.id).length)).join('')}</div>
    <div class="log-list">${list.length ? list.map((q) => {
      const p = S.profiles.find((x) => x.id === q.asked_by), s = stat(q);
      return `<article class="log-item"><div class="log-meta">${faceHTML(p, 'u-av sm')}<b>${esc(nameOf(p))}</b><span class="dim">${esc(fmtStamp(q.created_at))}</span><span class="lst ${s[0]}">${s[1]}</span></div>
        <p class="log-q" dir="auto">${esc(q.question)}</p>
        ${q.status === 'answered' ? `<details data-k="a:${esc(q.id)}"><summary>${T('عرض رد كلود', "Show Claude's answer")}${q.answered_at ? ` <span class="dim">${esc(fmtStamp(q.answered_at))}</span>` : ''}</summary><div class="a-txt" dir="auto">${esc(q.answer || '')}</div>${(q.items || []).length ? `<ol>${q.items.map((it, i) => `<li><span dir="auto">${esc(it.title)}${it.detail ? ` (${esc(it.detail)})` : ''}</span>${itemLink(q, it, i) ? ` <a href="${esc(itemLink(q, it, i))}" target="_blank" rel="noopener">${T('فتح', 'Open')}</a>` : ''}</li>`).join('')}</ol>` : ''}</details>` : ''}
      </article>`;
    }).join('') : emptyHTML(T('لا طلبات في السجل بعد.', 'No requests in the log yet.'))}</div>
    <button class="link-btn eye-toggle" data-act="eye-log">${T('العودة للرسائل', 'Back to emails')}</button>
  </section>`;
}
function viewEyes() {
  const f = S.ui.eyesFilter || 'all';
  const fresh = S.email_alerts.filter((a) => a.status === 'new');
  const done = S.email_alerts.filter((a) => a.status !== 'new');
  const pick = (a) => f === 'all' || a.level === f || a.mailbox === f;
  const sortA = (a, b) => (a.level === b.level ? ((a.received_at || '') < (b.received_at || '') ? 1 : -1) : a.level === 'critical' ? -1 : 1);
  const list = (S.ui.eyesDone ? done : fresh).filter(pick).sort(sortA);
  const boxes = (S.ai_state?.mailboxes || []).filter((b) => fresh.some((a) => a.mailbox === b.key));
  const chip = (v, label, n, c) => `<button class="chip ${f === v ? 'on' : ''}" data-act="eye-filter" data-v="${v}" ${c ? `style="--c:${c}"` : ''}>${esc(label)}${n != null ? ` ${n}` : ''}</button>`;
  const st = S.ai_state;
  const empty = S.ui.eyesDone ? T('لا توجد رسائل منقولة أو مُخفاة.', 'Nothing moved or hidden yet.') : st?.last_run_at ? T('لا توجد رسائل حرجة أو مهمة الآن.', 'No critical or important emails right now.') : T('لم يفحص كلود البريد بعد. أول فحص ', "Claude hasn't checked the email yet. First check ") + nextRunText() + '.';
  return `<div class="eyes-head"><span class="eyes-mark">${ic('eye')}</span><div><h1 class="eyes-title">AI Eyes</h1><p class="eyes-sub">${T('كلود يقرأ بريدك مرتين يومياً ويُبرز ما يستحق انتباهك', 'Claude reads your email twice a day and surfaces what needs your attention')}</p></div></div>
    <div class="sched"><div><span>${T('آخر فحص', 'Last check')}</span><b>${st?.last_run_at ? esc(whenText(st.last_run_at)) : T('لم يبدأ بعد', 'Not yet')}</b></div><div><span>${T('الفحص القادم', 'Next check')}</span><b>${esc(nextRunText())}</b></div></div>
    ${S.ui.eyesLog ? '' : `<div class="chips eye-chips">${chip('all', T('الكل', 'All'), fresh.length)}${chip('critical', T('حرج', 'Critical'), fresh.filter((a) => a.level === 'critical').length, 'var(--pom)')}${chip('important', T('مهم', 'Important'), fresh.filter((a) => a.level === 'important').length)}${boxes.map((b) => chip(b.key, isAr() ? b.label : b.label_en || b.label)).join('')}</div>`}
    <div class="eyes-grid">${S.ui.eyesLog ? `<div>${aiLogHTML()}</div>` : `<div><div class="eye-list">${list.length ? list.map(alertCardHTML).join('') : emptyHTML(empty)}</div>
      ${done.length || S.ui.eyesDone ? `<button class="link-btn eye-toggle" data-act="eye-done">${S.ui.eyesDone ? T('العودة للرسائل الجديدة', 'Back to new emails') : T(`المنقولة والمُخفاة (${done.length})`, `Moved and hidden (${done.length})`)}</button>` : ''}</div>`}
      ${askPanelHTML()}</div>`;
}

// shrink any picked photo to a 256px square JPEG before saving
function squarePhoto(file) {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file), img = new Image();
    img.onload = () => {
      const side = Math.min(img.naturalWidth, img.naturalHeight), out = 256, c = document.createElement('canvas');
      c.width = c.height = out;
      const g = c.getContext('2d'); g.imageSmoothingQuality = 'high';
      g.drawImage(img, (img.naturalWidth - side) / 2, (img.naturalHeight - side) / 2, side, side, 0, 0, out, out);
      URL.revokeObjectURL(url);
      let q = 0.86, data = c.toDataURL('image/jpeg', q);
      while (data.length > 150000 && q > 0.5) { q -= 0.1; data = c.toDataURL('image/jpeg', q); }
      resolve(data);
    };
    img.onerror = () => { URL.revokeObjectURL(url); reject(new Error('bad image')); };
    img.src = url;
  });
}
async function savePhoto(file) {
  if (!file) return;
  if (!/^image\//.test(file.type)) return toast(T('اختر ملف صورة (JPG أو PNG).', 'Choose an image file (JPG or PNG).'), { icon: 'alert' });
  if (file.size > 15e6) return toast(T('الصورة كبيرة جداً. اختر صورة أصغر من 15 ميجابايت.', 'That image is too large. Choose one under 15 MB.'), { icon: 'alert' });
  try {
    const avatar = await squarePhoto(file);
    const r = await api.update('profiles', S.profile.id, { avatar });
    Object.assign(S.profile, r); upsert(S.profiles, r); render();
    toast(T('حُفظت صورتك الشخصية.', 'Your photo is saved.'), { icon: 'check' });
  } catch (e) { console.error(e); toast(T('تعذّر حفظ الصورة. جرّب صورة أخرى.', "Couldn't save the photo. Try another one."), { icon: 'alert' }); }
}
document.addEventListener('change', (e) => { if (e.target && e.target.id === 'pf-file') { savePhoto(e.target.files?.[0]); e.target.value = ''; } });

const pwField = (id, name, ac, label, min = true) => `<div class="field"><label for="${id}">${label}</label><div class="pw-wrap"><input class="input ltr-field" id="${id}" name="${name}" type="password" required ${min ? 'minlength="8"' : ''} autocomplete="${ac}"><button type="button" data-pw aria-label="${T('إظهار كلمة المرور', 'Show password')}">${ic('eye')}</button></div></div>`;
function viewSettings() {
  const sOn = Sound.enabled();
  return `<h1 class="page-title">${T('الإعدادات', 'Settings')}</h1><p class="page-sub">${T('اللغة، والتنبيه الصوتي، والحساب، والجهات.', 'Language, alert sound, account and companies.')}</p>
    <div class="today-grid">
      <div class="stack">
        <section class="panel"><div class="panel-head"><h2 class="h-section">${T('اللغة', 'Language')}</h2></div>
          <div class="seg"><button class="${isAr() ? 'on' : ''}" data-act="lang-set" data-v="ar">العربية</button><button class="${!isAr() ? 'on' : ''}" data-act="lang-set" data-v="en">English</button></div>
          <p class="dim" style="margin:10px 0 0;font-size:13px">${T('تتغير القوائم والأزرار والعناوين فقط. ما تكتبه في المهام والتقارير يبقى كما كتبته.', 'Only menus, buttons and headings change. Whatever you write in tasks and reports stays as written.')}</p></section>
        <section class="panel"><div class="panel-head"><h2 class="h-section">${T('صوت التنبيه', 'Alert sound')}</h2></div>
          <p class="muted" style="margin:0 0 12px;font-size:14px">${T('عند وصول أي تنبيه جديد ترن نغمة هادئة مرتين ثم تسكت، وتبقى دوائر حمراء تنبض حول الجرس حتى تفتحه.', 'When a new alert arrives, a calm tone rings twice and then stops; red rings keep pulsing around the bell until you open it.')}</p>
          <div style="display:flex;flex-wrap:wrap;gap:10px"><div class="seg"><button class="${sOn ? 'on' : ''}" data-act="sound-set" data-v="on">${ic('volume')} ${T('مفعّل', 'On')}</button><button class="${!sOn ? 'on' : ''}" data-act="sound-set" data-v="off">${ic('mute')} ${T('صامت', 'Off')}</button></div>
          <button class="btn btn-line btn-sm" data-act="sound-test">${ic('bell')}${T('جرّب النغمة', 'Play sample')}</button></div></section>
        <section class="panel" id="remind-panel"><div class="panel-head"><h2 class="h-section">${T('التذكير قبل الموعد', 'Reminder before the time')}</h2></div>
          <p class="muted" style="margin:0 0 12px;font-size:14px">${T('تنبيه ونغمة قبل وقت المهمة التي حددت لها ساعة، وقبل مواعيد التقويم. يعمل ما دام المكتب مفتوحاً على جهاز أحد المستخدمين.', 'An alert and a tone before the time of a task that has an hour set, and before calendar events. It works while the office is open on any user\'s device.')}</p>
          <div class="seg seg-wrap">${[0, 5, 10, 15, 30, 60].map((m) => `<button class="${(S.profile.remind_min ?? 15) === m ? 'on' : ''}" data-act="remind-set" data-v="${m}">${m ? leadText(m) : T('بدون', 'Off')}</button>`).join('')}</div></section>
        <section class="panel"><div class="panel-head"><h2 class="h-section">${T('الحركة', 'Motion')}</h2></div>
          <p class="muted" style="margin:0 0 12px;font-size:14px">${T('دائرة ذهبية تسير ببطء على خط الجبال في لوحة اليوم، ومعها ذيل ضوئي، وتقف أحياناً على القمم.', 'A gold circle moves slowly along the mountain line on Today, with a light trail, pausing now and then on a peak.')}</p>
          <div class="seg"><button class="${Motion.enabled() ? 'on' : ''}" data-act="motion-set" data-v="on">${T('مفعّلة', 'On')}</button><button class="${!Motion.enabled() ? 'on' : ''}" data-act="motion-set" data-v="off">${T('متوقفة', 'Off')}</button></div></section>
        <section class="panel"><div class="panel-head"><h2 class="h-section">${T('الجهات', 'Companies')}</h2><button class="btn btn-gold btn-sm" data-act="co-new">${ic('plus')}${T('جهة جديدة', 'New company')}</button></div>
          <div class="set-list">${S.companies.map((c) => `<div class="set-item ${c.archived ? 'archived' : ''}" style="--c:${esc(c.color)}"><span class="sw"></span><b>${esc(coLabel(c, false))}${c.archived ? ` <span class="dim">(${T('مؤرشفة', 'archived')})</span>` : ''}</b><button class="icon-btn" data-act="co-edit" data-id="${c.id}" aria-label="${T('تعديل', 'Edit')}">${ic('edit')}</button></div>`).join('')}</div>
        </section>
      </div>
      <div class="stack">
        <section class="panel"><div class="panel-head"><h2 class="h-section">${T('حسابي', 'My account')}</h2></div>
          <div class="pf-photo">${faceHTML(S.profile, 'avatar xl')}<div class="pf-photo-act">
            <div class="pf-btns"><label class="btn btn-line btn-sm" for="pf-file">${ic('plus')}${S.profile.avatar ? T('تغيير الصورة', 'Change photo') : T('إضافة صورة شخصية', 'Add a photo')}</label>${S.profile.avatar ? `<button class="btn btn-ghost btn-sm" type="button" data-act="photo-remove">${ic('trash')}${T('إزالة', 'Remove')}</button>` : ''}</div>
            <p class="dim">${T('تظهر بجانب اسمك في المكتب.', 'Shown next to your name in the office.')}</p>
            <input type="file" id="pf-file" accept="image/*" hidden></div></div>
          <form class="form" data-form="profile">
            <div class="field"><label for="pn">${T('الاسم بالعربية', 'Name in Arabic')}</label><input class="input" id="pn" name="full_name" dir="rtl" value="${esc(S.profile.full_name || '')}"></div>
            <div class="field"><label for="pne">${T('الاسم بالإنجليزية', 'Name in English')}</label><input class="input" id="pne" name="name_en" dir="ltr" value="${esc(S.profile.name_en || '')}"></div>
            <div class="field"><span class="lbl">${T('البريد', 'Email')}</span><div class="input ltr-field" style="color:var(--sand)">${esc(S.profile.email)}</div></div>
            <div class="form-actions"><button class="btn btn-line" type="submit">${T('حفظ الاسم', 'Save name')}</button><button class="btn btn-ghost" type="button" data-act="logout">${ic('out')}${T('تسجيل الخروج', 'Sign out')}</button></div>
          </form></section>
        ${DEMO ? '' : `<section class="panel" id="pass-panel"><div class="panel-head"><h2 class="h-section">${T('كلمة المرور', 'Password')}</h2></div>
          <form class="form" data-form="pass">
            ${pwField('pw-cur', 'cur', 'current-password', T('كلمة المرور الحالية', 'Current password'), false)}
            ${pwField('pw-new', 'new', 'new-password', T('كلمة المرور الجديدة (8 أحرف أو أكثر)', 'New password (8+ characters)'))}
            ${pwField('pw-new2', 'new2', 'new-password', T('أعد كتابة الجديدة', 'Repeat the new password'))}
            <p class="err" data-err></p>
            <div class="form-actions"><button class="btn btn-line" type="submit">${T('تغيير كلمة المرور', 'Change password')}</button></div>
            <p class="dim" style="margin:0;font-size:13px">${T('بعد التغيير يُسجَّل الخروج من أجهزتك الأخرى، وتبقى داخلاً على هذا الجهاز.', 'After the change your other devices are signed out; you stay signed in on this one.')}</p>
          </form></section>`}
        ${isCEO() ? usersPanelHTML() : ''}
        <section class="panel"><div class="panel-head"><h2 class="h-section">${T('على شاشة الجوال', 'On your phone')}</h2></div>
          <p class="muted" style="margin:0;font-size:14px">${T('في آيفون: افتح الموقع في سفاري، اضغط زر المشاركة، ثم «إضافة إلى الشاشة الرئيسية». في أندرويد: من قائمة كروم اختر «إضافة إلى الشاشة الرئيسية». بعدها يفتح المكتب كتطبيق مستقل.', 'On iPhone: open the site in Safari, tap Share, then “Add to Home Screen”. On Android: in the Chrome menu choose “Add to Home screen”. The office then opens like an app.')}</p></section>
      </div>
    </div>`;
}

/* ------------------------------------------------------------------ sheets */
let sheetEl = null;
// what the form in a sheet holds right now; compared with what it held when it opened
const sheetSnap = (root) => { const f = root.querySelector('form'); return f ? JSON.stringify([...new FormData(f).entries()].filter(([, v]) => typeof v === 'string')) : ''; };
const sheetDirty = () => { if (!sheetEl) return false; const f = sheetEl.querySelector('form'); return sheetSnap(sheetEl) !== sheetEl._snap || !!(f && f._queue && f._queue.length) || !!(f && f._wait && f._added && f._added.length); };
// closing by the X, a click outside or Escape: with unsaved text, ask first
function requestClose() {
  if (!sheetEl) return;
  if (!sheetDirty()) return closeSheet();
  if (sheetEl.querySelector('.sheet-guard')) return;
  const g = document.createElement('div'); g.className = 'sheet-guard'; g.setAttribute('role', 'alertdialog');
  g.innerHTML = `<p>${T('كتبت شيئاً لم يُحفظ بعد. هل تغلق النموذج؟', "You've written something that isn't saved yet. Close the form?")}</p><div class="guard-actions"><button class="btn btn-gold" type="button" data-act="guard-stay">${T('متابعة الكتابة', 'Keep writing')}</button><button class="btn btn-ghost" type="button" data-act="guard-leave">${T('إغلاق دون حفظ', 'Close without saving')}</button></div>`;
  sheetEl.querySelector('.sheet').appendChild(g);
  g.scrollIntoView({ block: 'nearest' });
  g.querySelector('[data-act=guard-stay]').focus({ preventScroll: true });
}
function openSheet(title, body, onMount) {
  if (sheetDirty()) { requestClose(); return false; } // a form with unsaved text stays until its owner decides
  closeSheet();
  const wrap = document.createElement('div');
  wrap.innerHTML = `<div class="scrim" data-act="sheet-close"></div><div class="sheet" role="dialog" aria-modal="true" aria-label="${esc(title)}"><div class="sheet-head"><h3>${esc(title)}</h3><button class="icon-btn" data-act="sheet-close" aria-label="${T('إغلاق', 'Close')}">${ic('x')}</button></div>${body}</div>`;
  document.body.appendChild(wrap);
  sheetEl = wrap;
  document.body.style.overflow = 'hidden';
  onMount?.(wrap.querySelector('.sheet'));
  wrap._snap = sheetSnap(wrap);
  const first = wrap.querySelector('input:not([type=hidden]),textarea');
  if (first && matchMedia('(min-width:760px)').matches) setTimeout(() => first.focus(), 60);
  return true;
}
function closeSheet() { if (sheetEl) { sheetEl.remove(); sheetEl = null; document.body.style.overflow = ''; } }
document.addEventListener('keydown', (e) => { if (e.key !== 'Escape') return; if (sheetEl) requestClose(); else if (S.ui.notifOpen) toggleNotif(false); });

const pickHTML = (name, opts, val) => `<div class="pick" data-pick="${name}"><input type="hidden" name="${name}" value="${esc(val ?? '')}">${opts.map(([v, l, c]) => `<button type="button" class="${String(v) === String(val ?? '') ? 'on' : ''}" data-v="${esc(v)}" ${c ? `style="--c:${esc(c)}"` : ''}>${c ? '<span class="cdot"></span>' : ''}${esc(l)}</button>`).join('')}</div>`;
function formData(form) { const o = {}; new FormData(form).forEach((v, k) => (o[k] = typeof v === 'string' ? v.trim() : v)); return o; }
const companyOpts = () => [['', T('عام', 'General'), '#C9A24B'], ...S.companies.filter((c) => !c.archived).map((c) => [c.id, coLabel(c), c.color])];

function taskSheet(t = null, preset = {}) {
  const Tk = todayKey();
  const v = t || { title: preset.title || '', details: preset.details || '', company_id: preset.company ?? '', priority: preset.priority || 'normal', owner: preset.owner || 'ceo', due_date: preset.due ?? Tk, due_time: '', status: 'todo' };
  const ownerOpts = isCEO() ? [['ceo', T('أنا', 'Me')], ['ea', T('المديرة', 'Assistant')]] : [['ceo', T('المدير', 'CEO')], ['ea', T('أنا', 'Me')]];
  const quick = [[Tk, T('اليوم', 'Today')], [addDays(Tk, 1), T('غداً', 'Tomorrow')], [addDays(Tk, 2), T('بعد غد', 'In 2 days')], [addDays(Tk, 7), T('بعد أسبوع', 'In a week')], ['', T('بدون موعد', 'No date')]];
  openSheet(t ? T('تعديل المهمة', 'Edit task') : T('مهمة جديدة', 'New task'), `<form class="form" data-form="task">
    <div class="field"><label for="tt">${T('المهمة', 'Task')}</label><input class="input" id="tt" name="title" dir="auto" required maxlength="300" value="${esc(v.title)}" placeholder="${T('ماذا يجب أن يُنجز؟', 'What needs to get done?')}"></div>
    <div class="field"><span class="lbl">${T('الجهة', 'Company')}</span>${pickHTML('company_id', companyOpts(), v.company_id || '')}</div>
    <div class="row2">
      <div class="field"><span class="lbl">${T('الأولوية', 'Priority')}</span>${pickHTML('priority', [['urgent', T('عاجل', 'Urgent')], ['high', T('مهم', 'High')], ['normal', T('عادي', 'Normal')], ['low', T('منخفض', 'Low')]], v.priority)}</div>
      <div class="field"><span class="lbl">${T('المنفّذ', 'Owner')}</span>${pickHTML('owner', ownerOpts, v.owner)}</div>
    </div>
    <div class="field"><span class="lbl">${T('الموعد', 'Due')}</span>${pickHTML('_q', quick, quick.some(([k]) => k === (v.due_date || '')) ? v.due_date || '' : '__')}
      <div class="row2"><input class="input" type="date" name="due_date" value="${esc(v.due_date || '')}" aria-label="${T('التاريخ', 'Date')}"><input class="input" type="time" name="due_time" value="${esc((v.due_time || '').slice(0, 5))}" aria-label="${T('الوقت', 'Time')}"></div></div>
    <div class="field"><span class="lbl">${T('التكرار', 'Repeat')}</span>${pickHTML('repeat', [['', T('بدون', 'None')], ...Object.entries(REPEAT())], v.repeat || '')}
      <span class="dim hint">${T('عند إنجاز المهمة المتكررة تُجهَّز المرة القادمة تلقائياً بموعدها الجديد.', 'When a recurring task is completed, the next round is prepared automatically with its new date.')}</span></div>
    ${t ? `<div class="field"><span class="lbl">${T('الحالة', 'Status')}</span>${pickHTML('status', [['todo', T('جديدة', 'To do')], ['doing', T('قيد التنفيذ', 'In progress')], ['waiting', T('بانتظار طرف آخر', 'Waiting')], ['done', T('منجزة', 'Done')]], v.status)}</div>` : ''}
    <div class="field"><label for="td">${T('تفاصيل', 'Details')}</label><textarea class="textarea" id="td" name="details" dir="auto" placeholder="${T('اختياري', 'Optional')}">${esc(v.details || '')}</textarea></div>
    ${filesFieldHTML('task', t)}
    <p class="err" data-err></p>
    <div class="form-actions"><button class="btn btn-gold" type="submit">${t ? T('حفظ التعديلات', 'Save changes') : T('إضافة المهمة', 'Add task')}</button>${t ? (t.archived_at ? `<button class="btn btn-ghost" type="button" data-act="task-restore" data-id="${t.id}">${ic('restore')}${T('استرجاع', 'Restore')}</button>` : `<button class="btn btn-ghost" type="button" data-act="task-archive" data-id="${t.id}">${ic('archive')}${T('أرشفة', 'Archive')}</button>`) : ''}</div>
    ${t && t.postpone_count ? `<p class="dim" style="margin:0;font-size:13px">${T('أُجّلت ', 'Postponed ')}${N(t.postpone_count, ['', 'مرة واحدة', 'مرتين', 'مرات', 'مرة'], ['', 'once', 'times'])}.</p>` : ''}
    ${t ? `<details class="t-hist"><summary>${ic('history')}${T('سجل المهمة', 'Task history')}<span class="hc"></span></summary><ol data-hist><li class="dim">${T('جارٍ التحميل…', 'Loading…')}</li></ol></details>` : ''}
  </form>`, (el) => {
    const form = el.querySelector('form');
    if (t) { loadHistory(t.id, el.querySelector('[data-hist]')); el.querySelector('.t-hist').addEventListener('toggle', (e) => { if (e.target.open) e.target.scrollIntoView({ block: 'end', behavior: 'smooth' }); }); }
    form.querySelector('[data-pick="_q"]').addEventListener('click', (e) => { const b = e.target.closest('button'); if (b) form.due_date.value = b.dataset.v; });
    form.dataset.id = t?.id || '';
    mountFiles(form, 'task');
  });
}
// who did what to a task, and when (newest first)
const HIST = () => ({ create: T('أُنشئت المهمة', 'Created'), edit: T('عُدّلت', 'Edited'), done: T('أُنجزت', 'Completed'), reopen: T('أُعيد فتحها', 'Reopened'), start: T('بدأ العمل عليها', 'Started'), tomorrow: T('أُجّلت للغد', 'Moved to tomorrow'), archive: T('نُقلت إلى الأرشيف', 'Archived'), restore: T('أُعيدت من الأرشيف', 'Restored'), file: T('أُرفق ملف', 'File attached') });
async function loadHistory(taskId, box) {
  if (!box) return;
  try {
    const rows = await api.logs(taskId);
    if (!box.isConnected) return;
    const who = (id) => { const u = S.profiles.find((x) => x.id === id); return u ? (u.id === S.profile.id ? T('أنت', 'You') : displayName(u) || u.email) : T('مستخدم سابق', 'Former user'); };
    box.innerHTML = rows.length ? rows.map((l) => `<li><b>${esc(HIST()[l.action] || l.action)}</b>${l.note ? `<span class="hn" dir="auto">${esc(l.note)}</span>` : ''}<span class="hw">${esc(who(l.by))}</span><time>${esc(fmtStamp(l.at))}</time></li>`).join('') : `<li class="dim">${T('لا يوجد سجل لهذه المهمة بعد.', 'No history for this task yet.')}</li>`;
    const c = box.closest('details').querySelector('.hc'); if (c) c.textContent = rows.length ? ` (${rows.length})` : '';
  } catch (e) { console.error(e); if (box.isConnected) box.innerHTML = `<li class="dim">${T('تعذّر تحميل السجل. أغلق المهمة وافتحها من جديد.', "Couldn't load the history. Close the task and open it again.")}</li>`; }
}
// the attachments block of a form: the saved files, the download bar and the attach button
const filesFieldHTML = (kind, item) => `<div class="field"><span class="lbl">${T('المرفقات', 'Attachments')}</span>
      <div class="files" data-files>${item ? filesOf(kind, item.id).map((f) => fileChip(f)).join('') : ''}</div>
      <div class="file-dl" data-filebar></div>
      <div class="file-row"><label class="btn btn-line btn-sm" for="tfile">${ic('clip')}${T('إرفاق ملف', 'Attach a file')}</label><span class="dim">${T('PDF أو صورة أو Excel أو Word، حتى 25 ميجابايت', 'PDF, image, Excel or Word, up to 25 MB')}</span></div>
      <input type="file" id="tfile" multiple accept="${FILE_ACCEPT}" hidden></div>`;
// a saved item uploads at once; a new one keeps the files in a queue until it is saved
function mountFiles(form, kind) {
  const box = form.querySelector('[data-files]'), input = form.querySelector('#tfile');
  form._queue = []; form._added = [];
  form._drawQueue = () => { box.querySelectorAll('.fchip.q').forEach((x) => x.remove()); box.insertAdjacentHTML('beforeend', form._queue.map((f, i) => fileChip({ name: f.name, size: f.size }, i)).join('')); };
  input.addEventListener('change', () => {
    const ok = [...input.files].filter(fileOk); input.value = '';
    if (!ok.length) return;
    if (form.dataset.id) uploadFiles(kind, form.dataset.id, ok, box); else { form._queue.push(...ok); form._drawQueue(); }
  });
  box.addEventListener('change', (e) => { if (e.target.classList.contains('fsel')) drawFileBar(form); });
  signLinks(box); drawFileBar(form);
}
// one attachment: a link once signed; a queued file (not uploaded yet) can be taken off the list
function fileChip(f, qi = -1) {
  const ext = fileExt(f.name).toUpperCase();
  const inner = `${ic('file')}<b class="fext">${esc(ext || '?')}</b><span class="fname" dir="auto">${esc(f.name)}</span><small dir="ltr">${fmtSize(f.size)}</small>`;
  if (qi >= 0) return `<span class="fchip q">${inner}<button type="button" class="fx" data-act="file-unqueue" data-i="${qi}" aria-label="${T('إزالة من القائمة', 'Remove from list')}">×</button></span>`;
  return `<span class="fchip saved" data-fid="${esc(f.id)}"><input type="checkbox" class="fsel" value="${esc(f.id)}" aria-label="${T('تحديد ', 'Select ')}${esc(f.name)}"><a class="flink" data-path="${esc(f.path)}" target="_blank" rel="noopener" title="${T('فتح', 'Open')}">${inner}</a><button type="button" class="fdl" data-act="file-dl-one" data-id="${esc(f.id)}" aria-label="${T('تحميل ', 'Download ')}${esc(f.name)}" title="${T('تحميل', 'Download')}">${ic('download')}</button></span>`;
}
// download buttons under the attachments: all of them, or only the ticked ones
function drawFileBar(form) {
  const bar = form?.querySelector('[data-filebar]'); if (!bar) return;
  const box = form.querySelector('[data-files]'), saved = box.querySelectorAll('.fchip.saved').length, sel = box.querySelectorAll('.fsel:checked').length;
  box.classList.toggle('one', saved < 2);
  bar.innerHTML = !saved ? '' : saved === 1 ? `<button type="button" class="btn btn-ghost btn-sm" data-act="file-dl-all">${ic('download')}${T('تحميل الملف', 'Download the file')}</button>`
    : `<button type="button" class="btn btn-ghost btn-sm" data-act="file-dl-all">${ic('download')}${T(`تحميل الكل (${saved})`, `Download all (${saved})`)}</button><button type="button" class="btn btn-ghost btn-sm" data-act="file-dl-sel" ${sel ? '' : 'disabled'}>${ic('download')}${sel ? T(`تحميل المحدد (${sel})`, `Download selected (${sel})`) : T('حدّد ملفات لتحميلها', 'Tick files to download them')}</button>`;
}
const saveBlob = (blob, name) => { const u = URL.createObjectURL(blob), a = document.createElement('a'); a.href = u; a.download = name; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(u), 60000); };
let zipLib = null;
// the zip library loads only when several files are downloaded together
const loadZip = () => (zipLib ||= new Promise((res, rej) => { if (window.JSZip) return res(window.JSZip); const sc = document.createElement('script'); sc.src = 'assets/vendor/jszip.min.js'; sc.onload = () => res(window.JSZip); sc.onerror = () => { zipLib = null; rej(new Error('zip')); }; document.head.appendChild(sc); }));
const zipNameFor = (form) => `${((form.querySelector('[name=title]')?.value || '').replace(/[\\/:*?"<>|]+/g, ' ').trim().slice(0, 60) || T('مهمة', 'Task'))} - ${T('مرفقات', 'attachments')}.zip`;
async function downloadFiles(files, zipName) {
  if (!files.length) return;
  if (files.length > 1) toast(T(`جارٍ تجهيز ${files.length} ملفات في ملف مضغوط واحد…`, `Bundling ${files.length} files into one zip…`), { icon: 'download' });
  let blobs;
  try {
    const urls = await api.fileUrls(files.map((f) => f.path));
    blobs = await Promise.all(urls.map((u) => fetch(u).then((r) => { if (!r.ok) throw new Error(r.status); return r.blob(); })));
  } catch (e) { console.error(e); return toast(T('تعذّر التحميل. أعد المحاولة.', "Couldn't download. Try again."), { icon: 'alert' }); }
  if (files.length === 1) return saveBlob(blobs[0], files[0].name);
  try {
    const JSZip = await loadZip(), zip = new JSZip(), used = new Set();
    files.forEach((f, i) => { let n = f.name, k = 1; while (used.has(n)) n = f.name.replace(/(\.[^.]*)?$/, ` (${++k})$1`); used.add(n); zip.file(n, blobs[i]); });
    saveBlob(await zip.generateAsync({ type: 'blob' }), zipName);
  } catch (e) { console.error(e); files.forEach((f, i) => setTimeout(() => saveBlob(blobs[i], f.name), i * 400)); }
}
function fileOk(file) {
  if (!fileMime(file)) { toast(T(`نوع الملف ${file.name} غير مدعوم. المسموح: PDF والصور وExcel وWord.`, `${file.name} isn't a supported type. Use PDF, images, Excel or Word.`), { icon: 'alert' }); return false; }
  if (file.size > FILE_MAX) { toast(T(`الملف ${file.name} أكبر من 25 ميجابايت.`, `${file.name} is larger than 25 MB.`), { icon: 'alert' }); return false; }
  return true;
}
// private files open through a link that is valid for an hour; one made in the last 50 minutes is used again
const signed = new Map();
async function signLinks(box) {
  const as = [...box.querySelectorAll('a.flink[data-path]:not([href])')];
  if (!as.length) return;
  const fresh = (path) => { const x = signed.get(path); return x && Date.now() - x.at < 50 * 60000 ? x.url : ''; };
  const need = [...new Set(as.map((a) => a.dataset.path).filter((path) => !fresh(path)))];
  try { if (need.length) { const urls = await api.fileUrls(need); need.forEach((path, i) => { if (urls[i]) signed.set(path, { url: urls[i], at: Date.now() }); }); } } catch (e) { console.error(e); }
  as.forEach((a) => { const u = fresh(a.dataset.path); if (u && a.isConnected) a.href = u; });
}
async function uploadFiles(kind, id, files, box) {
  let n = 0;
  for (const file of files) {
    let ph = null;
    if (box) { ph = document.createElement('span'); ph.className = 'fchip busy'; ph.innerHTML = `${ic('clip')}<span class="fname" dir="auto">${esc(file.name)}</span><small>${T('جارٍ الرفع…', 'Uploading…')}</small>`; box.appendChild(ph); }
    try {
      const r = await api.upload(kind, id, file); upsert(kind === 'task' ? S.task_files : S.item_files, r); n++; if (ph) ph.outerHTML = fileChip(r);
      if (kind === 'task') Promise.resolve(api.log(id, 'file', file.name.slice(0, 200))).catch(() => {});
      const fm = box && box.closest('form'); if (fm && fm._added) fm._added.push(file.name);
    }
    catch (e) { console.error(e); ph?.remove(); toast(T(`تعذّر رفع ${file.name}. أعد المحاولة.`, `Couldn't upload ${file.name}. Try again.`), { icon: 'alert' }); }
  }
  if (box) { signLinks(box); drawFileBar(box.closest('form')); if (n) { toast(T(n === 1 ? 'أُرفق الملف.' : `أُرفقت ${n} ملفات.`, n === 1 ? 'File attached.' : `${n} files attached.`), { icon: 'clip' }); softRender(); } } // the page behind the form shows the new count
  return n;
}
// archive or restore a task, event or approval request (nothing is deleted)
async function setArchived(t, id, on) {
  if (!findAny(t, id)) return;
  try {
    place(t, await api.update(t, id, { archived_at: on ? nowISO() : null })); closeSheet(); render();
    if (t === 'tasks') Promise.resolve(api.log(id, on ? 'archive' : 'restore')).catch(() => {});
    const msg = { tasks: [T('نُقلت المهمة إلى الأرشيف.', 'Task moved to the archive.'), T('أُعيدت المهمة من الأرشيف.', 'Task restored.')], events: [T('أُلغي الموعد، ويبقى ظاهراً كملغى في يومه.', 'Event cancelled; it stays on its day, marked cancelled.'), T('أُعيد الموعد.', 'Event restored.')], approvals: [T('نُقل الطلب إلى الأرشيف.', 'Request moved to the archive.'), T('أُعيد الطلب من الأرشيف.', 'Request restored.')] }[t][on ? 0 : 1];
    toast(msg, { icon: on ? 'archive' : 'restore', undo: async () => { try { place(t, await api.update(t, id, { archived_at: on ? null : nowISO() })); render(); if (t === 'tasks') Promise.resolve(api.log(id, on ? 'restore' : 'archive')).catch(() => {}); } catch (e) { /* ignore */ } } });
  } catch (e) { console.error(e); toast(T('تعذّر الحفظ. أعد المحاولة.', "Couldn't save. Try again."), { icon: 'alert' }); }
}
function meetingSheet(e) {
  const s = new Date(e.starts_at), over = new Date(e.ends_at || s.getTime() + 18e5).getTime() < Date.now();
  const acc = CAL_ACC()[e.account] || '';
  const prev = e.guest_email ? [...S.events, ...S.arch.events].filter((x) => x.id !== e.id && isCal(x) && !x.archived_at && x.guest_email === e.guest_email && x.starts_at < e.starts_at).sort((a, b) => (a.starts_at < b.starts_at ? 1 : -1)) : [];
  const join = safeUrl(e.meeting_url), manage = calLink(e);
  openSheet(T('بطاقة الاجتماع', 'Meeting card'), `<form class="form" data-form="meeting">
    <div class="mt-who">
      ${e.archived_at ? `<span class="arch-tag">${T('ملغى', 'Cancelled')}</span>` : ''}
      <h4 dir="auto">${esc(guestOf(e))}</h4>
      ${e.guest_email ? `<a class="ltr-field" href="mailto:${esc(e.guest_email)}">${esc(e.guest_email)}</a>` : ''}
      <p class="dim">${e.booked_by === 'us' ? T('موعد حجزتَه أنت عند الطرف الآخر عبر كالندلي', 'You booked this on their Calendly page') : e.booked_by === 'guest' ? T('حجز عبر صفحتك في كالندلي', 'Booked on your Calendly page') : T('اجتماع سجّله كالندلي', 'A meeting recorded by Calendly')}${acc ? T(`، حساب ${acc}`, `, ${acc} account`) : ''}</p>
    </div>
    <dl class="mt-facts">
      <div><dt>${T('الوقت بتوقيت الرياض', 'When (Riyadh time)')}</dt><dd>${esc(fmtDay(dKey(s)))}${T('، ', ', ')}${fmtTime(e.starts_at)}${e.ends_at ? ` – ${fmtTime(e.ends_at)}` : ''}${!over && !e.archived_at ? ` <b class="mt-in">${esc(relTime(e.starts_at))}</b>` : ''}</dd></div>
      ${e.topic ? `<div><dt>${T('الموضوع', 'Topic')}</dt><dd dir="auto">${esc(e.topic)}</dd></div>` : ''}
      ${e.brief || e.booked_by ? `<div><dt>${T('من هو وماذا يريد', 'Who they are and what they want')}</dt><dd dir="auto">${e.brief ? esc(e.brief) : `<span class="dim">${T('لم يُكتب ملخص لهذا الموعد.', 'No summary was written for this appointment.')}</span>`}</dd></div>` : ''}
      ${e.guest_note ? `<div><dt>${T('ما كتبه عند الحجز', 'What they wrote when booking')}</dt><dd dir="auto" class="mt-said">${esc(e.guest_note)}</dd></div>` : ''}
      ${e.guest_tz ? `<div><dt>${T('منطقته الزمنية', 'Their time zone')}</dt><dd dir="auto">${esc(e.guest_tz)}</dd></div>` : ''}
      ${e.change_note ? `<div><dt>${e.archived_at ? T('سبب الإلغاء', 'Reason for cancelling') : T('سبب تغيير الوقت', 'Reason for the new time')}</dt><dd dir="auto">${esc(e.change_note)}</dd></div>` : ''}
      ${prev.length ? `<div><dt>${T('لقاءات سابقة معه', 'Earlier meetings with them')}</dt><dd>${prev.slice(0, 3).map((x) => esc(fmtDay(dKey(new Date(x.starts_at)), { day: 'numeric', month: 'long', year: 'numeric' }))).join(T('، ', ', '))}</dd></div>` : ''}
    </dl>
    ${recapHTML(e)}
    ${join || manage ? `<div class="mt-actions">${join ? `<a class="btn btn-gold" href="${esc(join)}" target="_blank" rel="noopener">${ic('link')}${T('دخول الاجتماع', 'Join the meeting')}</a>` : ''}${manage ? `<a class="btn btn-ghost" href="${esc(manage)}" target="_blank" rel="noopener">${ic('open')}${T('فتح في كالندلي', 'Open in Calendly')}</a>` : ''}</div>` : ''}
    <div class="field"><span class="lbl">${T('الجهة', 'Company')}</span>${pickHTML('company_id', companyOpts(), e.company_id || '')}</div>
    <div class="field"><label for="mn">${over ? T('ملاحظاتنا عن الاجتماع', 'Our notes on the meeting') : T('ملاحظاتنا قبل الاجتماع', 'Our notes before the meeting')}</label><textarea class="textarea" id="mn" name="notes" dir="auto" placeholder="${over ? T('ما نريد تذكّره من هذا الاجتماع…', 'What we want to remember from this meeting…') : T('نقاط نريد طرحها، ما نحتاج تجهيزه…', 'Points to raise, what to prepare…')}">${esc(e.notes || '')}</textarea></div>
    ${filesFieldHTML('event', e)}
    <p class="err" data-err></p>
    <div class="form-actions"><button class="btn btn-gold" type="submit">${T('حفظ', 'Save')}</button>${e.archived_at ? `<button class="btn btn-ghost" type="button" data-act="ev-restore" data-id="${e.id}">${ic('restore')}${T('إعادة الموعد', 'Restore')}</button>` : `<button class="btn btn-ghost" type="button" data-act="ev-archive" data-id="${e.id}">${ic('archive')}${T('إخفاؤه كموعد ملغى', 'Mark as cancelled here')}</button>`}</div>
    <p class="dim" style="margin:0;font-size:13px">${T('الوقت واسم الضيف يأتيان من كالندلي ولا يُعدَّلان هنا. لتغيير الموعد أو إلغائه استخدم كالندلي حتى يصل الإشعار للضيف.', 'The time and the guest come from Calendly and are not edited here. To move or cancel the appointment use Calendly, so the guest is told.')}</p>
  </form>`, (el) => { const form = el.querySelector('form'); form.dataset.id = e.id; mountFiles(form, 'event'); });
}
function eventSheet(e = null, date, preset = {}) {
  if (isCal(e)) return meetingSheet(e);
  const Tk = date || S.ui.calSel || todayKey();
  const v = e ? { ...e, date: dKey(new Date(e.starts_at)), start: timeOf(e.starts_at), end: e.ends_at ? timeOf(e.ends_at) : '' } : { title: preset.title || '', kind: 'meeting', date: Tk, start: '10:00', end: '11:00', location: '', meeting_url: '', company_id: '', notes: preset.notes || '' };
  openSheet(e ? T('تعديل الموعد', 'Edit event') : T('موعد جديد', 'New event'), `<form class="form" data-form="event">
    <div class="field"><label for="et">${T('العنوان', 'Title')}</label><input class="input" id="et" name="title" dir="auto" required value="${esc(v.title)}"></div>
    <div class="field"><span class="lbl">${T('النوع', 'Type')}</span>${pickHTML('kind', Object.entries(KIND()).map(([k, [, l]]) => [k, l]), v.kind)}</div>
    <div class="field"><label>${T('التاريخ والوقت', 'Date and time')} <span class="dim">${T('(بتوقيت الرياض)', '(Riyadh time)')}</span></label><input class="input" type="date" name="date" required value="${esc(v.date)}">
      <div class="row2"><input class="input" type="time" name="start" required value="${esc(v.start)}" aria-label="${T('من', 'From')}"><input class="input" type="time" name="end" value="${esc(v.end)}" aria-label="${T('إلى', 'To')}"></div></div>
    <div class="field"><span class="lbl">${T('الجهة', 'Company')}</span>${pickHTML('company_id', companyOpts(), v.company_id || '')}</div>
    <div class="row2"><div class="field"><label for="el">${T('المكان', 'Location')}</label><input class="input" id="el" name="location" dir="auto" value="${esc(v.location || '')}"></div>
      <div class="field"><label for="eu">${T('رابط الاجتماع', 'Meeting link')}</label><input class="input" id="eu" name="meeting_url" type="url" style="direction:ltr" value="${esc(v.meeting_url || '')}" placeholder="https://"></div></div>
    <div class="field"><label for="en">${T('ملاحظات', 'Notes')}</label><textarea class="textarea" id="en" name="notes" dir="auto">${esc(v.notes || '')}</textarea></div>
    ${filesFieldHTML('event', e)}
    <p class="err" data-err></p>
    <div class="form-actions"><button class="btn btn-gold" type="submit">${e ? T('حفظ', 'Save') : T('إضافة الموعد', 'Add event')}</button>${e ? (e.archived_at ? `<button class="btn btn-ghost" type="button" data-act="ev-restore" data-id="${e.id}">${ic('restore')}${T('إعادة الموعد', 'Restore')}</button>` : `<button class="btn btn-ghost" type="button" data-act="ev-archive" data-id="${e.id}">${ic('archive')}${T('إلغاء الموعد', 'Cancel event')}</button>`) : ''}</div>
  </form>`, (el) => { const form = el.querySelector('form'); form.dataset.id = e?.id || ''; mountFiles(form, 'event'); });
}
function approvalSheet(a = null, preset = {}) {
  const v = a || { title: preset.title || '', details: preset.details || '', company_id: '', amount: '', currency: 'SAR', urgency: preset.urgency || 'normal' };
  openSheet(a ? T('تعديل الطلب', 'Edit request') : T('طلب موافقة', 'Approval request'), `<form class="form" data-form="approval">
    <div class="field"><label for="at">${T('الطلب', 'Request')}</label><input class="input" id="at" name="title" dir="auto" required value="${esc(v.title)}" placeholder="${T('مثال: صرف دفعة المقاول', 'e.g. Pay the contractor instalment')}"></div>
    <div class="field"><span class="lbl">${T('الجهة', 'Company')}</span>${pickHTML('company_id', companyOpts(), v.company_id || '')}</div>
    <div class="row2"><div class="field"><label for="aa">${T('المبلغ', 'Amount')}</label><input class="input ltr-field" id="aa" name="amount" inputmode="decimal" value="${esc(v.amount ?? '')}" placeholder="${T('اختياري', 'Optional')}"></div>
      <div class="field"><span class="lbl">${T('العملة', 'Currency')}</span>${pickHTML('currency', Object.entries(CUR()).map(([k, l]) => [k, l]), v.currency || 'SAR')}</div></div>
    <div class="field"><span class="lbl">${T('الأهمية', 'Urgency')}</span>${pickHTML('urgency', [['normal', T('عادي', 'Normal')], ['urgent', T('عاجل', 'Urgent')]], v.urgency)}</div>
    <div class="field"><label for="ad">${T('التفاصيل', 'Details')}</label><textarea class="textarea" id="ad" name="details" dir="auto" placeholder="${T('ما الذي يحتاج المدير معرفته ليقرر؟', 'What does the CEO need to know to decide?')}">${esc(v.details || '')}</textarea></div>
    ${filesFieldHTML('approval', a)}
    ${a && a.status === 'info' && !isCEO() ? `<p class="dim" style="margin:0;font-size:13px">${T('أرفقي المطلوب أو عدّلي التفاصيل ثم اضغطي «حفظ»، فيعود الطلب إلى المدير.', 'Attach what was asked for or edit the details, then press Save: the request goes back to the CEO.')}</p>` : ''}
    <p class="err" data-err></p>
    <div class="form-actions"><button class="btn btn-gold" type="submit">${a ? T('حفظ', 'Save') : T('إرسال للمدير', 'Send to CEO')}</button>${a ? `<button class="btn btn-ghost" type="button" data-act="appr-archive" data-id="${a.id}">${ic('archive')}${T('أرشفة', 'Archive')}</button>` : ''}</div>
  </form>`, (el) => { const form = el.querySelector('form'); form.dataset.id = a?.id || ''; mountFiles(form, 'approval'); form._wait = !!a && a.status === 'info' && !isCEO(); });
}
function reportSheet(r = null) {
  const Tk = todayKey();
  const doneToday = S.tasks.filter((t) => t.status === 'done' && t.done_at && dKey(new Date(t.done_at)) === Tk);
  const pendingToday = S.tasks.filter((t) => isOpen(t) && t.due_date && t.due_date <= Tk);
  const v = r || { summary: '', accomplished: doneToday.map((t) => '- ' + t.title).join('\n'), pending: pendingToday.map((t) => '- ' + t.title).join('\n'), blockers: '', mood: 'good' };
  openSheet(r ? T('تعديل تقرير اليوم', "Edit today's report") : T('تقرير اليوم', "Today's report"), `<form class="form" data-form="report">
    <div class="field"><span class="lbl">${T('كيف كان اليوم؟', 'How was the day?')}</span>${pickHTML('mood', Object.entries(MOOD()).map(([k, [, l]]) => [k, l]), v.mood)}</div>
    <div class="field"><label for="rs">${T('الخلاصة في سطر', 'One-line summary')}</label><input class="input" id="rs" name="summary" dir="auto" value="${esc(v.summary || '')}"></div>
    <div class="field"><label for="ra">${T('ما أُنجز', 'Done')}</label><textarea class="textarea" id="ra" name="accomplished" dir="auto">${esc(v.accomplished || '')}</textarea></div>
    <div class="field"><label for="rp">${T('ما زال معلقاً', 'Still pending')}</label><textarea class="textarea" id="rp" name="pending" dir="auto">${esc(v.pending || '')}</textarea></div>
    <div class="field"><label for="rb">${T('عوائق تحتاج تدخل المدير', 'Blockers needing the CEO')}</label><textarea class="textarea" id="rb" name="blockers" dir="auto" placeholder="${T('اتركيه فارغاً إن لم يوجد', 'Leave empty if none')}">${esc(v.blockers || '')}</textarea></div>
    <p class="err" data-err></p>
    <div class="form-actions"><button class="btn btn-gold" type="submit">${r ? T('حفظ', 'Save') : T('إرسال التقرير', 'Send report')}</button></div>
  </form>`, (el) => { el.querySelector('form').dataset.id = r?.id || ''; });
}
const SWATCHES = ['#D4AF37', '#E8A87C', '#60A5FA', '#A78BFA', '#34D399', '#F472B6', '#2DD4BF', '#FBBF24', '#F87171', '#93B585', '#86A8CC', '#C084FC'];
function companySheet(c = null) {
  const v = c || { name: '', short: '', name_en: '', short_en: '', color: SWATCHES[S.companies.length % SWATCHES.length], archived: false };
  openSheet(c ? T('تعديل الجهة', 'Edit company') : T('جهة جديدة', 'New company'), `<form class="form" data-form="company">
    <div class="row2"><div class="field"><label for="cn">${T('الاسم بالعربية', 'Arabic name')}</label><input class="input" id="cn" name="name" dir="rtl" required value="${esc(v.name)}"></div>
      <div class="field"><label for="cs">${T('اسم مختصر', 'Short name')}</label><input class="input" id="cs" name="short" dir="rtl" value="${esc(v.short || '')}" maxlength="18"></div></div>
    <div class="row2"><div class="field"><label for="cne">${T('الاسم بالإنجليزية', 'English name')}</label><input class="input" id="cne" name="name_en" dir="ltr" value="${esc(v.name_en || '')}"></div>
      <div class="field"><label for="cse">${T('مختصر بالإنجليزية', 'English short')}</label><input class="input" id="cse" name="short_en" dir="ltr" value="${esc(v.short_en || '')}" maxlength="18"></div></div>
    <div class="field"><span class="lbl">${T('اللون', 'Colour')}</span><input type="hidden" name="color" value="${esc(v.color)}"><div class="swatches">${SWATCHES.map((s) => `<button type="button" class="${s === v.color ? 'on' : ''}" style="--c:${s}" data-swatch="${s}" aria-label="${s}"></button>`).join('')}</div></div>
    ${c ? `<div class="field"><span class="lbl">${T('الحالة', 'Status')}</span>${pickHTML('archived', [['false', T('نشطة', 'Active')], ['true', T('مؤرشفة', 'Archived')]], String(!!v.archived))}</div>` : ''}
    <p class="err" data-err></p>
    <div class="form-actions"><button class="btn btn-gold" type="submit">${c ? T('حفظ', 'Save') : T('إضافة', 'Add')}</button></div>
  </form>`, (el) => {
    const form = el.querySelector('form'); form.dataset.id = c?.id || '';
    el.querySelector('.swatches').addEventListener('click', (e) => { const b = e.target.closest('[data-swatch]'); if (!b) return; form.color.value = b.dataset.swatch; el.querySelectorAll('[data-swatch]').forEach((x) => x.classList.toggle('on', x === b)); });
  });
}
function quickAdd() {
  const opts = isCEO()
    ? [['new-task', 'list', T('مهمة لي', 'Task for me'), 'ceo'], ['new-task', 'users', T('مهمة للمديرة', 'Task for assistant'), 'ea'], ['new-event', 'cal', T('موعد في التقويم', 'Calendar event')]]
    : [['new-task', 'list', T('مهمة للمدير', 'Task for the CEO'), 'ceo'], ['new-task', 'users', T('مهمة لي', 'Task for me'), 'ea'], ['new-event', 'cal', T('موعد في التقويم', 'Calendar event')], ['new-approval', 'stamp', T('طلب موافقة', 'Approval request')], ['new-report', 'doc', T('تقرير اليوم', "Today's report")]];
  openSheet(T('إضافة', 'Add'), `<div class="set-list">${opts.map(([a, i, l, o]) => `<button class="set-item qa-item" data-act="${a}" ${o ? `data-owner="${o}"` : ''}><span class="avatar qa-ic">${ic(i)}</span><b>${l}</b>${ic(isAr() ? 'chevL' : 'chevR', 'qa-chev')}</button>`).join('')}</div>`);
}

/* ------------------------------------------------------------------ review */
function reviewList() {
  const Tk = todayKey();
  return S.tasks.filter((t) => isOpen(t) && t.owner === mineRole() && t.due_date && t.due_date <= Tk && t.status !== 'doing').sort(sortTasks);
}
function startReview() {
  const list = reviewList();
  if (!list.length) { toast(T('لا مهام غير منجزة. أحسنت.', 'Nothing unfinished. Well done.'), { icon: 'check' }); return; }
  const res = { done: 0, tomorrow: 0, start: 0, skip: 0 };
  let i = 0;
  const cnt = (n) => N(n, ['', 'مهمة', 'مهمتين', 'مهام', 'مهمة'], ['', '1 task', 'tasks']);
  const show = () => {
    if (i >= list.length) {
      const parts = [];
      if (res.done) parts.push(T('أنجزت ', 'finished ') + cnt(res.done));
      if (res.start) parts.push(T('بدأت ', 'started ') + cnt(res.start));
      if (res.tomorrow) parts.push(T('أجّلت ', 'moved ') + cnt(res.tomorrow) + T(' للغد', ' to tomorrow'));
      if (res.skip) parts.push(T('تركت ', 'left ') + cnt(res.skip) + T(' كما هي', ' as they were'));
      let msg = parts.length ? joinList(parts) + '.' : T('لم تتغير أي مهمة.', 'No task changed.');
      if (!isAr()) msg = msg.charAt(0).toUpperCase() + msg.slice(1);
      openSheet(T('انتهت المراجعة', 'Review complete'), `<div class="review"><div class="review-card"><h4>${msg}</h4><p>${T('تجد كل شيء محدّثاً في لوحة اليوم.', 'Everything is updated on the Today board.')}</p></div><div class="review-actions" style="margin-top:16px"><button class="btn btn-gold" data-act="sheet-close">${T('العودة للوحة اليوم', 'Back to Today')}</button></div></div>`);
      return;
    }
    const t = list[i]; const due = dueLabel(t);
    openSheet(T('مراجعة غير المنجز', 'Review unfinished'), `<div class="review">
      <div class="review-progress">${list.map((_, j) => `<i class="${j < i ? 'done' : j === i ? 'cur' : ''}"></i>`).join('')}</div>
      <div class="review-card" style="--c:${esc(coColor(t.company_id))}">
        <span class="co-tag" style="--c:${esc(coColor(t.company_id))}"><span class="cdot"></span>${esc(coName(t.company_id, false))}</span>
        <h4 dir="auto">${esc(t.title)}</h4>
        <p>${esc(due.text)}${t.postpone_count ? T(' — أُجّلت ', ' — postponed ') + N(t.postpone_count, ['', 'مرة', 'مرتين', 'مرات', 'مرة'], ['', 'once', 'times']) + T(' من قبل', ' before') : ''}</p>
      </div>
      <p class="review-q">${T('ما وضع هذه المهمة؟', "What's the status of this task?")} (${i + 1} ${T('من', 'of')} ${list.length})</p>
      <div class="review-actions">
        <button class="btn btn-gold" data-rv="done">${T('تم تنفيذها', "It's done")}</button>
        <button class="btn btn-line" data-rv="start">${ic('play')}${T('نبدأ الآن', 'Start now')}</button>
        <button class="btn btn-ghost" data-rv="tomorrow">${ic('moon')}${T('نؤجلها للغد', 'Move to tomorrow')}</button>
        <button class="link-btn" data-rv="skip">${T('تخطَّ الآن', 'Skip for now')}</button>
      </div></div>`, (el) => {
      el.addEventListener('click', (e) => {
        const b = e.target.closest('[data-rv]'); if (!b) return;
        const k = b.dataset.rv; res[k]++;
        if (k !== 'skip') taskAction(t.id, k, { silent: true });
        i++; show();
      });
    });
  };
  show();
}

/* ------------------------------------------------------------------ actions */
// the database prepares (or takes back) the next round of a recurring task: bring that row in at once, without waiting for the live feed
async function syncRound(row, wasChild) {
  for (const cid of new Set([row?.repeat_child, wasChild].filter(Boolean))) {
    if (cid === row.repeat_child && findAny('tasks', cid)) continue;
    try { const k = await api.one('tasks', cid); if (k) { place('tasks', k); softRender(); } } catch (e) { /* the next catch-up brings it */ }
  }
}
async function taskAction(id, kind, { silent = false } = {}) {
  const t = S.tasks.find((x) => x.id === id); if (!t) return;
  const prev = { status: t.status, done_at: t.done_at, due_date: t.due_date, postpone_count: t.postpone_count, started_at: t.started_at };
  const spawns = kind === 'done' && !!t.repeat && !t.repeat_child; // completing a recurring task prepares its next round
  const now = nowISO();
  const patch = {
    done: { status: 'done', done_at: now },
    reopen: { status: 'todo', done_at: null },
    start: { status: 'doing', started_at: now },
    tomorrow: { due_date: addDays(todayKey(), 1), postpone_count: (t.postpone_count || 0) + 1, status: t.status === 'doing' ? 'todo' : t.status },
  }[kind];
  Object.assign(t, patch); render();
  try {
    const row = await api.update('tasks', id, patch); upsert(S.tasks, row); api.log(id, kind).catch(() => {}); syncRound(row, t.repeat_child);
  } catch (e) { Object.assign(t, prev); render(); toast(T('تعذّر حفظ التغيير. تحقق من الاتصال وأعد المحاولة.', "Couldn't save the change. Check your connection and try again."), { icon: 'alert' }); return; }
  if (silent) return;
  const msg = { done: spawns ? T('تم، أحسنت. جُهّزت المرة القادمة من هذه المهمة.', 'Done. The next round of this task is ready.') : T('تم، أحسنت.', 'Done. Nice work.'), reopen: T('أُعيد فتح المهمة.', 'Task reopened.'), start: T('بدأنا. المهمة الآن قيد التنفيذ.', 'Started. The task is now in progress.'), tomorrow: T('أُجّلت للغد.', 'Moved to tomorrow.') }[kind];
  toast(msg, { icon: kind === 'tomorrow' ? 'moon' : 'check', undo: async () => { const kid = (S.tasks.find((x) => x.id === id) || t).repeat_child; Object.assign(t, prev); render(); try { const r = await api.update('tasks', id, prev); upsert(S.tasks, r); render(); syncRound(r, kid); } catch (e) { /* ignore */ } } });
}
async function decide(id, status) {
  const a = S.approvals.find((x) => x.id === id); if (!a) return;
  const run = async (note) => {
    const prev = { status: a.status, ceo_note: a.ceo_note };
    const patch = { status, ceo_note: note || null };
    Object.assign(a, patch); render();
    try { upsert(S.approvals, await api.update('approvals', id, patch)); }
    catch (e) { Object.assign(a, prev); render(); toast(T('تعذّر حفظ القرار. أعد المحاولة.', "Couldn't save the decision. Try again."), { icon: 'alert' }); return; }
    toast(status === 'approved' ? T('تمت الموافقة.', 'Approved.') : status === 'rejected' ? T('تم الرفض.', 'Rejected.') : T('أُرسل الاستفسار للمديرة.', 'Question sent to your assistant.'), { icon: 'check', undo: async () => { Object.assign(a, { status: 'pending', ceo_note: prev.ceo_note }); render(); try { upsert(S.approvals, await api.update('approvals', id, { status: 'pending', ceo_note: prev.ceo_note })); } catch (e) { /* ignore */ } } });
  };
  if (status === 'approved') return run(null);
  openSheet(status === 'rejected' ? T('رفض الطلب', 'Reject request') : T('استفسار عن الطلب', 'Ask about request'), `<form class="form" data-form="decide"><p dir="auto" style="margin:0" class="muted">${esc(a.title)}</p>
    <div class="field"><label for="dn">${status === 'rejected' ? T('سبب الرفض (اختياري)', 'Reason (optional)') : T('ما الذي تحتاج معرفته؟', 'What do you need to know?')}</label><textarea class="textarea" id="dn" name="note" dir="auto" ${status === 'info' ? 'required' : ''}></textarea></div>
    <div class="form-actions"><button class="btn ${status === 'rejected' ? 'btn-danger' : 'btn-gold'}" type="submit" style="flex:1">${status === 'rejected' ? T('تأكيد الرفض', 'Confirm rejection') : T('إرسال الاستفسار', 'Send question')}</button></div></form>`,
  (el) => el.querySelector('form').addEventListener('submit', (e) => { e.preventDefault(); e.stopImmediatePropagation(); const note = formData(e.target).note; closeSheet(); run(note); }, true));
}

async function submitForm(form) {
  const kind = form.dataset.form, v = formData(form), id = form.dataset.id;
  const err = form.querySelector('[data-err]');
  const btn = form.querySelector('[type=submit]'); if (btn) btn.disabled = true;
  let newId = null;
  try {
    if (kind === 'task') {
      if (!v.title) throw new UserError(T('اكتب عنوان المهمة.', 'Enter a task title.'));
      const row = { title: v.title, details: v.details || null, company_id: v.company_id || null, priority: v.priority || 'normal', owner: v.owner || 'ceo', due_date: v.due_date || null, due_time: v.due_time || null, repeat: v.repeat || null };
      if (id) {
        if (v.status) { row.status = v.status; const old = findAny('tasks', id) || {}; if (v.status === 'done' && old.status !== 'done') row.done_at = nowISO(); if (v.status !== 'done') row.done_at = null; if (v.status === 'doing' && !old.started_at) row.started_at = nowISO(); }
        const before = findAny('tasks', id) || {}, saved = await api.update('tasks', id, row);
        place('tasks', saved); api.log(id, 'edit').catch(() => {}); syncRound(saved, before.repeat_child);
        toast(saved.repeat_child && !before.repeat_child ? T('حُفظت التعديلات. جُهّزت المرة القادمة من هذه المهمة.', 'Changes saved. The next round of this task is ready.') : T('حُفظت التعديلات.', 'Changes saved.'), { icon: 'check' });
      } else {
        const r = await api.insert('tasks', row); newId = r.id; upsert(S.tasks, r); api.log(r.id, 'create').catch(() => {});
        const nf = form._queue?.length ? await uploadFiles('task', r.id, form._queue, null) : 0;
        toast(nf ? T(nf === 1 ? 'أُضيفت المهمة مع ملف مرفق.' : `أُضيفت المهمة مع ${nf} ملفات مرفقة.`, nf === 1 ? 'Task added with 1 attachment.' : `Task added with ${nf} attachments.`) : T('أُضيفت المهمة.', 'Task added.'), { icon: 'check' });
      }
    } else if (kind === 'meeting') {
      place('events', await api.update('events', id, { company_id: v.company_id || null, notes: v.notes || null }));
      toast(T('حُفظت ملاحظات الاجتماع.', 'Meeting notes saved.'), { icon: 'check' });
    } else if (kind === 'event') {
      const starts_at = `${v.date}T${v.start}:00+03:00`;
      const ends_at = v.end ? `${v.date}T${v.end}:00+03:00` : null;
      if (ends_at && ends_at <= starts_at) throw new UserError(T('وقت النهاية يجب أن يكون بعد وقت البداية.', 'End time must be after start time.'));
      let murl = v.meeting_url || null;
      if (murl && !/^[a-z][a-z0-9+.-]*:/i.test(murl)) murl = 'https://' + murl;
      if (murl && !safeUrl(murl)) throw new UserError(T('رابط الاجتماع يجب أن يبدأ بـ https://', 'The meeting link must start with https://'));
      const row = { title: v.title, kind: v.kind || 'meeting', starts_at, ends_at, company_id: v.company_id || null, location: v.location || null, meeting_url: murl, notes: v.notes || null };
      const er = id ? await api.update('events', id, row) : await api.insert('events', row); if (!id) newId = er.id; place('events', er);
      if (!id && form._queue?.length) await uploadFiles('event', er.id, form._queue, null);
      S.ui.calSel = v.date; S.ui.calMonth = v.date.slice(0, 7);
      toast(id ? T('حُفظ الموعد.', 'Event saved.') : T('أُضيف الموعد إلى التقويم.', 'Event added to the calendar.'), { icon: 'cal' });
    } else if (kind === 'approval') {
      const amount = v.amount ? Number(String(v.amount).replace(/[,\s]/g, '')) : null;
      if (v.amount && !Number.isFinite(amount)) throw new UserError(T('اكتب المبلغ بالأرقام فقط.', 'Enter the amount in digits only.'));
      const row = { title: v.title, details: v.details || null, company_id: v.company_id || null, amount, currency: v.currency || 'SAR', urgency: v.urgency || 'normal' };
      const was = id ? findAny('approvals', id) : null;
      const same = !!was && ['title', 'details', 'company_id', 'currency', 'urgency'].every((k) => (row[k] ?? null) === (was[k] ?? null)) && (row.amount == null ? was.amount == null : Number(row.amount) === Number(was.amount));
      // answering the CEO's question with a file alone: note it in the details, so the request goes back to him
      if (was && was.status === 'info' && !isCEO() && same && form._added?.length) row.details = `${row.details ? row.details + '\n' : ''}${T('أُرفق: ', 'Attached: ')}${form._added.join('، ')}`;
      const ar = id ? await api.update('approvals', id, row) : await api.insert('approvals', row); if (!id) newId = ar.id; place('approvals', ar);
      if (!id && form._queue?.length) await uploadFiles('approval', ar.id, form._queue, null);
      toast(id ? T('حُفظ الطلب.', 'Request saved.') : T('أُرسل الطلب للمدير.', 'Request sent to the CEO.'), { icon: 'stamp' });
    } else if (kind === 'ask') {
      if (!v.question || v.question.length < 2) throw new UserError(T('اكتب سؤالك لكلود.', 'Write your question for Claude.'));
      const q = await api.insert('ai_questions', { question: v.question });
      upsert(S.ai_questions, q); S.ai_questions.sort((a, b) => (a.created_at < b.created_at ? 1 : -1));
      toast(T(`وصل سؤالك. أقرب موعد لرد كلود ${nextAnswerText()}.`, `Question sent. Claude's next answer run is ${nextAnswerText()}.`), { icon: 'check' });
      form.reset(); render(); return;
    } else if (kind === 'report') {
      const row = { summary: v.summary || null, accomplished: v.accomplished || null, pending: v.pending || null, blockers: v.blockers || null, mood: v.mood || 'good' };
      if (!id) row.report_date = todayKey();
      const r = id ? await api.update('reports', id, row) : await api.insert('reports', row);
      upsert(S.reports, r); S.reports.sort((a, b) => (a.report_date < b.report_date ? 1 : -1));
      toast(id ? T('حُفظ التقرير.', 'Report saved.') : T('أُرسل التقرير للمدير.', 'Report sent to the CEO.'), { icon: 'doc' });
    } else if (kind === 'company') {
      const row = { name: v.name, short: v.short || null, name_en: v.name_en || null, short_en: v.short_en || null, color: v.color };
      if (id) row.archived = v.archived === 'true';
      else row.sort = (Math.max(0, ...S.companies.map((c) => c.sort || 0)) + 10);
      upsert(S.companies, id ? await api.update('companies', id, row) : await api.insert('companies', row));
      S.companies.sort((a, b) => a.sort - b.sort);
      toast(T('حُفظت الجهة.', 'Company saved.'), { icon: 'check' });
    } else if (kind === 'profile') {
      const r = await api.update('profiles', S.profile.id, { full_name: v.full_name || null, name_en: v.name_en || null });
      Object.assign(S.profile, r); upsert(S.profiles, r); toast(T('حُفظ الاسم.', 'Name saved.'), { icon: 'check' }); form.reset(); render(); return;
    } else if (kind === 'pass') {
      if ((v.new || '').length < 8) throw new UserError(T('كلمة المرور الجديدة 8 أحرف على الأقل.', 'The new password must be at least 8 characters.'));
      if (v.new !== v.new2) throw new UserError(T('كلمتا المرور الجديدتان غير متطابقتين.', "The two new passwords don't match."));
      if (v.new === v.cur) throw new UserError(T('اختر كلمة مرور مختلفة عن الحالية.', 'Choose a password different from the current one.'));
      const a = await sb.auth.signInWithPassword({ email: S.profile.email, password: v.cur });
      if (a.error) throw new UserError(/invalid login/i.test(a.error.message || '') ? T('كلمة المرور الحالية غير صحيحة.', 'The current password is wrong.') : authErr(a.error));
      const u = await sb.auth.updateUser({ password: v.new });
      if (u.error) throw new UserError(authErr(u.error));
      try { await sb.auth.signOut({ scope: 'others' }); } catch (ex) { /* the change itself is done */ }
      form.reset(); toast(T('غُيّرت كلمة المرور، وسُجّل الخروج من الأجهزة الأخرى.', 'Password changed; other devices were signed out.'), { icon: 'check' }); render(); return;
    } else if (kind === 'ea') {
      if (!/^\S+@\S+\.\S+$/.test(v.email || '')) throw new UserError(T('اكتب بريداً إلكترونياً صحيحاً.', 'Enter a valid email address.'));
      let r;
      try { r = await api.rpc('invite_member', { p_email: v.email, p_name: v.name }); }
      catch (ex) {
        const m = ex?.message || '';
        if (m.includes('ALREADY_MEMBER')) throw new UserError(T('لهذا البريد حساب مفعّل بالفعل.', 'This email already has an active account.'));
        if (m.includes('IS_CEO')) throw new UserError(T('هذا بريد المدير التنفيذي.', "That's the CEO's email."));
        throw ex;
      }
      await refreshMembers();
      toast(r?.status === 'restored' ? T('أُعيد تفعيل الحساب، ويدخل بكلمة مروره السابقة.', 'Access restored; they sign in with their previous password.') : T('الدعوة جاهزة. أرسلها من القائمة عبر واتساب أو البريد.', 'Invite ready. Send it from the list by WhatsApp or email.'), { icon: 'check' }); form.reset(); render(); return;
    }
    if (newId && form.dataset.alert) {
      try { upsert(S.email_alerts, await api.update('email_alerts', form.dataset.alert, { status: 'moved', moved_to: form.dataset.to, moved_ref: newId })); } catch (e) { console.error(e); }
    }
    closeSheet(); render();
  } catch (e) {
    const msg = e instanceof UserError ? e.message : T('تعذّر الحفظ. تحقق من الاتصال وأعد المحاولة.', "Couldn't save. Check your connection and try again.");
    if (err) err.textContent = msg; else toast(msg, { icon: 'alert' });
    if (!(e instanceof UserError)) console.error(e);
  } finally { if (btn) btn.disabled = false; }
}

const pendingDelete = new Map();
function confirmInline(label) {
  const t = pendingDelete.get(label);
  if (t && Date.now() - t < 4000) { pendingDelete.delete(label); return true; }
  pendingDelete.set(label, Date.now()); toast(T(`اضغط زر الحذف مرة أخرى لحذف ${label} نهائياً.`, `Press delete again to permanently delete this ${label}.`), { icon: 'alert' }); return false;
}

/* ------------------------------------------------------------------ notifications */
function toggleNotif(open = !S.ui.notifOpen) {
  S.ui.notifOpen = open;
  document.querySelector('.notif-panel')?.remove();
  if (open) {
    Sound.hush(); document.querySelectorAll('.bell-rings').forEach((e) => e.remove());
    renderNotifPanel();
    if (unreadNotifs()) { api.readAll().then(() => { S.notifications.forEach((n) => (n.read_at = n.read_at || nowISO())); }).catch(() => {}); }
  } else render();
}
const NIC = { task_new: 'list', task_done: 'check', task_started: 'play', task_postponed: 'moon', reminder: 'clock', approval_new: 'stamp', approval_decided: 'stamp', report_new: 'doc', event_new: 'cal', meeting_new: 'cal', meeting_moved: 'clock', meeting_cancelled: 'x', meeting_recap: 'doc', member_joined: 'users', email_critical: 'eye', ai_answer: 'spark' };
const NTITLE = () => ({ task_new: T('مهمة جديدة', 'New task'), task_done: T('تم إنجاز مهمة', 'Task completed'), task_started: T('بدأ العمل على مهمة', 'Task started'), task_postponed: T('تأجيل مهمة', 'Task postponed'), approval_new: T('طلب موافقة جديد', 'New approval request'), report_new: T('تقرير يومي جديد', 'New daily report'), event_new: T('موعد جديد في التقويم', 'New calendar event'), meeting_new: T('حجز جديد عبر كالندلي', 'New Calendly booking'), meeting_moved: T('تغيّر وقت موعد في كالندلي', 'A Calendly appointment moved'), meeting_cancelled: T('أُلغي موعد في كالندلي', 'A Calendly appointment was cancelled'), meeting_recap: T('ملخص اجتماع جاهز', 'A meeting recap is ready'), member_joined: T('قُبلت الدعوة وأُنشئ الحساب', 'Invite accepted, account created'), reminder: T('تذكير: اقترب الموعد', 'Reminder: coming up'), email_critical: T('رسالة حرجة في البريد', 'Critical email'), ai_answer: T('ردّ كلود على السؤال', 'Claude answered') });
function notifTitle(n) {
  if (n.kind === 'approval_decided') return isAr() ? n.title : ({ 'تمت الموافقة': 'Approved', 'تم الرفض': 'Rejected', 'مطلوب توضيح': 'More info needed', 'أُعيد إرسال الطلب بعد التوضيح': 'Resubmitted with the details you asked for' }[n.title] || 'Request updated');
  return NTITLE()[n.kind] || n.title;
}
function renderNotifPanel() {
  const was = document.querySelector('.notif-panel'), top = was ? was.scrollTop : 0;
  was?.remove();
  const el = document.createElement('div');
  el.className = 'notif-panel';
  el.innerHTML = `<header><b>${T('التنبيهات', 'Alerts')}</b><button class="icon-btn" data-act="notif-toggle" aria-label="${T('إغلاق', 'Close')}">${ic('x')}</button></header>
    ${S.notifications.length ? S.notifications.slice(0, 40).map((n) => `<button class="notif ${n.read_at ? '' : 'unread'}" data-act="notif-open" data-link="${esc(n.link || '')}"><span class="ic">${ic(NIC[n.kind] || 'bell')}</span><span style="flex:1;min-width:0"><b>${esc(notifTitle(n))}</b><span dir="auto">${esc(n.body || '')}</span><time>${relTime(n.created_at)}</time></span></button>`).join('')
      : `<p class="dim" style="padding:8px 10px;margin:0">${T('لا تنبيهات بعد. ستظهر هنا عند إضافة مهمة أو طلب أو تقرير.', 'No alerts yet. They appear here when a task, request or report is added.')}</p>`}`;
  document.body.appendChild(el);
  if (top) el.scrollTop = top;
}
function openLink(link) {
  if (sheetDirty()) { if (S.ui.notifOpen) toggleNotif(false); return requestClose(); } // a form with unsaved text is open: decide about it first
  link = link || '';
  const [type, id] = link.split(':');
  toggleNotif(false);
  if (link.startsWith('#/')) { if (location.hash !== link) location.hash = link; else window.scrollTo(0, 0); } // critical email, Claude's answer, a new member
  else if (type === 'task') { const t = findAny('tasks', id); location.hash = '#/tasks'; if (t) setTimeout(() => taskSheet(t), 50); }
  else if (type === 'approval') { const a = findAny('approvals', id); if (a) S.ui.apprTab = a.archived_at ? 'archived' : a.status === 'pending' || a.status === 'info' ? 'pending' : 'done'; if (location.hash !== '#/approvals') location.hash = '#/approvals'; else render(); }
  else if (type === 'report') location.hash = '#/reports';
  else if (type === 'event') { // the day in the calendar, then the appointment itself (a cancelled one too)
    const e = findAny('events', id); if (e) { S.ui.calSel = dKey(new Date(e.starts_at)); S.ui.calMonth = S.ui.calSel.slice(0, 7); }
    if (location.hash !== '#/calendar') location.hash = '#/calendar'; else render();
    if (e) setTimeout(() => eventSheet(e), 60);
  }
}

/* ------------------------------------------------------------------ toast + banner */
function toast(text, { icon = 'check', undo } = {}) {
  const el = document.createElement('div'); el.className = 'toast'; el.setAttribute('role', 'status');
  el.innerHTML = `${ic(icon)}<span style="flex:1">${esc(text)}</span>${undo ? `<button>${T('تراجع', 'Undo')}</button>` : ''}`;
  if (undo) el.querySelector('button').onclick = () => { el.remove(); undo(); };
  $('#toasts').appendChild(el);
  setTimeout(() => el.remove(), undo ? 6000 : 3800);
}
function banner(n) {
  const el = document.createElement('button'); el.className = 'alert-banner'; el.type = 'button';
  el.innerHTML = `<span class="ab-ic">${ic(NIC[n.kind] || 'bell')}</span><span class="ab-txt"><b>${esc(n.kind === 'summary' ? n.title : notifTitle(n))}</b><span dir="auto">${esc(n.body || '')}</span></span><span class="ab-x" aria-hidden="true">${ic('x')}</span>`;
  el.onclick = (e) => { el.remove(); if (e.target.closest('.ab-x')) return; if (n.kind === 'summary') toggleNotif(true); else openLink(n.link); };
  $('#alerts').appendChild(el);
  setTimeout(() => el.classList.add('out'), 7000);
  setTimeout(() => el.remove(), 7600);
}

/* ------------------------------------------------------------------ events */
function setLang(l) {
  LANG = l; try { localStorage.setItem('lang', l); } catch (e) { /* ignore */ }
  applyLang();
  closeSheet(); document.querySelector('.notif-panel')?.remove(); S.ui.notifOpen = false;
  if (S.profile) render(); else renderAuth(S.ui.authMode || 'login');
}
const H = {
  'sheet-close': () => requestClose(),
  'guard-stay': () => { const g = sheetEl && sheetEl.querySelector('.sheet-guard'); if (g) g.remove(); },
  'guard-leave': () => closeSheet(),
  'update-now': () => { if (sheetDirty() || pageDirty()) return toast(T('احفظ ما كتبته أولاً، ثم اضغط «حدّث الآن».', 'Save what you wrote first, then press Update now.'), { icon: 'alert' }); applyUpdate(); },
  'quick-add': () => quickAdd(),
  'lang': () => setLang(isAr() ? 'en' : 'ar'),
  'lang-set': (el) => setLang(el.dataset.v),
  'sound-set': (el) => { Sound.setEnabled(el.dataset.v === 'on'); if (el.dataset.v === 'on') Sound.play(true); render(); },
  'sound-test': () => Sound.play(true),
  'motion-set': (el) => { Motion.setEnabled(el.dataset.v === 'on'); render(); },
  'new-task': (el) => taskSheet(null, { owner: el.dataset.owner, company: el.dataset.company ?? (S.ui.filter.company !== 'all' && route().id === 'tasks' ? S.ui.filter.company : ''), due: el.dataset.due === '0' ? todayKey() : undefined }),
  'new-event': (el) => eventSheet(null, el.dataset.date),
  'new-approval': () => approvalSheet(),
  'new-report': () => { const r = reportToday(); reportSheet(r || null); },
  'report-edit': (el) => reportSheet(S.reports.find((r) => r.id === el.dataset.id)),
  'task-open': (el) => taskSheet(findAny('tasks', el.dataset.id)),
  'task-done': (el) => taskAction(el.dataset.id, 'done'),
  'task-reopen': (el) => taskAction(el.dataset.id, 'reopen'),
  'task-start': (el) => taskAction(el.dataset.id, 'start'),
  'task-tomorrow': (el) => taskAction(el.dataset.id, 'tomorrow'),
  'task-archive': (el) => setArchived('tasks', el.dataset.id, true),
  'task-restore': (el) => setArchived('tasks', el.dataset.id, false),
  'file-dl-one': (el) => { const f = allFiles().find((x) => x.id === el.dataset.id); if (f) downloadFiles([f]); },
  'file-dl-sel': (el) => { const form = el.closest('form'), ids = [...form.querySelectorAll('.fsel:checked')].map((i) => i.value); downloadFiles(allFiles().filter((f) => ids.includes(f.id)), zipNameFor(form)); },
  'file-dl-all': (el) => { const form = el.closest('form'), ids = [...form.querySelectorAll('.fchip.saved')].map((c) => c.dataset.fid); downloadFiles(allFiles().filter((f) => ids.includes(f.id)), zipNameFor(form)); },
  'file-unqueue': (el) => { const f = el.closest('form'); f._queue.splice(Number(el.dataset.i), 1); f._drawQueue(); },
  'ev-open': (el) => eventSheet(findAny('events', el.dataset.id)),
  'fu-task': (el) => followupTask(findAny('events', el.dataset.id), Number(el.dataset.i)),
  'ev-archive': (el) => setArchived('events', el.dataset.id, true),
  'ev-restore': (el) => setArchived('events', el.dataset.id, false),
  'appr-decide': (el) => decide(el.dataset.id, el.dataset.v),
  'appr-edit': (el) => approvalSheet(S.approvals.find((a) => a.id === el.dataset.id)),
  'appr-archive': (el) => setArchived('approvals', el.dataset.id, true),
  'appr-restore': (el) => setArchived('approvals', el.dataset.id, false),
  'appr-resubmit': (el) => approvalSheet(S.approvals.find((a) => a.id === el.dataset.id)),
  'appr-tab': (el) => { S.ui.apprTab = el.dataset.v; render(); },
  'today-scope': (el) => { S.ui.todayScope = el.dataset.v; render(); },
  'peak': (el) => { S.ui.filter.company = el.dataset.id; S.ui.filter.status = 'open'; S.ui.filter.owner = 'all'; location.hash = '#/tasks'; },
  'f-owner': (el) => { S.ui.filter.owner = el.dataset.v; render(); },
  'f-status': (el) => { S.ui.filter.status = el.dataset.v; render(); },
  'f-company': (el) => { S.ui.filter.company = el.dataset.v; render(); },
  'cal-move': (el) => { const [y, m] = S.ui.calMonth.split('-').map(Number); const d = new Date(Date.UTC(y, m - 1 + Number(el.dataset.v), 1)); S.ui.calMonth = d.toISOString().slice(0, 7); render(); },
  'cal-today': () => { S.ui.calSel = todayKey(); S.ui.calMonth = S.ui.calSel.slice(0, 7); render(); },
  'cal-day': (el) => { S.ui.calSel = el.dataset.v; if (el.dataset.v.slice(0, 7) !== S.ui.calMonth) S.ui.calMonth = el.dataset.v.slice(0, 7); render(); },
  'review-start': () => startReview(),
  'notif-toggle': () => toggleNotif(),
  'notif-open': (el) => openLink(el.dataset.link),
  'co-new': () => companySheet(),
  'co-edit': (el) => companySheet(S.companies.find((c) => c.id === el.dataset.id)),
  'invite-copy': async (el) => { const inv = S.members?.invites?.find((x) => x.email === el.dataset.email); if (!inv) return; try { await navigator.clipboard.writeText(inviteMsg(inv)); toast(T('نُسخت الدعوة مع الرابط. الصقها في أي محادثة.', 'Invite copied with its link. Paste it into any chat.'), { icon: 'link' }); } catch (e) { toast(T('تعذّر النسخ. انسخ الرابط من الخانة يدوياً.', "Couldn't copy. Copy the link from the box instead."), { icon: 'alert' }); } },
  'member-remove': async (el) => {
    if (!confirmInline(el.dataset.label)) return;
    el.disabled = true;
    try {
      const r = await api.rpc('remove_member', { p_email: el.dataset.email });
      await refreshMembers();
      toast(r === 'removed' ? T('حُذف المستخدم، ولم يعد يستطيع الدخول.', 'User deleted; they can no longer sign in.') : T('أُلغيت الدعوة، ورابطها لم يعد يعمل.', 'Invite cancelled; its link no longer works.'), { icon: 'trash' });
    } catch (e) { el.disabled = false; console.error(e); toast(T('تعذّر الحذف. أعد المحاولة.', "Couldn't delete. Try again."), { icon: 'alert' }); }
  },
  'photo-remove': async (el) => {
    if (el.dataset.sure !== '1') { el.dataset.sure = '1'; el.innerHTML = ic('trash') + T('اضغط مرة أخرى للإزالة', 'Press again to remove'); return; }
    try { const r = await api.update('profiles', S.profile.id, { avatar: null }); Object.assign(S.profile, r); upsert(S.profiles, r); render(); toast(T('أُزيلت الصورة.', 'Photo removed.'), { icon: 'check' }); }
    catch (e) { console.error(e); toast(T('تعذّرت إزالة الصورة. أعد المحاولة.', "Couldn't remove the photo. Try again."), { icon: 'alert' }); }
  },
  'eye-move': (el) => { const a = S.email_alerts.find((x) => x.id === el.dataset.id); if (a) openFromAlert(a, el.dataset.to); },
  'eye-dismiss': async (el) => {
    const a = S.email_alerts.find((x) => x.id === el.dataset.id); if (!a) return;
    try {
      upsert(S.email_alerts, await api.update('email_alerts', a.id, { status: 'dismissed' })); render();
      toast(T('أُخفيت الرسالة من القائمة.', 'Hidden from the list.'), { icon: 'check', undo: async () => { upsert(S.email_alerts, await api.update('email_alerts', a.id, { status: 'new' })); render(); } });
    } catch (e) { toast(T('تعذّر التنفيذ. أعد المحاولة.', "Couldn't do that. Try again."), { icon: 'alert' }); }
  },
  'eye-restore': async (el) => { try { upsert(S.email_alerts, await api.update('email_alerts', el.dataset.id, { status: 'new' })); render(); } catch (e) { toast(T('تعذّر التنفيذ. أعد المحاولة.', "Couldn't do that. Try again."), { icon: 'alert' }); } },
  'eye-filter': (el) => { S.ui.eyesFilter = el.dataset.v; render(); },
  'eye-done': () => { S.ui.eyesDone = !S.ui.eyesDone; S.ui.eyesLog = false; render(); },
  'eye-log': () => { S.ui.eyesLog = !S.ui.eyesLog; render(); window.scrollTo(0, 0); },
  'log-who': (el) => { S.ui.logWho = el.dataset.v; render(); },
  'eye-item': (el) => { const q = S.ai_questions.find((x) => x.id === el.dataset.q); const it = q?.items?.[Number(el.dataset.i)]; if (it) taskSheet(null, { title: it.title, details: it.detail || '', due: '', owner: isCEO() ? 'ceo' : 'ea' }); },
  'ask-chip': (el) => { const ta = $('#askq'); if (ta) { ta.value = el.dataset.v; ta.focus(); } },
  'remind-set': async (el) => {
    const m = Number(el.dataset.v);
    try { const r = await api.update('profiles', S.profile.id, { remind_min: m }); Object.assign(S.profile, r); upsert(S.profiles, r); render(); toast(m ? T(`سيصلك التذكير قبل الموعد ${leadText(m, true)}.`, `You'll be reminded ${leadText(m)} before.`) : T('أُوقف التذكير قبل الموعد.', 'Reminders are off.'), { icon: 'clock' }); }
    catch (e) { console.error(e); toast(T('تعذّر الحفظ. أعد المحاولة.', "Couldn't save. Try again."), { icon: 'alert' }); }
  },
  'members-refresh': async () => { await refreshMembers(); toast(T('حُدّثت القائمة.', 'List updated.'), { icon: 'check' }); },
  'logout': async () => { if (DEMO) { location.href = location.pathname; return; } S.leaving = true; await sb.auth.signOut(); location.hash = ''; location.reload(); },
};
document.addEventListener('click', (e) => {
  const pick = e.target.closest('.pick button');
  if (pick) {
    const box = pick.closest('.pick'); box.querySelectorAll('button').forEach((b) => b.classList.toggle('on', b === pick));
    const inp = box.querySelector('input[type=hidden]'); if (inp) inp.value = pick.dataset.v;
    return;
  }
  const eye = e.target.closest('[data-pw]');
  if (eye && !eye.closest('form[data-auth]')) { const i = eye.previousElementSibling; i.type = i.type === 'password' ? 'text' : 'password'; eye.innerHTML = ic(i.type === 'password' ? 'eye' : 'eyeOff'); return; }
  const el = e.target.closest('[data-act]');
  if (el && H[el.dataset.act]) {
    if (el.tagName === 'A') e.preventDefault();
    H[el.dataset.act](el, e);
    return;
  }
  if (S.ui.notifOpen && !e.target.closest('.notif-panel')) toggleNotif(false);
});
document.addEventListener('submit', (e) => { const f = e.target.closest('form[data-form]'); if (!f || f.dataset.form === 'decide') return; e.preventDefault(); submitForm(f); });
document.addEventListener('input', (e) => {
  if (e.target.closest && e.target.closest('#app')) lastType = Date.now();
  if (e.target.id === 'taskSearch') { S.ui.filter.q = e.target.value; const g = $('#taskGroups'); if (g) g.innerHTML = taskGroupsHTML(); }
  if (e.target.name === 'due_date') { const q = e.target.form?.querySelector('[data-pick="_q"]'); q?.querySelectorAll('button').forEach((b) => b.classList.toggle('on', b.dataset.v === e.target.value)); }
});
window.addEventListener('hashchange', () => { if (!sheetDirty()) closeSheet(); render(); window.scrollTo(0, 0); if (route().id === 'settings') refreshMembers(); });

/* ------------------------------------------------------------------ auth */
function authErr(e) {
  const m = (e?.message || '').toLowerCase();
  if (m.includes('invalid login')) return T('البريد أو كلمة المرور غير صحيحة.', 'Wrong email or password.');
  if (m.includes('not confirmed')) return T('لم يُؤكَّد البريد بعد. افتح رسالة التأكيد في بريدك ثم سجّل الدخول.', 'Email not confirmed yet. Open the confirmation email, then sign in.');
  if (m.includes('already registered') || m.includes('already been registered')) return T('لهذا البريد حساب. سجّل الدخول بكلمة المرور.', 'This email already has an account. Sign in with your password.');
  if (m.includes('database error') || m.includes('not_allowed') || m.includes('not allowed')) return T('هذا البريد غير مصرّح له بدخول المكتب.', 'This email is not allowed into the office.');
  if (m.includes('password') && (m.includes('6') || m.includes('8') || m.includes('weak') || m.includes('short'))) return T('كلمة المرور ضعيفة. استخدم 8 أحرف على الأقل تجمع حروفاً وأرقاماً.', 'Password too weak. Use at least 8 characters mixing letters and numbers.');
  if (m.includes('rate') || m.includes('too many') || m.includes('security purposes')) return T('محاولات كثيرة. انتظر دقيقة ثم أعد المحاولة.', 'Too many attempts. Wait a minute and try again.');
  if (m.includes('same password') || m.includes('different from the old')) return T('اختر كلمة مرور مختلفة عن السابقة.', 'Choose a password different from the old one.');
  return T('تعذّر الاتصال. تحقق من الإنترنت وأعد المحاولة.', "Couldn't connect. Check your internet and try again.");
}
function renderAuth(mode = 'login', msg = '') {
  S.ui.authMode = mode;
  const titles = {
    login: [T('أهلاً بعودتك', 'Welcome back'), T('سجّل الدخول إلى مكتبك', 'Sign in to your office')],
    signup: [T('أول دخول', 'First sign-in'), T('ضع كلمة المرور لحسابك المعتمد', 'Set the password for your approved account')],
    reset: [T('استعادة كلمة المرور', 'Reset password'), T('نرسل لك رابطاً لتعيين كلمة جديدة', "We'll email you a link to set a new one")],
    newpass: [T('كلمة مرور جديدة', 'New password'), T('اختر كلمة المرور الجديدة', 'Choose your new password')],
    invite: [`${T('أهلاً', 'Welcome')}${S.inviteInfo?.name ? ' ' + S.inviteInfo.name : ''}`, T('دُعيتِ إلى المكتب التنفيذي. ضعي كلمة مرور لحسابك لتبدئي العمل', "You've been invited to the Executive Office. Set a password to get started")],
  };
  const [t, sub] = titles[mode];
  const pw = (name, ac, label = T('كلمة المرور', 'Password')) => `<div class="field"><label for="${name}">${label}</label><div class="pw-wrap"><input class="input ltr-field" id="${name}" name="${name}" type="password" required minlength="8" autocomplete="${ac}"><button type="button" data-pw aria-label="${T('إظهار كلمة المرور', 'Show password')}">${ic('eye')}</button></div></div>`;
  const email = `<div class="field"><label for="em">${T('البريد الإلكتروني', 'Email')}</label><input class="input ltr-field" id="em" name="email" type="email" required autocomplete="email" ${mode === 'invite' ? `value="${esc(S.inviteInfo?.email || '')}" readonly` : ''}></div>`;
  const body = {
    login: `${email}${pw('password', 'current-password')}<button class="btn btn-gold btn-block" type="submit">${T('دخول', 'Sign in')}</button>
      <div class="auth-alt"><button type="button" data-mode="reset">${T('نسيت كلمة المرور', 'Forgot password')}</button></div>`,
    signup: `${email}${pw('password', 'new-password')}${pw('password2', 'new-password', T('أعد كتابة كلمة المرور', 'Repeat password'))}<button class="btn btn-gold btn-block" type="submit">${T('إنشاء كلمة المرور والدخول', 'Set password and sign in')}</button>
      <div class="auth-alt"><button type="button" data-mode="login">${T('لدي كلمة مرور، أريد الدخول', 'I have a password, sign in')}</button></div>`,
    reset: `${email}<button class="btn btn-gold btn-block" type="submit">${T('أرسل رابط الاستعادة', 'Send reset link')}</button><div class="auth-alt"><button type="button" data-mode="login">${T('العودة لتسجيل الدخول', 'Back to sign in')}</button></div>`,
    newpass: `${pw('password', 'new-password')}${pw('password2', 'new-password', T('أعد كتابة كلمة المرور', 'Repeat password'))}<button class="btn btn-gold btn-block" type="submit">${T('حفظ كلمة المرور', 'Save password')}</button>`,
    invite: `${email}${pw('password', 'new-password', T('كلمة المرور (8 أحرف أو أكثر)', 'Password (8+ characters)'))}${pw('password2', 'new-password', T('أعيدي كتابة كلمة المرور', 'Repeat password'))}<button class="btn btn-gold btn-block" type="submit">${T('إنشاء الحساب والدخول', 'Create account and sign in')}</button>
      <div class="auth-alt"><button type="button" data-mode="login">${T('لدي حساب، أريد الدخول', 'I have an account, sign in')}</button></div>`,
  }[mode];
  $('#app').innerHTML = `<div class="auth"><div class="auth-card">
    <div class="auth-mark">${brandMark('')}</div>
    <h1>${esc(t)}</h1><p class="sub">${sub}</p>
    <form class="auth-box form" data-auth="${mode}" novalidate>${body}<p class="err" data-err>${esc(msg)}</p></form>
    <p class="auth-foot"><button type="button" class="link-btn" data-act="lang">${isAr() ? 'English' : 'العربية'}</button><span>ceo.masterglobaltrade.com</span></p></div></div>`;
  const form = $('form[data-auth]');
  form.addEventListener('click', (e) => {
    const m = e.target.closest('[data-mode]'); if (m) return renderAuth(m.dataset.mode);
    const p = e.target.closest('[data-pw]'); if (p) { const i = p.previousElementSibling; i.type = i.type === 'password' ? 'text' : 'password'; p.innerHTML = ic(i.type === 'password' ? 'eye' : 'eyeOff'); }
  });
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const v = formData(form); const err = form.querySelector('[data-err]'); const btn = form.querySelector('[type=submit]');
    err.textContent = '';
    if (v.email !== undefined && !/^\S+@\S+\.\S+$/.test(v.email)) { err.textContent = T('اكتب بريداً إلكترونياً صحيحاً.', 'Enter a valid email address.'); return; }
    if (v.password !== undefined && v.password.length < 8) { err.textContent = T('كلمة المرور 8 أحرف على الأقل.', 'Password must be at least 8 characters.'); return; }
    if (v.password2 !== undefined && v.password !== v.password2) { err.textContent = T('كلمتا المرور غير متطابقتين.', "Passwords don't match."); return; }
    btn.disabled = true;
    try {
      if (mode === 'login') {
        const { data, error } = await sb.auth.signInWithPassword({ email: v.email, password: v.password }); if (error) throw error;
        await enter(data.session);
      } else if (mode === 'signup' || mode === 'invite') {
        const { data, error } = await sb.auth.signUp({ email: v.email, password: v.password, options: { emailRedirectTo: location.origin + location.pathname, data: { invite_code: params.get('invite') || '' } } }); if (error) throw error;
        if (data.session) await enter(data.session);
        else renderAuth('login', T('أرسلنا رابط تأكيد إلى بريدك. افتحه ثم سجّل الدخول.', 'We sent a confirmation link to your email. Open it, then sign in.'));
      } else if (mode === 'reset') {
        const { error } = await sb.auth.resetPasswordForEmail(v.email, { redirectTo: location.origin + location.pathname }); if (error) throw error;
        renderAuth('login', T('إن كان البريد معتمداً فستصلك رسالة خلال دقائق.', "If the email is approved, you'll get a message within minutes."));
      } else if (mode === 'newpass') {
        const { error } = await sb.auth.updateUser({ password: v.password }); if (error) throw error;
        S.recovery = false; const { data } = await sb.auth.getSession(); toast(T('حُفظت كلمة المرور الجديدة.', 'New password saved.'), { icon: 'check' }); await enter(data.session);
      }
    } catch (ex) { err.textContent = authErr(ex); console.error(ex); }
    finally { btn.disabled = false; }
  });
}
function renderLoading() { $('#app').innerHTML = `<div class="loading">${brandMark('')}</div>`; }

async function enter(session) {
  if (!session) return renderAuth('login');
  renderLoading();
  S.user = session.user;
  try { await loadData(); }
  catch (e) { console.error(e); return renderAuth('login', T('تعذّر تحميل بيانات المكتب. أعد المحاولة.', "Couldn't load the office data. Try again.")); }
  if (!S.profile) { await sb.auth.signOut(); return renderAuth('login', T('هذا الحساب غير مصرّح له بدخول المكتب.', 'This account is not allowed into the office.')); }
  if (params.has('invite') || params.has('u')) history.replaceState(null, '', location.pathname + location.hash);
  subscribe();
  start();
}
function start() {
  render();
  // alerts that arrived while the office was closed: one chime, one banner
  setTimeout(() => alertNew(S.notifications, { summary: true }), 700);
  const key = 'review:' + todayKey();
  let reviewed = false; try { reviewed = !!localStorage.getItem(key); } catch (e) { /* ignore */ }
  if (isCEO() && reviewList().length && !reviewed) {
    try { localStorage.setItem(key, '1'); } catch (e) { /* ignore */ }
    setTimeout(startReview, 900);
  }
  // every 5 minutes: refresh the labels; every half hour a light catch-up in case a live change was missed
  setInterval(() => { checkVersion(); if (document.visibilityState !== 'visible') return; if (Date.now() - lastSync > 30 * 60000) resync(true); else if (!sheetEl) softRender(); }, 5 * 60 * 1000);
  setTimeout(checkVersion, 20000);
  heartbeat(); setInterval(heartbeat, 60 * 1000);
  if (isCEO()) refreshMembers();
}

async function boot() {
  drawBackdrop();
  let bye = ''; try { bye = sessionStorage.getItem('bye') || ''; sessionStorage.removeItem('bye'); } catch (e) { /* ignore */ }
  if (DEMO) { await loadData(); start(); return; }
  renderLoading();
  if (!window.supabase) { await new Promise((r) => window.addEventListener('load', r, { once: true })); }
  sb = window.supabase.createClient(CONFIG.url, CONFIG.key, { auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true, flowType: 'implicit' } });
  api = sbApi();
  sb.auth.onAuthStateChange((ev) => {
    if (ev === 'PASSWORD_RECOVERY') { S.recovery = true; renderAuth('newpass'); }
    else if (ev === 'SIGNED_OUT' && S.profile) leave('expired'); // signed out elsewhere, or the session was ended
  });
  const { data: { session } } = await sb.auth.getSession();
  if (S.recovery) return;
  if (session) return enter(session);
  const code = params.get('invite');
  if (code) {
    const { data } = await sb.rpc('invite_info', { p_code: code });
    if (data && data.email) { S.inviteInfo = data; return renderAuth('invite'); }
    return renderAuth('login', T('رابط الدعوة غير صالح أو سبق استخدامه. سجّلي الدخول بكلمة المرور.', 'This invite link is invalid or already used. Sign in with your password.'));
  }
  renderAuth('login', bye === 'removed' ? T('أُوقف وصول هذا الحساب إلى المكتب.', 'This account no longer has access to the office.') : bye === 'expired' ? T('انتهت الجلسة. سجّل الدخول من جديد.', 'Your session ended. Sign in again.') : '');
}
boot();

if ('serviceWorker' in navigator && !DEMO && location.protocol === 'https:') navigator.serviceWorker.register('sw.js').catch(() => {});
