/* Hero logo: the dots pull together, swirl and settle back into the X, in step with the photos around it */
(function () {
  var svg = document.querySelector('.hero-x svg');
  var photo = document.querySelector('.header-card-item');
  if (!svg || !photo) return;
  var C = 300, LEN = 2500;
  var dots = [].map.call(svg.querySelectorAll('circle'), function (el) {
    var x = +el.getAttribute('cx') - C, y = +el.getAttribute('cy') - C;
    var ring = Math.round(Math.max(Math.abs(x), Math.abs(y)) / 85.714);
    return { el: el, x: x, y: y, r: +el.getAttribute('r'), ring: ring };
  });
  /* quarter turns per ring: every ring ends exactly on the X again */
  var turns = [0, -270, -180, -90];
  function clamp(v) { return v < 0 ? 0 : v > 1 ? 1 : v; }
  function inOut(v) { v = clamp(v); return v < .5 ? 4 * v * v * v : 1 - Math.pow(-2 * v + 2, 3) / 2; }
  function back(v) { v = clamp(v) - 1; return 1 + 2.4 * v * v * v + 1.4 * v * v; }
  function draw(t) {
    dots.forEach(function (d) {
      var lag = (3 - d.ring) * 70;
      var close = inOut((t - lag) / 700);
      var open = back((t - 1500 - lag) / 850);
      var k = 1 - .42 * close + .42 * open;
      var a = turns[d.ring] * inOut((t - 250 - lag) / 1450) * Math.PI / 180;
      var s = 1 - .36 * inOut((t + 60) / 520) + .36 * open;
      d.el.setAttribute('cx', (C + k * (d.x * Math.cos(a) - d.y * Math.sin(a))).toFixed(2));
      d.el.setAttribute('cy', (C + k * (d.x * Math.sin(a) + d.y * Math.cos(a))).toFixed(2));
      d.el.setAttribute('r', (d.r * s).toFixed(2));
    });
  }
  function photoScale() {
    var m = getComputedStyle(photo).transform.match(/matrix(3d)?\(([^)]+)/);
    if (!m) return 1;
    m = m[2].split(',');
    return Math.hypot(+m[0], +m[1]);
  }
  var start = 0, armed = true, visible = true, raf = 0;
  function frame(now) {
    raf = 0;
    if (start) {
      var t = now - start;
      if (t >= LEN) { draw(LEN * 2); start = 0; } else draw(t);
    } else {
      var s = photoScale();
      if (s > .998) armed = true;
      else if (armed) { armed = false; start = now; }
    }
    if (visible) raf = requestAnimationFrame(frame);
  }
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(function (e) {
      visible = e[e.length - 1].isIntersecting;
      if (visible && !raf) raf = requestAnimationFrame(frame);
    }).observe(svg);
  }
  raf = requestAnimationFrame(frame);
})();
