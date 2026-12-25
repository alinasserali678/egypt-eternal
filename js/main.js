/* مصر الخالدة — small progressive-enhancement script (no dependencies) */
(function () {
  "use strict";

  /* ---- ضع كود موقعك في goatcounter.com هنا ليعمل العداد عبر حسابك ----
     مثال:  var GOATCOUNTER = "egypt-eternal";                                  */
  var GOATCOUNTER = "";

  /* عدّاد احتياطي يعمل بلا حساب: abacus.jasoncameron.dev (مجاني، بلا تسجيل) */
  var FALLBACK = {
    hit: "https://abacus.jasoncameron.dev/hit/egypt-eternal-site/visits",
    get: "https://abacus.jasoncameron.dev/get/egypt-eternal-site/visits"
  };

  var d = document;

  /* ---------- قائمة الجوال ---------- */
  var toggle = d.querySelector(".nav-toggle");
  var nav = d.querySelector(".nav");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
  }

  /* ---------- عدّاد الزوار ---------- */
  var out = d.getElementById("visitor-count");
  if (out) {
    var seen = false;
    try { seen = sessionStorage.getItem("ee-visit") === "1"; } catch (e) { seen = false; }

    function show(n) {
      if (typeof n !== "number" || !isFinite(n)) throw new Error("bad value");
      out.textContent = n.toLocaleString("en-US");
      out.removeAttribute("data-state");
    }
    function fail() {
      out.textContent = "—";
      out.setAttribute("data-state", "off");
      var note = d.getElementById("visitor-note");
      if (note) note.textContent = "تعذّر تحميل العدّاد الآن، جرّب تحديث الصفحة بعد قليل.";
    }

    if (GOATCOUNTER) {
      var s = d.createElement("script");
      s.async = true;
      s.src = "https://gc.zgo.at/count.js";
      s.setAttribute("data-goatcounter", "https://" + GOATCOUNTER + ".goatcounter.com/count");
      d.body.appendChild(s);
      fetch("https://" + GOATCOUNTER + ".goatcounter.com/counter/TOTAL.json")
        .then(function (r) { return r.json(); })
        .then(function (j) { show(Number(j.count)); })
        .catch(fail);
    } else {
      var url = seen ? FALLBACK.get : FALLBACK.hit;
      fetch(url)
        .then(function (r) { if (!r.ok) throw new Error("http"); return r.json(); })
        .then(function (j) {
          show(Number(j.value));
          try { sessionStorage.setItem("ee-visit", "1"); } catch (e) {}
        })
        .catch(fail);
    }
  }

  /* ---------- تكبير صور المعرض ---------- */
  var dlg = d.getElementById("lightbox");
  if (dlg && typeof dlg.showModal === "function") {
    var big = dlg.querySelector("img");
    var cap = dlg.querySelector("figcaption");
    d.querySelectorAll(".gallery figure").forEach(function (fig) {
      var img = fig.querySelector("img");
      if (!img) return;
      fig.setAttribute("tabindex", "0");
      fig.setAttribute("role", "button");
      fig.setAttribute("aria-label", "تكبير: " + (img.alt || "صورة"));
      function open() {
        big.src = img.currentSrc || img.src;
        big.alt = img.alt || "";
        cap.textContent = fig.querySelector("figcaption") ? fig.querySelector("figcaption").textContent : "";
        dlg.showModal();
      }
      fig.addEventListener("click", open);
      fig.addEventListener("keydown", function (e) {
        if (e.key === "Enter" || e.key === " ") { e.preventDefault(); open(); }
      });
    });
    dlg.addEventListener("click", function (e) {
      if (e.target === dlg || e.target.closest(".lightbox__close")) dlg.close();
    });
  }

  /* ---------- السنة في التذييل ---------- */
  var y = d.getElementById("year");
  if (y) y.textContent = String(new Date().getFullYear());
})();
