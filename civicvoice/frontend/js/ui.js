// ui.js: shell (sidebar/topbar), toast, modal, report form, map helper
(function () {
  'use strict';
  window.CH = []; window.MAPS = [];
  var BLR = [12.9716, 77.5946];
  var STATUS_COLOR = { 'Pending': '#f59e0b', 'In Progress': '#7c3aed', 'Solved': '#16a34a' };
  window.STATUS_COLOR = STATUS_COLOR;
  window.CATS = ['Sanitation', 'Water Supply', 'Drainage', 'Electricity', 'Health & Hospitals', 'Education & Schools', 'Government Services', 'Parks & Public Spaces', 'Public Safety', 'Other'];

  window.catLabel = function (c) {
    var k = 'cat_' + String(c).replace(/[^A-Za-z]/g, ''), v = t(k);
    return v === k ? c : v;
  };
  window.$ = function (id) { return document.getElementById(id); };

  window.toast = function (msg, type) {
    var el = document.createElement('div');
    el.className = 'toast ' + (type || '');
    el.textContent = msg;
    document.body.appendChild(el);
    setTimeout(function () { el.classList.add('show'); }, 10);
    setTimeout(function () { el.classList.remove('show'); setTimeout(function () { if (el.parentNode) el.parentNode.removeChild(el); }, 300); }, 3500);
  };

  window.statusPill = function (s) {
    var cls = { 'Pending': 'pend', 'In Progress': 'prog', 'Solved': 'sol' }[s] || 'pend';
    var key = { 'Pending': 'pending', 'In Progress': 'inProgress', 'Solved': 'solved' }[s] || 'pending';
    return '<span class="sp ' + cls + '">' + esc(t(key)) + '</span>';
  };
  window.prioPill = function (p) {
    var key = { High: 'high', Medium: 'medium', Low: 'low' }[p] || 'medium';
    return '<span class="pp ' + esc(p) + '">' + esc(t(key)) + '</span>';
  };
  window.langToggle = function () {
    var l = getLang();
    return '<div class="lang"><button data-act="lang" data-v="en" class="' + (l === 'en' ? 'on' : '') + '">EN</button>' +
      '<button data-act="lang" data-v="kn" class="' + (l === 'kn' ? 'on' : '') + '">ಕನ್ನಡ</button></div>';
  };

  /* ---------- map helper ---------- */
  window.makeMap = function (id, opts) {
    opts = opts || {};
    var m = L.map(id, { scrollWheelZoom: true }).setView(opts.center || BLR, opts.zoom || 12);
    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', { maxZoom: 19, attribution: '&copy; OpenStreetMap contributors' }).addTo(m);
    MAPS.push(m);
    setTimeout(function () { try { m.invalidateSize(); } catch (e) { /* map removed */ } }, 150);
    return m;
  };
  window.cleanupPage = function () {
    CH.forEach(function (c) { try { c.destroy(); } catch (e) { /* ignore */ } });
    MAPS.forEach(function (m) { try { m.remove(); } catch (e) { /* ignore */ } });
    CH = []; MAPS = [];
  };

  /* ---------- modal ---------- */
  window.openModal = function (html, wide) {
    closeModal();
    var ov = document.createElement('div');
    ov.className = 'overlay'; ov.id = 'ov';
    ov.innerHTML = '<div class="modal' + (wide ? ' wide' : '') + '">' + html + '</div>';
    document.body.appendChild(ov);
    document.body.classList.add('noscroll');
    return ov;
  };
  window.closeModal = function () {
    var ov = $('ov');
    if (ov) ov.parentNode.removeChild(ov);
    document.body.classList.remove('noscroll');
    // the report map lives inside the modal; drop it so Leaflet does not leak
    MAPS = MAPS.filter(function (m) {
      if (m.getContainer && m.getContainer() && !document.body.contains(m.getContainer())) { try { m.remove(); } catch (e) { /* ignore */ } return false; }
      return true;
    });
  };

  /* ---------- app shell ---------- */
  window.shell = function (active, titleKey, inner) {
    var staff = S.role === 'officer' || S.role === 'admin';
    var items = [
      ['dashboard', '#/app', 'grid', 'dashboard'],
      ['my', '#/app/my', 'file', 'myReports'],
      ['map', '#/app/map', 'map', 'liveMap'],
      ['ideas', '#/app/ideas', 'bulb', 'ideas'],
      ['rewards', '#/app/rewards', 'gift', 'rewards']
    ];
    if (staff) items.push(['officer', '#/app/officer', 'check', 'officerDesk'], ['analytics', '#/app/analytics', 'chart', 'analytics']);
    if (S.role === 'admin') items.push(['wards', '#/app/wards', 'pin', 'wards'], ['admin', '#/app/admin', 'shield', 'adminPanel']);
    var nav = items.map(function (i) {
      return '<a class="nl' + (i[0] === active ? ' active' : '') + '" href="' + i[1] + '">' + ic(i[2], 20) + '<span>' + esc(t(i[3])) + '</span></a>';
    }).join('');
    var name = (S.profile && S.profile.full_name) || (S.user && S.user.email) || 'User';
    var updates = API.mine().filter(function (r) { return r.status !== 'Pending'; }).length;
    return '<div class="app">' +
      '<aside class="side" id="side"><div class="brand"><span class="logo">CV</span><b>CivicVoice</b></div>' +
      '<nav>' + nav + '</nav>' +
      '<div class="sidefoot"><button class="nl" data-act="logout">' + ic('logout', 20) + '<span>' + esc(t('logout')) + '</span></button></div></aside>' +
      '<div class="mainc"><header class="top">' +
      '<button class="burger" data-act="burger" aria-label="menu">' + ic('menu', 22) + '</button>' +
      '<h1 class="ptitle">' + esc(t(titleKey)) + '</h1>' +
      '<div class="gsearch">' + ic('search', 16) + '<input id="gsearch" placeholder="' + esc(t('search')) + '" value="' + esc(S.search) + '"></div>' +
      '<div class="spacer"></div>' + langToggle() +
      '<a class="bell" href="#/app/my" title="' + esc(t('myReports')) + '">' + ic('bell', 20) + (updates ? '<i>' + updates + '</i>' : '') + '</a>' +
      '<div class="uchip"><span class="av">' + esc(initials(name)) + '</span><span class="un"><b>' + esc(name) + '</b><small>' + esc(t('role_' + (S.role || 'citizen'))) + '</small></span></div>' +
      '</header><main class="content" id="content">' + inner + '</main></div>' +
      '<button class="fab" data-act="report" title="' + esc(t('reportIssue')) + '">' + ic('plus', 26) + '</button>' +
      '</div>';
  };

  /* ---------- ward helpers ---------- */
  window.wardOptions = function (sel) {
    return S.wards.map(function (w) {
      return '<option value="' + esc(w.ward_no) + '"' + (Number(sel) === Number(w.ward_no) ? ' selected' : '') + '>' + esc(w.ward_no + ' – ' + w.ward_name + (w.constituency && w.constituency !== 'Sample' ? ' (' + w.constituency + ')' : '')) + '</option>';
    }).join('');
  };
  function wardField() {
    if (!S.wards.length) return '<div class="fld"><label>' + esc(t('ward')) + '</label><input name="ward" id="rward" maxlength="60" placeholder="Koramangala"></div>';
    var mine = S.profile && S.profile.ward_no;
    return '<div class="fld"><label>' + esc(t('ward')) + '</label><select name="ward_no" id="rward"><option value="">' + esc(t('selectWard')) + '</option>' + wardOptions(mine) + '</select></div>';
  }
  window.mlaAvatar = function (w, cls) {
    var name = (w && w.mla_name) || '';
    if (w && w.mla_photo) return '<img class="mla ' + (cls || '') + '" src="' + esc(w.mla_photo) + '" alt="' + esc(name) + '" onerror="this.outerHTML=\'<span class=&quot;mla ph ' + (cls || '') + '&quot;>' + esc(initials(name)) + '</span>\'">';
    return '<span class="mla ph ' + (cls || '') + '">' + esc(name ? initials(name) : '?') + '</span>';
  };
  // pop-up that asks a citizen for his/her ward
  window.openWardPicker = function (force) {
    if (!S.wards.length) return;
    var mine = S.profile && S.profile.ward_no;
    openModal('<div class="mh"><h2>' + esc(t('chooseWard')) + '</h2>' + (force ? '' : '<button class="x" data-act="close" aria-label="close">' + ic('x', 20) + '</button>') + '</div>' +
      '<form class="mb" data-form="myward"><p class="muted">' + esc(t('wardPickSub')) + '</p>' +
      '<div class="fld"><label>' + esc(t('wardLabel')) + ' *</label><select name="ward_no" required><option value="">' + esc(t('selectWard')) + '</option>' + wardOptions(mine) + '</select></div>' +
      '<div class="mf"><button class="btn">' + esc(t('saveWard')) + '</button></div></form>');
  };

  /* ---------- report form ---------- */
  window.openReport = function () {
    var cats = '<option value="">' + esc(t('autoAI')) + '</option>' + CATS.map(function (c) { return '<option value="' + esc(c) + '">' + esc(catLabel(c)) + '</option>'; }).join('');
    var html =
      '<div class="mh"><h2>' + esc(t('reportIssue')) + '</h2><button class="x" data-act="close" aria-label="close">' + ic('x', 20) + '</button></div>' +
      '<form id="rf" class="mb" autocomplete="off">' +
      '<div class="fld"><label>' + esc(t('kind')) + '</label><div class="seg">' +
      '<label><input type="radio" name="kind" value="complaint" checked><span>' + esc(t('complaint')) + '</span></label>' +
      '<label><input type="radio" name="kind" value="suggestion"><span>' + esc(t('suggestion')) + '</span></label></div></div>' +
      '<div class="fld"><label>' + esc(t('title')) + ' *</label><input name="title" id="rtitle" required maxlength="120" placeholder="' + esc(t('titlePh')) + '"></div>' +
      '<div class="fld"><label>' + esc(t('description')) + ' *</label><textarea name="description" id="rdesc" required rows="4" placeholder="' + esc(t('descPh')) + '"></textarea></div>' +
      '<div id="aiHint" class="aihint" hidden></div>' +
      '<div class="row2"><div class="fld"><label>' + esc(t('category')) + '</label><select name="category" id="rcat">' + cats + '</select></div>' +
      '<div class="fld"><label>' + esc(t('priority')) + '</label><select name="priority" id="rprio"><option value="">' + esc(t('autoAI')) + '</option><option value="High">' + esc(t('high')) + '</option><option value="Medium">' + esc(t('medium')) + '</option><option value="Low">' + esc(t('low')) + '</option></select></div></div>' +
      '<div class="fld"><label>' + esc(t('images')) + ' (' + esc(t('optional')) + ', max 3)</label><input type="file" id="rfiles" accept="image/*" multiple><div id="thumbs" class="thumbs"></div></div>' +
      '<div class="fld"><label>' + ic('pin', 14) + ' ' + esc(t('location')) + ' *</label>' +
      '<div id="pickMap" class="pickmap"></div>' +
      '<div class="pickbar"><button type="button" class="btn ghost sm" id="useLoc">' + ic('crosshair', 15) + ' ' + esc(t('useMyLocation')) + '</button><span id="pickTxt" class="muted">' + esc(t('pickLocation')) + '</span></div></div>' +
      wardField() +
      '<div id="rerr" class="err" hidden></div>' +
      '<div class="mf"><button type="button" class="btn ghost" data-act="close">' + esc(t('cancel')) + '</button><button class="btn" id="rsubmit">' + esc(t('submitBtn')) + '</button></div>' +
      '</form>';
    openModal(html);

    var pick = null, marker = null;
    var m = makeMap('pickMap', { zoom: 12 });
    function setPick(lat, lng, zoom) {
      pick = { lat: lat, lng: lng };
      if (marker) marker.setLatLng([lat, lng]);
      else marker = L.circleMarker([lat, lng], { radius: 10, color: '#fff', weight: 3, fillColor: '#dc2626', fillOpacity: 1 }).addTo(m);
      $('pickTxt').textContent = lat.toFixed(5) + ', ' + lng.toFixed(5);
      if (zoom) m.setView([lat, lng], zoom);
      // free reverse-geocoding (OpenStreetMap Nominatim) to pre-fill the ward
      fetch('https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=' + lat + '&lon=' + lng)
        .then(function (r) { return r.json(); })
        .then(function (j) {
          var a = (j && j.address) || {}, w = a.suburb || a.neighbourhood || a.city_district || a.village || '';
          if (w && $('rward') && $('rward').tagName === 'INPUT' && !$('rward').value) $('rward').value = w;
        }).catch(function () { /* optional */ });
    }
    m.on('click', function (e) { setPick(e.latlng.lat, e.latlng.lng); });
    $('useLoc').addEventListener('click', function () {
      if (!navigator.geolocation) { toast(t('noGeo'), 'err'); return; }
      navigator.geolocation.getCurrentPosition(function (p) { setPick(p.coords.latitude, p.coords.longitude, 16); },
        function () { toast(t('noGeo'), 'err'); }, { enableHighAccuracy: true, timeout: 10000 });
    });

    function hint() {
      var ti = $('rtitle').value.trim(), de = $('rdesc').value.trim();
      if (ti.length < 3) return;
      API.classify(ti, de).then(function (r) {
        var h = $('aiHint'); if (!h) return;
        h.hidden = false;
        h.innerHTML = '🤖 ' + esc(t('aiSuggest')) + ': <b>' + esc(catLabel(r.category)) + '</b> · <b>' + esc(t({ High: 'high', Medium: 'medium', Low: 'low' }[r.priority])) + '</b>';
      });
    }
    $('rtitle').addEventListener('blur', hint);
    $('rdesc').addEventListener('blur', hint);

    $('rfiles').addEventListener('change', function () {
      var box = $('thumbs'); box.innerHTML = '';
      Array.prototype.slice.call(this.files, 0, 3).forEach(function (f) {
        var im = document.createElement('img'); im.src = URL.createObjectURL(f); box.appendChild(im);
      });
    });

    $('rf').addEventListener('submit', async function (e) {
      e.preventDefault();
      var err = $('rerr'), btn = $('rsubmit');
      err.hidden = true;
      var fd = new FormData($('rf'));
      var kind = fd.get('kind'), title = String(fd.get('title')).trim(), desc = String(fd.get('description')).trim();
      if (kind === 'complaint' && !pick) { err.textContent = t('pinRequired'); err.hidden = false; return; }
      btn.disabled = true; btn.textContent = '…';
      try {
        var wardNo = fd.get('ward_no') ? Number(fd.get('ward_no')) : null, wObj = API.ward(wardNo);
        var wardName = wObj ? wObj.ward_name : (String(fd.get('ward') || '').trim() || null);
        var ai = await API.classify(title, desc);
        var files = $('rfiles').files, imgs = [];
        if (files && files.length) imgs = await API.uploadImages(files);
        await API.createComplaint({
          user_id: S.user.id, title: title, description: desc, kind: kind,
          category: fd.get('category') || ai.category, priority: fd.get('priority') || ai.priority,
          ward: wardName, ward_no: wardNo,
          lat: pick ? pick.lat : null, lng: pick ? pick.lng : null, language: getLang(), images: imgs
        });
        closeModal();
        toast(t('thanks'), 'ok');
        await API.loadData();
        if (location.hash === '#/app/my') window.route(); else location.hash = '#/app/my';
      } catch (ex) {
        err.textContent = (ex && ex.message) || String(ex); err.hidden = false;
        btn.disabled = false; btn.textContent = t('submitBtn');
      }
    });
  };
})();
