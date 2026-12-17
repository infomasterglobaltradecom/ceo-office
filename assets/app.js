/* المكتب التنفيذي — app */
const CONFIG = {
  url: 'https://oyqnirmxqucwvorhiyme.supabase.co',
  key: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im95cW5pcm14cXVjd3ZvcmhpeW1lIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTc1MzY1NTMsImV4cCI6MjExMzExMjU1M30.4sxpXTSmOEXR8XY0sWmwvEh39rXqtibjrMF6f7nz63g',
};
const TZ = 'Asia/Riyadh';
const params = new URLSearchParams(location.search);
const DEMO = params.has('demo');

/* ------------------------------------------------------------------ icons */
const P = {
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

/* ------------------------------------------------------------------ utils */
const $ = (s, r = document) => r.querySelector(s);
const esc = (v) => String(v ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const nowISO = () => new Date().toISOString();
const uid = () => (crypto.randomUUID ? crypto.randomUUID() : 'id-' + Math.random().toString(36).slice(2));

const dKey = (d = new Date()) => new Intl.DateTimeFormat('en-CA', { timeZone: TZ, year: 'numeric', month: '2-digit', day: '2-digit' }).format(d);
const todayKey = () => dKey();
const keyToDate = (k) => { const [y, m, d] = k.split('-').map(Number); return new Date(Date.UTC(y, m - 1, d, 12)); };
const addDays = (k, n) => { const t = keyToDate(k); t.setUTCDate(t.getUTCDate() + n); return t.toISOString().slice(0, 10); };
const diffDays = (a, b) => Math.round((keyToDate(a) - keyToDate(b)) / 864e5);
const riyadhHour = () => Number(new Intl.DateTimeFormat('en-GB', { timeZone: TZ, hour: '2-digit', hour12: false }).format(new Date()));
const fmtDay = (k, opts = { weekday: 'long', day: 'numeric', month: 'long' }) => new Intl.DateTimeFormat('ar-SA-u-ca-gregory-nu-latn', { ...opts, timeZone: 'UTC' }).format(keyToDate(k));
const fmtHijri = (d = new Date()) => new Intl.DateTimeFormat('ar-SA-u-ca-islamic-umalqura-nu-latn', { day: 'numeric', month: 'long', year: 'numeric', timeZone: TZ }).format(d);
const fmtHijriMonth = (k) => new Intl.DateTimeFormat('ar-SA-u-ca-islamic-umalqura-nu-latn', { month: 'long', year: 'numeric', timeZone: 'UTC' }).format(keyToDate(k));
const fmtTime = (iso) => new Intl.DateTimeFormat('ar-SA-u-nu-latn', { hour: 'numeric', minute: '2-digit', timeZone: TZ }).format(new Date(iso));
const fmtClock = (t) => { if (!t) return ''; const [h, m] = t.split(':').map(Number); const d = new Date(Date.UTC(2000, 0, 1, h, m)); return new Intl.DateTimeFormat('ar-SA-u-nu-latn', { hour: 'numeric', minute: '2-digit', timeZone: 'UTC' }).format(d); };
const timeOf = (iso) => new Intl.DateTimeFormat('en-GB', { timeZone: TZ, hour: '2-digit', minute: '2-digit', hour12: false }).format(new Date(iso));
const fmtNum = (n) => new Intl.NumberFormat('en-US', { maximumFractionDigits: 2 }).format(n);
const rtf = new Intl.RelativeTimeFormat('ar-u-nu-latn', { numeric: 'auto' });
function relTime(iso) {
  const s = (new Date(iso) - Date.now()) / 1000; const a = Math.abs(s);
  if (a < 50) return 'الآن';
  if (a < 3600) return rtf.format(Math.round(s / 60), 'minute');
  if (a < 86400) return rtf.format(Math.round(s / 3600), 'hour');
  return rtf.format(Math.round(s / 86400), 'day');
}
function plural(n, f) { // f: [zero, one, two, few, many]
  if (n === 0) return f[0];
  if (n === 1) return f[1];
  if (n === 2) return f[2];
  const m = n % 100;
  return `${n} ${m >= 3 && m <= 10 ? f[3] : f[4]}`;
}
const joinAr = (arr) => arr.length <= 1 ? arr.join('') : arr.slice(0, -1).join('، ') + ' و' + arr[arr.length - 1];
function dueLabel(t) {
  if (!t.due_date) return { text: 'بدون موعد', cls: 'dim' };
  const d = diffDays(t.due_date, todayKey());
  const time = t.due_time ? ' ' + fmtClock(t.due_time) : '';
  if (t.status === 'done') return { text: fmtDay(t.due_date, { day: 'numeric', month: 'long' }), cls: '' };
  if (d < 0) return { text: d === -1 ? 'متأخرة منذ أمس' : 'متأخرة ' + plural(-d, ['', 'يوماً', 'يومين', 'أيام', 'يوماً']), cls: 'late' };
  if (d === 0) return { text: 'اليوم' + time, cls: 'soon' };
  if (d === 1) return { text: 'غداً' + time, cls: '' };
  if (d < 7) return { text: fmtDay(t.due_date, { weekday: 'long' }) + time, cls: '' };
  return { text: fmtDay(t.due_date, { day: 'numeric', month: 'long' }), cls: '' };
}
function hash(str) { let h = 2166136261; for (const c of str) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619); } return (h >>> 0) / 4294967295; }

/* ------------------------------------------------------------------ state */
const S = {
  user: null, profile: null, profiles: [],
  companies: [], tasks: [], events: [], reports: [], approvals: [], notifications: [],
  ui: {
    filter: { company: 'all', status: 'open', owner: null, q: '' },
    todayScope: null, apprTab: 'pending',
    calMonth: todayKey().slice(0, 7), calSel: todayKey(),
    animatedRidge: false, notifOpen: false,
  },
};
const isCEO = () => S.profile?.role === 'ceo';
const co = (id) => S.companies.find((c) => c.id === id);
const coColor = (id) => co(id)?.color || '#C9A24B';
const coName = (id, short = true) => { const c = co(id); return c ? (short ? c.short || c.name : c.name) : 'عام'; };
const firstName = (p) => { const n = (p?.full_name || '').trim(); if (!n) return isCEO() ? 'المدير' : ''; const parts = n.split(/\s+/); return parts[0].endsWith('.') && parts[1] ? parts[0] + ' ' + parts[1] : parts[0]; };
const eaProfile = () => S.profiles.find((p) => p.role === 'ea');
const isOpen = (t) => t.status !== 'done';
const mineRole = () => (isCEO() ? 'ceo' : 'ea');
const ownerTag = (t) => (t.owner === 'ea' ? `<span class="owner-tag">${isCEO() ? 'عند المديرة' : 'مهمتي'}</span>` : '');
function upsert(list, row) { const i = list.findIndex((x) => x.id === row.id); if (i >= 0) list[i] = { ...list[i], ...row }; else list.push(row); }
const PRI = { urgent: 0, high: 1, normal: 2, low: 3 };
function sortTasks(a, b) {
  if (a.status === 'doing' && b.status !== 'doing') return -1;
  if (b.status === 'doing' && a.status !== 'doing') return 1;
  const ad = a.due_date || '9999-12-31', bd = b.due_date || '9999-12-31';
  if (ad !== bd) return ad < bd ? -1 : 1;
  if (PRI[a.priority] !== PRI[b.priority]) return PRI[a.priority] - PRI[b.priority];
  return (a.due_time || '99') < (b.due_time || '99') ? -1 : 1;
}

/* ------------------------------------------------------------------ data layer */
let sb = null;
const TABLES = ['companies', 'tasks', 'events', 'reports', 'approvals', 'notifications'];

function sbApi() {
  const chk = ({ data, error }) => { if (error) throw error; return data; };
  return {
    async loadAll() {
      const since = addDays(todayKey(), -120);
      const [me, profiles, companies, tasks, events, reports, approvals, notifications] = await Promise.all([
        sb.from('profiles').select('*').eq('id', S.user.id).maybeSingle(),
        sb.from('profiles').select('id,role,full_name,email'),
        sb.from('companies').select('*').order('sort'),
        sb.from('tasks').select('*').or(`status.neq.done,done_at.gte.${since}`).limit(2000),
        sb.from('events').select('*').gte('starts_at', since).order('starts_at').limit(2000),
        sb.from('reports').select('*').order('report_date', { ascending: false }).limit(90),
        sb.from('approvals').select('*').order('created_at', { ascending: false }).limit(300),
        sb.from('notifications').select('*').order('created_at', { ascending: false }).limit(60),
      ]);
      const profile = chk(me);
      let invite = null;
      if (profile?.role === 'ceo') { const r = await sb.rpc('get_ea_invite'); invite = r.error ? null : r.data; }
      return { profile, invite, profiles: chk(profiles), companies: chk(companies), tasks: chk(tasks), events: chk(events), reports: chk(reports), approvals: chk(approvals), notifications: chk(notifications) };
    },
    async insert(t, row) { return chk(await sb.from(t).insert(row).select().single()); },
    async update(t, id, patch) { return chk(await sb.from(t).update(patch).eq('id', id).select().single()); },
    async remove(t, id) { chk(await sb.from(t).delete().eq('id', id)); },
    async log(task_id, action, note = null) { await sb.from('task_log').insert({ task_id, action, note }); },
    async readAll() { await sb.from('notifications').update({ read_at: nowISO() }).is('read_at', null).eq('recipient', S.profile.id); },
    async rpc(name, args) { return chk(await sb.rpc(name, args)); },
  };
}

function demoApi() {
  const role = params.get('demo') === 'ea' ? 'ea' : 'ceo';
  const db = demoSeed();
  const me = db.profiles.find((p) => p.role === role);
  return {
    async loadAll() { return { profile: me, ...JSON.parse(JSON.stringify({ profiles: params.has('noea') ? db.profiles.filter((p) => p.role !== 'ea') : db.profiles, companies: db.companies, tasks: db.tasks, events: db.events, reports: db.reports, approvals: db.approvals, notifications: db.notifications.filter((n) => n.recipient === me.id) })) }; },
    async insert(t, row) { const r = { id: uid(), created_at: nowISO(), ...row }; if (t === 'tasks') Object.assign(r, { postpone_count: 0, status: r.status || 'todo', created_by: me.id }); if (t === 'approvals') { r.status = 'pending'; r.requested_by = me.id; } if (t === 'reports') r.created_by = me.id; db[t].push(r); return { ...r }; },
    async update(t, id, patch) { const r = db[t].find((x) => x.id === id); Object.assign(r, patch); if (t === 'approvals' && patch.status) r.decided_at = nowISO(); return { ...r }; },
    async remove(t, id) { db[t] = db[t].filter((x) => x.id !== id); },
    async log() {},
    async readAll() { db.notifications.forEach((n) => { if (n.recipient === me.id) n.read_at = n.read_at || nowISO(); }); },
    async rpc(name) { if (name === 'set_ea_email') return 'demo' + Math.random().toString(16).slice(2, 14); return null; },
  };
}

function demoSeed() {
  const T = todayKey();
  const ceo = { id: 'u-ceo', role: 'ceo', full_name: 'المدير التنفيذي', email: 'ceo@example.com' };
  const ea = { id: 'u-ea', role: 'ea', full_name: 'المديرة التنفيذية', email: 'ea@example.com' };
  const C = [
    ['فندق جبال سبعة', 'جبال سبعة', '#D4AF37'], ['أثر وحجر للتعدين', 'أثر وحجر', '#E8A87C'], ['ماستر جلوبال تريد', 'ماستر جلوبال', '#60A5FA'],
    ['سمارت تالنت', 'سمارت تالنت', '#A78BFA'], ['سبيدي فليت', 'سبيدي فليت', '#34D399'], ['أبدا للابتعاث', 'أبدا', '#F472B6'],
    ['منصة التداول', 'البوت', '#2DD4BF'], ['الأبحاث الأكاديمية', 'الأبحاث', '#FBBF24'], ['شخصي وعائلي', 'شخصي', '#F87171'],
  ].map(([name, short, color], i) => ({ id: 'c' + i, name, short, color, sort: (i + 1) * 10, archived: false }));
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

const API = DEMO ? demoApi() : null;
let api = API;

async function loadData() {
  const d = await api.loadAll();
  S.profile = d.profile; S.profiles = d.profiles || []; S.invite = d.invite || null;
  for (const k of TABLES) S[k] = d[k] || [];
  S.notifications.sort((a, b) => (a.created_at < b.created_at ? 1 : -1));
  if (S.ui.filter.owner == null) S.ui.filter.owner = isCEO() ? 'mine' : 'all';
  if (S.ui.todayScope == null) S.ui.todayScope = isCEO() ? 'mine' : 'all';
}

let channel = null;
function subscribe() {
  if (DEMO || !sb) return;
  channel = sb.channel('office-' + S.profile.id);
  ['tasks', 'approvals', 'reports', 'events', 'companies'].forEach((t) =>
    channel.on('postgres_changes', { event: '*', schema: 'public', table: t }, (p) => {
      if (p.eventType === 'DELETE') S[t] = S[t].filter((x) => x.id !== p.old.id);
      else upsert(S[t], p.new);
      softRender();
    }));
  channel.on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'notifications', filter: `recipient=eq.${S.profile.id}` }, (p) => {
    if (!S.notifications.some((n) => n.id === p.new.id)) S.notifications.unshift(p.new);
    toast(`${p.new.title}: ${p.new.body || ''}`, { icon: 'bell' });
    softRender();
  });
  channel.subscribe();
}
let rt = null;
let lastNarrow = window.innerWidth < 760;
window.addEventListener('resize', () => { const n = window.innerWidth < 760; if (n !== lastNarrow) { lastNarrow = n; softRender(); } });
const softRender = () => { clearTimeout(rt); rt = setTimeout(render, 120); };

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
    const x = W - step * (i + 0.5) + (hash(c.id) - 0.5) * step * 0.18;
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
    <path class="ridge-front" d="${front}" fill="none" stroke="url(#rgStroke)" stroke-width="2.2" stroke-linejoin="round" vector-effect="non-scaling-stroke"/>
  </svg>`;
  const labels = peaks.map((p) => `<button class="peak-label" data-act="peak" data-id="${p.c.id}" style="right:${((W - p.x) / W) * 100}%;top:${((p.y - 6) / H) * 100}%;--i:${p.i}" aria-label="${esc(p.c.name)}: ${p.open}">
      ${p.late ? '<i></i>' : ''}<b class="${p.open ? '' : 'zero'}">${p.open}</b><small>${esc(p.c.short || p.c.name)}</small></button>`).join('');
  return `<div class="ridge-wrap"><div class="sun" style="position:absolute;width:180px;height:180px;left:18%;bottom:22px;border-radius:50%;background:radial-gradient(circle,rgba(235,203,126,.32),rgba(201,162,75,.08) 45%,transparent 70%);pointer-events:none"></div>${svg}${labels}</div>`;
}

/* ------------------------------------------------------------------ derived */
function scopeTasks(scope) { return S.tasks.filter((t) => (scope === 'all' ? true : t.owner === mineRole())); }
function computeToday(scope) {
  const T = todayKey();
  const list = scopeTasks(scope).filter(isOpen);
  const overdue = list.filter((t) => t.due_date && t.due_date < T).sort(sortTasks);
  const today = list.filter((t) => t.due_date === T).sort(sortTasks);
  const soon = list.filter((t) => t.due_date && t.due_date > T && t.due_date <= addDays(T, 3)).sort(sortTasks);
  const doneToday = S.tasks.filter((t) => t.status === 'done' && t.done_at && dKey(new Date(t.done_at)) === T);
  const events = S.events.filter((e) => dKey(new Date(e.starts_at)) === T).sort((a, b) => (a.starts_at < b.starts_at ? -1 : 1));
  const pending = S.approvals.filter((a) => a.status === 'pending').sort((a, b) => (a.urgency === b.urgency ? (a.created_at < b.created_at ? 1 : -1) : a.urgency === 'urgent' ? -1 : 1));
  return { overdue, today, soon, doneToday, events, pending };
}
function companyStats() {
  const T = todayKey(), st = {};
  for (const t of S.tasks) {
    if (!t.company_id || !isOpen(t)) continue;
    const s = (st[t.company_id] ||= { open: 0, late: 0 });
    s.open++; if (t.due_date && t.due_date < T) s.late++;
  }
  return st;
}
const unreadReports = () => S.reports.filter((r) => !r.seen_at).length;
const reportToday = () => S.reports.find((r) => r.report_date === todayKey());
const unreadNotifs = () => S.notifications.filter((n) => !n.read_at).length;

/* ------------------------------------------------------------------ shell */
const ROUTES = [
  { id: 'today', label: 'اليوم', icon: 'sun' },
  { id: 'tasks', label: 'المهام', icon: 'list' },
  { id: 'calendar', label: 'التقويم', icon: 'cal' },
  { id: 'approvals', label: 'الموافقات', icon: 'stamp' },
  { id: 'reports', label: 'التقارير', icon: 'doc' },
];
function route() {
  const h = location.hash.startsWith('#/') ? location.hash.slice(2) : 'today';
  const [id, q] = h.split('?');
  return { id: ROUTES.some((r) => r.id === id) || id === 'settings' ? id : 'today', q: new URLSearchParams(q || '') };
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
  };
}
function shellHTML(r, body) {
  const nc = navCounts();
  const me = S.profile;
  const initial = (firstName(me).replace(/^د\.\s*/, '') || '؟').charAt(0);
  const un = unreadNotifs();
  return `<div class="shell">
    <aside class="sidebar">
      <div class="brand">${brandMark()}<div class="brand-text"><b>المكتب التنفيذي</b><span>Master Global</span></div></div>
      <nav class="nav">${ROUTES.map((x) => `<a href="#/${x.id}" class="${r.id === x.id ? 'on' : ''}">${ic(x.icon)}<span>${x.label}</span>${nc[x.id].n ? `<span class="count ${nc[x.id].hot ? 'hot' : ''}">${nc[x.id].n}</span>` : ''}</a>`).join('')}</nav>
      <div class="side-foot">
        <nav class="nav"><a href="#/settings" class="${r.id === 'settings' ? 'on' : ''}">${ic('gear')}<span>الإعدادات</span></a></nav>
        <div class="me"><span class="avatar">${esc(initial)}</span><div><b>${esc(me.full_name || me.email)}</b><span>${isCEO() ? 'الرئيس التنفيذي' : 'المديرة التنفيذية'}</span></div></div>
      </div>
    </aside>
    <main class="main">
      <header class="topbar">
        <div class="brand">${brandMark()}<div class="brand-text"><b>المكتب التنفيذي</b><span>Master Global</span></div></div>
        <div class="top-actions">
          ${DEMO ? `<a class="btn btn-ghost btn-sm" href="?demo=${isCEO() ? 'ea' : 'ceo'}">عرض ${isCEO() ? 'المديرة' : 'المدير'}</a>` : ''}
          <button class="btn btn-gold btn-sm top-add" data-act="quick-add">${ic('plus')}إضافة</button>
          <button class="icon-btn" data-act="notif-toggle" aria-label="التنبيهات">${ic('bell')}${un ? `<span class="badge">${un}</span>` : ''}</button>
          <a class="icon-btn" href="#/settings" aria-label="الإعدادات"><span class="avatar">${esc(initial)}</span></a>
        </div>
      </header>
      <div id="view">${body}</div>
    </main>
    <nav class="tabbar">${ROUTES.map((x) => `<a href="#/${x.id}" class="tab ${r.id === x.id ? 'on' : ''}">${ic(x.icon)}<span>${x.label}</span>${nc[x.id].hot ? '<i class="dot"></i>' : ''}</a>`).join('')}</nav>
    <button class="fab" data-act="quick-add" aria-label="إضافة">${ic('plus')}</button>
  </div>`;
}

function render() {
  if (!S.profile) return;
  const r = route();
  const views = { today: viewToday, tasks: viewTasks, calendar: viewCalendar, approvals: viewApprovals, reports: viewReports, settings: viewSettings };
  const y = window.scrollY;
  $('#app').innerHTML = shellHTML(r, views[r.id](r));
  if (render.last === r.id) window.scrollTo(0, y);
  render.last = r.id;
  if (S.ui.notifOpen) renderNotifPanel();
  if (r.id === 'reports' && isCEO()) markReportsSeen();
}

/* ------------------------------------------------------------------ components */
function taskHTML(t, { actions = true } = {}) {
  const due = dueLabel(t);
  const c = co(t.company_id);
  const doing = t.status === 'doing';
  return `<article class="task ${doing ? 'is-doing' : ''} ${t.status === 'done' ? 'is-done' : ''}" style="--c:${esc(coColor(t.company_id))}">
    <div class="task-row">
      <button class="check" data-act="${t.status === 'done' ? 'task-reopen' : 'task-done'}" data-id="${t.id}" aria-label="${t.status === 'done' ? 'إعادة فتح' : 'تم'}">${ic('check')}</button>
      <div class="task-body" data-act="task-open" data-id="${t.id}">
        <h4>${esc(t.title)}</h4>
        <div class="meta">
          <span class="co" style="--c:${esc(coColor(t.company_id))}"><span class="cdot"></span>${esc(c ? c.short || c.name : 'عام')}</span>
          <span class="${due.cls}">${ic('clock')}${esc(due.text)}</span>
          ${doing ? '<span class="doing-pill">قيد التنفيذ</span>' : ''}
          ${t.status === 'waiting' ? '<span class="owner-tag">بانتظار طرف آخر</span>' : ''}
          ${ownerTag(t)}
          ${t.postpone_count >= 2 && isOpen(t) ? `<span class="post-note">أُجّلت ${plural(t.postpone_count, ['', 'مرة', 'مرتين', 'مرات', 'مرة'])}</span>` : ''}
        </div>
      </div>
      ${t.priority === 'urgent' ? '<span class="prio prio-urgent">عاجل</span>' : t.priority === 'high' ? '<span class="prio prio-high">مهم</span>' : ''}
    </div>
    ${actions && isOpen(t) ? `<div class="task-actions">
      <button class="act act-done" data-act="task-done" data-id="${t.id}">${ic('check')}تم</button>
      <button class="act" data-act="task-tomorrow" data-id="${t.id}">${ic('moon')}للغد</button>
      ${doing ? '' : `<button class="act act-start" data-act="task-start" data-id="${t.id}">${ic('play')}نبدأ الآن</button>`}
    </div>` : ''}
  </article>`;
}
function emptyHTML(text, btn) {
  return `<div class="empty">${ic('spark')}<div>${text}</div>${btn || ''}</div>`;
}
const CUR = { SAR: 'ر.س', AED: 'د.إ', USD: '$', EGP: 'ج.م' };
const ST = { pending: ['st-pending', 'بانتظار القرار'], approved: ['st-approved', 'تمت الموافقة'], rejected: ['st-rejected', 'مرفوض'], info: ['st-info', 'مطلوب توضيح'] };
function approvalHTML(a) {
  const st = ST[a.status];
  const decide = isCEO() && (a.status === 'pending' || a.status === 'info');
  return `<article class="appr ${a.urgency === 'urgent' && a.status === 'pending' ? 'urgent' : ''}">
    <div class="appr-top"><span class="co-tag" style="--c:${esc(coColor(a.company_id))}"><span class="cdot"></span>${esc(coName(a.company_id))}</span>
      <span>${a.urgency === 'urgent' && a.status === 'pending' ? '<span class="urgent-flag">عاجل</span> ' : ''}${relTime(a.created_at)}</span></div>
    <h4>${esc(a.title)}</h4>
    ${a.details ? `<p>${esc(a.details)}</p>` : ''}
    ${a.amount != null ? `<div class="amount"><span>${fmtNum(a.amount)}</span><small>${esc(CUR[a.currency] || a.currency || '')}</small></div>` : ''}
    ${a.ceo_note ? `<div class="appr-note"><span class="dim">ملاحظة المدير: </span>${esc(a.ceo_note)}</div>` : ''}
    ${decide ? `<div class="appr-actions">
        <button class="btn btn-gold" data-act="appr-decide" data-v="approved" data-id="${a.id}">${ic('check')}موافقة</button>
        <button class="btn btn-danger" data-act="appr-decide" data-v="rejected" data-id="${a.id}">رفض</button>
        <button class="btn btn-ghost" data-act="appr-decide" data-v="info" data-id="${a.id}">استفسار</button>
      </div>` : `<div style="margin-top:12px;display:flex;justify-content:space-between;align-items:center"><span class="status-chip ${st[0]}">${st[1]}</span>${a.status === 'pending' && !isCEO() ? `<button class="link-btn" data-act="appr-edit" data-id="${a.id}">تعديل</button>` : ''}${a.status === 'info' && !isCEO() ? `<button class="link-btn" data-act="appr-resubmit" data-id="${a.id}">أعيدي الإرسال</button>` : ''}</div>`}
  </article>`;
}
const KIND = { meeting: ['users', 'اجتماع'], call: ['phone', 'مكالمة'], travel: ['plane', 'سفر'], deadline: ['flag', 'موعد نهائي'], personal: ['heart', 'شخصي'] };
function eventHTML(e) {
  const now = Date.now(), s = new Date(e.starts_at).getTime(), en = e.ends_at ? new Date(e.ends_at).getTime() : s + 36e5;
  const state = en < now ? 'past' : s <= now ? 'now' : '';
  return `<div class="ev ${state}" data-act="ev-open" data-id="${e.id}">
    <div class="ev-time">${fmtTime(e.starts_at)}${e.ends_at ? `<small>${fmtTime(e.ends_at)}</small>` : ''}</div>
    <div class="ev-card" style="--c:${esc(coColor(e.company_id))}"><h5>${esc(e.title)}</h5>
      <div class="meta"><span>${ic(KIND[e.kind]?.[0] || 'cal')}${KIND[e.kind]?.[1] || ''}</span>${e.company_id ? `<span class="co" style="--c:${esc(coColor(e.company_id))}"><span class="cdot"></span>${esc(coName(e.company_id))}</span>` : ''}${e.location ? `<span>${ic('pin')}${esc(e.location)}</span>` : ''}${e.meeting_url ? `<a href="${esc(e.meeting_url)}" target="_blank" rel="noopener" onclick="event.stopPropagation()">${ic('link')}رابط الاجتماع</a>` : ''}</div>
    </div></div>`;
}
const MOOD = { great: ['star', 'يوم ممتاز'], good: ['calm', 'يوم جيد'], busy: ['bolt', 'ضغط عمل'], blocked: ['block', 'يوجد تعطّل'] };
function reportHTML(r, { full = true } = {}) {
  const m = MOOD[r.mood] || MOOD.good;
  const sec = (title, txt) => (txt && txt.trim() ? `<div class="report-sec"><h6>${title}</h6><p>${esc(txt)}</p></div>` : '');
  return `<article class="report ${!r.seen_at && isCEO() ? 'unread' : ''}">
    <div class="report-head"><h4>${!r.seen_at && isCEO() ? '<span class="new-dot"></span> ' : ''}${esc(fmtDay(r.report_date))}</h4><span class="mood">${ic(m[0])}${m[1]}</span></div>
    ${r.summary ? `<p style="margin:0;font-size:15.5px">${esc(r.summary)}</p>` : ''}
    ${full ? sec('ما أُنجز', r.accomplished) + sec('ما زال معلقاً', r.pending) + sec('عوائق تحتاج تدخلك', r.blockers) : ''}
    ${!isCEO() && r.report_date === todayKey() ? `<div style="margin-top:12px"><button class="link-btn" data-act="report-edit" data-id="${r.id}">تعديل التقرير</button></div>` : ''}
  </article>`;
}
function pulseHTML() {
  const T = todayKey(); const days = [];
  for (let i = 6; i >= 0; i--) days.push(addDays(T, -i));
  const counts = days.map((d) => S.tasks.filter((t) => t.status === 'done' && t.done_at && dKey(new Date(t.done_at)) === d).length);
  const max = Math.max(1, ...counts);
  return `<div class="pulse-chart">${days.map((d, i) => `<div title="${counts[i]}"><span style="height:${Math.max(4, (counts[i] / max) * 40)}px;${d === T ? '' : 'opacity:.6'}"></span><small>${Number(d.slice(8))}</small></div>`).join('')}</div>
    <p class="dim" style="margin:8px 0 0;font-size:13px">أُنجزت ${plural(counts.reduce((a, b) => a + b, 0), ['لا مهام', 'مهمة واحدة', 'مهمتان', 'مهام', 'مهمة'])} خلال آخر 7 أيام.</p>`;
}

/* ------------------------------------------------------------------ views */
function viewToday() {
  const scope = S.ui.todayScope;
  const d = computeToday(scope);
  const T = todayKey();
  const hour = riyadhHour();
  const greet = (hour < 12 ? 'صباح الخير' : 'مساء الخير') + (firstName(S.profile) ? '، ' + firstName(S.profile) : '');
  const parts = [];
  if (d.overdue.length) parts.push(`<b>${plural(d.overdue.length, ['', 'مهمة متأخرة', 'مهمتان متأخرتان', 'مهام متأخرة', 'مهمة متأخرة'])}</b>`);
  if (d.today.length) parts.push(`<b>${plural(d.today.length, ['', 'مهمة لليوم', 'مهمتان لليوم', 'مهام لليوم', 'مهمة لليوم'])}</b>`);
  if (d.events.length) parts.push(`<b>${plural(d.events.length, ['', 'موعد واحد', 'موعدان', 'مواعيد', 'موعداً'])}</b> في التقويم`);
  if (d.pending.length) parts.push(isCEO() ? `<b>${plural(d.pending.length, ['', 'طلب ينتظر قرارك', 'طلبان ينتظران قرارك', 'طلبات تنتظر قرارك', 'طلباً ينتظر قرارك'])}</b>` : `<b>${plural(d.pending.length, ['', 'طلب بانتظار القرار', 'طلبان بانتظار القرار', 'طلبات بانتظار القرار', 'طلباً بانتظار القرار'])}</b>`);
  let summary = parts.length ? `لديك ${joinAr(parts)}.` : 'لا شيء متأخر ولا مستحق اليوم. يوم هادئ.';
  if (!isCEO() && !reportToday()) summary += ' ولم يُرفع تقرير اليوم بعد.';
  const reviewN = reviewList().length;
  const anim = !S.ui.animatedRidge; S.ui.animatedRidge = true;
  const latestReport = S.reports[0];
  const eaOpen = S.tasks.filter((t) => t.owner === 'ea' && isOpen(t)).length;
  const cst = companyStats();

  const hero = `<section class="hero ${anim ? 'ridge-anim' : ''}">
    <div class="hero-head">
      <h1 class="greet">${esc(greet)}</h1>
      <div class="dates"><span>${esc(fmtDay(T))}</span><span>${esc(fmtHijri())}</span></div>
      <p class="summary">${summary}</p>
      <div class="hero-cta">
        ${reviewN ? `<button class="btn btn-gold" data-act="review-start">${ic('spark')}راجع غير المنجز (${reviewN})</button>` : ''}
        <div class="seg" role="tablist"><button class="${scope === 'mine' ? 'on' : ''}" data-act="today-scope" data-v="mine">${isCEO() ? 'مهامي' : 'مهامي'}</button><button class="${scope === 'all' ? 'on' : ''}" data-act="today-scope" data-v="all">الكل</button></div>
      </div>
    </div>
    ${ridgeHTML(cst)}
    <div class="legend">${S.companies.filter((c) => !c.archived).map((c) => `<button data-act="peak" data-id="${c.id}" style="--c:${esc(c.color)}"><span class="cdot"></span>${esc(c.short || c.name)} <em>${cst[c.id]?.open || 0}</em></button>`).join('')}</div>
  </section>`;

  const apprBlock = d.pending.length ? `<section>
      <div class="panel-head"><h2 class="h-section">${isCEO() ? 'يحتاج قرارك' : 'بانتظار قرار المدير'} <span class="count ${isCEO() ? 'hot' : ''}">${d.pending.length}</span></h2><a class="link-btn" href="#/approvals">كل الطلبات</a></div>
      <div class="task-list">${d.pending.slice(0, 3).map(approvalHTML).join('')}</div></section>` : '';
  const overdueBlock = d.overdue.length ? `<section>
      <div class="panel-head"><h2 class="h-section">متأخرة <span class="count hot">${d.overdue.length}</span></h2></div>
      <div class="task-list">${d.overdue.map((t) => taskHTML(t)).join('')}</div></section>` : '';
  const todayBlock = `<section>
      <div class="panel-head"><h2 class="h-section">مهام اليوم <span class="count">${d.today.length}</span></h2><button class="link-btn" data-act="new-task" data-due="0">+ مهمة لليوم</button></div>
      <div class="task-list">${d.today.length ? d.today.map((t) => taskHTML(t)).join('') : emptyHTML(d.doneToday.length ? `أنجزت ${plural(d.doneToday.length, ['', 'مهمة واحدة', 'مهمتين', 'مهام', 'مهمة'])} اليوم. لا شيء آخر مستحق.` : 'لا مهام مستحقة اليوم.')}</div></section>`;
  const soonBlock = d.soon.length ? `<section>
      <div class="panel-head"><h2 class="h-section">الأيام الثلاثة القادمة <span class="count">${d.soon.length}</span></h2><a class="link-btn" href="#/tasks">كل المهام</a></div>
      <div class="task-list">${d.soon.slice(0, 5).map((t) => taskHTML(t, { actions: false })).join('')}</div></section>` : '';

  const evBlock = `<section class="panel">
      <div class="panel-head"><h2 class="h-section">مواعيد اليوم</h2><button class="link-btn" data-act="new-event">+ موعد</button></div>
      ${d.events.length ? `<div class="timeline">${d.events.map(eventHTML).join('')}</div>` : `<p class="dim" style="margin:0">لا مواعيد اليوم.</p>`}</section>`;
  const repBlock = `<section class="panel">
      <div class="panel-head"><h2 class="h-section">${isCEO() ? 'آخر تقرير من المديرة' : 'تقرير اليوم'}</h2><a class="link-btn" href="#/reports">التقارير</a></div>
      ${!isCEO() && !reportToday() ? `<p class="muted" style="margin:0 0 12px">لم يُرفع تقرير اليوم بعد. يُجهَّز تلقائياً مما أُنجز اليوم.</p><button class="btn btn-gold btn-block" data-act="new-report">${ic('doc')}اكتبي تقرير اليوم</button>`
        : latestReport ? reportHTML(isCEO() ? latestReport : reportToday() || latestReport, { full: false }) : `<p class="dim" style="margin:0">لم تصل تقارير بعد.</p>`}</section>`;
  const pulseBlock = `<section class="panel"><div class="panel-head"><h2 class="h-section">نبض الإنجاز</h2></div>${pulseHTML()}
      ${isCEO() && eaOpen ? `<p class="muted" style="margin:10px 0 0;font-size:13.5px">المديرة تتابع ${plural(eaOpen, ['', 'مهمة واحدة', 'مهمتين', 'مهام', 'مهمة'])} مفتوحة. <a href="#/tasks?owner=other">اعرضها</a></p>` : ''}</section>`;

  return `${hero}
    <div class="today-grid">
      <div class="stack">${apprBlock}${overdueBlock}${todayBlock}${soonBlock}</div>
      <div class="stack">${isCEO() && !eaProfile() ? `<section class="panel invite-nudge"><div class="panel-head"><h2 class="h-section">${S.invite?.code ? 'الدعوة بانتظار المديرة' : 'ادعُ المديرة التنفيذية'}</h2></div><p class="muted" style="margin:0 0 12px;font-size:14px">${S.invite?.code ? 'أُنشئت الدعوة ولم تدخل بعد. يمكنك إعادة إرسالها.' : 'رابط دعوة واحد ترسله لها، فتضع كلمة مرورها وتبدأ ترتيب مهامك.'}</p><a class="btn btn-line btn-block" href="#/settings">${ic('users')}${S.invite?.code ? 'عرض الدعوة' : 'إنشاء الدعوة'}</a></section>` : ''}${evBlock}${repBlock}${pulseBlock}</div>
    </div>`;
}

function viewTasks(r) {
  const f = S.ui.filter;
  if (r.q.get('c')) { f.company = r.q.get('c'); f.status = 'open'; history.replaceState(null, '', '#/tasks'); }
  if (r.q.get('owner')) { f.owner = r.q.get('owner'); history.replaceState(null, '', '#/tasks'); }
  const ownerOpts = isCEO() ? [['mine', 'مهامي'], ['other', 'عند المديرة'], ['all', 'الكل']] : [['other', 'مهام المدير'], ['mine', 'مهامي'], ['all', 'الكل']];
  const comps = S.companies.filter((c) => !c.archived);
  return `<h1 class="page-title">المهام</h1>
    <p class="page-sub">مرتبة حسب الجهة، والأقرب موعداً أولاً.</p>
    <div class="toolbar">
      <div class="search">${ic('search')}<input id="taskSearch" type="search" placeholder="ابحث في المهام" value="${esc(f.q)}" autocomplete="off"></div>
      <div style="display:flex;flex-wrap:wrap;gap:10px">
        <div class="seg">${ownerOpts.map(([v, l]) => `<button class="${f.owner === v ? 'on' : ''}" data-act="f-owner" data-v="${v}">${l}</button>`).join('')}</div>
        <div class="seg">${[['open', 'مفتوحة'], ['done', 'منجزة'], ['all', 'الكل']].map(([v, l]) => `<button class="${f.status === v ? 'on' : ''}" data-act="f-status" data-v="${v}">${l}</button>`).join('')}</div>
        <button class="btn btn-gold btn-sm" data-act="new-task">${ic('plus')}مهمة جديدة</button>
      </div>
      <div class="chips"><button class="chip ${f.company === 'all' ? 'on' : ''}" data-act="f-company" data-v="all">كل الجهات</button>${comps.map((c) => `<button class="chip ${f.company === c.id ? 'on' : ''}" style="--c:${esc(c.color)}" data-act="f-company" data-v="${c.id}"><span class="cdot"></span>${esc(c.short || c.name)}</button>`).join('')}</div>
    </div>
    <div id="taskGroups">${taskGroupsHTML()}</div>`;
}
function filteredTasks() {
  const f = S.ui.filter, q = f.q.trim();
  return S.tasks.filter((t) => {
    if (f.status === 'open' && !isOpen(t)) return false;
    if (f.status === 'done' && isOpen(t)) return false;
    if (f.owner === 'mine' && t.owner !== mineRole()) return false;
    if (f.owner === 'other' && t.owner === mineRole()) return false;
    if (f.company !== 'all' && t.company_id !== f.company) return false;
    if (q && !(`${t.title} ${t.details || ''}`.includes(q))) return false;
    return true;
  });
}
function ringHTML(done, total, color) {
  const pct = total ? done / total : 0, r = 18, c = 2 * Math.PI * r;
  return `<svg class="ring" viewBox="0 0 44 44"><circle cx="22" cy="22" r="${r}" fill="none" stroke="#30291F" stroke-width="4"/><circle cx="22" cy="22" r="${r}" fill="none" stroke="${esc(color)}" stroke-width="4" stroke-linecap="round" stroke-dasharray="${(c * pct).toFixed(1)} ${c.toFixed(1)}" transform="rotate(-90 22 22)"/><text x="22" y="26" text-anchor="middle">${Math.round(pct * 100)}%</text></svg>`;
}
function taskGroupsHTML() {
  const list = filteredTasks();
  if (!list.length) return emptyHTML(S.ui.filter.q ? 'لا نتائج لهذا البحث.' : 'لا مهام في هذا العرض.', `<button class="btn btn-line btn-sm" data-act="new-task">${ic('plus')}أضف مهمة</button>`);
  const since = Date.now() - 30 * 864e5;
  const groups = [...S.companies, { id: null, name: 'عام', short: 'عام', color: '#C9A24B' }]
    .map((c) => ({ c, items: list.filter((t) => (t.company_id || null) === c.id).sort(S.ui.filter.status === 'done' ? (a, b) => (a.done_at < b.done_at ? 1 : -1) : sortTasks) }))
    .filter((g) => g.items.length);
  return `<div class="co-groups">${groups.map(({ c, items }) => {
    const all = S.tasks.filter((t) => (t.company_id || null) === c.id);
    const done30 = all.filter((t) => t.status === 'done' && t.done_at && new Date(t.done_at) > since).length;
    const open = all.filter(isOpen).length;
    return `<section class="co-group" style="--c:${esc(c.color)}">
      <div class="co-head">${ringHTML(done30, done30 + open, c.color)}<h3>${esc(c.name)}<small>${plural(open, ['لا مهام مفتوحة', 'مهمة مفتوحة', 'مهمتان مفتوحتان', 'مهام مفتوحة', 'مهمة مفتوحة'])}، وأُنجز ${plural(done30, ['لا شيء', 'مهمة', 'مهمتان', 'مهام', 'مهمة'])} خلال 30 يوماً</small></h3>
      <button class="icon-btn" data-act="new-task" data-company="${c.id || ''}" aria-label="مهمة جديدة في ${esc(c.name)}">${ic('plus')}</button></div>
      <div class="task-list">${items.map((t) => taskHTML(t)).join('')}</div></section>`;
  }).join('')}</div>`;
}

function viewCalendar() {
  const [y, m] = S.ui.calMonth.split('-').map(Number);
  const first = `${S.ui.calMonth}-01`;
  const startDow = keyToDate(first).getUTCDay(); // 0 = Sunday
  const start = addDays(first, -startDow);
  const T = todayKey();
  const days = [];
  for (let i = 0; i < 42; i++) days.push(addDays(start, i));
  const evBy = {}, tkBy = {};
  S.events.forEach((e) => (evBy[dKey(new Date(e.starts_at))] ||= []).push(e));
  S.tasks.filter((t) => t.due_date && isOpen(t)).forEach((t) => (tkBy[t.due_date] ||= []).push(t));
  const monthName = new Intl.DateTimeFormat('ar-SA-u-ca-gregory-nu-latn', { month: 'long', year: 'numeric', timeZone: 'UTC' }).format(keyToDate(first));
  const sel = S.ui.calSel;
  const selEv = (evBy[sel] || []).sort((a, b) => (a.starts_at < b.starts_at ? -1 : 1));
  const selTk = (tkBy[sel] || []).sort(sortTasks);
  const dows = ['أحد', 'اثنين', 'ثلاثاء', 'أربعاء', 'خميس', 'جمعة', 'سبت'];
  const weeks = days[35].slice(0, 7) === S.ui.calMonth ? 6 : 5;
  return `<div class="cal-head">
      <h2>${esc(monthName)}<small>${esc(fmtHijriMonth(addDays(first, 14)))}</small></h2>
      <div class="cal-nav"><button class="icon-btn" data-act="cal-move" data-v="-1" aria-label="الشهر السابق">${ic('chevR')}</button><button class="btn btn-ghost btn-sm" data-act="cal-today">اليوم</button><button class="icon-btn" data-act="cal-move" data-v="1" aria-label="الشهر التالي">${ic('chevL')}</button></div>
    </div>
    <div class="cal-layout">
      <div class="panel" style="padding:12px">
        <div class="cal-grid">${dows.map((d) => `<div class="cal-dow">${d}</div>`).join('')}
        ${days.slice(0, weeks * 7).map((k) => {
          const dots = [...(evBy[k] || []).map((e) => coColor(e.company_id)), ...(tkBy[k] || []).map((t) => coColor(t.company_id))].slice(0, 6);
          return `<button class="cal-day ${k.slice(0, 7) !== S.ui.calMonth ? 'out' : ''} ${k === T ? 'today' : ''} ${k === sel ? 'sel' : ''}" data-act="cal-day" data-v="${k}" aria-label="${esc(fmtDay(k))}"><b>${Number(k.slice(8))}</b><span class="cal-dots">${dots.map((c) => `<i style="--c:${esc(c)}"></i>`).join('')}</span></button>`;
        }).join('')}</div>
      </div>
      <div class="stack">
        <div class="panel-head" style="margin:0"><h2 class="h-section">${esc(fmtDay(sel))}</h2><button class="btn btn-gold btn-sm" data-act="new-event" data-date="${sel}">${ic('plus')}موعد</button></div>
        <section><h3 class="dim" style="font-size:14px;font-weight:500;margin:0 0 8px">المواعيد</h3>
          ${selEv.length ? `<div class="timeline">${selEv.map(eventHTML).join('')}</div>` : '<p class="dim" style="margin:0">لا مواعيد في هذا اليوم.</p>'}</section>
        <section><h3 class="dim" style="font-size:14px;font-weight:500;margin:0 0 8px">مهام مستحقة</h3>
          ${selTk.length ? `<div class="task-list">${selTk.map((t) => taskHTML(t)).join('')}</div>` : '<p class="dim" style="margin:0">لا مهام مستحقة.</p>'}</section>
      </div>
    </div>`;
}

function viewApprovals() {
  const tab = S.ui.apprTab;
  const list = S.approvals.filter((a) => (tab === 'pending' ? a.status === 'pending' || a.status === 'info' : a.status === 'approved' || a.status === 'rejected'))
    .sort((a, b) => (a.created_at < b.created_at ? 1 : -1));
  const pend = S.approvals.filter((a) => a.status === 'pending' || a.status === 'info').length;
  return `<h1 class="page-title">الموافقات</h1>
    <p class="page-sub">${isCEO() ? 'كل طلب يصلك هنا، والقرار بضغطة واحدة.' : 'ارفعي الطلب هنا، ويصلك قرار المدير فور اتخاذه.'}</p>
    <div style="display:flex;flex-wrap:wrap;gap:10px;justify-content:space-between;margin-bottom:16px">
      <div class="seg"><button class="${tab === 'pending' ? 'on' : ''}" data-act="appr-tab" data-v="pending">بانتظار القرار ${pend ? `(${pend})` : ''}</button><button class="${tab === 'done' ? 'on' : ''}" data-act="appr-tab" data-v="done">تم البت</button></div>
      <button class="btn btn-gold btn-sm" data-act="new-approval">${ic('plus')}طلب موافقة</button>
    </div>
    <div class="co-groups" style="grid-template-columns:repeat(auto-fill,minmax(min(320px,100%),1fr))">${list.length ? list.map(approvalHTML).join('') : emptyHTML(tab === 'pending' ? 'لا طلبات بانتظار القرار.' : 'لا طلبات منتهية بعد.')}</div>`;
}

function viewReports() {
  const today = reportToday();
  return `<h1 class="page-title">التقارير اليومية</h1>
    <p class="page-sub">${isCEO() ? 'خلاصة يوم المديرة: ما أُنجز، وما بقي، وما يحتاج تدخلك.' : 'تقرير قصير في نهاية كل يوم، يُجهَّز تلقائياً من المهام المنجزة.'}</p>
    ${!isCEO() ? `<div style="margin-bottom:16px"><button class="btn btn-gold" data-act="${today ? 'report-edit' : 'new-report'}" ${today ? `data-id="${today.id}"` : ''}>${ic('doc')}${today ? 'عدّلي تقرير اليوم' : 'اكتبي تقرير اليوم'}</button></div>` : ''}
    <div class="co-groups" style="grid-template-columns:repeat(auto-fill,minmax(min(340px,100%),1fr))">${S.reports.length ? S.reports.map((r) => reportHTML(r)).join('') : emptyHTML('لم تصل تقارير بعد.')}</div>`;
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

function viewSettings() {
  const ea = eaProfile();
  return `<h1 class="page-title">الإعدادات</h1><p class="page-sub">الحساب، والجهات، وإضافة المكتب إلى شاشة الجوال.</p>
    <div class="today-grid">
      <div class="stack">
        <section class="panel"><div class="panel-head"><h2 class="h-section">الجهات</h2><button class="btn btn-gold btn-sm" data-act="co-new">${ic('plus')}جهة جديدة</button></div>
          <div class="set-list">${S.companies.map((c) => `<div class="set-item ${c.archived ? 'archived' : ''}" style="--c:${esc(c.color)}"><span class="sw"></span><b>${esc(c.name)}${c.archived ? ' <span class="dim">(مؤرشفة)</span>' : ''}</b><button class="icon-btn" data-act="co-edit" data-id="${c.id}" aria-label="تعديل">${ic('edit')}</button></div>`).join('')}</div>
        </section>
      </div>
      <div class="stack">
        <section class="panel"><div class="panel-head"><h2 class="h-section">حسابي</h2></div>
          <form class="form" data-form="profile">
            <div class="field"><label for="pn">الاسم الظاهر</label><input class="input" id="pn" name="full_name" value="${esc(S.profile.full_name || '')}"></div>
            <div class="field"><span class="lbl">البريد</span><div class="input" style="direction:ltr;text-align:right;color:var(--sand)">${esc(S.profile.email)}</div></div>
            <div class="form-actions"><button class="btn btn-line" type="submit">حفظ الاسم</button><button class="btn btn-ghost" type="button" data-act="logout">${ic('out')}تسجيل الخروج</button></div>
          </form></section>
        ${isCEO() ? eaPanelHTML() : ''}
        <section class="panel"><div class="panel-head"><h2 class="h-section">على شاشة الجوال</h2></div>
          <p class="muted" style="margin:0;font-size:14px">في آيفون: افتح الموقع في سفاري، اضغط زر المشاركة، ثم «إضافة إلى الشاشة الرئيسية». في أندرويد: من قائمة كروم اختر «إضافة إلى الشاشة الرئيسية». بعدها يفتح المكتب كتطبيق مستقل.</p></section>
      </div>
    </div>`;
}

const inviteLink = (code) => `${location.origin}${location.pathname}?invite=${code}`;
function inviteMsg(inv) {
  return `مرحباً${inv.name ? ' ' + inv.name : ''}،\nأدعوكِ للانضمام إلى المكتب التنفيذي لترتيب المهام والمواعيد والموافقات والتقرير اليومي.\nافتحي الرابط التالي وضعي كلمة المرور لحسابك:\n${inviteLink(inv.code)}`;
}
function eaPanelHTML() {
  const ea = eaProfile(), inv = S.invite;
  let body;
  if (ea) {
    body = `<p style="margin:0 0 6px;font-weight:600">${esc(ea.full_name || 'المديرة التنفيذية')}</p><p class="dim" style="margin:0 0 10px;direction:ltr;text-align:right">${esc(ea.email)}</p><span class="status-chip st-approved">قبلت الدعوة وحسابها مفعّل</span>`;
  } else if (inv && inv.code) {
    const msg = inviteMsg(inv);
    body = `<p style="margin:0 0 4px;font-weight:600">${esc(inv.name || 'المديرة التنفيذية')}</p><p class="dim" style="margin:0 0 12px;direction:ltr;text-align:right">${esc(inv.email)}</p>
      <span class="status-chip st-pending">الدعوة جاهزة — بانتظار أن تفتح الرابط</span>
      <div class="field" style="margin-top:14px"><span class="lbl">رابط الدعوة</span><input class="input" readonly value="${esc(inviteLink(inv.code))}" style="direction:ltr;text-align:left;font-size:13px" onclick="this.select()"></div>
      <div class="invite-actions">
        <a class="btn btn-gold" href="https://wa.me/?text=${encodeURIComponent(msg)}" target="_blank" rel="noopener">${ic('phone')}إرسال عبر واتساب</a>
        <a class="btn btn-line" href="mailto:${encodeURIComponent(inv.email)}?subject=${encodeURIComponent('دعوة للمكتب التنفيذي')}&body=${encodeURIComponent(msg)}">${ic('doc')}إرسال بالبريد</a>
        <button class="btn btn-ghost" data-act="invite-copy">${ic('link')}نسخ الدعوة</button>
      </div>
      <button class="link-btn" data-act="ea-reset" style="margin-top:8px">دعوة بريد آخر</button>`;
  } else {
    body = `<p class="muted" style="margin:0 0 12px;font-size:14px">اكتب اسمها وبريدها، فيُنشأ لها رابط دعوة ترسله عبر واتساب أو البريد. تفتح الرابط وتضع كلمة مرورها بنفسها، ولا يدخل غيرها به.</p>
      <form class="form" data-form="ea"><div class="field"><label for="ean">اسمها</label><input class="input" id="ean" name="name" required></div><div class="field"><label for="eae">بريدها</label><input class="input" id="eae" name="email" type="email" required style="direction:ltr;text-align:right"></div><p class="err" data-err></p><div class="form-actions"><button class="btn btn-gold" type="submit">${ic('users')}إنشاء الدعوة</button></div></form>`;
  }
  return `<section class="panel" id="ea-panel"><div class="panel-head"><h2 class="h-section">المديرة التنفيذية</h2></div>${body}</section>`;
}

/* ------------------------------------------------------------------ sheets */
let sheetEl = null;
function openSheet(title, body, onMount) {
  closeSheet();
  const wrap = document.createElement('div');
  wrap.innerHTML = `<div class="scrim" data-act="sheet-close"></div><div class="sheet" role="dialog" aria-modal="true" aria-label="${esc(title)}"><div class="sheet-head"><h3>${esc(title)}</h3><button class="icon-btn" data-act="sheet-close" aria-label="إغلاق">${ic('x')}</button></div>${body}</div>`;
  document.body.appendChild(wrap);
  sheetEl = wrap;
  document.body.style.overflow = 'hidden';
  onMount?.(wrap.querySelector('.sheet'));
  const first = wrap.querySelector('input:not([type=hidden]),textarea');
  if (first && matchMedia('(min-width:760px)').matches) setTimeout(() => first.focus(), 60);
}
function closeSheet() { if (sheetEl) { sheetEl.remove(); sheetEl = null; document.body.style.overflow = ''; } }
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') { closeSheet(); if (S.ui.notifOpen) toggleNotif(false); } });

const pickHTML = (name, opts, val) => `<div class="pick" data-pick="${name}"><input type="hidden" name="${name}" value="${esc(val ?? '')}">${opts.map(([v, l, c]) => `<button type="button" class="${String(v) === String(val ?? '') ? 'on' : ''}" data-v="${esc(v)}" ${c ? `style="--c:${esc(c)}"` : ''}>${c ? '<span class="cdot"></span>' : ''}${l}</button>`).join('')}</div>`;
function formData(form) { const o = {}; new FormData(form).forEach((v, k) => (o[k] = typeof v === 'string' ? v.trim() : v)); return o; }
const companyOpts = () => [['', 'عام', '#C9A24B'], ...S.companies.filter((c) => !c.archived).map((c) => [c.id, c.short || c.name, c.color])];

function taskSheet(t = null, preset = {}) {
  const T = todayKey();
  const v = t || { title: '', details: '', company_id: preset.company ?? '', priority: 'normal', owner: preset.owner || (isCEO() ? 'ceo' : 'ceo'), due_date: preset.due ?? T, due_time: '', status: 'todo' };
  const ownerOpts = isCEO() ? [['ceo', 'أنا'], ['ea', 'المديرة']] : [['ceo', 'المدير'], ['ea', 'أنا']];
  const quick = [[T, 'اليوم'], [addDays(T, 1), 'غداً'], [addDays(T, 2), 'بعد غد'], [addDays(T, 7), 'بعد أسبوع'], ['', 'بدون موعد']];
  openSheet(t ? 'تعديل المهمة' : 'مهمة جديدة', `<form class="form" data-form="task">
    <div class="field"><label for="tt">المهمة</label><input class="input" id="tt" name="title" required maxlength="300" value="${esc(v.title)}" placeholder="ماذا يجب أن يُنجز؟"></div>
    <div class="field"><span class="lbl">الجهة</span>${pickHTML('company_id', companyOpts(), v.company_id || '')}</div>
    <div class="row2">
      <div class="field"><span class="lbl">الأولوية</span>${pickHTML('priority', [['urgent', 'عاجل'], ['high', 'مهم'], ['normal', 'عادي'], ['low', 'منخفض']], v.priority)}</div>
      <div class="field"><span class="lbl">المنفّذ</span>${pickHTML('owner', ownerOpts, v.owner)}</div>
    </div>
    <div class="field"><span class="lbl">الموعد</span>${pickHTML('_q', quick, quick.some(([k]) => k === (v.due_date || '')) ? v.due_date || '' : '__')}
      <div class="row2"><input class="input" type="date" name="due_date" value="${esc(v.due_date || '')}" aria-label="التاريخ"><input class="input" type="time" name="due_time" value="${esc((v.due_time || '').slice(0, 5))}" aria-label="الوقت"></div></div>
    ${t ? `<div class="field"><span class="lbl">الحالة</span>${pickHTML('status', [['todo', 'جديدة'], ['doing', 'قيد التنفيذ'], ['waiting', 'بانتظار طرف آخر'], ['done', 'منجزة']], v.status)}</div>` : ''}
    <div class="field"><label for="td">تفاصيل</label><textarea class="textarea" id="td" name="details" placeholder="اختياري">${esc(v.details || '')}</textarea></div>
    <p class="err" data-err></p>
    <div class="form-actions"><button class="btn btn-gold" type="submit">${t ? 'حفظ التعديلات' : 'إضافة المهمة'}</button>${t ? `<button class="btn btn-danger" type="button" data-act="task-delete" data-id="${t.id}">${ic('trash')}</button>` : ''}</div>
    ${t && t.postpone_count ? `<p class="dim" style="margin:0;font-size:13px">أُجّلت ${plural(t.postpone_count, ['', 'مرة واحدة', 'مرتين', 'مرات', 'مرة'])}.</p>` : ''}
  </form>`, (el) => {
    const form = el.querySelector('form');
    form.querySelector('[data-pick="_q"]').addEventListener('click', (e) => { const b = e.target.closest('button'); if (b) form.due_date.value = b.dataset.v; });
    form.dataset.id = t?.id || '';
  });
}
function eventSheet(e = null, date) {
  const T = date || S.ui.calSel || todayKey();
  const v = e ? { ...e, date: dKey(new Date(e.starts_at)), start: timeOf(e.starts_at), end: e.ends_at ? timeOf(e.ends_at) : '' } : { title: '', kind: 'meeting', date: T, start: '10:00', end: '11:00', location: '', meeting_url: '', company_id: '', notes: '' };
  openSheet(e ? 'تعديل الموعد' : 'موعد جديد', `<form class="form" data-form="event">
    <div class="field"><label for="et">العنوان</label><input class="input" id="et" name="title" required value="${esc(v.title)}"></div>
    <div class="field"><span class="lbl">النوع</span>${pickHTML('kind', Object.entries(KIND).map(([k, [, l]]) => [k, l]), v.kind)}</div>
    <div class="field"><label>التاريخ والوقت <span class="dim">(بتوقيت الرياض)</span></label><input class="input" type="date" name="date" required value="${esc(v.date)}">
      <div class="row2"><input class="input" type="time" name="start" required value="${esc(v.start)}" aria-label="من"><input class="input" type="time" name="end" value="${esc(v.end)}" aria-label="إلى"></div></div>
    <div class="field"><span class="lbl">الجهة</span>${pickHTML('company_id', companyOpts(), v.company_id || '')}</div>
    <div class="row2"><div class="field"><label for="el">المكان</label><input class="input" id="el" name="location" value="${esc(v.location || '')}"></div>
      <div class="field"><label for="eu">رابط الاجتماع</label><input class="input" id="eu" name="meeting_url" type="url" style="direction:ltr" value="${esc(v.meeting_url || '')}" placeholder="https://"></div></div>
    <div class="field"><label for="en">ملاحظات</label><textarea class="textarea" id="en" name="notes">${esc(v.notes || '')}</textarea></div>
    <p class="err" data-err></p>
    <div class="form-actions"><button class="btn btn-gold" type="submit">${e ? 'حفظ' : 'إضافة الموعد'}</button>${e ? `<button class="btn btn-danger" type="button" data-act="ev-delete" data-id="${e.id}">${ic('trash')}</button>` : ''}</div>
  </form>`, (el) => { el.querySelector('form').dataset.id = e?.id || ''; });
}
function approvalSheet(a = null) {
  const v = a || { title: '', details: '', company_id: '', amount: '', currency: 'SAR', urgency: 'normal' };
  openSheet(a ? 'تعديل الطلب' : 'طلب موافقة', `<form class="form" data-form="approval">
    <div class="field"><label for="at">الطلب</label><input class="input" id="at" name="title" required value="${esc(v.title)}" placeholder="مثال: صرف دفعة المقاول"></div>
    <div class="field"><span class="lbl">الجهة</span>${pickHTML('company_id', companyOpts(), v.company_id || '')}</div>
    <div class="row2"><div class="field"><label for="aa">المبلغ</label><input class="input" id="aa" name="amount" inputmode="decimal" style="direction:ltr;text-align:right" value="${esc(v.amount ?? '')}" placeholder="اختياري"></div>
      <div class="field"><span class="lbl">العملة</span>${pickHTML('currency', Object.entries(CUR).map(([k, l]) => [k, l]), v.currency || 'SAR')}</div></div>
    <div class="field"><span class="lbl">الأهمية</span>${pickHTML('urgency', [['normal', 'عادي'], ['urgent', 'عاجل']], v.urgency)}</div>
    <div class="field"><label for="ad">التفاصيل</label><textarea class="textarea" id="ad" name="details" placeholder="ما الذي يحتاج المدير معرفته ليقرر؟">${esc(v.details || '')}</textarea></div>
    <p class="err" data-err></p>
    <div class="form-actions"><button class="btn btn-gold" type="submit">${a ? 'حفظ' : 'إرسال للمدير'}</button>${a ? `<button class="btn btn-danger" type="button" data-act="appr-delete" data-id="${a.id}">${ic('trash')}</button>` : ''}</div>
  </form>`, (el) => { el.querySelector('form').dataset.id = a?.id || ''; });
}
function reportSheet(r = null) {
  const T = todayKey();
  const doneToday = S.tasks.filter((t) => t.status === 'done' && t.done_at && dKey(new Date(t.done_at)) === T);
  const pendingToday = S.tasks.filter((t) => isOpen(t) && t.due_date && t.due_date <= T);
  const v = r || { summary: '', accomplished: doneToday.map((t) => '- ' + t.title).join('\n'), pending: pendingToday.map((t) => '- ' + t.title).join('\n'), blockers: '', mood: 'good' };
  openSheet(r ? 'تعديل تقرير اليوم' : 'تقرير اليوم', `<form class="form" data-form="report">
    <div class="field"><span class="lbl">كيف كان اليوم؟</span>${pickHTML('mood', Object.entries(MOOD).map(([k, [, l]]) => [k, l]), v.mood)}</div>
    <div class="field"><label for="rs">الخلاصة في سطر</label><input class="input" id="rs" name="summary" value="${esc(v.summary || '')}" placeholder="مثال: أُغلقت ثلاث مهام وبقي ملف الرخصة"></div>
    <div class="field"><label for="ra">ما أُنجز</label><textarea class="textarea" id="ra" name="accomplished">${esc(v.accomplished || '')}</textarea></div>
    <div class="field"><label for="rp">ما زال معلقاً</label><textarea class="textarea" id="rp" name="pending">${esc(v.pending || '')}</textarea></div>
    <div class="field"><label for="rb">عوائق تحتاج تدخل المدير</label><textarea class="textarea" id="rb" name="blockers" placeholder="اتركيه فارغاً إن لم يوجد">${esc(v.blockers || '')}</textarea></div>
    <p class="err" data-err></p>
    <div class="form-actions"><button class="btn btn-gold" type="submit">${r ? 'حفظ' : 'إرسال التقرير'}</button></div>
  </form>`, (el) => { el.querySelector('form').dataset.id = r?.id || ''; });
}
const SWATCHES = ['#D4AF37', '#E8A87C', '#60A5FA', '#A78BFA', '#34D399', '#F472B6', '#2DD4BF', '#FBBF24', '#F87171', '#93B585', '#86A8CC', '#C084FC'];
function companySheet(c = null) {
  const v = c || { name: '', short: '', color: SWATCHES[(S.companies.length) % SWATCHES.length], archived: false };
  openSheet(c ? 'تعديل الجهة' : 'جهة جديدة', `<form class="form" data-form="company">
    <div class="field"><label for="cn">الاسم</label><input class="input" id="cn" name="name" required value="${esc(v.name)}"></div>
    <div class="field"><label for="cs">اسم مختصر</label><input class="input" id="cs" name="short" value="${esc(v.short || '')}" maxlength="18"></div>
    <div class="field"><span class="lbl">اللون</span><input type="hidden" name="color" value="${esc(v.color)}"><div class="swatches">${SWATCHES.map((s) => `<button type="button" class="${s === v.color ? 'on' : ''}" style="--c:${s}" data-swatch="${s}" aria-label="${s}"></button>`).join('')}</div></div>
    ${c ? `<div class="field"><span class="lbl">الحالة</span>${pickHTML('archived', [['false', 'نشطة'], ['true', 'مؤرشفة']], String(!!v.archived))}</div>` : ''}
    <p class="err" data-err></p>
    <div class="form-actions"><button class="btn btn-gold" type="submit">${c ? 'حفظ' : 'إضافة'}</button></div>
  </form>`, (el) => {
    const form = el.querySelector('form'); form.dataset.id = c?.id || '';
    el.querySelector('.swatches').addEventListener('click', (e) => { const b = e.target.closest('[data-swatch]'); if (!b) return; form.color.value = b.dataset.swatch; el.querySelectorAll('[data-swatch]').forEach((x) => x.classList.toggle('on', x === b)); });
  });
}
function quickAdd() {
  const opts = isCEO()
    ? [['new-task', 'list', 'مهمة لي', 'ceo'], ['new-task', 'users', 'مهمة للمديرة', 'ea'], ['new-event', 'cal', 'موعد في التقويم']]
    : [['new-task', 'list', 'مهمة للمدير', 'ceo'], ['new-task', 'users', 'مهمة لي', 'ea'], ['new-event', 'cal', 'موعد في التقويم'], ['new-approval', 'stamp', 'طلب موافقة'], ['new-report', 'doc', 'تقرير اليوم']];
  openSheet('إضافة', `<div class="set-list">${opts.map(([a, i, l, o]) => `<button class="set-item" style="text-align:start;width:100%" data-act="${a}" ${o ? `data-owner="${o}"` : ''}><span class="avatar" style="width:38px;height:38px;border-radius:12px">${ic(i)}</span><b>${l}</b>${ic('chevL')}</button>`).join('')}</div>`);
  sheetEl.querySelectorAll('.set-item svg:last-child').forEach((s) => { s.style.width = '18px'; s.style.color = 'var(--sand-dim)'; });
  sheetEl.querySelectorAll('.avatar svg').forEach((s) => { s.style.width = '20px'; s.style.height = '20px'; });
}

/* ------------------------------------------------------------------ review */
function reviewList() {
  const T = todayKey();
  return S.tasks.filter((t) => isOpen(t) && t.owner === mineRole() && t.due_date && t.due_date <= T && t.status !== 'doing').sort(sortTasks);
}
function startReview() {
  const list = reviewList();
  if (!list.length) { toast('لا مهام غير منجزة. أحسنت.', { icon: 'check' }); return; }
  const res = { done: 0, tomorrow: 0, start: 0, skip: 0 };
  let i = 0;
  const show = () => {
    if (i >= list.length) {
      const parts = [];
      if (res.done) parts.push(`أنجزت ${plural(res.done, ['', 'مهمة', 'مهمتين', 'مهام', 'مهمة'])}`);
      if (res.start) parts.push(`بدأت ${plural(res.start, ['', 'مهمة', 'مهمتين', 'مهام', 'مهمة'])}`);
      if (res.tomorrow) parts.push(`أجّلت ${plural(res.tomorrow, ['', 'مهمة', 'مهمتين', 'مهام', 'مهمة'])} للغد`);
      if (res.skip) parts.push(`تركت ${plural(res.skip, ['', 'مهمة', 'مهمتين', 'مهام', 'مهمة'])} كما هي`);
      openSheet('انتهت المراجعة', `<div class="review"><div class="review-card"><h4>${parts.length ? joinAr(parts) + '.' : 'لم تتغير أي مهمة.'}</h4><p>تجد كل شيء محدّثاً في لوحة اليوم.</p></div><div class="review-actions" style="margin-top:16px"><button class="btn btn-gold" data-act="sheet-close">العودة للوحة اليوم</button></div></div>`);
      return;
    }
    const t = list[i]; const due = dueLabel(t);
    openSheet('مراجعة غير المنجز', `<div class="review">
      <div class="review-progress">${list.map((_, j) => `<i class="${j < i ? 'done' : j === i ? 'cur' : ''}"></i>`).join('')}</div>
      <div class="review-card" style="--c:${esc(coColor(t.company_id))}">
        <span class="co-tag" style="--c:${esc(coColor(t.company_id))}"><span class="cdot"></span>${esc(coName(t.company_id, false))}</span>
        <h4>${esc(t.title)}</h4>
        <p class="${due.cls === 'late' ? '' : ''}">${esc(due.text)}${t.postpone_count ? ` — أُجّلت ${plural(t.postpone_count, ['', 'مرة', 'مرتين', 'مرات', 'مرة'])} من قبل` : ''}</p>
      </div>
      <p class="review-q">ما وضع هذه المهمة؟ (${i + 1} من ${list.length})</p>
      <div class="review-actions">
        <button class="btn btn-gold" data-rv="done">${ic('check')}تم تنفيذها</button>
        <button class="btn btn-line" data-rv="start">${ic('play')}نبدأ الآن</button>
        <button class="btn btn-ghost" data-rv="tomorrow">${ic('moon')}نؤجلها للغد</button>
        <button class="link-btn" data-rv="skip">تخطَّ الآن</button>
      </div></div>`, (el) => {
      el.addEventListener('click', async (e) => {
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
async function taskAction(id, kind, { silent = false } = {}) {
  const t = S.tasks.find((x) => x.id === id); if (!t) return;
  const prev = { status: t.status, done_at: t.done_at, due_date: t.due_date, postpone_count: t.postpone_count, started_at: t.started_at };
  const now = nowISO();
  const patch = {
    done: { status: 'done', done_at: now },
    reopen: { status: 'todo', done_at: null },
    start: { status: 'doing', started_at: now },
    tomorrow: { due_date: addDays(todayKey(), 1), postpone_count: (t.postpone_count || 0) + 1, status: t.status === 'doing' ? 'todo' : t.status },
  }[kind];
  Object.assign(t, patch); render();
  try {
    const row = await api.update('tasks', id, patch); upsert(S.tasks, row); api.log(id, kind).catch(() => {});
  } catch (e) { Object.assign(t, prev); render(); toast('تعذّر حفظ التغيير. تحقق من الاتصال وأعد المحاولة.', { icon: 'alert' }); return; }
  if (silent) return;
  const msg = { done: 'تم، أحسنت.', reopen: 'أُعيد فتح المهمة.', start: 'بدأنا. المهمة الآن قيد التنفيذ.', tomorrow: 'أُجّلت للغد.' }[kind];
  toast(msg, { icon: kind === 'tomorrow' ? 'moon' : 'check', undo: async () => { Object.assign(t, prev); render(); try { upsert(S.tasks, await api.update('tasks', id, prev)); } catch (e) { /* ignore */ } } });
}
async function decide(id, status) {
  const a = S.approvals.find((x) => x.id === id); if (!a) return;
  const run = async (note) => {
    const prev = { status: a.status, ceo_note: a.ceo_note };
    const patch = { status, ceo_note: note || null };
    Object.assign(a, patch); render();
    try { upsert(S.approvals, await api.update('approvals', id, patch)); }
    catch (e) { Object.assign(a, prev); render(); toast('تعذّر حفظ القرار. أعد المحاولة.', { icon: 'alert' }); return; }
    toast(status === 'approved' ? 'تمت الموافقة.' : status === 'rejected' ? 'تم الرفض.' : 'أُرسل الاستفسار للمديرة.', { icon: 'check', undo: async () => { Object.assign(a, { status: 'pending', ceo_note: prev.ceo_note }); render(); try { upsert(S.approvals, await api.update('approvals', id, { status: 'pending', ceo_note: prev.ceo_note })); } catch (e) { /* ignore */ } } });
  };
  if (status === 'approved') return run(null);
  openSheet(status === 'rejected' ? 'رفض الطلب' : 'استفسار عن الطلب', `<form class="form" data-form="decide"><p style="margin:0" class="muted">${esc(a.title)}</p>
    <div class="field"><label for="dn">${status === 'rejected' ? 'سبب الرفض (اختياري)' : 'ما الذي تحتاج معرفته؟'}</label><textarea class="textarea" id="dn" name="note" ${status === 'info' ? 'required' : ''}></textarea></div>
    <div class="form-actions"><button class="btn ${status === 'rejected' ? 'btn-danger' : 'btn-gold'}" type="submit" style="flex:1">${status === 'rejected' ? 'تأكيد الرفض' : 'إرسال الاستفسار'}</button></div></form>`,
  (el) => el.querySelector('form').addEventListener('submit', (e) => { e.preventDefault(); e.stopImmediatePropagation(); const note = formData(e.target).note; closeSheet(); run(note); }, true));
}

async function submitForm(form) {
  const kind = form.dataset.form, v = formData(form), id = form.dataset.id;
  const err = form.querySelector('[data-err]');
  const btn = form.querySelector('[type=submit]'); if (btn) btn.disabled = true;
  try {
    if (kind === 'task') {
      if (!v.title) throw new Error('اكتب عنوان المهمة.');
      const row = { title: v.title, details: v.details || null, company_id: v.company_id || null, priority: v.priority || 'normal', owner: v.owner || 'ceo', due_date: v.due_date || null, due_time: v.due_time || null };
      if (id) {
        if (v.status) { row.status = v.status; const old = S.tasks.find((t) => t.id === id); if (v.status === 'done' && old.status !== 'done') row.done_at = nowISO(); if (v.status !== 'done') row.done_at = null; if (v.status === 'doing' && !old.started_at) row.started_at = nowISO(); }
        upsert(S.tasks, await api.update('tasks', id, row)); api.log(id, 'edit').catch(() => {}); toast('حُفظت التعديلات.', { icon: 'check' });
      } else { const r = await api.insert('tasks', row); upsert(S.tasks, r); api.log(r.id, 'create').catch(() => {}); toast('أُضيفت المهمة.', { icon: 'check' }); }
    } else if (kind === 'event') {
      const starts_at = `${v.date}T${v.start}:00+03:00`;
      const ends_at = v.end ? `${v.date}T${v.end}:00+03:00` : null;
      if (ends_at && ends_at <= starts_at) throw new Error('وقت النهاية يجب أن يكون بعد وقت البداية.');
      const row = { title: v.title, kind: v.kind || 'meeting', starts_at, ends_at, company_id: v.company_id || null, location: v.location || null, meeting_url: v.meeting_url || null, notes: v.notes || null };
      upsert(S.events, id ? await api.update('events', id, row) : await api.insert('events', row));
      S.ui.calSel = v.date; S.ui.calMonth = v.date.slice(0, 7);
      toast(id ? 'حُفظ الموعد.' : 'أُضيف الموعد إلى التقويم.', { icon: 'cal' });
    } else if (kind === 'approval') {
      const amount = v.amount ? Number(String(v.amount).replace(/[,\s]/g, '')) : null;
      if (v.amount && !Number.isFinite(amount)) throw new Error('اكتب المبلغ بالأرقام فقط.');
      const row = { title: v.title, details: v.details || null, company_id: v.company_id || null, amount, currency: v.currency || 'SAR', urgency: v.urgency || 'normal' };
      upsert(S.approvals, id ? await api.update('approvals', id, row) : await api.insert('approvals', row));
      toast(id ? 'حُفظ الطلب.' : 'أُرسل الطلب للمدير.', { icon: 'stamp' });
    } else if (kind === 'report') {
      const row = { summary: v.summary || null, accomplished: v.accomplished || null, pending: v.pending || null, blockers: v.blockers || null, mood: v.mood || 'good' };
      if (!id) row.report_date = todayKey();
      const r = id ? await api.update('reports', id, row) : await api.insert('reports', row);
      upsert(S.reports, r); S.reports.sort((a, b) => (a.report_date < b.report_date ? 1 : -1));
      toast(id ? 'حُفظ التقرير.' : 'أُرسل التقرير للمدير.', { icon: 'doc' });
    } else if (kind === 'company') {
      const row = { name: v.name, short: v.short || null, color: v.color };
      if (id) row.archived = v.archived === 'true';
      else row.sort = (Math.max(0, ...S.companies.map((c) => c.sort || 0)) + 10);
      upsert(S.companies, id ? await api.update('companies', id, row) : await api.insert('companies', row));
      S.companies.sort((a, b) => a.sort - b.sort);
      toast('حُفظت الجهة.', { icon: 'check' });
    } else if (kind === 'profile') {
      const r = await api.update('profiles', S.profile.id, { full_name: v.full_name || null });
      Object.assign(S.profile, r); upsert(S.profiles, r); toast('حُفظ الاسم.', { icon: 'check' }); render(); return;
    } else if (kind === 'ea') {
      if (!/^\S+@\S+\.\S+$/.test(v.email || '')) throw new Error('اكتب بريداً إلكترونياً صحيحاً.');
      const code = await api.rpc('set_ea_email', { p_email: v.email, p_name: v.name });
      S.invite = { email: v.email.toLowerCase(), name: v.name, code, accepted: false };
      toast('الدعوة جاهزة. أرسلها عبر واتساب أو البريد.', { icon: 'check' }); render(); return;
    }
    closeSheet(); render();
  } catch (e) {
    if (err) err.textContent = e.message && /[\u0600-\u06FF]/.test(e.message) ? e.message : 'تعذّر الحفظ. تحقق من الاتصال وأعد المحاولة.';
    else toast('تعذّر الحفظ. تحقق من الاتصال وأعد المحاولة.', { icon: 'alert' });
    console.error(e);
  } finally { if (btn) btn.disabled = false; }
}

async function removeItem(table, id, label) {
  if (!confirmInline(label)) return;
  try { await api.remove(table, id); S[table] = S[table].filter((x) => x.id !== id); closeSheet(); render(); toast('حُذف.', { icon: 'trash' }); }
  catch (e) { toast('تعذّر الحذف. أعد المحاولة.', { icon: 'alert' }); }
}
const pendingDelete = new Map();
function confirmInline(label) {
  // first press arms the button, second press within 4s confirms
  const key = label; const t = pendingDelete.get(key);
  if (t && Date.now() - t < 4000) { pendingDelete.delete(key); return true; }
  pendingDelete.set(key, Date.now()); toast(`اضغط زر الحذف مرة أخرى لحذف ${label} نهائياً.`, { icon: 'alert' }); return false;
}

/* ------------------------------------------------------------------ notifications */
function toggleNotif(open = !S.ui.notifOpen) {
  S.ui.notifOpen = open;
  document.querySelector('.notif-panel')?.remove();
  if (open) {
    renderNotifPanel();
    if (unreadNotifs()) { api.readAll().then(() => { S.notifications.forEach((n) => (n.read_at = n.read_at || nowISO())); }).catch(() => {}); }
  } else render();
}
const NIC = { task_new: 'list', task_done: 'check', task_started: 'play', task_postponed: 'moon', approval_new: 'stamp', approval_decided: 'stamp', report_new: 'doc', event_new: 'cal' };
function renderNotifPanel() {
  document.querySelector('.notif-panel')?.remove();
  const el = document.createElement('div');
  el.className = 'notif-panel';
  el.innerHTML = `<header><b>التنبيهات</b><button class="icon-btn" data-act="notif-toggle" aria-label="إغلاق">${ic('x')}</button></header>
    ${S.notifications.length ? S.notifications.slice(0, 40).map((n) => `<button class="notif ${n.read_at ? '' : 'unread'}" data-act="notif-open" data-link="${esc(n.link || '')}"><span class="ic">${ic(NIC[n.kind] || 'bell')}</span><span style="flex:1;min-width:0"><b>${esc(n.title)}</b><span>${esc(n.body || '')}</span><time>${relTime(n.created_at)}</time></span></button>`).join('')
      : '<p class="dim" style="padding:8px 10px;margin:0">لا تنبيهات بعد. ستظهر هنا عند إضافة مهمة أو طلب أو تقرير.</p>'}`;
  document.body.appendChild(el);
}
function openLink(link) {
  const [type, id] = (link || '').split(':');
  toggleNotif(false);
  if (type === 'task') { const t = S.tasks.find((x) => x.id === id); location.hash = '#/tasks'; if (t) setTimeout(() => taskSheet(t), 50); }
  else if (type === 'approval') location.hash = '#/approvals';
  else if (type === 'report') location.hash = '#/reports';
  else if (type === 'event') { const e = S.events.find((x) => x.id === id); if (e) { S.ui.calSel = dKey(new Date(e.starts_at)); S.ui.calMonth = S.ui.calSel.slice(0, 7); } location.hash = '#/calendar'; }
}

/* ------------------------------------------------------------------ toast */
function toast(text, { icon = 'check', undo } = {}) {
  const el = document.createElement('div'); el.className = 'toast'; el.setAttribute('role', 'status');
  el.innerHTML = `${ic(icon)}<span style="flex:1">${esc(text)}</span>${undo ? '<button>تراجع</button>' : ''}`;
  if (undo) el.querySelector('button').onclick = () => { el.remove(); undo(); };
  $('#toasts').appendChild(el);
  setTimeout(() => el.remove(), undo ? 6000 : 3800);
}

/* ------------------------------------------------------------------ events */
const H = {
  'sheet-close': () => closeSheet(),
  'quick-add': () => quickAdd(),
  'new-task': (el) => taskSheet(null, { owner: el.dataset.owner, company: el.dataset.company ?? (S.ui.filter.company !== 'all' && route().id === 'tasks' ? S.ui.filter.company : ''), due: el.dataset.due === '0' ? todayKey() : undefined }),
  'new-event': (el) => eventSheet(null, el.dataset.date),
  'new-approval': () => approvalSheet(),
  'new-report': () => { const r = reportToday(); reportSheet(r || null); },
  'report-edit': (el) => reportSheet(S.reports.find((r) => r.id === el.dataset.id)),
  'task-open': (el) => taskSheet(S.tasks.find((t) => t.id === el.dataset.id)),
  'task-done': (el) => taskAction(el.dataset.id, 'done'),
  'task-reopen': (el) => taskAction(el.dataset.id, 'reopen'),
  'task-start': (el) => taskAction(el.dataset.id, 'start'),
  'task-tomorrow': (el) => taskAction(el.dataset.id, 'tomorrow'),
  'task-delete': (el) => removeItem('tasks', el.dataset.id, 'المهمة'),
  'ev-open': (el) => eventSheet(S.events.find((e) => e.id === el.dataset.id)),
  'ev-delete': (el) => removeItem('events', el.dataset.id, 'الموعد'),
  'appr-decide': (el) => decide(el.dataset.id, el.dataset.v),
  'appr-edit': (el) => approvalSheet(S.approvals.find((a) => a.id === el.dataset.id)),
  'appr-delete': (el) => removeItem('approvals', el.dataset.id, 'الطلب'),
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
  'invite-copy': async () => { try { await navigator.clipboard.writeText(inviteMsg(S.invite)); toast('نُسخت الدعوة مع الرابط. الصقها في أي محادثة.', { icon: 'link' }); } catch (e) { toast('تعذّر النسخ. انسخ الرابط من الخانة يدوياً.', { icon: 'alert' }); } },
  'ea-reset': () => { S.invite = null; render(); },
  'co-edit': (el) => companySheet(S.companies.find((c) => c.id === el.dataset.id)),
  'logout': async () => { if (DEMO) { location.href = location.pathname; return; } await sb.auth.signOut(); location.hash = ''; location.reload(); },
};
document.addEventListener('click', (e) => {
  const pick = e.target.closest('.pick button');
  if (pick) {
    const box = pick.closest('.pick'); box.querySelectorAll('button').forEach((b) => b.classList.toggle('on', b === pick));
    const inp = box.querySelector('input[type=hidden]'); if (inp) inp.value = pick.dataset.v;
    return;
  }
  const el = e.target.closest('[data-act]');
  if (el && H[el.dataset.act]) {
    if (el.tagName === 'A') e.preventDefault();
    H[el.dataset.act](el, e);
    return;
  }
  if (S.ui.notifOpen && !e.target.closest('.notif-panel')) toggleNotif(false);
});
document.addEventListener('submit', (e) => { const f = e.target.closest('form[data-form]'); if (!f || f.dataset.form === 'decide') return; e.preventDefault(); if (f.closest('.auth')) return; submitForm(f); });
document.addEventListener('input', (e) => {
  if (e.target.id === 'taskSearch') { S.ui.filter.q = e.target.value; const g = $('#taskGroups'); if (g) g.innerHTML = taskGroupsHTML(); }
  if (e.target.name === 'due_date') { const q = e.target.form?.querySelector('[data-pick="_q"]'); q?.querySelectorAll('button').forEach((b) => b.classList.toggle('on', b.dataset.v === e.target.value)); }
});
window.addEventListener('hashchange', () => { closeSheet(); render(); window.scrollTo(0, 0); });

/* ------------------------------------------------------------------ auth */
function authErr(e) {
  const m = (e?.message || '').toLowerCase();
  if (m.includes('invalid login')) return 'البريد أو كلمة المرور غير صحيحة.';
  if (m.includes('not confirmed')) return 'لم يُؤكَّد البريد بعد. افتح رسالة التأكيد في بريدك ثم سجّل الدخول.';
  if (m.includes('already registered') || m.includes('already been registered')) return 'لهذا البريد حساب. سجّل الدخول بكلمة المرور.';
  if (m.includes('database error') || m.includes('not_allowed') || m.includes('not allowed')) return 'هذا البريد غير مصرّح له بدخول المكتب.';
  if (m.includes('password') && (m.includes('6') || m.includes('8') || m.includes('weak') || m.includes('short'))) return 'كلمة المرور ضعيفة. استخدم 8 أحرف على الأقل تجمع حروفاً وأرقاماً.';
  if (m.includes('rate') || m.includes('too many') || m.includes('security purposes')) return 'محاولات كثيرة. انتظر دقيقة ثم أعد المحاولة.';
  if (m.includes('same password') || m.includes('different from the old')) return 'اختر كلمة مرور مختلفة عن السابقة.';
  return 'تعذّر الاتصال. تحقق من الإنترنت وأعد المحاولة.';
}
function renderAuth(mode = 'login', msg = '') {
  const titles = { login: ['أهلاً بعودتك', 'سجّل الدخول إلى مكتبك'], signup: ['أول دخول', 'ضع كلمة المرور لحسابك المعتمد'], reset: ['استعادة كلمة المرور', 'نرسل لك رابطاً لتعيين كلمة جديدة'], newpass: ['كلمة مرور جديدة', 'اختر كلمة المرور الجديدة'],
    invite: [`أهلاً${S.inviteInfo?.name ? ' ' + S.inviteInfo.name : ''}`, 'دُعيتِ إلى المكتب التنفيذي. ضعي كلمة مرور لحسابك لتبدئي العمل'] };
  const [t, sub] = titles[mode];
  const pw = (name, ac, label = 'كلمة المرور') => `<div class="field"><label for="${name}">${label}</label><div class="pw-wrap"><input class="input" id="${name}" name="${name}" type="password" required minlength="8" autocomplete="${ac}" style="direction:ltr;text-align:right"><button type="button" data-pw aria-label="إظهار كلمة المرور">${ic('eye')}</button></div></div>`;
  const email = `<div class="field"><label for="em">البريد الإلكتروني</label><input class="input" id="em" name="email" type="email" required autocomplete="email" style="direction:ltr;text-align:right" ${mode === 'invite' ? `value="${esc(S.inviteInfo?.email || '')}" readonly` : ''}></div>`;
  const body = {
    login: `${email}${pw('password', 'current-password')}<button class="btn btn-gold btn-block" type="submit">دخول</button>
      <div class="auth-alt"><button type="button" data-mode="signup">أول دخول؟ أنشئ كلمة المرور</button><button type="button" data-mode="reset">نسيت كلمة المرور</button></div>`,
    signup: `${email}${pw('password', 'new-password')}${pw('password2', 'new-password', 'أعد كتابة كلمة المرور')}<button class="btn btn-gold btn-block" type="submit">إنشاء كلمة المرور والدخول</button>
      <div class="auth-alt"><button type="button" data-mode="login">لدي كلمة مرور، أريد الدخول</button></div>`,
    reset: `${email}<button class="btn btn-gold btn-block" type="submit">أرسل رابط الاستعادة</button><div class="auth-alt"><button type="button" data-mode="login">العودة لتسجيل الدخول</button></div>`,
    newpass: `${pw('password', 'new-password')}${pw('password2', 'new-password', 'أعد كتابة كلمة المرور')}<button class="btn btn-gold btn-block" type="submit">حفظ كلمة المرور</button>`,
    invite: `${email}${pw('password', 'new-password', 'كلمة المرور (8 أحرف أو أكثر)')}${pw('password2', 'new-password', 'أعيدي كتابة كلمة المرور')}<button class="btn btn-gold btn-block" type="submit">إنشاء الحساب والدخول</button>
      <div class="auth-alt"><button type="button" data-mode="login">لدي حساب، أريد الدخول</button></div>`,
  }[mode];
  $('#app').innerHTML = `<div class="auth"><div class="auth-card">
    <div class="auth-mark">${brandMark('')}</div>
    <h1>${t}</h1><p class="sub">${sub}</p>
    <form class="auth-box form" data-auth="${mode}" novalidate>${body}<p class="err" data-err>${esc(msg)}</p></form>
    <p class="auth-foot">ceo.masterglobaltrade.com</p></div></div>`;
  const form = $('form[data-auth]');
  form.addEventListener('click', (e) => {
    const m = e.target.closest('[data-mode]'); if (m) return renderAuth(m.dataset.mode);
    const p = e.target.closest('[data-pw]'); if (p) { const i = p.previousElementSibling; i.type = i.type === 'password' ? 'text' : 'password'; p.innerHTML = ic(i.type === 'password' ? 'eye' : 'eyeOff'); }
  });
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const v = formData(form); const err = form.querySelector('[data-err]'); const btn = form.querySelector('[type=submit]');
    err.textContent = '';
    if (v.email !== undefined && !/^\S+@\S+\.\S+$/.test(v.email)) { err.textContent = 'اكتب بريداً إلكترونياً صحيحاً.'; return; }
    if (v.password !== undefined && v.password.length < 8) { err.textContent = 'كلمة المرور 8 أحرف على الأقل.'; return; }
    if (v.password2 !== undefined && v.password !== v.password2) { err.textContent = 'كلمتا المرور غير متطابقتين.'; return; }
    btn.disabled = true;
    try {
      if (mode === 'login') {
        const { data, error } = await sb.auth.signInWithPassword({ email: v.email, password: v.password }); if (error) throw error;
        await enter(data.session);
      } else if (mode === 'signup' || mode === 'invite') {
        const { data: ok, error: e1 } = await sb.rpc('email_allowed', { p_email: v.email }); if (e1) throw e1;
        if (!ok) { err.textContent = 'هذا البريد غير مصرّح له بدخول المكتب.'; return; }
        const { data, error } = await sb.auth.signUp({ email: v.email, password: v.password, options: { emailRedirectTo: location.origin + location.pathname } }); if (error) throw error;
        if (data.session) await enter(data.session);
        else renderAuth('login', 'أرسلنا رابط تأكيد إلى بريدك. افتحه ثم سجّل الدخول.');
      } else if (mode === 'reset') {
        const { error } = await sb.auth.resetPasswordForEmail(v.email, { redirectTo: location.origin + location.pathname }); if (error) throw error;
        renderAuth('login', 'إن كان البريد معتمداً فستصلك رسالة خلال دقائق.');
      } else if (mode === 'newpass') {
        const { error } = await sb.auth.updateUser({ password: v.password }); if (error) throw error;
        S.recovery = false; const { data } = await sb.auth.getSession(); toast('حُفظت كلمة المرور الجديدة.', { icon: 'check' }); await enter(data.session);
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
  catch (e) { console.error(e); return renderAuth('login', 'تعذّر تحميل بيانات المكتب. أعد المحاولة.'); }
  if (!S.profile) { await sb.auth.signOut(); return renderAuth('login', 'هذا الحساب غير مصرّح له بدخول المكتب.'); }
  if (params.has('invite')) history.replaceState(null, '', location.pathname + location.hash);
  subscribe();
  start();
}
function start() {
  render();
  const key = 'review:' + todayKey();
  if (isCEO() && reviewList().length && !sessionStorage.getItem(key) && !localStorage.getItem(key)) {
    try { localStorage.setItem(key, '1'); } catch (e) { /* ignore */ }
    setTimeout(startReview, 900);
  }
  // re-render at day change & to refresh relative times
  setInterval(() => { if (!sheetEl) render(); }, 5 * 60 * 1000);
}

async function boot() {
  drawBackdrop();
  if (DEMO) { await loadData(); start(); return; }
  renderLoading();
  if (!window.supabase) { await new Promise((r) => window.addEventListener('load', r, { once: true })); }
  sb = window.supabase.createClient(CONFIG.url, CONFIG.key, { auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true, flowType: 'implicit' } });
  api = sbApi();
  sb.auth.onAuthStateChange((ev) => {
    if (ev === 'PASSWORD_RECOVERY') { S.recovery = true; renderAuth('newpass'); }
  });
  const { data: { session } } = await sb.auth.getSession();
  if (S.recovery) return;
  if (session) return enter(session);
  const code = params.get('invite');
  if (code) {
    const { data } = await sb.rpc('invite_info', { p_code: code });
    if (data && data.email) { S.inviteInfo = data; return renderAuth('invite'); }
    return renderAuth('login', 'رابط الدعوة غير صالح أو سبق استخدامه. سجّلي الدخول بكلمة المرور.');
  }
  renderAuth('login');
}
boot();

if ('serviceWorker' in navigator && !DEMO && location.protocol === 'https:') navigator.serviceWorker.register('sw.js').catch(() => {});
