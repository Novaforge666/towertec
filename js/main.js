/* ==========================================================================
   TOWERTEC — shared behaviour
   ========================================================================== */
(function () {
  "use strict";

  var WHATSAPP = "254700433707";
  var EMAIL = "towertec.contractors@gmail.com";

  /* --- sticky nav shadow --- */
  var nav = document.querySelector(".site-nav");
  if (nav) {
    var onScroll = function () {
      if (window.scrollY > 8) nav.classList.add("scrolled");
      else nav.classList.remove("scrolled");
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  /* --- mobile menu --- */
  var toggle = document.querySelector(".nav-toggle");
  var menu = document.querySelector(".site-nav .nav-menu");
  if (toggle && menu) {
    var open = false;
    toggle.addEventListener("click", function () {
      open = !open;
      menu.classList.toggle("open", open);
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      toggle.querySelector(".icon-open").style.display = open ? "none" : "block";
      toggle.querySelector(".icon-close").style.display = open ? "block" : "none";
    });
    menu.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", function () {
        open = false;
        menu.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
        toggle.querySelector(".icon-open").style.display = "block";
        toggle.querySelector(".icon-close").style.display = "none";
      });
    });
    toggle.querySelectorAll(".icon-close").forEach(function (i) { i.style.display = "none"; });
  }

  /* --- active nav link (path-based) --- */
  (function () {
    var path = (window.location.pathname.split("/").pop() || "index.html").toLowerCase();
    if (path === "") path = "index.html";
    var links = Array.prototype.slice.call(document.querySelectorAll(".site-nav a"));
    links.forEach(function (l) {
      var href = (l.getAttribute("href") || "").toLowerCase().split("#")[0];
      if (!href) return;
      if (href === path || (path === "404.html" && href === "404.html")) l.classList.add("active");
      else l.classList.remove("active");
    });
  })();

  /* --- modal open/close (focus-managed) --- */
  var overlays = document.querySelectorAll(".modal-overlay");
  function closeModal(m) {
    m.classList.remove("open");
    document.body.style.overflow = "";
    if (m.__trigger) { try { m.__trigger.focus(); } catch (err) { /* ignore */ } m.__trigger = null; }
  }
  document.querySelectorAll("[data-modal-open]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var target = document.getElementById(btn.getAttribute("data-modal-open"));
      if (target) {
        target.classList.add("open");
        document.body.style.overflow = "hidden";
        target.__trigger = btn;
        var closeBtn = target.querySelector("[data-modal-close]");
        if (closeBtn) closeBtn.focus();
      }
    });
  });
  overlays.forEach(function (overlay) {
    overlay.addEventListener("click", function (e) { if (e.target === overlay) closeModal(overlay); });
    overlay.querySelectorAll("[data-modal-close]").forEach(function (x) {
      x.addEventListener("click", function () { closeModal(overlay); });
    });
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") overlays.forEach(closeModal);
  });

  /* --- enquiry form --- */
  var form = document.getElementById("enquiry-form");
  if (form) {
    var successBox = document.getElementById("form-success");
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var name = field("name"), phone = field("phone"), service = field("service");
      var date = field("date"), msg = field("message");

      if (!name || !phone || !msg) {
        form.reportValidity();
        return;
      }

      var text =
        "Hi Calpak & Towertec!  Requesting a quote / enquiry.\n\n" +
        "Name: " + name + "\n" +
        "Phone / WhatsApp: " + phone + "\n" +
        "Service: " + service + "\n" +
        (date ? "Preferred date / week: " + date + "\n" : "") +
        "\nMessage: " + msg + "\n\n" +
        "— Sent from towerteccoltd.co.ke";

      var wa = "https://wa.me/" + WHATSAPP + "?text=" + encodeURIComponent(text);
      var mailto = "mailto:" + EMAIL + "?subject=" + encodeURIComponent("Website enquiry — " + service) + "&body=" + encodeURIComponent(text);

      try { window.open(wa, "_blank", "noopener"); } catch (err) { /* ignore */ }

      if (successBox) {
        successBox.classList.add("show");
        successBox.innerHTML =
          '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>' +
          "<span>Opening WhatsApp to send your request. If nothing happens, tap the <a href=\"" + mailto + "\">email fallback</a> above or call us on +254 700 433 707.</span>";
      }
    });

    function field(id) {
      var el = document.getElementById(id);
      return el ? el.value.trim() : "";
    }
  }

  /* --- copy-to-clipboard helper for contact cards --- */
  document.querySelectorAll("[data-copy]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var val = btn.getAttribute("data-copy");
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(val).then(function () {
          flashCopied(btn);
        }).catch(function () { /* ignore */ });
      }
    });
  });
  function flashCopied(btn) {
    var orig = btn.textContent;
    btn.textContent = "Copied";
    btn.style.opacity = "0.7";
    setTimeout(function () { btn.textContent = orig; btn.style.opacity = "1"; }, 1400);
  }
})();

/* --- FAQ accordion --- */
(function () {
  "use strict";
  var items = document.querySelectorAll(".faq-item");
  items.forEach(function (item) {
    var btn = item.querySelector(".faq-btn");
    var answer = item.querySelector(".faq-a");
    if (!btn || !answer) return;
    btn.addEventListener("click", function () {
      var wasOpen = item.classList.contains("open");
      items.forEach(function (i) {
        i.classList.remove("open");
        var b = i.querySelector(".faq-btn");
        if (b) b.setAttribute("aria-expanded", "false");
      });
      if (!wasOpen) {
        item.classList.add("open");
        btn.setAttribute("aria-expanded", "true");
      }
    });
  });
})();
