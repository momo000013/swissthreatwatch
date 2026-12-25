/* Bouton « ↑ Top » : apparaît après 600 px de défilement. */
(function () {
  var a = document.createElement("a");
  a.href = "#"; a.textContent = "↑ Top"; a.setAttribute("aria-label", "Back to top");
  var s = a.style;
  s.display = "none"; s.position = "fixed"; s.right = "18px"; s.bottom = "18px"; s.zIndex = "999";
  s.padding = "10px 14px"; s.border = "1px solid #3a4656"; s.borderRadius = "10px"; s.background = "#121821";
  s.color = "#e6edf3"; s.font = "14px Inter,Segoe UI,Arial,sans-serif"; s.textDecoration = "none";
  s.boxShadow = "0 4px 14px rgba(0,0,0,.4)";
  a.addEventListener("click", function (e) { e.preventDefault(); window.scrollTo({ top: 0, behavior: "smooth" }); });
  function f() { s.display = window.scrollY > 600 ? "block" : "none"; }
  function go() { document.body.appendChild(a); window.addEventListener("scroll", f, { passive: true }); f(); }
  if (document.body) go(); else document.addEventListener("DOMContentLoaded", go);
})();
