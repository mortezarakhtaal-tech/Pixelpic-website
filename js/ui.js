/* Header comes back while scrolling up, project covers never stay closed */
(function () {
  var nav = document.querySelector('.navbar.w-nav');
  if (nav) {
    var home = nav.parentNode, after = nav.nextSibling, last = window.scrollY, up = 0, on = false, queued = false;
    var heads = document.querySelectorAll('.cv-head, .svc-head');
    var isOpen = function () { return !!nav.querySelector('.w--open'); };
    var dark = function () {
      var els = document.elementsFromPoint(window.innerWidth / 2, nav.offsetHeight + 4);
      for (var i = 0; i < els.length; i++) {
        if (nav.contains(els[i]) || els[i].offsetWidth < window.innerWidth * .95) continue;
        var m = getComputedStyle(els[i]).backgroundColor.match(/[\d.]+/g);
        if (m && (m.length < 4 || +m[3] > .5)) return +m[0] + +m[1] + +m[2] < 300;
      }
      return false;
    };
    /* a section title that stays on top keeps its place */
    var taken = function () {
      for (var i = 0; i < heads.length; i++) {
        var b = heads[i].getBoundingClientRect();
        if (getComputedStyle(heads[i]).position === 'sticky' && b.top < nav.offsetHeight && b.bottom > 0) return true;
      }
      return false;
    };
    var set = function (v) {
      if (v === on) return;
      on = v;
      /* the first section lies under the others, so the floating header moves out of it */
      if (v) document.body.appendChild(nav); else home.insertBefore(nav, after);
      nav.classList.toggle('is-back', v);
    };
    var update = function () {
      queued = false;
      var y = window.scrollY, d = y - last;
      last = y;
      if (isOpen()) return;
      if (y < 8 || (!on && y < window.innerHeight * .6)) { up = 0; set(false); nav.classList.remove('is-on-dark'); return; }
      up = d < 0 ? up - d : 0;
      if (d > 2 || taken()) set(false);
      else if (up > 50) set(true);
      if (on) nav.classList.toggle('is-on-dark', dark());
    };
    window.addEventListener('scroll', function () { if (!queued) { queued = true; requestAnimationFrame(update); } }, { passive: true });
  }

  /* after a jump or a very fast swipe a cover can stay shut: open it */
  var covers = document.querySelectorAll('.image-reveal-block');
  if (covers.length && 'IntersectionObserver' in window) {
    var groups = [];
    covers.forEach(function (c) { if (groups.indexOf(c.parentNode) < 0) groups.push(c.parentNode); });
    var shut = function (g) {
      var b = g.querySelectorAll('.image-reveal-block');
      return [].every.call(b, function (x) {
        var m = new DOMMatrixReadOnly(getComputedStyle(x).transform), r = x.getBoundingClientRect();
        return Math.abs(m.m41) < 1 && Math.abs(m.m42) < 1 && m.a > .99 && m.d > .99 && r.height > 1 && r.width > 1;
      });
    };
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        clearTimeout(e.target.pxT);
        if (e.isIntersecting) e.target.pxT = setTimeout(function () { if (shut(e.target)) e.target.classList.add('is-open'); }, 1600);
      });
    }, { threshold: .35 });
    groups.forEach(function (g) { io.observe(g); });
  }
})();
