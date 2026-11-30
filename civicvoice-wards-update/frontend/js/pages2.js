// pages2.js: live map, ideas board, rewards, officer desk, analytics, admin
(function () {
  'use strict';
  var P = window.P = window.P || {};

  function votesBtn(r) {
    return '<button class="vote ' + (S.myVotes[r.id] ? 'on' : '') + '" data-act="vote" data-id="' + esc(r.id) + '">' + ic('thumb', 16) + ' <b>' + (S.voteCount[r.id] || 0) + '</b></button>';
  }
  function catOptions(sel) {
    return '<option value="">' + esc(t('allCategories')) + '</option>' + CATS.map(function (c) { return '<option value="' + esc(c) + '"' + (sel === c ? ' selected' : '') + '>' + esc(catLabel(c)) + '</option>'; }).join('');
  }

  /* ---------- live map ---------- */
  P.map = function () {
    return '<div class="mapwrap"><aside class="mlist"><h2>' + esc(t('communityIssues')) + '</h2>' +
      '<div class="sbox">' + ic('search', 16) + '<input id="mq" placeholder="' + esc(t('search')) + '" value="' + esc(S.search) + '"></div>' +
      '<div class="row2"><select id="mcat">' + catOptions('') + '</select><select id="mst"><option value="">' + esc(t('allStatus')) + '</option><option value="Pending">' + esc(t('pending')) + '</option><option value="In Progress">' + esc(t('inProgress')) + '</option><option value="Solved">' + esc(t('solved')) + '</option></select></div>' +
      '<div class="muted cnt" id="mcnt"></div><div id="mcards" class="mcards"></div></aside>' +
      '<div class="mapside"><div id="bigmap" class="bigmap"></div><div class="legend"><span><i style="background:#f59e0b"></i>' + esc(t('pending')) + '</span><span><i style="background:#7c3aed"></i>' + esc(t('inProgress')) + '</span><span><i style="background:#16a34a"></i>' + esc(t('solved')) + '</span><span><i class="hot"></i>' + esc(t('hotspots')) + '</span></div></div></div>';
  };
  P.mapInit = function () {
    var map = makeMap('bigmap', { zoom: 12 }), layer = L.layerGroup().addTo(map), markers = {};
    function draw() {
      var q = $('mq').value.trim().toLowerCase(), c = $('mcat').value, s = $('mst').value;
      var list = S.rows.filter(function (r) {
        return (!c || r.category === c) && (!s || r.status === s) && (!q || (r.title + ' ' + r.description + ' ' + (r.ward || '')).toLowerCase().indexOf(q) >= 0);
      });
      layer.clearLayers(); markers = {};
      API.hotspots(list).forEach(function (h) {
        L.circle([h.lat, h.lng], { radius: 250 + h.count * 60, color: '#dc2626', weight: 1, fillColor: '#dc2626', fillOpacity: 0.15 }).addTo(layer)
          .bindPopup(h.count + ' ' + t('repeatedReports') + ' · ' + esc(catLabel(h.category)));
      });
      list.forEach(function (r) {
        if (r.lat == null || r.lng == null) return;
        markers[r.id] = L.circleMarker([r.lat, r.lng], { radius: 9, color: '#fff', weight: 2, fillColor: STATUS_COLOR[r.status] || '#64748b', fillOpacity: 0.95 }).addTo(layer)
          .bindPopup('<b>' + esc(r.title) + '</b><br>' + esc(catLabel(r.category)) + ' · ' + esc(t({ 'Pending': 'pending', 'In Progress': 'inProgress', 'Solved': 'solved' }[r.status])));
      });
      $('mcnt').textContent = list.length + ' ' + t('issuesFound');
      $('mcards').innerHTML = list.slice(0, 60).map(function (r) {
        return '<article class="mc" data-act="focus" data-id="' + esc(r.id) + '"><div class="mct"><h4>' + esc(r.title) + '</h4>' + statusPill(r.status) + '</div>' +
          '<small class="muted">' + ic('pin', 12) + ' ' + esc(r.ward || (r.lat != null ? Number(r.lat).toFixed(4) + ', ' + Number(r.lng).toFixed(4) : '—')) + '</small>' +
          '<p class="muted">' + esc(r.description) + '</p><div class="mcf"><span class="pp">' + esc(catLabel(r.category)) + '</span>' + votesBtn(r) + '</div></article>';
      }).join('') || '<p class="muted">' + esc(t('noData')) + '</p>';
    }
    draw();
    ['mq', 'mcat', 'mst'].forEach(function (id) { $(id).addEventListener(id === 'mq' ? 'input' : 'change', draw); });
    window.focusIssue = function (id) {
      var r = S.rows.filter(function (x) { return x.id === id; })[0];
      if (r && r.lat != null && markers[id]) { map.flyTo([r.lat, r.lng], 15); markers[id].openPopup(); }
    };
    window.redrawMap = draw;
    var pts = S.rows.filter(function (r) { return r.lat != null; }).map(function (r) { return [r.lat, r.lng]; });
    if (pts.length > 1) { try { map.fitBounds(pts, { padding: [40, 40], maxZoom: 14 }); } catch (e) { /* keep default view */ } }
  };

  /* ---------- ideas board ---------- */
  P.ideas = function (view) {
    view = view || 'top';
    var cat = P.ideasCat || '';
    var list = S.rows.filter(function (r) { return r.kind === 'suggestion' && (!cat || r.category === cat); });
    list.sort(view === 'top' ? function (a, b) { return (S.voteCount[b.id] || 0) - (S.voteCount[a.id] || 0); } : function (a, b) { return new Date(b.created_at) - new Date(a.created_at); });
    var side = '<a href="#" class="lab ' + (!cat ? 'on' : '') + '" data-act="ideacat" data-v="">' + esc(t('all')) + '</a>' + CATS.map(function (c) {
      return '<a href="#" class="lab ' + (cat === c ? 'on' : '') + '" data-act="ideacat" data-v="' + esc(c) + '">' + esc(catLabel(c)) + '</a>';
    }).join('');
    var cards = list.map(function (r) {
      var img = (r.images && r.images[0]) ? '<img src="' + esc(r.images[0]) + '" alt="">' : '';
      return '<article class="card idea"><h3>' + esc(r.title) + '</h3><div class="tags"><span>' + esc(catLabel(r.category)) + '</span></div>' + img + '<p>' + esc(r.description) + '</p>' +
        '<div class="idf"><small class="muted">' + esc(ago(r.created_at)) + '</small>' + votesBtn(r) + '</div></article>';
    }).join('');
    return '<div class="ideawrap"><aside class="card labs"><h3>' + esc(t('categories')) + '</h3>' + side + '</aside>' +
      '<section><div class="ph"><div class="views">' + esc(t('view')) + ': <a href="#" data-act="ideaview" data-v="top" class="' + (view === 'top' ? 'on' : '') + '">' + esc(t('top')) + '</a><a href="#" data-act="ideaview" data-v="new" class="' + (view === 'new' ? 'on' : '') + '">' + esc(t('newest')) + '</a></div>' +
      '<button class="btn teal" data-act="report">' + ic('bulb', 16) + ' ' + esc(t('shareIdea')) + '</button></div>' +
      (list.length ? '<div class="igrid">' + cards + '</div>' : '<div class="card empty">' + ic('bulb', 40) + '<p>' + esc(t('noIdeas')) + '</p></div>') + '</section></div>';
  };

  /* ---------- rewards ---------- */
  P.rewards = function () {
    var g = API.gamify();
    var tiers = [[0, 'Citizen'], [50, 'Active Citizen'], [150, 'Community Hero'], [400, 'City Champion']];
    var cur = 0, i; for (i = 0; i < tiers.length; i++) if (g.points >= tiers[i][0]) cur = i;
    var next = tiers[cur + 1], pctv = next ? Math.min(100, ((g.points - tiers[cur][0]) / (next[0] - tiers[cur][0])) * 100) : 100;
    var rew = [[100, 'rw1'], [250, 'rw2'], [500, 'rw3']];
    return '<section class="card hello"><div><small>' + esc(t('yourLevel')) + '</small><h2>' + esc(tiers[cur][1]) + '</h2>' +
      '<div class="bar wide"><i style="width:' + pctv + '%"></i></div><small class="muted">' + (next ? (next[0] - g.points) + ' ' + esc(t('ptsToNext')) + ' ' + esc(next[1]) : esc(t('maxLevel'))) + '</small></div>' +
      '<div class="hstats"><div><b>' + g.points + '</b><span>' + esc(t('points')) + '</span></div><div><b>' + g.streak + '</b><span>' + esc(t('dayStreak')) + '</span></div><div><b>' + g.earned + '/' + g.badges.length + '</b><span>' + esc(t('badges')) + '</span></div></div></section>' +
      '<h3 class="sech">' + esc(t('badges')) + '</h3><div class="g3">' + g.badges.map(function (b) {
        return '<div class="card badge ' + (b.earned ? 'on' : '') + '"><span class="bi">' + ic(b.earned ? b.icon : 'lock', 26) + '</span><h4>' + esc(t(b.name)) + '</h4><p class="muted">' + esc(t(b.desc)) + '</p></div>';
      }).join('') + '</div>' +
      '<h3 class="sech">' + esc(t('rewards')) + '</h3><div class="g3">' + rew.map(function (r) {
        var ok = g.points >= r[0];
        return '<div class="card badge ' + (ok ? 'on' : '') + '"><span class="bi">' + ic('gift', 26) + '</span><h4>' + esc(t(r[1])) + '</h4><p class="muted">' + r[0] + ' ' + esc(t('points')) + '</p><span class="sp ' + (ok ? 'sol' : 'pend') + '">' + esc(t(ok ? 'unlocked' : 'locked')) + '</span></div>';
      }).join('') + '</div>';
  };

  /* ---------- officer desk ---------- */
  var WEIGHT = { High: 0, Medium: 1, Low: 2 };
  P.officer = function () {
    var st = API.stats(S.rows);
    var open = S.rows.filter(function (r) { return r.status !== 'Solved'; }).sort(function (a, b) {
      return (WEIGHT[a.priority] - WEIGHT[b.priority]) || (new Date(a.created_at) - new Date(b.created_at));
    });
    var rowsHtml = open.map(function (r) {
      return '<tr data-row="' + esc(r.id) + '"><td><b>' + esc(r.title) + '</b><div class="muted s">' + esc(catLabel(r.category)) + ' · ' + esc(r.ward || '—') + ' · ' + esc(fmtDate(r.created_at)) + '</div></td>' +
        '<td>' + prioPill(r.priority) + '</td><td>' + statusPill(r.status) + '</td>' +
        '<td><select class="st">' + ['Pending', 'In Progress', 'Solved'].map(function (s) { return '<option value="' + s + '"' + (s === r.status ? ' selected' : '') + '>' + esc(t({ 'Pending': 'pending', 'In Progress': 'inProgress', 'Solved': 'solved' }[s])) + '</option>'; }).join('') + '</select></td>' +
        '<td><input class="nt" value="' + esc(r.officer_note || '') + '" placeholder="' + esc(t('officerNote')) + '"></td>' +
        '<td><button class="btn sm" data-act="save" data-id="' + esc(r.id) + '">' + esc(t('save')) + '</button></td></tr>';
    }).join('');
    function sc(label, val, color, icon) { return '<div class="card sc"><div><small>' + esc(label) + '</small><b class="' + color + '">' + val + '</b></div><span class="sci ' + color + '">' + ic(icon, 22) + '</span></div>'; }
    return '<div class="ph"><div><h2>' + esc(t('complaintsDash')) + '</h2><p class="muted">' + esc(t('realtime')) + '</p></div></div>' +
      '<div class="offgrid"><section class="card mapcard"><h3>' + esc(t('complaintLocations')) + '</h3><div id="offmap" class="offmap"></div></section>' +
      '<div class="offr"><div class="g4">' + sc(t('openComplaints'), st.total - st.Solved, 'blue', 'alert') + sc(t('overdue'), st.overdue, 'red', 'clock') + sc(t('avgResTime'), st.avgRes == null ? '—' : st.avgRes + ' ' + t('days'), 'green', 'trend') + sc(t('complaintsToday'), st.today, 'blue', 'file') + '</div>' +
      '<div class="g2"><section class="card"><h3>' + esc(t('byDept')) + '</h3><div class="chartbox sm"><canvas id="deptChart"></canvas></div></section><section class="card"><h3>' + esc(t('trend7')) + '</h3><div class="chartbox sm"><canvas id="trend7"></canvas></div></section></div></div></div>' +
      '<section class="card"><h3>' + esc(t('worklist')) + '</h3>' + (open.length ? '<div class="tw"><table class="wt"><thead><tr><th>' + esc(t('title')) + '</th><th>' + esc(t('priority')) + '</th><th>' + esc(t('status')) + '</th><th>' + esc(t('updateStatus')) + '</th><th>' + esc(t('officerNote')) + '</th><th></th></tr></thead><tbody>' + rowsHtml + '</tbody></table></div>' : '<p class="muted">' + esc(t('allDone')) + '</p>') + '</section>';
  };
  P.officerInit = function () {
    var map = makeMap('offmap', { zoom: 11 });
    S.rows.forEach(function (r) {
      if (r.lat == null || r.lng == null) return;
      L.circleMarker([r.lat, r.lng], { radius: 8, color: '#fff', weight: 2, fillColor: r.status === 'Solved' ? '#16a34a' : (r.priority === 'High' ? '#dc2626' : '#0b3d9e'), fillOpacity: 0.95 }).addTo(map).bindPopup('<b>' + esc(r.title) + '</b>');
    });
    var cats = countBy(S.rows, 'category');
    CH.push(new Chart($('deptChart'), { type: 'bar', data: { labels: cats.map(function (c) { return catLabel(c.name); }), datasets: [{ data: cats.map(function (c) { return c.value; }), backgroundColor: '#3b5fe0', borderRadius: 6 }] }, options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } }, scales: { y: { beginAtZero: true, ticks: { precision: 0 } }, x: { grid: { display: false } } } } }));
    var T = API.trend(S.rows, 7), tot = T.labels.map(function (_, i) { return T.Pending[i] + T['In Progress'][i] + T.Solved[i]; });
    CH.push(new Chart($('trend7'), { type: 'line', data: { labels: T.labels, datasets: [{ data: tot, borderColor: '#3b5fe0', backgroundColor: '#3b5fe0', tension: 0.35, pointRadius: 4 }] }, options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } }, scales: { y: { beginAtZero: true, ticks: { precision: 0 } }, x: { grid: { display: false } } } } }));
  };

  /* ---------- analytics ---------- */
  P.analytics = function () {
    var st = API.stats(S.rows), hs = API.hotspots(S.rows);
    var high = S.rows.filter(function (r) { return r.priority === 'High' && r.status !== 'Solved'; }).length;
    return '<div class="ph"><div><h2>' + esc(t('analytics')) + '</h2><p class="muted" id="srvNote">' + esc(t('analyticsSub')) + '</p></div><button class="btn" data-act="csv">' + ic('download', 16) + ' ' + esc(t('downloadCsv')) + '</button></div>' +
      '<div class="g4"><div class="card sc"><div><small>' + esc(t('total')) + '</small><b class="blue">' + st.total + '</b></div></div><div class="card sc"><div><small>' + esc(t('serviceLevel')) + '</small><b class="green">' + st.level + '%</b></div></div>' +
      '<div class="card sc"><div><small>' + esc(t('avgResTime')) + '</small><b class="green" id="avgRes">' + (st.avgRes == null ? '—' : st.avgRes + ' ' + t('days')) + '</b></div></div><div class="card sc"><div><small>' + esc(t('highOpen')) + '</small><b class="red">' + high + '</b></div></div></div>' +
      '<div class="g2"><section class="card"><h3>' + esc(t('byStatus')) + '</h3><div class="chartbox"><canvas id="aStatus"></canvas></div></section><section class="card"><h3>' + esc(t('byCategory')) + '</h3><div class="chartbox"><canvas id="aCat"></canvas></div></section>' +
      '<section class="card"><h3>' + esc(t('byWard')) + '</h3><div class="chartbox"><canvas id="aWard"></canvas></div></section><section class="card"><h3>' + esc(t('hotspots')) + '</h3>' +
      (hs.length ? '<table><thead><tr><th>#</th><th>' + esc(t('category')) + '</th><th>' + esc(t('reports')) + '</th><th>Lat, Lng</th></tr></thead><tbody>' + hs.slice(0, 8).map(function (h, i) { return '<tr><td>' + (i + 1) + '</td><td>' + esc(catLabel(h.category)) + '</td><td><b>' + h.count + '</b></td><td class="muted">' + h.lat.toFixed(3) + ', ' + h.lng.toFixed(3) + '</td></tr>'; }).join('') + '</tbody></table>' : '<p class="muted">' + esc(t('noHotspots')) + '</p>') + '</section></div>';
  };
  P.analyticsInit = function () {
    var pal = ['#0b3d9e', '#19b4ea', '#f59e0b', '#16a34a', '#dc2626', '#7c3aed', '#0f9d8a', '#64748b', '#db2777', '#84cc16'];
    var cats = countBy(S.rows, 'category'), wards = countBy(S.rows.map(function (r) { return { ward: r.ward || 'Unknown' }; }), 'ward').slice(0, 8);
    var stat = ['Pending', 'In Progress', 'Solved'].map(function (s) { return S.rows.filter(function (r) { return r.status === s; }).length; });
    var opt = { responsive: true, maintainAspectRatio: false };
    CH.push(new Chart($('aStatus'), { type: 'doughnut', data: { labels: [t('pending'), t('inProgress'), t('solved')], datasets: [{ data: stat, backgroundColor: ['#f59e0b', '#7c3aed', '#16a34a'], borderWidth: 0 }] }, options: Object.assign({ cutout: '62%', plugins: { legend: { position: 'bottom' } } }, opt) }));
    CH.push(new Chart($('aCat'), { type: 'bar', data: { labels: cats.map(function (c) { return catLabel(c.name); }), datasets: [{ data: cats.map(function (c) { return c.value; }), backgroundColor: pal, borderRadius: 6 }] }, options: Object.assign({ plugins: { legend: { display: false } }, scales: { y: { beginAtZero: true, ticks: { precision: 0 } }, x: { grid: { display: false } } } }, opt) }));
    CH.push(new Chart($('aWard'), { type: 'bar', data: { labels: wards.map(function (c) { return c.name; }), datasets: [{ data: wards.map(function (c) { return c.value; }), backgroundColor: '#0b3d9e', borderRadius: 6 }] }, options: Object.assign({ indexAxis: 'y', plugins: { legend: { display: false } }, scales: { x: { beginAtZero: true, ticks: { precision: 0 } } } }, opt) }));
    API.serverAnalytics().then(function (j) {
      if (!j || !$('srvNote')) return;
      $('srvNote').textContent = t('analyticsSub') + ' · ✔ ' + t('pythonOn');
      if (j.avg_resolution_days != null && $('avgRes')) $('avgRes').textContent = j.avg_resolution_days + ' ' + t('days');
    });
  };
  window.downloadCsv = function () {
    var head = ['id', 'title', 'kind', 'category', 'priority', 'status', 'ward', 'lat', 'lng', 'created_at'];
    var body = S.rows.map(function (r) { return head.map(function (h) { return '"' + String(r[h] == null ? '' : r[h]).replace(/"/g, '""') + '"'; }).join(','); });
    var blob = new Blob([head.join(',') + '\n' + body.join('\n')], { type: 'text/csv' });
    var a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'civicvoice-report.csv';
    document.body.appendChild(a); a.click(); document.body.removeChild(a);
  };

  /* ---------- wards (admin) ---------- */
  function wardStats() {
    var m = {};
    S.rows.forEach(function (r) {
      if (r.kind === 'suggestion') return;
      var n = API.wardNoOf(r); if (n == null) n = 0;
      var o = m[n] || (m[n] = { total: 0, open: 0, solved: 0 });
      o.total++; if (r.status === 'Solved') o.solved++; else o.open++;
    });
    return m;
  }
  P.wards = function () {
    var q = (location.hash.split('?')[1] || ''), mm = /no=(\d+)/.exec(q);
    if (mm) return P.wardDetail(Number(mm[1]));
    var st = wardStats();
    var rows = S.wards.map(function (w) {
      var o = st[w.ward_no] || { total: 0, open: 0, solved: 0 };
      return '<tr class="clk wrow" data-act="openward" data-id="' + esc(w.ward_no) + '" data-s="' + esc((w.ward_no + ' ' + w.ward_name + ' ' + (w.constituency || '') + ' ' + (w.mla_name || '')).toLowerCase()) + '">' +
        '<td><b>' + esc(w.ward_no) + '</b></td><td>' + esc(w.ward_name) + '</td><td>' + esc(w.constituency || '—') + '</td>' +
        '<td><span class="mlarow">' + mlaAvatar(w, 'sm') + esc(w.mla_name || '—') + '</span></td>' +
        '<td><b>' + o.total + '</b></td><td>' + (o.open ? '<span class="sp pend">' + o.open + '</span>' : '0') + '</td><td>' + o.solved + '</td></tr>';
    }).join('');
    var un = st[0];
    return '<div class="ch"><div><h3 class="sech" style="margin:0">' + esc(t('allWards')) + ' (' + S.wards.length + ')</h3><small class="muted">' + esc(t('wardsSub')) + '</small></div>' +
      '<input id="wsearch" class="wsearch" placeholder="' + esc(t('searchWard')) + '"></div>' +
      '<section class="card"><div class="tw"><table><thead><tr><th>' + esc(t('wardNo')) + '</th><th>' + esc(t('ward')) + '</th><th>' + esc(t('constituency')) + '</th><th>MLA</th><th>' + esc(t('total')) + '</th><th>' + esc(t('openCount')) + '</th><th>' + esc(t('solved')) + '</th></tr></thead><tbody id="wbody">' + (rows || '<tr><td colspan="7" class="muted">' + esc(t('noData')) + '</td></tr>') + '</tbody></table></div>' +
      (un ? '<p class="muted s">' + esc(t('unassigned')) + ': ' + un.total + '</p>' : '') + '</section>' +
      '<section class="card"><h3>' + esc(t('importWards')) + '</h3><p class="muted s">' + esc(t('importHelp')) + '</p>' +
      '<form data-form="import"><textarea name="csv" rows="6" placeholder="1, Koramangala, Bengaluru South, MLA Name, Party, https://…/photo.jpg"></textarea>' +
      '<div class="mf"><button class="btn">' + esc(t('importBtn')) + '</button></div></form></section>';
  };
  P.wardsInit = function () {
    var inp = $('wsearch'); if (!inp) return;
    inp.addEventListener('input', function () {
      var v = inp.value.trim().toLowerCase();
      Array.prototype.forEach.call(document.querySelectorAll('#wbody .wrow'), function (tr) {
        tr.style.display = !v || tr.getAttribute('data-s').indexOf(v) >= 0 ? '' : 'none';
      });
    });
  };
  P.wardDetail = function (no) {
    var w = API.ward(no);
    if (!w) return '<a class="lnk" href="#/app/wards">← ' + esc(t('backWards')) + '</a><p class="muted">—</p>';
    var list = S.rows.filter(function (r) { return r.kind !== 'suggestion' && API.wardNoOf(r) === no; });
    var o = { total: list.length, open: list.filter(function (r) { return r.status !== 'Solved'; }).length, solved: list.filter(function (r) { return r.status === 'Solved'; }).length };
    var trs = list.map(function (r) {
      return '<tr class="clk" data-act="detail" data-id="' + esc(r.id) + '"><td>' + esc(fmtDate(r.created_at)) + '</td><td><b>' + esc(r.title) + '</b></td><td>' + esc(catLabel(r.category)) + '</td><td>' + prioPill(r.priority) + '</td><td>' + statusPill(r.status) + '</td></tr>';
    }).join('');
    function sc(label, val, color) { return '<div class="card sc"><div><small>' + esc(label) + '</small><b class="' + color + '">' + val + '</b></div></div>'; }
    return '<a class="lnk" href="#/app/wards">← ' + esc(t('backWards')) + '</a>' +
      '<section class="wardb card" style="margin-top:10px"><div class="wtxt"><small>' + esc(t('wardNo')) + ' ' + esc(w.ward_no) + '</small><h2>' + esc(w.ward_name) + '</h2>' +
      '<span class="muted">' + esc(w.constituency || '') + '</span></div>' +
      '<div class="mlab">' + mlaAvatar(w, 'lg') + '<div><small>' + esc(t('yourMla')) + '</small><b>' + esc(w.mla_name || t('noMla')) + '</b><span>' + esc(w.mla_party || '') + '</span>' +
      '<button class="lnkbtn" data-act="wardedit" data-id="' + esc(w.ward_no) + '">' + esc(t('editMla')) + '</button></div></div></section>' +
      '<div class="g4">' + sc(t('total'), o.total, 'blue') + sc(t('openCount'), o.open, 'orange') + sc(t('solved'), o.solved, 'green') + '</div>' +
      '<section class="card"><h3>' + esc(t('allComplaints')) + '</h3>' +
      (trs ? '<div class="tw"><table><thead><tr><th>' + esc(t('date')) + '</th><th>' + esc(t('title')) + '</th><th>' + esc(t('category')) + '</th><th>' + esc(t('priority')) + '</th><th>' + esc(t('status')) + '</th></tr></thead><tbody>' + trs + '</tbody></table></div>' : '<p class="muted">' + esc(t('noWardComplaints')) + '</p>') + '</section>';
  };
  window.openWardEdit = function (no) {
    var w = API.ward(no); if (!w) return;
    openModal('<div class="mh"><h2>' + esc(t('editMla')) + ' · ' + esc(w.ward_no + ' ' + w.ward_name) + '</h2><button class="x" data-act="close" aria-label="close">' + ic('x', 20) + '</button></div>' +
      '<form class="mb" data-form="wardsave" data-id="' + esc(w.ward_no) + '">' +
      '<div class="fld"><label>' + esc(t('mlaName')) + '</label><input name="mla_name" maxlength="80" value="' + esc(w.mla_name || '') + '"></div>' +
      '<div class="row2"><div class="fld"><label>' + esc(t('mlaParty')) + '</label><input name="mla_party" maxlength="60" value="' + esc(w.mla_party || '') + '"></div>' +
      '<div class="fld"><label>' + esc(t('constituency')) + '</label><input name="constituency" maxlength="80" value="' + esc(w.constituency || '') + '"></div></div>' +
      '<div class="fld"><label>' + esc(t('photoUrl')) + '</label><input name="mla_photo" value="' + esc(w.mla_photo || '') + '" placeholder="https://…"></div>' +
      '<div class="fld"><label>' + esc(t('orUpload')) + '</label><input type="file" name="photo" accept="image/*"></div>' +
      '<label class="chk"><input type="checkbox" name="all" checked> ' + esc(t('applyAll')) + '</label>' +
      '<div id="werr" class="err" hidden></div>' +
      '<div class="mf"><button type="button" class="btn ghost" data-act="close">' + esc(t('cancel')) + '</button><button class="btn">' + esc(t('save')) + '</button></div></form>');
  };

  /* ---------- admin ---------- */
  P.admin = function (users) {
    var st = API.stats(S.rows);
    function sc(label, val, color) { return '<div class="card sc"><div><small>' + esc(label) + '</small><b class="' + color + '">' + val + '</b></div></div>'; }
    var urows = users.map(function (u) {
      var me = S.user && u.id === S.user.id;
      var uw = API.ward(u.ward_no);
      return '<tr><td>' + esc(u.full_name || '—') + (me ? ' <small class="muted">(you)</small>' : '') + '</td><td>' + esc(uw ? uw.ward_no + ' – ' + uw.ward_name : '—') + '</td><td>' +
        (me ? esc(u.role) : '<select data-chg="role" data-id="' + esc(u.id) + '">' + ['citizen', 'officer', 'admin'].map(function (r) { return '<option value="' + r + '"' + (u.role === r ? ' selected' : '') + '>' + esc(t('role_' + r)) + '</option>'; }).join('') + '</select>') + '</td></tr>';
    }).join('');
    var crows = S.rows.slice(0, 40).map(function (r) {
      return '<tr><td>' + esc(r.title) + '</td><td>' + esc(catLabel(r.category)) + '</td><td>' + statusPill(r.status) + '</td><td><button class="btn ghost sm" data-act="del" data-id="' + esc(r.id) + '">' + ic('trash', 15) + '</button></td></tr>';
    }).join('');
    return '<div class="g4">' + sc(t('users'), users.length, 'blue') + sc(t('role_officer'), users.filter(function (u) { return u.role === 'officer'; }).length, 'blue') + sc(t('total'), st.total, 'blue') + sc(t('solved'), st.Solved, 'green') + '</div>' +
      '<div class="g2"><section class="card"><h3>' + esc(t('users')) + '</h3><div class="tw"><table><thead><tr><th>' + esc(t('fullName')) + '</th><th>' + esc(t('wardLabel')) + '</th><th>' + esc(t('role')) + '</th></tr></thead><tbody>' + urows + '</tbody></table></div></section>' +
      '<section class="card"><h3>' + esc(t('allComplaints')) + '</h3><div class="tw"><table><thead><tr><th>' + esc(t('title')) + '</th><th>' + esc(t('category')) + '</th><th>' + esc(t('status')) + '</th><th></th></tr></thead><tbody>' + crows + '</tbody></table></div></section></div>';
  };
})();
