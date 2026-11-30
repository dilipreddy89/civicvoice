// core.js: state, Supabase access, helpers, icons, AI classifier
(function () {
  'use strict';
  var C = window.CONFIG || {};
  var configured = !!(C.SUPABASE_URL && C.SUPABASE_KEY && !/PASTE/i.test(C.SUPABASE_URL + C.SUPABASE_KEY) &&
    window.supabase && window.supabase.createClient);
  var sb = configured ? window.supabase.createClient(C.SUPABASE_URL, C.SUPABASE_KEY) : null;

  var S = { sb: sb, configured: configured, user: null, profile: null, role: null, rows: [], voteCount: {}, myVotes: {}, search: '', loaded: false, wards: [], wardsLoaded: false };
  window.S = S;

  /* ---------- icons ---------- */
  var ICONS = {
    grid: '<rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/>',
    file: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/>',
    pin: '<path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>',
    map: '<polygon points="1 6 1 22 8 18 16 22 23 18 23 2 16 6 8 2 1 6"/><line x1="8" y1="2" x2="8" y2="18"/><line x1="16" y1="6" x2="16" y2="22"/>',
    bulb: '<path d="M9 18h6M10 22h4M12 2a7 7 0 0 0-4 12.7c.6.5 1 1.2 1 2V17h6v-.3c0-.8.4-1.5 1-2A7 7 0 0 0 12 2z"/>',
    gift: '<polyline points="20 12 20 22 4 22 4 12"/><rect x="2" y="7" width="20" height="5"/><line x1="12" y1="22" x2="12" y2="7"/><path d="M12 7H7.5a2.5 2.5 0 0 1 0-5C11 2 12 7 12 7z"/><path d="M12 7h4.5a2.5 2.5 0 0 0 0-5C13 2 12 7 12 7z"/>',
    shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>',
    logout: '<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/>',
    bell: '<path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/>',
    search: '<circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>',
    plus: '<line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>',
    check: '<path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/>',
    clock: '<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>',
    refresh: '<polyline points="23 4 23 10 17 10"/><path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"/>',
    alert: '<path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/>',
    users: '<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
    chart: '<line x1="12" y1="20" x2="12" y2="10"/><line x1="18" y1="20" x2="18" y2="4"/><line x1="6" y1="20" x2="6" y2="16"/>',
    camera: '<path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/>',
    thumb: '<path d="M14 9V5a3 3 0 0 0-3-3l-4 9v11h11.28a2 2 0 0 0 2-1.7l1.38-9a2 2 0 0 0-2-2.3zM7 22H4a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2h3"/>',
    menu: '<line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="18" x2="21" y2="18"/>',
    x: '<line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>',
    star: '<polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>',
    flame: '<path d="M12 2s5 4 5 9a5 5 0 0 1-10 0c0-2 1-3 2-4 0 2 1 3 2 3 0-3 1-5 1-8z"/>',
    award: '<circle cx="12" cy="8" r="7"/><polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"/>',
    trend: '<polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/><polyline points="17 6 23 6 23 12"/>',
    trash: '<polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>',
    download: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/>',
    smile: '<circle cx="12" cy="12" r="10"/><path d="M8 14s1.5 2 4 2 4-2 4-2"/><line x1="9" y1="9" x2="9.01" y2="9"/><line x1="15" y1="9" x2="15.01" y2="9"/>',
    crosshair: '<circle cx="12" cy="12" r="10"/><line x1="22" y1="12" x2="18" y2="12"/><line x1="6" y1="12" x2="2" y2="12"/><line x1="12" y1="6" x2="12" y2="2"/><line x1="12" y1="22" x2="12" y2="18"/>',
    lock: '<rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',
    arrow: '<line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/>'
  };
  window.ic = function (n, s) {
    s = s || 18;
    return '<svg class="ic" viewBox="0 0 24 24" width="' + s + '" height="' + s + '" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' + (ICONS[n] || '') + '</svg>';
  };

  /* ---------- small helpers ---------- */
  window.esc = function (s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; });
  };
  function pad(n) { return n < 10 ? '0' + n : '' + n; }
  function dayKey(d) { return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); }
  window.fmtDate = function (s) {
    if (!s) return '';
    return new Date(s).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });
  };
  window.ago = function (s) {
    var m = Math.floor((Date.now() - new Date(s).getTime()) / 60000);
    if (m < 1) return t('justNow');
    if (m < 60) return m + ' ' + t('minAgo');
    var h = Math.floor(m / 60);
    if (h < 24) return h + ' ' + t('hrAgo');
    return Math.floor(h / 24) + ' ' + t('dayAgo');
  };
  window.initials = function (n) {
    var p = String(n || '?').trim().split(/\s+/);
    return ((p[0] || '?')[0] + (p[1] ? p[1][0] : '')).toUpperCase();
  };
  window.countBy = function (rows, key) {
    var m = {};
    rows.forEach(function (r) { var k = r[key] || 'Other'; m[k] = (m[k] || 0) + 1; });
    return Object.keys(m).map(function (k) { return { name: k, value: m[k] }; }).sort(function (a, b) { return b.value - a.value; });
  };
  var DAY = 86400000;
  function inRange(r, fromDaysAgo, toDaysAgo) {
    var age = (Date.now() - new Date(r.created_at).getTime()) / DAY;
    return age >= toDaysAgo && age < fromDaysAgo;
  }

  /* ---------- derived stats ---------- */
  var API = {};
  window.API = API;

  API.mine = function () { return S.user ? S.rows.filter(function (r) { return r.user_id === S.user.id; }) : []; };

  API.stats = function (rows) {
    var o = { total: rows.length, Pending: 0, 'In Progress': 0, Solved: 0, overdue: 0, today: 0, avgRes: null, rating: null, ratingN: 0 };
    var resSum = 0, resN = 0, rs = 0;
    var todayKey = dayKey(new Date());
    rows.forEach(function (r) {
      if (o[r.status] != null) o[r.status]++;
      if (r.status !== 'Solved' && (Date.now() - new Date(r.created_at).getTime()) / DAY > 3) o.overdue++;
      if (dayKey(new Date(r.created_at)) === todayKey) o.today++;
      if (r.status === 'Solved') {
        var end = r.resolved_at || r.updated_at;
        if (end) { resSum += Math.max(0, (new Date(end) - new Date(r.created_at)) / DAY); resN++; }
      }
      if (r.rating) { rs += r.rating; o.ratingN++; }
    });
    o.avgRes = resN ? Math.round((resSum / resN) * 10) / 10 : null;
    o.rating = o.ratingN ? Math.round((rs / o.ratingN) * 10) / 10 : null;
    o.level = o.total ? Math.round((o.Solved / o.total) * 1000) / 10 : 0;
    return o;
  };

  function pct(cur, prev) {
    if (!prev) return cur ? 100 : 0;
    return Math.round(((cur - prev) / prev) * 100);
  }
  window.pctText = function (v) { return (v > 0 ? '+' : '') + v + '%'; };

  API.weekStats = function (rows) {
    var out = {};
    ['Pending', 'In Progress', 'Solved'].forEach(function (s) {
      var cur = 0, prev = 0;
      rows.forEach(function (r) {
        if (r.status !== s) return;
        if (inRange(r, 7, 0)) cur++; else if (inRange(r, 14, 7)) prev++;
      });
      out[s] = { cur: cur, delta: pct(cur, prev) };
    });
    return out;
  };

  API.monthStats = function (rows) {
    function m(offset) {
      var d = new Date(); d.setMonth(d.getMonth() - offset);
      return rows.filter(function (r) { var c = new Date(r.created_at); return c.getMonth() === d.getMonth() && c.getFullYear() === d.getFullYear(); });
    }
    return { thisM: m(0), lastM: m(1) };
  };

  API.trend = function (rows, days) {
    var labels = [], keys = [], i;
    for (i = days - 1; i >= 0; i--) {
      var d = new Date(); d.setDate(d.getDate() - i);
      keys.push(dayKey(d));
      labels.push(d.toLocaleDateString('en-IN', { day: '2-digit', month: 'short' }));
    }
    var T = { labels: labels, Pending: [], 'In Progress': [], Solved: [] };
    ['Pending', 'In Progress', 'Solved'].forEach(function (s) {
      T[s] = keys.map(function (k) {
        return rows.filter(function (r) { return r.status === s && dayKey(new Date(r.created_at)) === k; }).length;
      });
    });
    return T;
  };

  API.hotspots = function (rows) {
    var cells = {};
    rows.forEach(function (r) {
      if (r.lat == null || r.lng == null) return;
      var k = Math.round(r.lat * 200) + '_' + Math.round(r.lng * 200);
      var c = cells[k] || (cells[k] = { lat: Math.round(r.lat * 200) / 200, lng: Math.round(r.lng * 200) / 200, count: 0, cats: {} });
      c.count++; c.cats[r.category] = (c.cats[r.category] || 0) + 1;
    });
    return Object.keys(cells).map(function (k) { return cells[k]; }).filter(function (c) { return c.count >= 2; }).map(function (c) {
      var top = Object.keys(c.cats).sort(function (a, b) { return c.cats[b] - c.cats[a]; })[0];
      c.category = top; return c;
    }).sort(function (a, b) { return b.count - a.count; });
  };

  /* ---------- gamification (no extra tables needed) ---------- */
  API.gamify = function () {
    var mine = API.mine();
    var solved = mine.filter(function (r) { return r.status === 'Solved'; }).length;
    var ideas = mine.filter(function (r) { return r.kind === 'suggestion'; }).length;
    var votes = Object.keys(S.myVotes).length;
    var points = mine.length * 10 + solved * 20 + votes;
    var days = {};
    mine.forEach(function (r) { days[dayKey(new Date(r.created_at))] = 1; });
    var streak = 0, d = new Date();
    if (!days[dayKey(d)]) d.setDate(d.getDate() - 1);
    while (days[dayKey(d)]) { streak++; d.setDate(d.getDate() - 1); }
    var badges = [
      { id: 'first', icon: 'flame', name: 'badgeFirst', desc: 'badgeFirstD', earned: mine.length >= 1 },
      { id: 'watch', icon: 'shield', name: 'badgeWatch', desc: 'badgeWatchD', earned: mine.length >= 5 },
      { id: 'hero', icon: 'award', name: 'badgeHero', desc: 'badgeHeroD', earned: mine.length >= 10 },
      { id: 'solver', icon: 'check', name: 'badgeSolver', desc: 'badgeSolverD', earned: solved >= 1 },
      { id: 'idea', icon: 'bulb', name: 'badgeIdea', desc: 'badgeIdeaD', earned: ideas >= 1 },
      { id: 'voter', icon: 'thumb', name: 'badgeVoter', desc: 'badgeVoterD', earned: votes >= 5 }
    ];
    return { points: points, streak: streak, badges: badges, earned: badges.filter(function (b) { return b.earned; }).length, reports: mine.length };
  };

  /* ---------- AI classifier (browser copy of backend/classifier.py) ---------- */
  var KW = {
    'Sanitation': ['garbage', 'trash', 'waste', 'dustbin', 'dump', 'litter', 'smell', 'ಕಸ', 'ಕೊಳಕು'],
    'Water Supply': ['no water', 'water supply', 'bwssb', 'tap', 'pipeline', 'borewell', 'ನೀರು', 'ನಲ್ಲಿ', 'ಕಾವೇರಿ'],
    'Drainage': ['drain', 'sewage', 'sewer', 'overflow', 'manhole', 'flood', 'waterlogging', 'ಚರಂಡಿ'],
    'Health & Hospitals': ['hospital', 'clinic', 'doctor', 'medicine', 'ambulance', 'dengue', 'mosquito', 'fever', 'health', 'nurse', 'ಆಸ್ಪತ್ರೆ', 'ಆರೋಗ್ಯ', 'ವೈದ್ಯ'],
    'Education & Schools': ['school', 'college', 'teacher', 'classroom', 'anganwadi', 'library', 'student', 'education', 'midday meal', 'ಶಾಲೆ', 'ಶಿಕ್ಷಣ', 'ಕಾಲೇಜು'],
    'Government Services': ['certificate', 'ration', 'aadhaar', 'khata', 'property tax', 'bribe', 'corruption', 'ward office', 'bbmp office', 'government office', 'not responding', 'pension', 'ಪ್ರಮಾಣಪತ್ರ', 'ಲಂಚ', 'ಪಡಿತರ', 'ಕಚೇರಿ'],
    'Electricity': ['power cut', 'electric', 'bescom', 'transformer', 'wire', 'voltage', 'ವಿದ್ಯುತ್', 'ಕರೆಂಟ್'],
    'Parks & Public Spaces': ['park', 'playground', 'garden', 'tree', 'lake', 'bench', 'ಉದ್ಯಾನ', 'ಪಾರ್ಕ್', 'ಕೆರೆ'],
    'Public Safety': ['theft', 'unsafe', 'harass', 'crime', 'stray dog', 'fire', 'ಕಳ್ಳತನ']
  };
  var HIGH = ['accident', 'danger', 'fire', 'flood', 'injur', 'urgent', 'emergency', 'open manhole', 'live wire', 'no water', 'overflow', 'collapse', 'ಅಪಾಯ', 'ತುರ್ತು', 'ಅಪಘಾತ'];
  var LOW = ['suggest', 'idea', 'would be nice', 'improve', 'ಸಲಹೆ'];
  function hits(text, words) { var n = 0; words.forEach(function (w) { if (text.indexOf(w) >= 0) n++; }); return n; }
  function localClassify(title, desc) {
    var text = (title + ' ' + desc).toLowerCase(), best = 'Other', bs = 0;
    Object.keys(KW).forEach(function (c) { var s = hits(text, KW[c]); if (s > bs) { best = c; bs = s; } });
    var hi = hits(text, HIGH), lo = hits(text, LOW);
    return {
      category: best, priority: hi ? 'High' : (lo ? 'Low' : 'Medium'),
      kind: hits(text, ['suggest', 'idea', 'propose', 'ಸಲಹೆ']) ? 'suggestion' : 'complaint'
    };
  }
  API.classify = async function (title, desc) {
    if (C.API_URL) {
      try {
        var ctrl = new AbortController(), timer = setTimeout(function () { ctrl.abort(); }, 4000);
        var r = await fetch(C.API_URL.replace(/\/$/, '') + '/api/classify', {
          method: 'POST', headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ title: title, description: desc }), signal: ctrl.signal
        });
        clearTimeout(timer);
        if (r.ok) return await r.json();
      } catch (e) { /* fall back to browser classifier */ }
    }
    return localClassify(title, desc);
  };

  /* ---------- Supabase actions ---------- */
  API.init = async function () {
    if (!sb) return;
    try {
      var r = await sb.auth.getSession();
      S.user = r.data && r.data.session ? r.data.session.user : null;
    } catch (e) { S.user = null; }
    await API.loadProfile();
    sb.auth.onAuthStateChange(function (ev, session) {
      var u = session ? session.user : null;
      var changed = (u && u.id) !== (S.user && S.user.id);
      S.user = u;
      if (changed) {
        setTimeout(function () {
          API.loadProfile().then(function () { S.loaded = false; if (window.route) window.route(); });
        }, 0);
      }
    });
  };

  API.loadProfile = async function () {
    if (!S.user) { S.profile = null; S.role = null; return; }
    var r = await sb.from('profiles').select('*').eq('id', S.user.id).maybeSingle();
    S.profile = r.data || { id: S.user.id, full_name: String(S.user.email || '').split('@')[0], role: 'citizen' };
    S.role = S.profile.role || 'citizen';
  };

  API.loadData = async function () {
    var c = await sb.from('complaints').select('*').order('created_at', { ascending: false }).limit(2000);
    if (c.error) throw c.error;
    S.rows = c.data || [];
    var v = await sb.from('votes').select('complaint_id,user_id').limit(20000);
    S.voteCount = {}; S.myVotes = {};
    (v.error ? [] : (v.data || [])).forEach(function (x) {
      S.voteCount[x.complaint_id] = (S.voteCount[x.complaint_id] || 0) + 1;
      if (S.user && x.user_id === S.user.id) S.myVotes[x.complaint_id] = true;
    });
    S.loaded = true;
  };

  API.signIn = function (email, password) { return sb.auth.signInWithPassword({ email: email, password: password }); };
  API.signUp = function (email, password, name, wardNo) {
    var meta = { full_name: name };
    if (wardNo) meta.ward_no = wardNo;
    return sb.auth.signUp({ email: email, password: password, options: { data: meta, emailRedirectTo: location.origin + location.pathname } });
  };
  API.signOut = function () { return sb.auth.signOut(); };

  API.createComplaint = async function (row) {
    var r = await sb.from('complaints').insert(row);
    if (r.error) throw r.error;
  };
  API.updateComplaint = async function (id, patch) {
    var r = await sb.from('complaints').update(patch).eq('id', id);
    if (r.error) throw r.error;
  };
  API.deleteComplaint = async function (id) {
    var r = await sb.from('complaints').delete().eq('id', id);
    if (r.error) throw r.error;
  };
  API.rate = async function (id, v) {
    var r = await sb.rpc('rate_complaint', { p_id: id, p_rating: v });
    if (r.error) throw r.error;
  };
  API.loadUsers = async function () {
    var r = await sb.from('profiles').select('*').order('created_at', { ascending: false });
    if (r.error) throw r.error;
    return r.data || [];
  };
  API.setRole = async function (id, role) {
    var r = await sb.from('profiles').update({ role: role }).eq('id', id);
    if (r.error) throw r.error;
  };
  API.toggleVote = async function (id) {
    if (!S.user) throw new Error('login');
    var r;
    if (S.myVotes[id]) {
      r = await sb.from('votes').delete().eq('complaint_id', id).eq('user_id', S.user.id);
      if (r.error) throw r.error;
      delete S.myVotes[id]; S.voteCount[id] = Math.max(0, (S.voteCount[id] || 1) - 1);
    } else {
      r = await sb.from('votes').insert({ complaint_id: id, user_id: S.user.id });
      if (r.error) throw r.error;
      S.myVotes[id] = true; S.voteCount[id] = (S.voteCount[id] || 0) + 1;
    }
  };
  API.uploadImages = async function (files) {
    var urls = [], i, f, path, r;
    for (i = 0; i < Math.min(files.length, 3); i++) {
      f = files[i];
      if (f.size > 5 * 1024 * 1024) continue;
      path = S.user.id + '/' + Date.now() + '-' + i + '-' + f.name.replace(/[^a-zA-Z0-9._-]/g, '_');
      r = await sb.storage.from('complaint-media').upload(path, f, { contentType: f.type, upsert: false });
      if (r.error) throw new Error('Image upload failed: ' + r.error.message);
      urls.push(sb.storage.from('complaint-media').getPublicUrl(path).data.publicUrl);
    }
    return urls;
  };

  /* ---------- wards (ward no, name, constituency, MLA) ---------- */
  API.loadWards = async function () {
    try {
      var r = await sb.from('wards').select('*').order('ward_no', { ascending: true }).limit(1000);
      S.wards = r.error ? [] : (r.data || []);
    } catch (e) { S.wards = []; }
    S.wardsLoaded = true;
    return S.wards;
  };
  API.ward = function (no) {
    if (no == null) return null;
    for (var i = 0; i < S.wards.length; i++) if (Number(S.wards[i].ward_no) === Number(no)) return S.wards[i];
    return null;
  };
  API.myWard = function () { return S.profile ? API.ward(S.profile.ward_no) : null; };
  // which ward does a complaint belong to? (ward_no, else match by ward name)
  API.wardNoOf = function (r) {
    if (r.ward_no != null) return Number(r.ward_no);
    var n = String(r.ward || '').trim().toLowerCase();
    if (!n) return null;
    for (var i = 0; i < S.wards.length; i++) if (String(S.wards[i].ward_name).trim().toLowerCase() === n) return Number(S.wards[i].ward_no);
    return null;
  };
  API.setMyWard = async function (no) {
    var r = await sb.from('profiles').update({ ward_no: no }).eq('id', S.user.id);
    if (r.error) throw r.error;
    S.profile.ward_no = no;
  };
  API.saveWard = async function (no, patch, wholeConstituency) {
    var r = await sb.from('wards').update(patch).eq('ward_no', no);
    if (r.error) throw r.error;
    if (wholeConstituency) {
      var w = API.ward(no), mla = { mla_name: patch.mla_name, mla_party: patch.mla_party, mla_photo: patch.mla_photo };
      if (w && w.constituency) {
        var r2 = await sb.from('wards').update(mla).eq('constituency', w.constituency);
        if (r2.error) throw r2.error;
      }
    }
    await API.loadWards();
  };
  API.importWards = async function (rows, clearSample) {
    if (clearSample) await sb.from('wards').delete().eq('constituency', 'Sample');
    var r = await sb.from('wards').upsert(rows, { onConflict: 'ward_no' });
    if (r.error) throw r.error;
    await API.loadWards();
  };
  API.uploadWardPhoto = async function (file) {
    if (file.size > 3 * 1024 * 1024) throw new Error('Photo must be under 3 MB');
    var path = 'wards/' + Date.now() + '-' + file.name.replace(/[^a-zA-Z0-9._-]/g, '_');
    var r = await sb.storage.from('complaint-media').upload(path, file, { contentType: file.type, upsert: false });
    if (r.error) throw new Error('Photo upload failed: ' + r.error.message);
    return sb.storage.from('complaint-media').getPublicUrl(path).data.publicUrl;
  };
  // tiny CSV reader (handles "quoted, values")
  API.parseCsv = function (text) {
    return String(text || '').split(/\r?\n/).map(function (line) {
      var out = [], cur = '', q = false, i, ch;
      for (i = 0; i < line.length; i++) {
        ch = line[i];
        if (q) { if (ch === '"' && line[i + 1] === '"') { cur += '"'; i++; } else if (ch === '"') q = false; else cur += ch; }
        else if (ch === '"') q = true; else if (ch === ',' || ch === '\t') { out.push(cur.trim()); cur = ''; } else cur += ch;
      }
      out.push(cur.trim());
      return out;
    }).filter(function (c) { return c.join('').length > 0; });
  };
  API.serverAnalytics = async function () {
    if (!C.API_URL) return null;
    try {
      var ctrl = new AbortController(), timer = setTimeout(function () { ctrl.abort(); }, 6000);
      var r = await fetch(C.API_URL.replace(/\/$/, '') + '/api/analytics', { signal: ctrl.signal });
      clearTimeout(timer);
      return r.ok ? await r.json() : null;
    } catch (e) { return null; }
  };
})();
