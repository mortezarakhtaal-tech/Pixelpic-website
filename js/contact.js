(function () {
  var ENDPOINT = 'https://script.google.com/macros/s/AKfycbwzBWJ_Ot9_PPxe9SYOlaP2ZiPTK9wZBdzruuJrWvzBoymMHqxhT4UHeE1p7TET0yhs/exec';
  var form = document.getElementById('contact-form');
  if (!form) return;
  var box = form.parentNode;
  var done = box.querySelector('.w-form-done');
  var fail = box.querySelector('.w-form-fail');
  var button = form.querySelector('input[type="submit"]');
  var label = button.value;
  var started = Date.now();
  var value = function (id) { return document.getElementById(id).value.trim(); };

  form.addEventListener('submit', function (event) {
    event.preventDefault();
    if (button.disabled) return;
    button.disabled = true;
    button.value = 'Sending...';
    done.style.display = 'none';
    fail.style.display = 'none';

    var controller = new AbortController();
    var timer = setTimeout(function () { controller.abort(); }, 30000);

    // Plain text body: a simple request that needs no CORS preflight.
    fetch(ENDPOINT, {
      method: 'POST',
      credentials: 'omit',
      signal: controller.signal,
      body: JSON.stringify({
        name: value('name'),
        email: value('email'),
        subject: value('Subject'),
        message: value('Message'),
        website: value('website'),
        elapsed: Date.now() - started
      })
    }).then(function (response) {
      return response.json();
    }).then(function (result) {
      if (!result.ok) throw new Error(result.error);
      form.style.display = 'none';
      done.style.display = 'block';
    }).catch(function () {
      fail.style.display = 'block';
    }).then(function () {
      clearTimeout(timer);
      button.disabled = false;
      button.value = label;
    });
  });
})();
