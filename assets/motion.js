/* MarginPlate: motion layer (GSAP + ScrollTrigger + Lenis, all self-hosted in /assets/vendor).
   - Does nothing when the visitor asks for reduced motion, or if a library failed to load.
   - Lenis smooths mouse-wheel scrolling only; touch scrolling on phones stays native.
   - Animations only ever start from a hidden state and end at the page's real layout,
     so if anything here breaks the page still reads normally. */
(function(){
  var root = document.documentElement;
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)');
  if (!window.gsap || !window.ScrollTrigger || (reduce && reduce.matches)) return;

  var gsap = window.gsap, ST = window.ScrollTrigger;
  gsap.registerPlugin(ST);
  var $ = function(s, el){ return (el || document).querySelector(s); };
  var $$ = function(s, el){ return Array.prototype.slice.call((el || document).querySelectorAll(s)); };

  /* ---- smooth scrolling ---- */
  var lenis = null;
  if (window.Lenis) {
    lenis = new window.Lenis({ lerp: 0.12, wheelMultiplier: 1, autoRaf: false });
    lenis.on('scroll', ST.update);
    gsap.ticker.add(function(t){ lenis.raf(t * 1000); });
    gsap.ticker.lagSmoothing(0);
    // In-page links glide to their section (the skip link keeps its instant jump and focus move).
    document.addEventListener('click', function(e){
      var a = e.target.closest && e.target.closest('a[href*="#"]:not(.skip)');
      if (!a || e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey) return;
      var url = new URL(a.href, location.href);
      if (url.pathname !== location.pathname || !url.hash) return;
      var target = document.getElementById(decodeURIComponent(url.hash.slice(1)));
      if (!target) return;
      e.preventDefault();
      history.pushState(null, '', url.hash);
      lenis.scrollTo(target, { duration: 1.1 }); // Lenis honours each section's CSS scroll-margin-top
    });
    // Panels that scroll on their own keep native scrolling.
    $$('#drawer, .scroll').forEach(function(el){ el.setAttribute('data-lenis-prevent', ''); });
    // Pause page scrolling while the dish editor is open.
    var drawer = $('#drawer');
    if (drawer && window.MutationObserver) {
      new MutationObserver(function(){ drawer.hidden ? lenis.start() : lenis.stop(); })
        .observe(drawer, { attributes: true, attributeFilter: ['hidden'] });
    }
  }

  /* ---- helpers ---- */
  // Count a figure like "−2.8%", "£1,234" or "73.7%" up from zero, keeping its prefix and suffix.
  function countUp(el, opts){
    var txt = el.textContent, m = txt.match(/^([^\d]*?)(\d[\d,]*\.?\d*)(.*)$/);
    if (!m) return;
    var pre = m[1], end = parseFloat(m[2].replace(/,/g, '')), post = m[3];
    var dec = (m[2].split('.')[1] || '').length, comma = m[2].indexOf(',') > -1;
    var o = { v: 0 };
    return gsap.to(o, Object.assign({ v: end, duration: 1.1, ease: 'power2.out',
      onUpdate: function(){
        var s = o.v.toFixed(dec);
        if (comma) s = Number(s).toLocaleString('en-GB', { minimumFractionDigits: dec, maximumFractionDigits: dec });
        el.textContent = pre + s + post;
      },
      onComplete: function(){ el.textContent = txt; }
    }, opts || {}));
  }

  /* ---- hero ---- */
  var hero = $('.hero');
  if (hero) {
    var tl = gsap.timeline({ defaults: { ease: 'power3.out', duration: 0.8 } });
    tl.from($$('.eyebrow, h1, .lede, .ctas, .ticks2', hero), { y: 24, autoAlpha: 0, stagger: 0.08 })
      .from('.mock', { y: 48, autoAlpha: 0, duration: 1 }, 0.2);
    var bars = $$('.mock .mt i'), vals = $$('.mock .mv');
    bars.forEach(function(b, i){
      tl.from(b, { width: 0, duration: 0.9, ease: 'power2.out' }, 0.55 + i * 0.07);
      if (vals[i]) tl.add(countUp(vals[i], { duration: 0.9 }), 0.55 + i * 0.07);
    });
    tl.from('.mock .fixc', { y: 12, autoAlpha: 0, duration: 0.6 }, '-=0.3');
    // A soft parallax drift on the preview card as the hero scrolls away (laptops only).
    ST.matchMedia({ '(min-width: 901px)': function(){
      gsap.to('.mock', { yPercent: -8, ease: 'none', scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: true } });
    }});
  }

  /* ---- scroll reveals ---- */
  function reveal(targets, trigger, extra){
    var els = (typeof targets === 'string' ? $$(targets) : targets)
      .filter(function(el){ return el.getBoundingClientRect().top > window.innerHeight * 0.9; });
    if (!els.length) return;
    gsap.from(els, Object.assign({ y: 28, autoAlpha: 0, duration: 0.7, ease: 'power3.out', stagger: 0.1,
      scrollTrigger: { trigger: trigger || els[0], start: 'top 85%', once: true } }, extra || {}));
  }
  reveal('.how .wrap > h2, .how .sub2', '.how');
  reveal('.steps li', '.steps', { y: 40, stagger: 0.12 });
  reveal('#checker .head > *', '#checker');

  // Checker: headline figures count up and margin bars grow the first time they come into view.
  // The checker re-renders these on every change, so this runs once and never fights it.
  var figs = $('#figs');
  if (figs) ST.create({ trigger: figs, start: 'top 85%', once: true, onEnter: function(){
    $$('.fig1 b', figs).forEach(function(b){ countUp(b); });
  }});
  var barsBox = $('#bars');
  if (barsBox) ST.create({ trigger: barsBox, start: 'top 85%', once: true, onEnter: function(){
    // The bars have a CSS width transition for live edits; switch it off while GSAP draws them.
    gsap.from($$('.fill', barsBox), { width: 0, duration: 0.9, ease: 'power2.out', stagger: 0.05,
      onStart: function(){ this.targets().forEach(function(el){ el.style.transition = 'none'; }); },
      onComplete: function(){ this.targets().forEach(function(el){ el.style.transition = ''; }); } });
    gsap.from($$('.tl', barsBox), { autoAlpha: 0, duration: 0.4, delay: 0.5 });
  }});
  reveal('#fixes > li', '#fixes', { x: 24, y: 0 });
  reveal('.sitefoot2 .in > *', '.sitefoot2', { y: 20, stagger: 0.08 });

  // Guide pages: each section heading, worked table and call-to-action lifts in as it arrives.
  if (!hero) $$('main h2, main .formula, main .scroll, main .cta, main .cards > li').forEach(function(el){ reveal([el], el); });

  window.addEventListener('load', function(){ ST.refresh(); });
  // If the visitor turns on reduced motion mid-visit, stop everything and show the page as is.
  if (reduce && reduce.addEventListener) reduce.addEventListener('change', function(e){
    if (!e.matches) return;
    if (lenis) lenis.destroy();
    ST.getAll().forEach(function(t){ t.kill(); });
    gsap.globalTimeline.getChildren().forEach(function(t){ t.progress(1).kill(); });
  });
})();
