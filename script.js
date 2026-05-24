(function () {
  var STORAGE_KEY = "theme-preference";
  var body = document.body;
  var btn = document.getElementById("mode-toggle");
  var icon = btn.querySelector(".icon");
  var label = btn.querySelector(".label");

  function applyTheme(dark) {
    if (dark) {
      body.classList.add("dark");
      icon.textContent = "☀️";
      label.textContent = "Light Mode";
      btn.setAttribute("aria-label", "Switch to light mode");
    } else {
      body.classList.remove("dark");
      icon.textContent = "🌙";
      label.textContent = "Dark Mode";
      btn.setAttribute("aria-label", "Switch to dark mode");
    }
  }

  function isDark() {
    return body.classList.contains("dark");
  }

  // Determine initial theme: saved preference → system preference → light
  var saved = localStorage.getItem(STORAGE_KEY);
  if (saved !== null) {
    applyTheme(saved === "dark");
  } else if (
    window.matchMedia &&
    window.matchMedia("(prefers-color-scheme: dark)").matches
  ) {
    applyTheme(true);
  }

  // Toggle on click
  btn.addEventListener("click", function () {
    var nowDark = !isDark();
    applyTheme(nowDark);
    localStorage.setItem(STORAGE_KEY, nowDark ? "dark" : "light");
  });

  // React to system preference changes (when no manual override)
  if (window.matchMedia) {
    window
      .matchMedia("(prefers-color-scheme: dark)")
      .addEventListener("change", function (e) {
        if (!localStorage.getItem(STORAGE_KEY)) {
          applyTheme(e.matches);
        }
      });
  }
})();
