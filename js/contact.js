(function () {
  var form = document.getElementById('contact-form');
  if (!form) return;
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var v = function (id) { return document.getElementById(id).value.trim(); };
    var body = v('Message') + '\n\n' + v('name') + '\n' + v('email');
    window.location.href = 'mailto:mortezarakhtaal@gmail.com?subject=' + encodeURIComponent(v('Subject')) + '&body=' + encodeURIComponent(body);
    var done = form.parentNode.querySelector('.w-form-done');
    if (done) done.style.display = 'block';
  });
})();
