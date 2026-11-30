// Loads libraries from public CDNs (with fallbacks) and then the app files in order.
(function () {
  'use strict';
  var V = '?v=2';
  function load(urls, kind) {
    return new Promise(function (resolve, reject) {
      var i = 0;
      (function next() {
        if (i >= urls.length) { reject(new Error('Could not load: ' + urls[0])); return; }
        var u = urls[i++], el;
        if (kind === 'css') { el = document.createElement('link'); el.rel = 'stylesheet'; el.href = u; }
        else { el = document.createElement('script'); el.src = u; el.async = false; }
        el.onload = function () { resolve(); };
        el.onerror = function () { if (el.parentNode) el.parentNode.removeChild(el); next(); };
        document.head.appendChild(el);
      })();
    });
  }
  function fail(e) {
    var r = document.getElementById('root');
    r.innerHTML = '<div class="setup"><h2>Could not start</h2><p>' + String(e.message || e) +
      '</p><p>Check your internet connection (or disable ad-blocker for this page) and refresh.</p></div>';
  }
  var libs = [
    load(['https://unpkg.com/leaflet@1.9.4/dist/leaflet.css', 'https://cdn.jsdelivr.net/npm/leaflet@1.9.4/dist/leaflet.css', 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.css'], 'css'),
    load(['https://unpkg.com/leaflet@1.9.4/dist/leaflet.js', 'https://cdn.jsdelivr.net/npm/leaflet@1.9.4/dist/leaflet.js', 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.js']),
    load(['https://cdn.jsdelivr.net/npm/chart.js@4.4.1/dist/chart.umd.min.js', 'https://cdnjs.cloudflare.com/ajax/libs/Chart.js/4.4.1/chart.umd.min.js', 'https://unpkg.com/chart.js@4.4.1/dist/chart.umd.min.js']),
    load(['https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/dist/umd/supabase.js', 'https://unpkg.com/@supabase/supabase-js@2/dist/umd/supabase.js'])
  ];
  Promise.all(libs).then(function () {
    var files = ['i18n', 'core', 'ui', 'pages1', 'pages2', 'app'];
    return files.reduce(function (p, f) { return p.then(function () { return load(['js/' + f + '.js' + V]); }); }, Promise.resolve());
  }).catch(fail);
})();
