// Download button for the visitor's system, latest version from GitHub, image zoom and fade-in on scroll.
(function () {
  var REL = "https://github.com/Dotngnix/tankg-control-center-releases/releases/latest/download/";
  var ua = navigator.userAgent, os = null, label = null;
  if (/Android/i.test(ua)) { os = "android"; label = "para Android"; }
  else if (/Windows/i.test(ua)) { os = "windows"; label = "para Windows"; }
  else if (/Ubuntu|Debian|Mint/i.test(ua)) { os = "deb"; label = "para Ubuntu / Debian"; }
  else if (/Linux/i.test(ua) && !/CrOS/i.test(ua)) { os = "linux"; label = "para Linux"; }
  if (os) {
    var card = document.querySelector('.dl[data-os="' + os + '"]');
    var main = document.getElementById("dl-main");
    if (card && main) {
      card.classList.add("mine");
      main.href = card.href;
      main.textContent = "⬇ Descargar gratis " + label;
    }
  }
  fetch("https://api.github.com/repos/Dotngnix/tankg-control-center-releases/releases/latest")
    .then(function (r) { return r.ok ? r.json() : null; })
    .then(function (j) { if (j && j.tag_name) document.getElementById("ver").textContent = j.tag_name.replace(/^v/, ""); })
    .catch(function () {});
  var box = document.getElementById("lightbox"), big = box.querySelector("img");
  document.querySelectorAll("img.zoom, .hero-shot img").forEach(function (img) {
    img.addEventListener("click", function () { big.src = img.src; big.alt = img.alt; box.hidden = false; });
  });
  box.addEventListener("click", function () { box.hidden = true; });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") box.hidden = true; });
  var els = document.querySelectorAll("section:not(.hero), .cards article");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
    }, { threshold: 0.12 });
    els.forEach(function (el) { el.classList.add("reveal"); io.observe(el); });
  }
  var v = document.querySelector("#demo video");
  if (v && "IntersectionObserver" in window) {
    new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) v.play().catch(function () {}); else v.pause(); });
    }, { threshold: 0.5 }).observe(v);
  }
})();
