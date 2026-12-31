// Phone menu
(function () {
  var button = document.querySelector('.menu-button'), menu = document.getElementById('menu');
  function set(open) { menu.hidden = !open; button.setAttribute('aria-expanded', open); }
  button.addEventListener('click', function () { set(menu.hidden); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !menu.hidden) { set(false); button.focus(); } });
  // Coming back with the browser's Back button should not find the menu still open.
  window.addEventListener('pageshow', function () { set(false); });
})();

// Homepage forecast chart: scrolling draws it week by week, and moving the slider takes over.
(function () {
  var chart = document.querySelector('.chart');
  if (!chart) return;
  // $M by week, read off the Forecast page of the report. Week 8 and the quota are exact; earlier weeks are close readings.
  var model = [9.43, 9.17, 9.03, 9.18, 9.40, 9.29, 9.13, 8.55];
  var crm = [9.03, 9.29, 9.83, 10.1, 10.33, 10.61, 11.1, 10.8];
  var high = [12.15, 11.88, 11.41, 11.53, 11.67, 11.39, 10.88, 10.12];
  var low = [7.24, 6.98, 7.06, 7.22, 7.51, 7.47, 7.61, 7.24];
  var quota = 8.91, held = false, frame = 0, last = 0;
  var still = matchMedia('(prefers-reduced-motion: reduce)');
  var slider = document.getElementById('week'), root = chart.closest('.forecast');
  var $ = function (s) { return root.querySelector(s); };
  var x = function (week) { return +((week - 1) / 12 * 100).toFixed(2); };
  var y = function (v) { return +((12.5 - v) / 6 * 100).toFixed(2); };

  function gap(v) {
    var g = Math.round((v / quota - 1) * 100);
    return g === 0 ? 'On quota' : Math.abs(g) + '% ' + (g > 0 ? 'above' : 'below') + ' quota';
  }
  function draw(pos) {
    if (pos === last) return;
    last = pos;
    var n = Math.floor(pos), i = n - 1, part = pos - n;
    var at = function (a) { return part ? a[i] + (a[n] - a[i]) * part : a[i]; };
    var points = function (a) {
      var list = a.slice(0, n).map(function (v, k) { return x(k + 1) + ',' + y(v); });
      if (part) list.push(x(pos) + ',' + y(at(a)));
      return list;
    };
    $('.crm').setAttribute('points', points(crm).join(' '));
    $('.mod').setAttribute('points', points(model).join(' '));
    $('.band').setAttribute('points', points(high).concat(points(low).reverse()).join(' '));
    // Keep the two labels apart where the lines cross.
    var c = y(at(crm)), m = y(at(model)), cl = c, ml = m;
    if (Math.abs(c - m) < 7) { var mid = (c + m) / 2, side = c < m ? 1 : -1; cl = mid - 3.5 * side; ml = mid + 3.5 * side; }
    [['.dot-crm', c], ['.dot-mod', m], ['.label-crm', cl], ['.label-mod', ml]].forEach(function (p) {
      $(p[0]).style.left = x(pos) + '%'; $(p[0]).style.top = p[1] + '%';
    });
    $('[data-crm]').textContent = '$' + crm[i].toFixed(1) + 'M';
    $('[data-model]').textContent = '$' + model[i].toFixed(2) + 'M';
    $('[data-crm-gap]').textContent = gap(crm[i]);
    $('[data-model-gap]').textContent = gap(model[i]);
    $('[data-week]').textContent = n;
    if (!held) slider.value = n;
  }
  function follow() {
    frame = 0;
    if (held) return;
    var h = window.innerHeight, p = still.matches ? 1 : Math.min(1, Math.max(0, (h * 0.88 - chart.getBoundingClientRect().top) / (h * 0.62)));
    draw(Math.round((1 + 7 * p) * 50) / 50);
  }
  function queue() { if (!frame) frame = requestAnimationFrame(follow); }
  window.addEventListener('scroll', queue, { passive: true });
  window.addEventListener('resize', queue);
  still.addEventListener('change', queue);
  slider.addEventListener('input', function () { held = true; draw(Number(slider.value)); });
  follow();
})();
