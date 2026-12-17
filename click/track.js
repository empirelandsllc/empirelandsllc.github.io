/* Counts clicks and sent forms. No cookies and no personal data: it only opens /click/<event> in a hidden frame.
   It never blocks or changes the link itself. */
(function () {
  var last = {};
  var parts = location.pathname.split('/').filter(Boolean);
  var page = parts.length ? parts[parts.length - 1] : 'home';
  function track(name) {
    try {
      var ev = (name + '/' + page).toLowerCase().replace(/[^a-z0-9\/-]/g, '-').slice(0, 90);
      var now = Date.now();
      if (last[ev] && now - last[ev] < 3000) return;
      last[ev] = now;
      var f = document.createElement('iframe');
      f.setAttribute('aria-hidden', 'true');
      f.tabIndex = -1;
      f.title = 'Click counter';
      f.style.cssText = 'position:absolute;left:-9999px;width:1px;height:1px;border:0';
      f.src = '/click/#' + ev;
      document.body.appendChild(f);
      setTimeout(function () { f.remove(); }, 30000);
    } catch (err) {}
  }
  window.elTrack = track;
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href]');
    if (!a) return;
    var h = a.href;
    if (h.indexOf('https://secure.geekpay.io/') === 0) track('reserve/' + h.split('/').pop().replace('down-payment-', ''));
    else if (a.protocol === 'tel:') track('call');
    else if (a.protocol === 'mailto:') track('email');
  }, true);
})();
