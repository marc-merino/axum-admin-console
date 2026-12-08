// Loaded in the head, before anything is painted: applies the stored theme,
// or the system's when none is stored.
(function () {
  var root = document.documentElement;
  var stored = null;
  try { stored = localStorage.getItem('admin-theme'); } catch (error) { /* storage is off */ }
  var dark = stored ? stored === 'dark' : window.matchMedia('(prefers-color-scheme: dark)').matches;
  root.dataset.theme = dark ? 'dark' : 'light';

  document.addEventListener('DOMContentLoaded', function () {
    // The theme button switches the theme and remembers the choice.
    var button = document.getElementById('theme-toggle');
    if (button) {
      button.hidden = false;
      button.addEventListener('click', function () {
        var next = root.dataset.theme === 'dark' ? 'light' : 'dark';
        root.dataset.theme = next;
        try { localStorage.setItem('admin-theme', next); } catch (error) { /* storage is off */ }
      });
    }

    // Checks every row box of a list when its header box is checked.
    var toggle = document.getElementById('action-toggle');
    if (toggle) {
      toggle.addEventListener('change', function (event) {
        document.querySelectorAll('.action-select').forEach(function (box) {
          box.checked = event.target.checked;
        });
      });
    }

    // Closes an open filter menu on a click outside it, and on Escape.
    var menus = document.querySelectorAll('#changelist-filter details');
    function close(except) {
      menus.forEach(function (menu) {
        if (menu !== except) { menu.open = false; }
      });
    }
    document.addEventListener('click', function (event) {
      close(event.target.closest ? event.target.closest('#changelist-filter details') : null);
    });
    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { close(null); }
    });
  });
})();
