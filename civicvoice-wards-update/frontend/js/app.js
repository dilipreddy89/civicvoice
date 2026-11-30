// app.js: router + global event handling + start-up
(function () {
  'use strict';
  var root = document.getElementById('root'), token = 0, ideaView = 'top';
  var staffRole = function () { return S.role === 'officer' || S.role === 'admin'; };

  function render(html) { root.innerHTML = html; }

  var PAGES = {
    '#/app': { key: 'dashboard', title: 'overview', html: function () { return P.dashboard(); }, init: function () { P.dashboardInit(); } },
    '#/app/my': { key: 'my', title: 'myReports', html: function () { return P.my(); } },
    '#/app/map': { key: 'map', title: 'liveMap', html: function () { return P.map(); }, init: function () { P.mapInit(); }, wide: true },
    '#/app/ideas': { key: 'ideas', title: 'ideas', html: function () { return P.ideas(ideaView); } },
    '#/app/rewards': { key: 'rewards', title: 'rewards', html: function () { return P.rewards(); } },
    '#/app/officer': { key: 'officer', title: 'officerDesk', staff: true, html: function () { return P.officer(); }, init: function () { P.officerInit(); } },
    '#/app/analytics': { key: 'analytics', title: 'analytics', staff: true, html: function () { return P.analytics(); }, init: function () { P.analyticsInit(); } },
    '#/app/wards': { key: 'wards', title: 'wards', admin: true, html: function () { return P.wards(); }, init: function () { P.wardsInit(); } },
    '#/app/admin': { key: 'admin', title: 'adminPanel', admin: true, usersNeeded: true }
  };

  window.route = async function () {
    var my = ++token;
    cleanupPage();
    closeModal();
    if (!S.configured) { render(P.setup()); return; }
    var h = location.hash || '#/';

    // coming back from an email link
    if (/^#(access_token|error|type=)/.test(h)) {
      if (/^#error/.test(h)) S.flash = t('linkExpired');
      await new Promise(function (r) { setTimeout(r, 700); });
      if (my !== token) return;
      location.hash = S.user ? '#/app' : '#/login';
      return;
    }

    if (h === '#/' || h === '#' || h === '') { render(P.landing()); P.landingInit(); return; }

    if (!S.wardsLoaded) { await API.loadWards(); if (my !== token) return; }

    if (h === '#/login') {
      if (S.user) { location.hash = '#/app'; return; }
      var note = S.flash; S.flash = '';
      render(P.login('login', note)); P.loginInit('login');
      return;
    }

    if (h.indexOf('#/app') === 0) {
      if (!S.user) { location.hash = '#/login'; return; }
      var page = PAGES[h.split('?')[0]];
      if (!page || (page.staff && !staffRole()) || (page.admin && S.role !== 'admin')) { location.hash = '#/app'; return; }

      if (!S.loaded) {
        render(shell(page.key, page.title, '<div class="boot"><div class="spin"></div></div>'));
        try { await API.loadData(); } catch (e) {
          if (my !== token) return;
          render(shell(page.key, page.title, '<div class="card"><div class="err">' + esc(t('loadFail')) + ' ' + esc(e.message || e) + '</div><p class="muted">' + esc(t('runSchema')) + '</p></div>'));
          return;
        }
        if (my !== token) return;
      }
      var users = null;
      if (page.usersNeeded) {
        try { users = await API.loadUsers(); } catch (e2) { users = []; }
        if (my !== token) return;
      }
      render(shell(page.key, page.title, page.usersNeeded ? P.admin(users) : page.html()));
      if (page.init) {
        try { page.init(); } catch (e3) { console.error(e3); toast(String(e3.message || e3), 'err'); }
      }
      var c = $('content'); if (c && page.wide) c.classList.add('wide');
      if (S.role === 'citizen' && S.wards.length && S.profile && !API.myWard()) { openWardPicker(true); }
      window.scrollTo(0, 0);
      return;
    }
    location.hash = '#/';
  };

  /* ---------- clicks ---------- */
  document.addEventListener('click', async function (e) {
    if (e.target && e.target.id === 'ov') { closeModal(); return; }
    var el = e.target.closest ? e.target.closest('[data-act]') : null;
    if (!el) return;
    var act = el.getAttribute('data-act'), id = el.getAttribute('data-id'), v = el.getAttribute('data-v');
    if (el.tagName === 'A') e.preventDefault();
    try {
      switch (act) {
        case 'lang':
          setLang(v);
          window.route(); break;
        case 'authmode': render(P.login(v)); P.loginInit(v); break;
        case 'logout':
          await API.signOut(); S.user = null; S.profile = null; S.role = null; S.loaded = false; S.rows = [];
          if (location.hash === '#/') window.route(); else location.hash = '#/';
          break;
        case 'burger': $('side').classList.toggle('open'); break;
        case 'report': if (!S.user) { location.hash = '#/login'; } else { openReport(); } break;
        case 'close': closeModal(); break;
        case 'detail': openDetail(id); break;
        case 'focus': if (window.focusIssue) window.focusIssue(id); break;
        case 'vote':
          e.stopPropagation();
          if (!S.user) { location.hash = '#/login'; break; }
          await API.toggleVote(id);
          Array.prototype.forEach.call(document.querySelectorAll('.vote[data-id="' + id + '"]'), function (b) {
            b.classList.toggle('on', !!S.myVotes[id]); b.querySelector('b').textContent = S.voteCount[id] || 0;
          });
          break;
        case 'ideacat': P.ideasCat = v; $('content').innerHTML = P.ideas(ideaView); break;
        case 'ideaview': ideaView = v; $('content').innerHTML = P.ideas(ideaView); break;
        case 'rate': await API.rate(id, parseInt(v, 10)); await API.loadData(); openDetail(id); toast(t('thanksRating'), 'ok'); break;
        case 'save':
          var row = document.querySelector('tr[data-row="' + id + '"]');
          await API.updateComplaint(id, { status: row.querySelector('.st').value, officer_note: row.querySelector('.nt').value.trim() || null, assigned_to: S.user.id });
          await API.loadData(); toast(t('saved'), 'ok'); window.route(); break;
        case 'del':
          if (window.confirm(t('confirmDelete'))) { await API.deleteComplaint(id); await API.loadData(); window.route(); }
          break;
        case 'csv': downloadCsv(); break;
        case 'pickward': openWardPicker(false); break;
        case 'openward': location.hash = '#/app/wards?no=' + id; break;
        case 'wardedit': openWardEdit(Number(id)); break;
      }
    } catch (ex) {
      toast((ex && ex.message) || String(ex), 'err');
    }
  });

  document.addEventListener('change', async function (e) {
    var el = e.target;
    if (el && el.getAttribute && el.getAttribute('data-chg') === 'role') {
      try { await API.setRole(el.getAttribute('data-id'), el.value); toast(t('saved'), 'ok'); } catch (ex) { toast(ex.message || String(ex), 'err'); }
    }
  });

  document.addEventListener('submit', async function (e) {
    var f = e.target, kind = f && f.getAttribute ? f.getAttribute('data-form') : null;
    if (!kind) return;
    e.preventDefault();
    var fd = new FormData(f), btn = f.querySelector('button:not([type=button])'), err = f.querySelector('.err');
    if (btn) btn.disabled = true;
    try {
      if (kind === 'myward') {
        await API.setMyWard(Number(fd.get('ward_no')));
        toast(t('wardSaved'), 'ok'); closeModal(); window.route();
      } else if (kind === 'wardsave') {
        var no = Number(f.getAttribute('data-id')), photo = String(fd.get('mla_photo') || '').trim(), file = fd.get('photo');
        if (file && file.size) photo = await API.uploadWardPhoto(file);
        await API.saveWard(no, { mla_name: String(fd.get('mla_name') || '').trim() || null, mla_party: String(fd.get('mla_party') || '').trim() || null,
          constituency: String(fd.get('constituency') || '').trim() || null, mla_photo: photo || null }, !!fd.get('all'));
        toast(t('saved'), 'ok'); closeModal(); window.route();
      } else if (kind === 'import') {
        var lines = API.parseCsv(fd.get('csv')), rows = [], i, c;
        for (i = 0; i < lines.length; i++) {
          c = lines[i];
          if (!/^\d+$/.test(c[0] || '')) continue;               // skips a header line
          if (!c[1]) throw new Error('Line ' + (i + 1) + ': ward name missing');
          rows.push({ ward_no: Number(c[0]), ward_name: c[1], constituency: c[2] || null, mla_name: c[3] || null, mla_party: c[4] || null, mla_photo: c[5] || null });
        }
        if (!rows.length) throw new Error('No ward lines found');
        await API.importWards(rows, true);
        toast(rows.length + ' ' + t('imported'), 'ok'); window.route();
      }
    } catch (ex) {
      var m = (ex && ex.message) || String(ex);
      if (err) { err.textContent = m; err.hidden = false; } else toast(m, 'err');
      if (btn) btn.disabled = false;
    }
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Enter' && e.target && e.target.id === 'gsearch') {
      S.search = e.target.value.trim();
      if (location.hash === '#/app/map') window.route(); else location.hash = '#/app/map';
    }
    if (e.key === 'Escape') closeModal();
  });

  /* ---------- start ---------- */
  window.addEventListener('hashchange', function () { window.route(); });
  API.init().then(function () { window.route(); }).catch(function (e) {
    root.innerHTML = '<div class="setup"><h2>Could not start</h2><p>' + esc(e.message || e) + '</p></div>';
  });
})();
