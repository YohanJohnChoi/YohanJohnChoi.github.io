(function () {
  var app = document.getElementById('app');
  var buttons = document.querySelectorAll('.lang button');

  function setLang(lang) {
    app.dataset.lang = lang;
    document.documentElement.lang = lang;
    buttons.forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.set === lang)); });
    try { localStorage.setItem('resume-lang', lang); } catch (e) {}
  }

  var saved = null;
  try { saved = localStorage.getItem('resume-lang'); } catch (e) {}
  setLang(saved === 'en' ? 'en' : 'ko');

  buttons.forEach(function (b) {
    b.addEventListener('click', function () { setLang(b.dataset.set); });
  });

  // Open a project when its anchor is linked directly (e.g. #trinity)
  function openFromHash() {
    var el = location.hash && document.getElementById(location.hash.slice(1));
    if (el && el.tagName === 'DETAILS') el.open = true;
  }
  openFromHash();
  window.addEventListener('hashchange', openFromHash);

  var copyBtn = document.getElementById('copy-email');
  if (!copyBtn) return;
  copyBtn.addEventListener('click', function () {
    var email = document.getElementById('email');
    var label = app.dataset.lang === 'en' ? 'Copied' : '복사됨';
    function done() {
      var original = copyBtn.innerHTML;
      copyBtn.textContent = label;
      setTimeout(function () { copyBtn.innerHTML = original; }, 1500);
    }
    function selectText() {
      var range = document.createRange();
      range.selectNodeContents(email);
      var sel = window.getSelection();
      sel.removeAllRanges();
      sel.addRange(range);
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(email.textContent).then(done, selectText);
    } else {
      selectText();
    }
  });
})();
