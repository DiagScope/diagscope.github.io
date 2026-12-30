(function () {
  var root = document.documentElement;

  // The case: swap the code and the log together.
  var section = document.getElementById('case');
  var fix = document.getElementById('fix');
  fix.addEventListener('click', function () {
    var fixed = section.classList.toggle('fixed');
    fix.textContent = fixed ? fix.dataset.unfix : fix.dataset.fix;
  });

  // Copy buttons.
  document.querySelectorAll('.copy').forEach(function (button) {
    var label = button.textContent;
    var timer;
    button.addEventListener('click', function () {
      var code = button.parentNode.querySelector('code');
      function done() {
        button.textContent = button.dataset.done;
        clearTimeout(timer);
        timer = setTimeout(function () { button.textContent = label; }, 1800);
      }
      function select() { window.getSelection().selectAllChildren(code); }
      if (navigator.clipboard) navigator.clipboard.writeText(code.textContent).then(done, select); else select();
    });
  });

  // Tabs. Without JavaScript the four ways are simply listed one after the other.
  var list = document.querySelector('.tabs');
  var tabs = Array.prototype.slice.call(list.children);
  list.setAttribute('role', 'tablist');
  function open(tab) {
    tabs.forEach(function (other) {
      var on = other === tab;
      other.setAttribute('aria-selected', on);
      other.tabIndex = on ? 0 : -1;
      document.getElementById(other.hash.slice(1)).hidden = !on;
    });
  }
  tabs.forEach(function (tab, index) {
    var panel = document.getElementById(tab.hash.slice(1));
    tab.setAttribute('role', 'tab');
    tab.setAttribute('aria-controls', panel.id);
    panel.setAttribute('role', 'tabpanel');
    panel.setAttribute('aria-labelledby', tab.id);
    tab.addEventListener('click', function (event) { event.preventDefault(); open(tab); });
    tab.addEventListener('keydown', function (event) {
      var step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[event.key];
      if (event.key === ' ') { event.preventDefault(); open(tab); }
      if (!step) return;
      event.preventDefault();
      var next = tabs[(index + step + tabs.length) % tabs.length];
      open(next);
      next.focus();
    });
  });
  function fromHash() { return tabs.filter(function (tab) { return tab.hash === location.hash; })[0]; }
  open(fromHash() || tabs[0]);
  if (fromHash()) document.getElementById('usar').scrollIntoView();
  window.addEventListener('hashchange', function () { if (fromHash()) open(fromHash()); });

  // Theme.
  var theme = document.getElementById('theme');
  function name() { theme.textContent = root.dataset.theme === 'dark' ? theme.dataset.light : theme.dataset.dark; }
  theme.addEventListener('click', function () {
    var dark = root.dataset.theme !== 'dark';
    if (dark) root.dataset.theme = 'dark'; else delete root.dataset.theme;
    try { localStorage.setItem('diagscope-theme', dark ? 'dark' : 'light'); } catch (e) {}
    name();
  });
  name();
})();
