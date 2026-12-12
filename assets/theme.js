/* MarginPlate: light/dark theme.
   Loaded in <head> without defer so a saved choice applies before the first paint (no flash).
   With no saved choice the page follows the device setting through CSS light-dark(). */
(function(){
  var KEY = 'marginplate-theme'; // 'light' | 'dark' | absent = follow the device
  var root = document.documentElement;
  var mq = window.matchMedia ? window.matchMedia('(prefers-color-scheme: dark)') : null;
  var saved = null;
  try { saved = localStorage.getItem(KEY); } catch(e) {}
  if (saved === 'light' || saved === 'dark') root.setAttribute('data-theme', saved);

  function current(){ return root.getAttribute('data-theme') || (mq && mq.matches ? 'dark' : 'light'); }

  var SUN = '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" focusable="false"><circle cx="12" cy="12" r="4.2" fill="currentColor"/><g stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M12 2.5v2.2M12 19.3v2.2M2.5 12h2.2M19.3 12h2.2M5.3 5.3l1.6 1.6M17.1 17.1l1.6 1.6M5.3 18.7l1.6-1.6M17.1 6.9l1.6-1.6"/></g></svg>';
  var MOON = '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" focusable="false"><path d="M20.5 14.6A8.5 8.5 0 0 1 9.4 3.5a8.5 8.5 0 1 0 11.1 11.1z" fill="currentColor"/></svg>';

  function paint(btn){
    var dark = current() === 'dark';
    // Show what you'd switch to: a sun in dark mode, a moon in light mode.
    btn.innerHTML = dark ? SUN : MOON;
    btn.setAttribute('aria-label', dark ? 'Switch to light theme' : 'Switch to dark theme');
    btn.title = dark ? 'Light theme' : 'Dark theme';
  }

  function init(){
    var nav = document.querySelector('.sitehead nav');
    if (!nav || document.getElementById('themebtn')) return;
    var btn = document.createElement('button');
    btn.type = 'button'; btn.id = 'themebtn'; btn.className = 'themebtn';
    paint(btn);
    btn.addEventListener('click', function(){
      var next = current() === 'dark' ? 'light' : 'dark';
      root.setAttribute('data-theme', next);
      try { localStorage.setItem(KEY, next); } catch(e) {}
      paint(btn);
    });
    var go = nav.querySelector('.go');
    nav.insertBefore(btn, go || null);
    if (mq && mq.addEventListener) mq.addEventListener('change', function(){ paint(btn); });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
