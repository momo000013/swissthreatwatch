/* Flèche « remonter » identique à celle des pages d'accueil (#totop), ajoutée aux pages qui n'en ont pas. */
(function () {
  if (document.getElementById("totop") || document.getElementById("ttw-top")) return;
  var h = location.hostname.replace(/^www\./, "");
  var bg = { "exploitwatch.net": "#2f81f7", "swissthreatwatch.ch": "#14b8a6", "aithreatwatch.net": "#8b5cf6",
             "thethreatwatch.com": "linear-gradient(135deg,#58a6ff,#a78bfa 55%,#2dd4bf)" }[h] || "#2f81f7";
  var b = document.createElement("button");
  b.id = "ttw-top"; b.type = "button"; b.textContent = "↑"; b.setAttribute("aria-label", "Back to top"); b.title = "Back to top";
  var s = b.style;
  s.position = "fixed"; s.right = "20px"; s.bottom = "20px"; s.zIndex = "60"; s.width = "44px"; s.height = "44px";
  s.borderRadius = "50%"; s.border = "0"; s.background = bg; s.color = "#fff"; s.font = "600 20px Inter,Segoe UI,Arial,sans-serif";
  s.cursor = "pointer"; s.boxShadow = "0 6px 20px rgba(0,0,0,.35)"; s.transition = ".2s"; s.opacity = "0"; s.pointerEvents = "none";
  b.addEventListener("click", function () { window.scrollTo({ top: 0, behavior: "smooth" }); });
  function f() { var on = window.scrollY > 400; s.opacity = on ? "1" : "0"; s.pointerEvents = on ? "auto" : "none"; }
  function go() { document.body.appendChild(b); window.addEventListener("scroll", f, { passive: true }); f(); }
  if (document.body) go(); else document.addEventListener("DOMContentLoaded", go);
})();
