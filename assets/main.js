/* Arvind Editing Hub — site scripts */
(function () {
  var S = window.SITE || {};
  var PK = window.PACKAGES || { categories: [] };
  var PLACEHOLDER = /X{4}|yourchannel|yourhandle|example\.com/i;
  function real(v) { return v && !PLACEHOLDER.test(v); }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function $all(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }

  /* ---------- Contact links ---------- */
  function waLink(msg) {
    if (!real(S.whatsapp)) return null;
    var num = String(S.whatsapp).replace(/\D/g, "");
    return "https://wa.me/" + num + (msg ? "?text=" + encodeURIComponent(msg) : "");
  }
  function wireLinks(root) {
    $all("[data-wa]", root).forEach(function (a) {
      var msg = a.getAttribute("data-wa") || "Hi Arvind, I found your website and want to discuss a video project.";
      var l = waLink(msg);
      if (l) { a.href = l; a.target = "_blank"; a.rel = "noopener"; }
    });
    $all("[data-mail]", root).forEach(function (a) { if (real(S.email)) a.href = "mailto:" + S.email; });
    $all("[data-yt]", root).forEach(function (a) { if (real(S.youtube)) { a.href = S.youtube; a.target = "_blank"; a.rel = "noopener"; } });
    $all("[data-ig]", root).forEach(function (a) { if (real(S.instagram)) { a.href = S.instagram; a.target = "_blank"; a.rel = "noopener"; } });
  }
  wireLinks();
  $all("[data-year]").forEach(function (e) { e.textContent = new Date().getFullYear(); });

  /* ---------- Navigation ---------- */
  var toggle = document.querySelector(".nav-toggle"), menu = document.getElementById("menu");
  if (toggle && menu) {
    toggle.addEventListener("click", function () {
      var open = menu.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open);
    });
    $all(".has-dd > a", menu).forEach(function (a) {
      a.addEventListener("click", function (e) {
        if (window.innerWidth <= 820) { e.preventDefault(); a.parentNode.classList.toggle("open"); }
      });
    });
  }

  /* ---------- Reveal on scroll ---------- */
  var io = "IntersectionObserver" in window ? new IntersectionObserver(function (en) {
    en.forEach(function (x) { if (x.isIntersecting) { x.target.classList.add("in"); io.unobserve(x.target); } });
  }, { threshold: 0.12 }) : null;
  function observe(root) {
    $all(".reveal", root).forEach(function (el) { io ? io.observe(el) : el.classList.add("in"); });
  }
  observe();

  /* ---------- Packages ---------- */
  function tierCard(cat, t) {
    var msg = "Hi Arvind, I'm interested in the " + t.name + " package (" + cat.name + ").";
    return '<div class="price-card' + (t.featured ? " featured" : "") + ' reveal">' +
      (t.featured ? '<span class="price-tag">MOST POPULAR</span>' : "") +
      "<h3>" + esc(t.name) + '</h3><p class="sub">' + esc(t.sub) + "</p>" +
      '<div class="from">Starting at</div><div class="amount">' + esc(t.price) + " <small>" + esc(t.per) + "</small></div>" +
      '<ul class="check-list">' + t.features.map(function (f) { return "<li>" + esc(f) + "</li>"; }).join("") + "</ul>" +
      '<a class="btn ' + (t.featured ? "btn-primary" : "btn-ghost") + ' btn-block" data-wa="' + esc(msg) + '" href="contact.html">Get this package</a></div>';
  }
  function grid(cat) { return '<div class="pkg-grid">' + cat.tiers.map(function (t) { return tierCard(cat, t); }).join("") + "</div>"; }
  var NOTE = '<p class="price-note">Prices are starting rates. The final quote depends on footage, length and deadline — you always get the exact amount before work begins.</p>';

  $all("[data-pkg-tabs]").forEach(function (box) {
    var tabs = '<div class="pkg-tabs" role="tablist">' + PK.categories.map(function (c, i) {
      return '<button class="pkg-tab' + (i ? "" : " active") + '" role="tab" data-key="' + c.key + '">' + esc(c.name) + "</button>";
    }).join("") + '</div><div class="pkg-panel" aria-live="polite"></div>' + NOTE;
    box.innerHTML = tabs;
    var panel = box.querySelector(".pkg-panel");
    function show(key) {
      var cat = PK.categories.filter(function (c) { return c.key === key; })[0] || PK.categories[0];
      panel.innerHTML = '<p class="pkg-intro">' + esc(cat.intro) + "</p>" + grid(cat);
      wireLinks(panel); observe(panel);
      $all(".reveal", panel).forEach(function (e) { e.classList.add("in"); });
    }
    box.addEventListener("click", function (e) {
      var b = e.target.closest(".pkg-tab"); if (!b) return;
      $all(".pkg-tab", box).forEach(function (x) { x.classList.toggle("active", x === b); });
      show(b.getAttribute("data-key"));
    });
    show(PK.categories[0] && PK.categories[0].key);
  });

  $all("[data-pkg-cat]").forEach(function (box) {
    var cat = PK.categories.filter(function (c) { return c.key === box.getAttribute("data-pkg-cat"); })[0];
    if (!cat) return;
    box.innerHTML = grid(cat) + NOTE; wireLinks(box); observe(box);
  });

  $all("[data-pkg-all]").forEach(function (box) {
    box.innerHTML = PK.categories.map(function (c) {
      return '<section class="pkg-section" id="' + c.key + '"><div class="pkg-section-head"><div class="icon">' + c.icon + "</div><div><h2>" + esc(c.name) + "</h2><p>" + esc(c.intro) + "</p></div></div>" + grid(c) +
        '<p class="price-note"><a class="more" style="color:var(--yellow)" href="' + c.page + '">See what is included in ' + esc(c.name) + " →</a></p></section>";
    }).join("");
    wireLinks(box); observe(box);
  });

  /* ---------- Enquiry forms ---------- */
  $all("form[data-enquiry]").forEach(function (f) {
    f.addEventListener("submit", function (e) {
      e.preventDefault();
      var d = new FormData(f), lines = ["Hi Arvind, I'd like to discuss a project."];
      [["name", "Name"], ["phone", "Phone"], ["service", "Service"], ["budget", "Budget"], ["deadline", "Deadline"], ["message", "Details"]].forEach(function (p) {
        var v = (d.get(p[0]) || "").toString().trim(); if (v) lines.push(p[1] + ": " + v);
      });
      var text = lines.join("\n"), wa = waLink(text);
      if (wa) { window.open(wa, "_blank", "noopener"); return; }
      if (real(S.email)) { window.location.href = "mailto:" + S.email + "?subject=" + encodeURIComponent("Project enquiry") + "&body=" + encodeURIComponent(text); return; }
      alert("Contact details abhi set nahi hain. assets/config.js me WhatsApp number ya email daalo.");
    });
  });

  /* ---------- Portfolio ---------- */
  function workCard(w) {
    var img = w.image || (w.youtube ? "https://i.ytimg.com/vi/" + encodeURIComponent(w.youtube) + "/hqdefault.jpg" : "");
    return '<article class="work reveal" data-cat="' + esc(w.category || "") + '"' + (w.youtube ? ' data-yt-id="' + esc(w.youtube) + '"' : "") + ">" +
      '<div class="work-thumb">' + (img ? '<img loading="lazy" src="' + esc(img) + '" alt="' + esc(w.title) + '">' : "") + "</div>" +
      '<div class="work-body"><span class="tag">' + esc(w.category || "") + "</span><h3>" + esc(w.title) + "</h3>" + (w.desc ? "<p>" + esc(w.desc) + "</p>" : "") + "</div></article>";
  }
  var items = S.portfolio || [];
  var EMPTY = '<div class="empty-state"><h3>Samples on request</h3><p>Mere best edits aur motion graphics YouTube channel par dekh sakte ho, ya WhatsApp par apni niche batao — main relevant work share kar dunga.</p><div class="btn-row" style="justify-content:center"><a class="btn btn-primary" data-yt href="contact.html">Watch on YouTube</a><a class="btn btn-ghost" data-wa href="contact.html">Ask for samples</a></div></div>';

  var grid1 = document.getElementById("work-grid");
  if (grid1) {
    function render(cat) {
      var list = items.filter(function (w) { return cat === "All" || w.category === cat; });
      grid1.innerHTML = list.length ? list.map(workCard).join("") : EMPTY;
      wireLinks(grid1); observe(grid1);
    }
    render("All");
    $all(".filter").forEach(function (b) {
      b.addEventListener("click", function () {
        $all(".filter").forEach(function (x) { x.classList.remove("active"); });
        b.classList.add("active"); render(b.getAttribute("data-cat"));
      });
    });
  }
  var prev = document.querySelector("[data-portfolio-preview]");
  if (prev) {
    var top = items.slice(0, 3);
    prev.innerHTML = top.length ? top.map(workCard).join("") : EMPTY;
    wireLinks(prev); observe(prev);
  }

  /* Lightbox for YouTube items */
  var lb = document.createElement("div");
  lb.className = "lightbox"; lb.innerHTML = '<div class="lightbox-inner"><button class="lightbox-close" aria-label="Close">×</button><div class="lb-frame"></div></div>';
  document.body.appendChild(lb);
  function closeLb() { lb.classList.remove("open"); lb.querySelector(".lb-frame").innerHTML = ""; }
  lb.addEventListener("click", function (e) { if (e.target === lb || e.target.className === "lightbox-close") closeLb(); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") closeLb(); });
  document.addEventListener("click", function (e) {
    var w = e.target.closest(".work[data-yt-id]"); if (!w) return;
    lb.querySelector(".lb-frame").innerHTML = '<iframe src="https://www.youtube-nocookie.com/embed/' + encodeURIComponent(w.getAttribute("data-yt-id")) + '?autoplay=1" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen title="Video"></iframe>';
    lb.classList.add("open");
  });
})();
