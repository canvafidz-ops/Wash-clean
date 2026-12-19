(function () {
  'use strict';
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  var yr = $('#yr'); if (yr) yr.textContent = new Date().getFullYear();
  var burger = $('#burger'), nav = $('#nav');
  function closeNav() { nav.classList.remove('is-open'); burger.setAttribute('aria-expanded', 'false'); }
  burger.addEventListener('click', function () {
    var o = nav.classList.toggle('is-open'); burger.setAttribute('aria-expanded', o ? 'true' : 'false');
  });
  $$('a', nav).forEach(function (a) { a.addEventListener('click', closeNav); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeNav(); });

  /* estimasi kiloan */
  var cfg = { wa: '', price: 5000 };
  try { cfg = JSON.parse($('#cfg').textContent); } catch (e) {}
  var kg = $('#kg'), total = $('#total'), cwa = $('#calcwa');
  function rp(n) { return 'Rp ' + String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, '.'); }
  function val() { var w = parseFloat(String(kg.value).replace(',', '.')); return (isNaN(w) || w < 1) ? 1 : w; }
  function calc() {
    var w = val(), sum = w * cfg.price; total.textContent = rp(sum);
    var msg = 'Halo Wash Clean, saya ingin laundry kiloan sekitar ' + String(w).replace('.', ',') + ' kg (estimasi mulai ' + rp(sum) + '). Boleh tahu harga dan estimasi selesainya?';
    cwa.setAttribute('href', 'https://wa.me/' + cfg.wa + '?text=' + encodeURIComponent(msg));
  }
  if (kg) {
    kg.addEventListener('input', calc);
    kg.addEventListener('blur', function () { kg.value = val(); calc(); });
    $('#dec').addEventListener('click', function () { kg.value = Math.max(1, val() - 1); calc(); });
    $('#inc').addEventListener('click', function () { kg.value = val() + 1; calc(); });
    calc();
  }
})();
