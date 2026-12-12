/* MarginPlate: privacy banner and cookieless analytics.
   Analytics is Cloudflare Web Analytics. It sets no cookies and stores nothing on the device,
   and we still only load it if the visitor says yes.
   To switch it on, paste the site token from Cloudflare (Analytics & Logs > Web Analytics) below.
   The token is public by design: it only lets a page send page-view counts. It is not a secret. */
(function(){
  var CF_ANALYTICS_TOKEN = ''; // e.g. '0123456789abcdef0123456789abcdef'
  var KEY = 'marginplate-privacy-choice'; // 'yes' | 'no'
  var get = function(){ try { return localStorage.getItem(KEY); } catch(e) { return null; } };
  var set = function(v){ try { localStorage.setItem(KEY, v); } catch(e) {} };

  function loadAnalytics(){
    if (!CF_ANALYTICS_TOKEN || document.getElementById('cf-beacon')) return;
    var s = document.createElement('script');
    s.id = 'cf-beacon'; s.defer = true;
    s.src = 'https://static.cloudflareinsights.com/beacon.min.js';
    s.setAttribute('data-cf-beacon', JSON.stringify({ token: CF_ANALYTICS_TOKEN, spa: false }));
    document.head.appendChild(s);
  }

  function banner(){
    if (document.getElementById('consent')) return;
    var el = document.createElement('section');
    el.id = 'consent'; el.className = 'consent';
    el.setAttribute('aria-label', 'Privacy choices');
    el.innerHTML =
      '<h2>No tracking cookies here</h2>' +
      '<p>Your menu is saved only in this browser. With your OK we also count page visits using Cloudflare Web Analytics, which sets no cookies and doesn’t identify you. <a href="/privacy/">Privacy policy</a></p>' +
      '<div class="row"><button type="button" class="yes" data-v="yes">OK, count my visit</button><button type="button" data-v="no">No thanks</button></div>';
    el.addEventListener('click', function(e){
      var b = e.target.closest('button[data-v]'); if (!b) return;
      set(b.getAttribute('data-v'));
      if (b.getAttribute('data-v') === 'yes') loadAnalytics();
      el.remove();
    });
    document.body.appendChild(el);
  }

  function init(){
    var c = get();
    if (c === 'yes') loadAnalytics();
    else if (c !== 'no') banner();
    document.addEventListener('click', function(e){
      var b = e.target.closest('[data-privacy-settings]'); if (!b) return;
      e.preventDefault();
      try { localStorage.removeItem(KEY); } catch(err) {}
      banner();
      var f = document.querySelector('#consent button'); if (f) f.focus();
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
