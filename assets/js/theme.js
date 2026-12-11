(function () {
  var root = document.documentElement;
  var KEY = "ga-theme";
  var themes = ["glass", "material", "balkan"];
  var themeColors = {
    glass: "#07070d",
    material: "#fff8f6",
    balkan: "#090808"
  };
  var theme = "glass";

  try {
    var saved = window.localStorage.getItem(KEY);
    if (themes.indexOf(saved) !== -1) theme = saved;
  } catch (error) {
    /* localStorage może być zablokowany — zostaje motyw domyślny */
  }

  root.setAttribute("data-theme", theme);
  root.classList.add("js");

  function setThemeColor(name) {
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta && themeColors[name]) meta.setAttribute("content", themeColors[name]);
  }

  setThemeColor(theme);

  document.addEventListener("DOMContentLoaded", function () {
    var buttons = document.querySelectorAll("[data-theme-choice]");

    function syncButtons() {
      for (var i = 0; i < buttons.length; i++) {
        var isCurrent = buttons[i].getAttribute("data-theme-choice") === root.getAttribute("data-theme");
        buttons[i].setAttribute("aria-pressed", String(isCurrent));
      }
    }

    for (var i = 0; i < buttons.length; i++) {
      buttons[i].addEventListener("click", function () {
        var next = this.getAttribute("data-theme-choice");
        if (themes.indexOf(next) === -1) return;
        root.setAttribute("data-theme", next);
        setThemeColor(next);
        try {
          window.localStorage.setItem(KEY, next);
        } catch (error) {
          /* zapis jest opcjonalny */
        }
        syncButtons();
      });
    }

    syncButtons();

    window.addEventListener("storage", function (event) {
      if (event.key !== KEY || themes.indexOf(event.newValue) === -1) return;
      root.setAttribute("data-theme", event.newValue);
      setThemeColor(event.newValue);
      syncButtons();
    });
  });
})();
