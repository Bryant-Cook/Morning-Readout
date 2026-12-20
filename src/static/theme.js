// theme.js
// The Dark mode button. The inline script at the top of <body> sets the
// .dark-theme class before the first paint; this keeps the button in step.
(function () {
  var button = document.querySelector(".theme-toggle");
  if (!button) return;
  function sync() {
    button.setAttribute("aria-pressed", String(document.body.classList.contains("dark-theme")));
  }
  button.addEventListener("click", function () {
    var dark = document.body.classList.toggle("dark-theme");
    try {
      localStorage.setItem("theme", dark ? "dark" : "light");
    } catch (e) {
      // Private mode: the choice lasts for this page only.
    }
    sync();
  });
  sync();
})();
