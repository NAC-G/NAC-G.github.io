// ============================================================
// Natural Alternatives — mobile nav toggle only (this page is a
// division hub, no form/FAQ machinery needed).
// ============================================================
(function () {
  'use strict';

  // Seasonal status chips follow the calendar so they never go stale.
  // Firewood: in season Sep–Mar. Landscape: weekly season mid-May–Oct,
  // otherwise quoting for the coming season.
  var now = new Date();
  var m = now.getMonth() + 1; // 1–12
  var fw = document.querySelector('[data-season="firewood"]');
  if (fw) fw.textContent = (m >= 9 || m <= 3) ? 'In Season' : 'Off Season';
  var ls = document.querySelector('[data-season="landscape"]');
  if (ls) {
    var inSeason = (m === 5 && now.getDate() >= 15) || (m >= 6 && m <= 10);
    var next = m >= 11 ? now.getFullYear() + 1 : now.getFullYear();
    ls.textContent = inSeason ? 'In Season' : 'Quoting ' + next;
  }

  var navToggle = document.getElementById('navToggle');
  var navLinks = document.getElementById('navLinks');
  if (navToggle && navLinks) {
    navToggle.addEventListener('click', function () {
      var open = navLinks.classList.toggle('open');
      navToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    navLinks.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () {
        navLinks.classList.remove('open');
        navToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }
})();
