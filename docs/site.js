// The footswitches of the pedal, the download for the visitor's system, the latest version and the image zoom.
(function () {
  var en = document.documentElement.lang === "en", ua = navigator.userAgent;
  document.documentElement.classList.add("js");

  // A–D: each one shows its screen, as on the real pedal: number, letter and light
  var SEG = { A: "abcefg", B: "cdefg", C: "adef", D: "bcdeg" };
  var LED = { A: "#00c8ff", B: "#ffc800", C: "#ff3b30", D: "#ff3fa4" };
  var sw = [].slice.call(document.querySelectorAll(".sw")), pedal = document.querySelector(".pedal");
  function press(b, focus) {
    var k = b.dataset.sw;
    sw.forEach(function (o) {
      o.setAttribute("aria-selected", String(o === b));
      o.tabIndex = o === b ? 0 : -1;
      document.getElementById(o.getAttribute("aria-controls")).hidden = o !== b;
    });
    pedal.style.setProperty("--led", LED[k]);
    pedal.querySelectorAll(".letter polygon").forEach(function (p) { p.classList.toggle("on", SEG[k].indexOf(p.dataset.s) >= 0); });
    if (focus) b.focus();
  }
  sw.forEach(function (b, i) {
    b.addEventListener("click", function () { press(b); });
    b.addEventListener("keydown", function (e) {
      var step = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
      if (step) { e.preventDefault(); press(sw[(i + step + sw.length) % sw.length], true); }
    });
  });
  if (sw.length) press(sw[0]);

  var os = /Android/i.test(ua) ? ["android", "Android"] : /Windows/i.test(ua) ? ["windows", "Windows"]
    : /Ubuntu|Debian|Mint/i.test(ua) ? ["deb", "Ubuntu / Debian"] : /Linux/i.test(ua) && !/CrOS/i.test(ua) ? ["linux", "Linux"] : null;
  var row = os && document.querySelector('tr[data-os="' + os[0] + '"]'), main = document.getElementById("dl-main");
  if (row && main) {
    row.classList.add("mine");
    main.href = row.querySelector("a").href;
    main.textContent = (en ? "Download for " : "Descargar para ") + os[1];
  }
  fetch("https://api.github.com/repos/Dotngnix/tankrig/releases/latest")
    .then(function (r) { return r.ok ? r.json() : null; })
    .then(function (j) { if (j && j.tag_name) document.getElementById("ver").textContent = j.tag_name.replace(/^v/, ""); })
    .catch(function () {});

  var box = document.getElementById("lightbox"), big = box.querySelector("img");
  document.querySelectorAll(".view img, .shot").forEach(function (img) {
    img.addEventListener("click", function () { big.src = img.src; big.alt = img.alt; box.hidden = false; });
  });
  box.addEventListener("click", function () { box.hidden = true; });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") box.hidden = true; });
})();
