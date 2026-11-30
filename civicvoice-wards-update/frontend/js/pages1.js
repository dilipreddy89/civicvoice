// pages1.js: setup screen, landing, login, dashboard, my reports, detail modal
(function () {
  'use strict';
  var P = window.P = window.P || {};

  function skyline() {
    var h = [60, 90, 70, 120, 80, 150, 100, 70, 130, 90, 60, 110, 140, 80, 100, 170, 90, 70, 120, 100, 80, 130, 60, 90, 110, 75, 140, 95];
    var x = 0, s = '';
    h.forEach(function (v, i) { var w = 38 + (i % 3) * 10; s += '<rect x="' + x + '" y="' + (200 - v) + '" width="' + w + '" height="' + v + '" rx="2"/>'; x += w + 6; });
    return '<svg class="sky" viewBox="0 0 ' + x + ' 200" preserveAspectRatio="xMidYMax slice"><g fill="rgba(255,255,255,.10)">' + s + '</g></svg>';
  }

  /* ---------- setup (keys missing) ---------- */
  P.setup = function () {
    var libs = !(window.supabase && window.supabase.createClient);
    return '<div class="setup"><h2>' + (libs ? 'Libraries did not load' : 'One quick step: add your Supabase key') + '</h2>' +
      (libs ? '<p>The Supabase library could not be downloaded. Check your internet connection and refresh.</p>' :
        '<p>Open <code>frontend/js/config.js</code> in VS Code, paste your Supabase <b>publishable</b> (or anon) key in <code>SUPABASE_KEY</code>, save, and refresh this page.</p>') +
      '</div>';
  };

  /* ---------- landing ---------- */
  P.landing = function () {
    var pillars = [['eye', 'p1', 'p1d'], ['shield', 'p2', 'p2d'], ['users', 'p3', 'p3d'], ['chart', 'p4', 'p4d']];
    var steps = [['1', 'step1', 'step1d'], ['2', 'step2', 'step2d'], ['3', 'step3', 'step3d']];
    return '<div class="land">' +
      '<header class="pubnav"><div class="brand dark"><span class="logo">CV</span><div><b>CivicVoice Bengaluru</b><small>' + esc(t('tagline')) + '</small></div></div>' +
      '<nav class="pnl"><a href="#/">' + esc(t('home')) + '</a><a href="#/app">' + esc(t('dashboard')) + '</a><a href="#/app/map">' + esc(t('liveMap')) + '</a><a href="#/app/ideas">' + esc(t('ideas')) + '</a></nav>' +
      '<div class="spacer"></div>' + langToggle() +
      '<a class="btn ghost" href="' + (S.user ? '#/app/my' : '#/login') + '">' + esc(t('myReports')) + '</a>' +
      '<a class="btn" href="' + (S.user ? '#/app' : '#/login') + '">' + esc(S.user ? t('dashboard') : t('login')) + '</a></header>' +
      '<section class="hero">' + skyline() + '<div class="hin"><span class="chipw">' + esc(t('heroChip')) + '</span>' +
      '<h1>' + esc(t('heroTitle')) + '</h1><p>' + esc(t('heroSub')) + '</p>' +
      '<div class="hbtns"><a class="btn teal lg" href="' + (S.user ? '#' : '#/login') + '" ' + (S.user ? 'data-act="report"' : '') + '>' + ic('arrow', 18) + ' ' + esc(t('getStarted')) + '</a>' +
      '<a class="btn glass lg" href="' + (S.user ? '#/app/map' : '#/login') + '">' + esc(t('viewMap')) + '</a></div></div></section>' +
      '<section class="floaters">' +
      '<div class="card fl">' + ic('file', 26) + '<b id="lsTotal">…</b><span>' + esc(t('reportsSubmitted')) + '</span></div>' +
      '<div class="card fl">' + ic('check', 26) + '<b id="lsSolved">…</b><span>' + esc(t('issuesSolved')) + '</span></div>' +
      '<div class="card fl">' + ic('clock', 26) + '<b id="lsOpen">…</b><span>' + esc(t('openNow')) + '</span></div>' +
      '<div class="card fl">' + ic('trend', 26) + '<b id="lsRes">…</b><span>' + esc(t('avgRes')) + '</span></div></section>' +
      '<section class="sec"><h2>' + esc(t('pillarsTitle')) + '</h2><p class="muted c">' + esc(t('pillarsSub')) + '</p><div class="g4">' +
      pillars.map(function (p) { return '<div class="card pil"><span class="pic">' + ic(p[0] === 'eye' ? 'search' : p[0], 22) + '</span><h3>' + esc(t(p[1])) + '</h3><p class="muted">' + esc(t(p[2])) + '</p></div>'; }).join('') + '</div></section>' +
      '<section class="sec alt"><h2>' + esc(t('howTitle')) + '</h2><div class="g3">' +
      steps.map(function (s) { return '<div class="card step"><span class="num">' + s[0] + '</span><h3>' + esc(t(s[1])) + '</h3><p class="muted">' + esc(t(s[2])) + '</p></div>'; }).join('') + '</div></section>' +
      '<footer class="pfoot">© CivicVoice Bengaluru · ' + esc(t('footer')) + '</footer></div>';
  };
  P.landingInit = function () {
    API.loadData().then(function () {
      var st = API.stats(S.rows);
      if ($('lsTotal')) { $('lsTotal').textContent = st.total; $('lsSolved').textContent = st.Solved; $('lsOpen').textContent = st.total - st.Solved; $('lsRes').textContent = st.avgRes == null ? '—' : st.avgRes + ' ' + t('days'); }
    }).catch(function () {
      ['lsTotal', 'lsSolved', 'lsOpen', 'lsRes'].forEach(function (i) { if ($(i)) $(i).textContent = '—'; });
    });
  };

  /* ---------- login / signup ---------- */
  P.login = function (mode, note) {
    var signup = mode === 'signup';
    return '<div class="authpage"><aside class="authl"><div class="brand"><span class="logo">CV</span><b>CivicVoice</b></div>' +
      '<h2>' + esc(t('heroTitle')) + '</h2><p>' + esc(t('heroSub')) + '</p><ul><li>' + ic('check', 16) + ' ' + esc(t('af1')) + '</li><li>' + ic('check', 16) + ' ' + esc(t('af2')) + '</li><li>' + ic('check', 16) + ' ' + esc(t('af3')) + '</li></ul></aside>' +
      '<section class="authr"><div class="authtop"><a href="#/" class="muted">← ' + esc(t('home')) + '</a>' + langToggle() + '</div>' +
      '<form id="af" class="card authcard"><h2>' + esc(signup ? t('createAccount') : t('welcomeBack')) + '</h2>' +
      (note ? '<div class="ok">' + esc(note) + '</div>' : '') + '<div id="aerr" class="err" hidden></div>' +
      (signup ? '<div class="fld"><label>' + esc(t('fullName')) + '</label><input name="name" required maxlength="60"></div>' : '') +
      (signup && S.wards.length ? '<div class="fld"><label>' + esc(t('wardLabel')) + ' *</label><select name="ward_no" required><option value="">' + esc(t('selectWard')) + '</option>' + wardOptions() + '</select></div>' : '') +
      '<div class="fld"><label>' + esc(t('email')) + '</label><input type="email" name="email" required autocomplete="email"></div>' +
      '<div class="fld"><label>' + esc(t('password')) + '</label><input type="password" name="password" required minlength="6" autocomplete="' + (signup ? 'new-password' : 'current-password') + '"></div>' +
      '<button class="btn block" id="abtn">' + esc(signup ? t('signup') : t('login')) + '</button>' +
      '<p class="muted c sw">' + esc(signup ? t('haveAcc') : t('noAcc')) + ' <a href="#" data-act="authmode" data-v="' + (signup ? 'login' : 'signup') + '">' + esc(signup ? t('login') : t('signup')) + '</a></p></form></section></div>';
  };
  P.loginInit = function (mode) {
    var f = $('af'); if (!f) return;
    f.addEventListener('submit', async function (e) {
      e.preventDefault();
      var err = $('aerr'), btn = $('abtn'), fd = new FormData(f);
      err.hidden = true; btn.disabled = true; var label = btn.textContent; btn.textContent = '…';
      try {
        var email = String(fd.get('email')).trim(), pw = String(fd.get('password'));
        if (mode === 'signup') {
          var r = await API.signUp(email, pw, String(fd.get('name')).trim(), fd.get('ward_no') ? Number(fd.get('ward_no')) : null);
          if (r.error) throw r.error;
          if (r.data && r.data.session) { location.hash = '#/app'; return; }
          document.getElementById('root').innerHTML = P.login('login', t('checkEmail'));
          P.loginInit('login');
        } else {
          var r2 = await API.signIn(email, pw);
          if (r2.error) throw r2.error;
          location.hash = '#/app';
        }
      } catch (ex) {
        var m = (ex && ex.message) || String(ex);
        if (/invalid login/i.test(m)) m = t('wrongLogin');
        else if (/not confirmed/i.test(m)) m = t('notConfirmed');
        else if (/already registered/i.test(m)) m = t('alreadyReg');
        err.textContent = m; err.hidden = false; btn.disabled = false; btn.textContent = label;
      }
    });
  };

  /* ---------- dashboard ---------- */
  function statBlock(icon, color, key, wk, goodUp) {
    var d = wk.delta, good = goodUp ? d >= 0 : d <= 0;
    return '<div class="sb"><div class="sbi ' + color + '">' + ic(icon, 26) + '</div><h4>' + esc(t(key)) + '</h4><small>' + esc(t('last7')) + '</small>' +
      '<div class="sbn"><b>' + wk.cur + '</b><span class="chg ' + (good ? 'up' : 'down') + '">' + pctText(d) + '</span></div><i class="ul ' + color + '"></i></div>';
  }
  function greeting() {
    var h = new Date().getHours();
    return t(h < 12 ? 'goodMorning' : (h < 17 ? 'goodAfternoon' : 'goodEvening'));
  }

  P.wardBanner = function () {
    if (!S.wards.length) return '';
    var w = API.myWard();
    if (!w) {
      return '<section class="wardb card nowd"><div class="wtxt"><h2>' + esc(t('chooseWard')) + '</h2><p>' + esc(t('wardPickSub')) + '</p></div>' +
        '<button class="btn" data-act="pickward">' + esc(t('selectWard')) + '</button></section>';
    }
    var mla = w.mla_name
      ? '<div class="mlab">' + mlaAvatar(w, 'lg') + '<div><small>' + esc(t('yourMla')) + '</small><b>' + esc(w.mla_name) + '</b>' +
        '<span>' + esc([w.mla_party, w.constituency && w.constituency !== 'Sample' ? w.constituency : ''].filter(Boolean).join(' · ')) + '</span></div></div>'
      : '<div class="mlab">' + mlaAvatar(null, 'lg') + '<div><small>' + esc(t('yourMla')) + '</small><span>' + esc(t('noMla')) + '</span></div></div>';
    return '<section class="wardb card"><div class="wtxt"><small>' + esc(t('welcomeWard')) + ' ' + esc(w.ward_no) + '</small><h2>' + esc(w.ward_name) + '</h2>' +
      '<button class="lnkbtn" data-act="pickward">' + esc(t('changeWard')) + '</button></div>' + mla + '</section>';
  };

  P.dashboard = function () {
    var rows = S.rows, st = API.stats(rows), wk = API.weekStats(rows), g = API.gamify();
    var name = (S.profile && S.profile.full_name) || 'Friend';
    var cats = countBy(rows, 'category').slice(0, 5), total = rows.length || 1;
    var colors = ['#0b3d9e', '#f59e0b', '#16a34a', '#19b4ea', '#7c3aed'];
    var recent = rows.slice(0, 5).map(function (r) {
      return '<tr data-act="detail" data-id="' + esc(r.id) + '" class="clk"><td>' + esc(fmtDate(r.created_at)) + '</td><td>' + esc(r.title) + '</td><td>' + esc(catLabel(r.category)) + '</td><td>' + statusPill(r.status) + '</td></tr>';
    }).join('');
    return P.wardBanner() +
      '<section class="hello card"><div><small>' + esc(greeting()) + ',</small><h2>' + esc(name) + '</h2><span class="hero-tag">' + ic('award', 16) + ' ' + esc(t('heroTag')) + '</span></div>' +
      '<div class="hstats"><div><b>' + g.reports + '</b><span>' + esc(t('issuesReported')) + '</span></div><div><b>' + g.streak + '</b><span>' + esc(t('dayStreak')) + '</span></div><div><b>' + g.earned + '</b><span>' + esc(t('badges')) + '</span></div></div>' +
      '<div class="coin">' + ic('star', 18) + ' <b>' + g.points + '</b> ' + esc(t('points')) + '</div></section>' +
      '<div class="qa"><button class="qcard q1" data-act="report"><span>' + ic('alert', 34) + '</span><h3>' + esc(t('reportIssue')) + '</h3><p>' + esc(t('qaReport')) + '</p><em>' + esc(t('earnPoints')) + '</em></button>' +
      '<a class="qcard q2" href="#/app/map"><span>' + ic('pin', 34) + '</span><h3>' + esc(t('liveMap')) + '</h3><p>' + esc(t('qaMap')) + '</p><em>● ' + esc(t('live')) + '</em></a></div>' +
      '<section class="card statsband">' + statBlock('clock', 'green', 'pending', wk['Pending'], false) + statBlock('refresh', 'cyan', 'inProgress', wk['In Progress'], true) + statBlock('check', 'yellow', 'solved', wk['Solved'], true) +
      '<div class="vdiv"></div><div class="svc"><div class="donut"><canvas id="svcChart"></canvas><div class="donutc"><small>' + esc(t('serviceLevel')) + '</small><b>' + st.level + '%</b><span>' + esc(t('target')) + ' 75%</span></div></div></div>' +
      '<div class="fb"><span class="smile">' + ic('smile', 38) + '</span><h4>' + esc(t('feedbackRating')) + '</h4><small>' + esc(t('allTime')) + '</small><div class="fbn"><b>' + (st.rating == null ? '—' : st.rating) + '</b><span>' + esc(t('of5')) + '</span></div></div></section>' +
      '<section class="card"><div class="ch"><h3>' + esc(t('totalComplaints')) + '</h3><select id="range"><option value="7">7 ' + esc(t('days')) + '</option><option value="14" selected>14 ' + esc(t('days')) + '</option><option value="30">30 ' + esc(t('days')) + '</option></select></div><div class="chartbox"><canvas id="trend"></canvas></div></section>' +
      '<div class="g2b"><section class="card"><div class="ch"><h3>' + esc(t('recent')) + '</h3><a href="#/app/map" class="lnk">' + esc(t('viewAll')) + '</a></div>' +
      (rows.length ? '<div class="tw"><table><thead><tr><th>' + esc(t('date')) + '</th><th>' + esc(t('title')) + '</th><th>' + esc(t('category')) + '</th><th>' + esc(t('status')) + '</th></tr></thead><tbody>' + recent + '</tbody></table></div>' : '<p class="muted">' + esc(t('noData')) + '</p>') + '</section>' +
      '<section class="card"><div class="ch"><h3>' + esc(t('byCategory')) + '</h3></div>' +
      (cats.length ? cats.map(function (c, i) { var p = Math.round((c.value / total) * 100); return '<div class="cb"><span>' + esc(catLabel(c.name)) + '</span><div class="cbar"><i style="width:' + p + '%;background:' + colors[i % 5] + '"></i></div><em>' + p + '%</em></div>'; }).join('') : '<p class="muted">' + esc(t('noData')) + '</p>') + '</section></div>';
  };
  P.dashboardInit = function () {
    Chart.defaults.font.family = 'Inter, "Noto Sans Kannada", sans-serif';
    var st = API.stats(S.rows);
    CH.push(new Chart($('svcChart'), { type: 'doughnut', data: { datasets: [{ data: [st.level, Math.max(0, 100 - st.level)], backgroundColor: ['#16a34a', '#e8ecf3'], borderWidth: 0 }] }, options: { cutout: '82%', responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false }, tooltip: { enabled: false } } } }));
    var tr = null;
    function draw(days) {
      if (tr) { tr.destroy(); CH = CH.filter(function (c) { return c !== tr; }); }
      var T = API.trend(S.rows, days);
      function ds(label, key, color) { return { label: label, data: T[key], borderColor: color, backgroundColor: color, tension: 0.35, borderWidth: 2.5, pointRadius: 2.5, pointHoverRadius: 6 }; }
      tr = new Chart($('trend'), { type: 'line', data: { labels: T.labels, datasets: [ds(t('pending'), 'Pending', '#0b3d9e'), ds(t('inProgress'), 'In Progress', '#19b4ea'), ds(t('solved'), 'Solved', '#16a34a')] }, options: { responsive: true, maintainAspectRatio: false, interaction: { mode: 'index', intersect: false }, plugins: { legend: { position: 'bottom' } }, scales: { y: { beginAtZero: true, ticks: { precision: 0 } }, x: { grid: { display: false } } } } });
      CH.push(tr);
    }
    draw(14);
    $('range').addEventListener('change', function () { draw(parseInt(this.value, 10)); });
  };

  /* ---------- my reports ---------- */
  var PROGRESS = { 'Pending': 10, 'In Progress': 55, 'Solved': 100 };
  P.my = function () {
    var mine = API.mine(), ms = API.monthStats(mine), st = API.stats(mine);
    function card(icon, label, val, cur, prev) {
      var d = pct(cur, prev);
      return '<div class="card rs"><div class="rsh"><span class="sq">' + ic(icon, 20) + '</span>' + (prev || cur ? '<em class="' + (d >= 0 ? 'up' : 'down') + '">' + (d >= 0 ? '↑ ' : '↓ ') + Math.abs(d) + '%</em>' : '') + '</div><small>' + esc(label) + '</small><b>' + val + '</b></div>';
    }
    function pct(c, p) { return p ? Math.round(((c - p) / p) * 100) : (c ? 100 : 0); }
    function cnt(list, s) { return list.filter(function (r) { return !s || r.status === s; }).length; }
    var cards = mine.map(function (r) {
      var where = r.ward || (r.lat != null ? Number(r.lat).toFixed(4) + ', ' + Number(r.lng).toFixed(4) : '—');
      return '<article class="card rc"><div class="rct"><h3>' + esc(r.title) + '</h3>' + statusPill(r.status) + '</div>' +
        '<p class="muted desc">' + esc(r.description) + '</p><div class="where">' + ic('pin', 14) + ' ' + esc(where) + '</div>' +
        '<div class="prow"><span>' + esc(t('progress')) + '</span><b>' + PROGRESS[r.status] + '%</b></div><div class="bar"><i class="' + (r.status === 'Solved' ? 'g' : '') + '" style="width:' + PROGRESS[r.status] + '%"></i></div>' +
        '<div class="rcf"><small class="muted">' + esc(ago(r.created_at)) + '</small><a href="#" class="lnk" data-act="detail" data-id="' + esc(r.id) + '">' + esc(t('viewDetails')) + '</a></div></article>';
    }).join('');
    var th = ms.thisM.length, lm = ms.lastM.length;
    function bar(label, n, max, g) { return '<div class="sr"><div class="prow"><span>' + esc(label) + '</span><b>' + n + '</b></div><div class="bar"><i class="' + (g ? 'g' : '') + '" style="width:' + Math.min(100, max ? (n / max) * 100 : 0) + '%"></i></div></div>'; }
    var mx = Math.max(th, lm, 1);
    return '<div class="ph"><div><h2>' + esc(t('myReports')) + '</h2><p class="muted">' + esc(t('manageTrack')) + '</p></div><button class="btn teal" data-act="report">' + ic('plus', 16) + ' ' + esc(t('newReport')) + '</button></div>' +
      '<div class="g4">' + card('file', t('totalReports'), mine.length, th, lm) + card('refresh', t('inProgress'), st['In Progress'], cnt(ms.thisM, 'In Progress'), cnt(ms.lastM, 'In Progress')) +
      card('clock', t('pending'), st['Pending'], cnt(ms.thisM, 'Pending'), cnt(ms.lastM, 'Pending')) + card('check', t('completed'), st['Solved'], cnt(ms.thisM, 'Solved'), cnt(ms.lastM, 'Solved')) + '</div>' +
      '<div class="g2c"><section class="card"><h3>' + esc(t('yourReports')) + '</h3><p class="muted">' + esc(t('allYouReported')) + '</p>' +
      (mine.length ? '<div class="rgrid">' + cards + '</div>' : '<div class="empty">' + ic('file', 40) + '<p>' + esc(t('noReports')) + '</p><button class="btn teal" data-act="report">' + esc(t('reportIssue')) + '</button></div>') + '</section>' +
      '<aside class="card"><h3>' + esc(t('reportStats')) + '</h3><p class="muted">' + esc(t('activity')) + '</p>' + bar(t('thisMonth') + ' · ' + th + ' ' + t('reports'), th, mx) + bar(t('lastMonth') + ' · ' + lm + ' ' + t('reports'), lm, mx) +
      bar(t('avgResTime') + ' · ' + (st.avgRes == null ? '—' : st.avgRes + ' ' + t('days')), st.avgRes || 0, Math.max(st.avgRes || 0, 7), true) + '</aside></div>';
  };

  /* ---------- detail modal ---------- */
  window.openDetail = function (id) {
    var r = S.rows.filter(function (x) { return x.id === id; })[0];
    if (!r) return;
    var mineR = S.user && r.user_id === S.user.id;
    var steps = ['Pending', 'In Progress', 'Solved'], idx = steps.indexOf(r.status);
    var tl = steps.map(function (s, i) { return '<div class="tl ' + (i <= idx ? 'on' : '') + '"><i></i><span>' + esc(t({ 'Pending': 'reported', 'In Progress': 'inProgress', 'Solved': 'solved' }[s])) + '</span></div>'; }).join('<b class="tlc"></b>');
    var imgs = (r.images || []).map(function (u) { return '<a href="' + esc(u) + '" target="_blank" rel="noopener"><img src="' + esc(u) + '" alt=""></a>'; }).join('');
    var stars = '';
    if (mineR && r.status === 'Solved') {
      var i2; stars = '<div class="rate"><span>' + esc(t(r.rating ? 'yourRating' : 'rateThis')) + '</span><div>';
      for (i2 = 1; i2 <= 5; i2++) stars += '<button class="star ' + (r.rating >= i2 ? 'on' : '') + '" ' + (r.rating ? 'disabled' : 'data-act="rate" data-id="' + esc(r.id) + '" data-v="' + i2 + '"') + '>' + ic('star', 24) + '</button>';
      stars += '</div></div>';
    }
    openModal('<div class="mh"><h2>' + esc(r.title) + '</h2><button class="x" data-act="close">' + ic('x', 20) + '</button></div><div class="mb">' +
      '<div class="meta">' + statusPill(r.status) + ' ' + prioPill(r.priority) + ' <span class="pp">' + esc(catLabel(r.category)) + '</span> <small class="muted">' + esc(fmtDate(r.created_at)) + '</small></div>' +
      '<div class="tlw">' + tl + '</div><p class="dtext">' + esc(r.description) + '</p>' + (imgs ? '<div class="thumbs big">' + imgs + '</div>' : '') +
      (r.officer_note ? '<div class="note"><b>' + esc(t('officerNote')) + ':</b> ' + esc(r.officer_note) + '</div>' : '') +
      '<div class="where">' + ic('pin', 14) + ' ' + esc(r.ward || '') + (r.lat != null ? ' (' + Number(r.lat).toFixed(4) + ', ' + Number(r.lng).toFixed(4) + ')' : '') + '</div>' + stars + '</div>');
  };
})();
