/* MarginPlate: runs in <head> before the first paint. Loaded without defer on purpose.
   1. Light/dark: applies a saved choice so there's no flash. With no saved choice the page follows
      the device setting through CSS light-dark(). The button is components/ThemeToggle.jsx.
   2. Dish Margin Checker: the page is pre-built showing the example dishes. If this browser has a
      saved menu, mark the page so home.css hides the live figures until React has swapped in the
      saved menu (it adds the mp-ready class), so the examples never flash up. */
(function(){
  var root = document.documentElement;
  var saved = null, menu = null;
  try { saved = localStorage.getItem('marginplate-theme'); menu = localStorage.getItem('marginplate-checker-v1'); } catch(e) {}
  if (saved === 'light' || saved === 'dark') root.setAttribute('data-theme', saved);
  if (menu) root.classList.add('mp-saved');
})();
