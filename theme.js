// Light or dark, as in DaftarFlow: follows the device until the visitor chooses, then the
// choice is remembered in this browser. The button shows the theme it switches to.
(function () {
  var KEY = "daftarflow.theme";
  var media = window.matchMedia ? window.matchMedia("(prefers-color-scheme: dark)") : null;
  function chosen() { try { var v = localStorage.getItem(KEY); return v === "light" || v === "dark" ? v : null; } catch (e) { return null; } }
  function current() { return chosen() || (media && media.matches ? "dark" : "light"); }
  function paint() {
    var t = current();
    document.documentElement.setAttribute("data-theme", t);
    var b = document.querySelector(".theme-toggle");
    if (b) {
      var next = t === "dark" ? "light" : "dark";
      b.setAttribute("aria-label", "Switch to the " + next + " theme");
      b.setAttribute("title", "Switch to the " + next + " theme");
      b.dataset.show = t === "dark" ? "sun" : "moon";
    }
  }
  paint();
  if (media && media.addEventListener) media.addEventListener("change", function () { if (!chosen()) paint(); });
  document.addEventListener("DOMContentLoaded", function () {
    paint();
    var b = document.querySelector(".theme-toggle");
    if (b) b.addEventListener("click", function () {
      var next = current() === "dark" ? "light" : "dark";
      try { localStorage.setItem(KEY, next); } catch (e) { /* not remembered; still applies */ }
      document.documentElement.classList.add("theme-anim");
      paint();
      setTimeout(function () { document.documentElement.classList.remove("theme-anim"); }, 450);
    });
  });
})();
