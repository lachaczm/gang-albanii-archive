(function () {
  var isEnglish = document.documentElement.lang === "en";
  var toggle = document.querySelector(".menu-toggle");
  var menu = document.getElementById("site-menu");

  function closeMenu() {
    if (!menu || !toggle) return;
    menu.classList.remove("is-open");
    toggle.setAttribute("aria-expanded", "false");
  }

  if (toggle && menu) {
    toggle.addEventListener("click", function () {
      var isOpen = menu.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", String(isOpen));
    });

    menu.addEventListener("click", function (event) {
      if (event.target.closest("a")) closeMenu();
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && menu.classList.contains("is-open")) {
        closeMenu();
        toggle.focus();
      }
    });

    document.addEventListener("click", function (event) {
      if (!menu.classList.contains("is-open")) return;
      if (menu.contains(event.target) || toggle.contains(event.target)) return;
      closeMenu();
    });

    window.addEventListener("resize", function () {
      if (window.innerWidth > 920) closeMenu();
    });
  }

  document.addEventListener("click", function (event) {
    var playButton = event.target.closest(".video-play");
    if (playButton) {
      var card = playButton.closest(".video-card");
      var videoId = card && card.getAttribute("data-video-id");
      if (!videoId) return;

      var title = card.getAttribute("data-video-title") || (isEnglish ? "Music video" : "Teledysk");
      var frame = document.createElement("iframe");
      frame.src = "https://www.youtube-nocookie.com/embed/" + encodeURIComponent(videoId) + "?autoplay=1&rel=0";
      frame.title = title + (isEnglish ? " — music video (YouTube)" : " — teledysk (YouTube)");
      frame.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";
      frame.allowFullscreen = true;
      frame.loading = "lazy";

      card.innerHTML = "";
      card.appendChild(frame);
      card.classList.add("is-playing");
      return;
    }

    var spotifyButton = event.target.closest("[data-spotify-load]");
    if (spotifyButton) {
      var shell = spotifyButton.closest(".embed-shell");
      var src = spotifyButton.getAttribute("data-spotify-load");
      if (!shell || !src) return;

      var spotifyFrame = document.createElement("iframe");
      spotifyFrame.src = src;
      spotifyFrame.title = isEnglish ? "Spotify player — Gang Albanii" : "Odtwarzacz Spotify — Gang Albanii";
      spotifyFrame.loading = "lazy";
      spotifyFrame.allow = "autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture";

      shell.innerHTML = "";
      shell.appendChild(spotifyFrame);
    }
  });

  var years = document.querySelectorAll("[data-year]");
  for (var i = 0; i < years.length; i++) {
    years[i].textContent = String(new Date().getFullYear());
  }
})();
