/* Buying, the free trial download, the contact form and the contacts - all from config.js */
(function () {
  "use strict";
  var C = window.SITE || {};
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var esc = function (t) {
    return String(t == null ? "" : t).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  };

  // ---------------------------------------------------------------- contacts
  $$("[data-site]").forEach(function (el) {
    var k = el.getAttribute("data-site"), v = C[k];
    if (!v) return;
    if (k === "email") el.innerHTML = '<a href="mailto:' + esc(v) + '">' + esc(v) + "</a>";
    else if (k === "phone") el.innerHTML = '<a href="tel:' + esc(v.replace(/[^\d+]/g, "")) + '">' + esc(v) + "</a>";
    else el.textContent = v;
  });
  $$("[data-site-row]").forEach(function (row) {
    if (!C[row.getAttribute("data-site-row")]) row.style.display = "none";
  });

  // ---------------------------------------------------------------- download (free trial)
  $$("[data-dl]").forEach(function (dl) {
    if (C.downloadUrl) { dl.href = C.downloadUrl; dl.setAttribute("download", ""); }
    else {
      dl.addEventListener("click", function (e) {
        e.preventDefault();
        var note = $("#dlnote");
        if (note) note.textContent = "The download opens very soon — leave your e-mail and we'll send it to you.";
        location.href = "index.html#contact";
      });
    }
  });
  $$("[data-href]").forEach(function (a) {          // links filled from config.js
    var v = C[a.getAttribute("data-href")];
    if (v) a.href = v; else a.style.display = "none";
  });
  $$("[data-copy]").forEach(function (b) {
    b.addEventListener("click", function () {
      var t = C[b.getAttribute("data-copy")] || "";
      var ok = function () { b.classList.add("copied"); setTimeout(function () { b.classList.remove("copied"); }, 1600); };
      if (navigator.clipboard) navigator.clipboard.writeText(t).then(ok, function () {});
    });
  });

  // ---------------------------------------------------------------- buying
  var back = $("#buy"), box = $("#buyBox");
  function close() { back.hidden = true; box.innerHTML = ""; document.body.style.overflow = ""; }
  function open(html) { box.innerHTML = html; back.hidden = false; document.body.style.overflow = "hidden"; }
  back.addEventListener("click", function (e) { if (e.target === back || e.target.closest("[data-close]")) close(); });
  addEventListener("keydown", function (e) { if (e.key === "Escape" && !back.hidden) close(); });

  $$("[data-buy]").forEach(function (b) {
    b.addEventListener("click", function () {
      var plan = b.getAttribute("data-buy"), name = b.getAttribute("data-name"), price = b.getAttribute("data-price");
      var card = (C.stripe || {})[plan];
      var mail = C.interacEmail;              // money only ever to the address set for it
      var withTax = (price * 1.13).toFixed(2);
      var h = '<button class="mx" data-close aria-label="Close">✕</button>' +
        "<h3>" + esc(name) + " — $" + esc(price) + " a month</h3>" +
        '<p class="muted">CAD, plus 13% HST ($' + withTax + "). Cancel any time.</p>" +
        '<div class="payopts">';
      if (card) {
        h += '<a class="payopt" href="' + esc(card) + '" target="_blank" rel="noopener">' +
          "<b>💳 Pay by card</b><span>Monthly, through Stripe. Your key arrives by e-mail.</span></a>";
      }
      if (mail) {
        h += '<div class="payopt"><b>🏦 Interac e-Transfer</b><span>Send <b>$' + withTax + "</b> to <b>" + esc(mail) +
          "</b> with the message <b>" + esc(name) + " — your e-mail</b>. We e-mail your key, usually within the hour on business days.</span></div>";
      }
      if (!card && !mail) {
        h += '<div class="payopt"><b>✉️ Write to us</b><span>Tell us the plan (<b>' + esc(name) + '</b>) and your e-mail' +
          (C.email ? ' — <a href="mailto:' + esc(C.email) + '?subject=' + encodeURIComponent("Just Relax Assistant - " + name + " plan") + '">' + esc(C.email) + "</a>" : "") +
          ' or the form at the bottom of this page. We send your key and an invoice, usually the same business day.</span></div>';
      }
      h += '</div><p class="muted small">Not sure yet? <a href="download.html">Try it free for 14 days</a> first.</p>';
      open(h);
    });
  });

  // ---------------------------------------------------------------- contact form
  var form = $("#form");
  if (form) {
    var clone = form.cloneNode(true);                 // drop the demo handler of site.js
    form.parentNode.replaceChild(clone, form);
    form = clone;
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var data = {};
      $$("input, textarea", form).forEach(function (el) {
        if (!el.name || (el.type === "radio" && !el.checked)) return;
        data[el.name] = el.value;
      });
      var done = function (text) {
        $("#sentText").textContent = text;
        $("#sent").classList.add("show");
      };
      if (C.formEndpoint) {
        fetch(C.formEndpoint, { method: "POST", headers: { "Content-Type": "application/json", "Accept": "application/json" },
                                body: JSON.stringify(data) })
          .then(function (r) { done(r.ok ? "Thank you — we'll get back to you within one business day."
                                         : "It didn't go through. Please e-mail us instead."); })
          .catch(function () { done("It didn't go through. Please e-mail us instead."); });
      } else if (C.email) {
        var body = Object.keys(data).map(function (k) { return k + ": " + data[k]; }).join("\n");
        location.href = "mailto:" + C.email + "?subject=" + encodeURIComponent("Just Relax Assistant") +
                        "&body=" + encodeURIComponent(body);
        done("Your e-mail program opened with the message — just press Send.");
      } else {
        done("Thank you! (The form starts sending as soon as the office e-mail is set.)");
      }
    });
  }

  // ---------------------------------------------------------------- the video
  var vbody = $(".vbody");
  if (vbody && C.videoUrl) {
    var play = $(".bigplay", vbody);
    play.addEventListener("click", function () {
      var u = C.videoUrl;
      vbody.innerHTML = /\.mp4($|\?)/.test(u)
        ? '<video src="' + esc(u) + '" controls autoplay playsinline style="width:100%;height:100%;object-fit:contain;background:#000"></video>'
        : '<iframe src="' + esc(u) + (u.indexOf("?") < 0 ? "?" : "&") + 'autoplay=1" allow="autoplay; encrypted-media" allowfullscreen style="width:100%;height:100%;border:0"></iframe>';
    });
    var cap = $(".vcap .ph", vbody);
    if (cap) cap.remove();
  }
})();
