(function () {
  var b = document.querySelector('.video-consent');
  if (!b) return;
  b.addEventListener('click', function () {
    var f = document.createElement('iframe');
    f.className = 'embedly-embed';
    f.src = 'https://www.youtube-nocookie.com/embed/' + b.getAttribute('data-video') + '?autoplay=1';
    f.title = 'Demo reel by Morteza Rakhtala';
    f.allow = 'autoplay; fullscreen; encrypted-media; picture-in-picture';
    f.allowFullscreen = true;
    b.parentNode.replaceChild(f, b);
  });
})();
