/* ==========================================================================
   FERNANDO FILHO STUDIO — FLAGSHIP CONTROLLER (WebGL + GSAP + Lenis + i18n)
   ========================================================================== */
(function () {
  var PREFIX = window.__FLAGSHIP_PREFIX || "./";
  var CONTACT = {
    email: "fernando@fernandofilho.com",
    whatsapp: "5516993437792",
    linkedin: "https://www.linkedin.com/in/fernandofilho-9047a21a0/",
    engineeringPath: PREFIX + "engineering/",
    cvPath: PREFIX + "cv/"
  };

  var DB = window.FLAGSHIP_DATA;
  if (!DB) return;

  var REDUCED =
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function resolvePath(rel) {
    if (!rel) return "";
    if (rel.indexOf("http") === 0) return rel;
    return PREFIX + rel.replace(/^\.\//, "");
  }

  function normalizeFlagshipLang(raw) {
    var v = (raw || "").toLowerCase().replace("-", "_");
    if (v === "pt_pt" || v === "ptpt") return "pt_pt";
    if (v === "pt_br" || v === "pt" || v === "br" || v.indexOf("pt_") === 0) return "pt_br";
    if (v === "es" || v === "es_es" || v.indexOf("es_") === 0) return "es";
    if (v === "en" || v === "us" || v.indexOf("en_") === 0) return "en";
    return "";
  }

  function detectLang() {
    try {
      var p = new URLSearchParams(window.location.search);
      var fromQuery = normalizeFlagshipLang(p.get("lang"));
      if (fromQuery) return fromQuery;
    } catch (_) {}

    try {
      var saved = normalizeFlagshipLang(window.localStorage && window.localStorage.getItem("ff_lang"));
      if (saved) return saved;
    } catch (_) {}

    try {
      var navList = (navigator.languages && navigator.languages.length) ? navigator.languages : [navigator.language || ""];
      for (var i = 0; i < navList.length; i++) {
        var detected = normalizeFlagshipLang(navList[i]);
        if (detected) return detected;
      }
    } catch (_) {}

    return "en";
  }

  var initialLang = detectLang();
  var defaultHubByLang = { en: "br", pt_br: "br", pt_pt: "pt", es: "es" };

  var state = {
    lang: initialLang,
    heroHub: defaultHubByLang[initialLang] || "br",
    globeHub: defaultHubByLang[initialLang] || "br",
    archId: "web",
    galCat: "all",
    lbIndex: 0
  };

  var globeCtrl = null;

  function setText(id, val) {
    var el = document.getElementById(id);
    if (el) el.textContent = val;
  }

  function setHTML(id, val) {
    var el = document.getElementById(id);
    if (el) el.innerHTML = val;
  }

  function svgCheck() {
    return '<svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M3.2 8.4L6.4 11.6L12.8 4.8" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  }

  function svgVerifyIcon(id) {
    if (id === "cnpj") {
      return '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/></svg>';
    }
    if (id === "video") {
      return '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="23 7 16 12 23 17 23 7"/><rect x="1" y="5" width="15" height="14" rx="2.5"/></svg>';
    }
    if (id === "fatec") {
      return '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c0 1.7 2.7 3 6 3s6-1.3 6-3v-5"/></svg>';
    }
    if (id === "oss") {
      return '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="18" cy="18" r="3"/><circle cx="6" cy="6" r="3"/><path d="M6 21V9a9 9 0 0 0 9 9"/></svg>';
    }
    if (id === "unity") {
      return '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><polyline points="3.27 6.96 12 12.01 20.73 6.96"/><line x1="12" y1="22.08" x2="12" y2="12"/></svg>';
    }
    return '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>';
  }

  function svgSocialIcon(id) {
    if (id === "instagram") {
      return '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="2" width="20" height="20" rx="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>';
    }
    if (id === "youtube") {
      return '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z"/><polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02"/></svg>';
    }
    if (id === "linkedin") {
      return '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></svg>';
    }
    if (id === "github") {
      return '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/></svg>';
    }
    if (id === "itch") {
      return '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="6" width="20" height="12" rx="4"/><path d="M6 12h4M8 10v4"/><circle cx="15.5" cy="11" r="1"/><circle cx="18" cy="13" r="1"/></svg>';
    }
    if (id === "sketchfab") {
      return '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><polyline points="3.27 6.96 12 12.01 20.73 6.96"/><line x1="12" y1="22.08" x2="12" y2="12"/></svg>';
    }
    if (id === "artstation") {
      return '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="12 3 2 20 22 20 12 3"/><line x1="6.5" y1="15" x2="17.5" y2="15"/></svg>';
    }
    if (id === "unity") {
      return '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 2L3 7v10l9 5 9-5V7l-9-5z"/><path d="M12 12l9-5"/><path d="M12 12v10"/><path d="M12 12L3 7"/></svg>';
    }
    return '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>';
  }

  function openVideoCallInvite() {
    var t = DB.ui[state.lang];
    var msg = (t && t.videoCallMsg) || "Olá Fernando! Gostaria de solicitar uma prévia interativa do nosso projeto.";
    if (state.lang === "pt_pt" || state.lang === "es" || state.lang === "en") {
      var subj =
        state.lang === "es"
          ? "Solicitud de Vista Previa Interactiva — Fernando Filho Studio"
          : state.lang === "pt_pt"
          ? "Pedido de Maquete Interativa / Reunião — Fernando Filho Studio"
          : "Interactive Live Preview Request — Fernando Filho Studio";
      window.location.href = "mailto:" + CONTACT.email + "?subject=" + encodeURIComponent(subj) + "&body=" + encodeURIComponent(msg);
      return;
    }
    window.open("https://wa.me/" + CONTACT.whatsapp + "?text=" + encodeURIComponent(msg), "_blank", "noopener");
  }

  function openPhotoLightbox(idx) {
    var photos = DB.founderPhotos || [];
    if (!photos.length) return;
    var lb = document.getElementById("photo-lb");
    if (!lb) return;
    var cleanIdx = ((idx % photos.length) + photos.length) % photos.length;
    state.lbIndex = cleanIdx;
    var item = photos[cleanIdx];
    var L = state.lang;
    var img = document.getElementById("plb-img");
    if (img) {
      img.src = resolvePath(item.src);
      img.alt = item.title[L];
    }
    setText("plb-counter", (cleanIdx + 1) + " / " + photos.length + " · " + item.tag[L]);
    setText("plb-title", item.title[L]);
    setText("plb-caption", item.caption[L]);
    lb.hidden = false;
    lb.classList.add("open");
  }

  function closePhotoLightbox() {
    var lb = document.getElementById("photo-lb");
    if (!lb) return;
    lb.classList.remove("open");
    lb.hidden = true;
  }

  function renderFounderGallery() {
    var L = state.lang;
    var t = DB.ui[L];
    var photos = DB.founderPhotos || [];

    var filtersEl = document.getElementById("gal-filters");
    if (filtersEl && t.galFilters) {
      filtersEl.innerHTML = t.galFilters.map(function (f) {
        var cls = f.id === state.galCat ? "gal-chip active" : "gal-chip";
        return '<button type="button" class="' + cls + '" data-gal-cat="' + f.id + '">' + f.label + "</button>";
      }).join("");
      filtersEl.querySelectorAll("[data-gal-cat]").forEach(function (b) {
        b.addEventListener("click", function () {
          state.galCat = b.getAttribute("data-gal-cat");
          renderFounderGallery();
        });
      });
    }

    var gridEl = document.getElementById("founder-gallery");
    if (gridEl) {
      var html = "";
      photos.forEach(function (p, idx) {
        if (state.galCat !== "all" && p.cat !== state.galCat) return;
        html +=
          '<button type="button" class="doc-photo-card" data-open-photo="' + idx + '">' +
            '<div class="dpc-media">' +
              '<img src="' + resolvePath(p.src) + '" alt="' + p.title[L] + '" loading="lazy" style="object-position:' + (p.pos || "center 25%") + ';" />' +
            "</div>" +
            '<div class="dpc-body">' +
              "<strong>" + p.title[L] + "</strong>" +
              '<span class="mono dpc-tag">' + p.tag[L] + "</span>" +
            "</div>" +
          "</button>";
      });
      gridEl.innerHTML = html;
      gridEl.querySelectorAll("[data-open-photo]").forEach(function (card) {
        card.addEventListener("click", function () {
          openPhotoLightbox(parseInt(card.getAttribute("data-open-photo"), 10) || 0);
        });
      });
    }
  }

  function renderFounderVerification() {
    var L = state.lang;
    var t = DB.ui[L];

    var verifyGrid = document.getElementById("proof-verify-grid");
    if (verifyGrid && t.verifyCards) {
      var engQuery = "?lang=" + (L === "pt_br" ? "pt" : L);
      verifyGrid.innerHTML = t.verifyCards.map(function (c) {
        var actionHtml = "";
        var footClass = "vc-foot";
        if (c.actionType === "copy-cnpj") {
          actionHtml = '<button type="button" class="vc-action mono" data-copy-cnpj="55.839.541/0001-08" data-copied-txt="' + c.copiedLabel + '">' + c.actionLabel + "</button>";
        } else if (c.actionType === "video-call") {
          actionHtml = '<button type="button" class="vc-action" data-video-call="1">' + c.actionLabel + "</button>";
        } else if (c.actionType === "scroll") {
          actionHtml = '<a class="vc-action" href="' + c.actionTarget + '">' + c.actionLabel + "</a>";
        } else {
          var url1 = c.actionUrl;
          var ext1 = ' target="_blank" rel="noopener"';
          if (url1 && url1.indexOf("engineering/#") === 0) {
            var p1 = url1.split("#");
            url1 = resolvePath(p1[0]) + engQuery + "#" + p1[1];
            ext1 = "";
          }
          if (c.actionUrl2) {
            footClass = "vc-foot vc-foot-split";
            var url2 = c.actionUrl2;
            var ext2 = ' target="_blank" rel="noopener"';
            if (url2 && url2.indexOf("engineering/#") === 0) {
              var p2 = url2.split("#");
              url2 = resolvePath(p2[0]) + engQuery + "#" + p2[1];
              ext2 = "";
            }
            actionHtml =
              '<a class="vc-action" href="' + url1 + '"' + ext1 + '>' + c.actionLabel + "</a>" +
              '<a class="vc-action" href="' + url2 + '"' + ext2 + '>' + c.actionLabel2 + "</a>";
          } else {
            actionHtml = '<a class="vc-action" href="' + url1 + '"' + ext1 + '>' + c.actionLabel + "</a>";
          }
        }
        return (
          '<article class="verify-card">' +
            '<div class="vc-top">' +
              '<span class="vc-icon">' + svgVerifyIcon(c.id) + "</span>" +
              '<span class="mono vc-meta">' + c.badge + "</span>" +
            "</div>" +
            "<h4>" + c.title + "</h4>" +
            "<p>" + c.desc + "</p>" +
            '<div class="' + footClass + '">' + actionHtml + "</div>" +
          "</article>"
        );
      }).join("");

      verifyGrid.querySelectorAll("[data-copy-cnpj]").forEach(function (btn) {
        btn.addEventListener("click", function () {
          var raw = btn.getAttribute("data-copy-cnpj");
          var orig = btn.textContent;
          var copied = btn.getAttribute("data-copied-txt") || "✓";
          if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(raw).catch(function () {});
          }
          btn.textContent = copied;
          btn.classList.add("copied");
          setTimeout(function () {
            btn.textContent = orig;
            btn.classList.remove("copied");
          }, 2200);
        });
      });

      verifyGrid.querySelectorAll("[data-video-call]").forEach(function (btn) {
        btn.addEventListener("click", openVideoCallInvite);
      });
    }

    var socGrid = document.getElementById("social-hub-grid");
    if (socGrid && DB.socialProfiles) {
      socGrid.innerHTML = DB.socialProfiles.map(function (s) {
        return (
          '<a class="social-card" href="' + s.url + '" target="_blank" rel="noopener">' +
            '<div class="sc-head">' +
              '<span class="sc-icon">' + svgSocialIcon(s.id) + "</span>" +
              '<div class="sc-titles">' +
                "<strong>" + s.name + "</strong>" +
                '<span class="mono">' + s.handle + "</span>" +
              "</div>" +
              '<span class="sc-arrow" aria-hidden="true">↗</span>' +
            "</div>" +
            "<p>" + s.desc[L] + "</p>" +
          "</a>"
        );
      }).join("");
    }
  }

  /* Accessible word-by-word markup preserving aria-label on parent h1 */
  function buildAccessibleWordReveal(h1El, plainText, richHtml) {
    if (!h1El) return;
    h1El.setAttribute("aria-label", plainText);
    if (REDUCED || !window.gsap) {
      h1El.innerHTML = richHtml;
      return;
    }
    // Wrap words outside HTML tags while preserving <em>...</em>
    var temp = document.createElement("div");
    temp.innerHTML = richHtml;
    function transformNode(node) {
      if (node.nodeType === 3) {
        var parts = node.nodeValue.split(/(\s+)/);
        var frag = document.createDocumentFragment();
        parts.forEach(function (part) {
          if (!part) return;
          if (/^\s+$/.test(part)) {
            frag.appendChild(document.createTextNode(part));
          } else {
            var wrap = document.createElement("span");
            wrap.className = "word-wrap";
            wrap.setAttribute("aria-hidden", "true");
            var inner = document.createElement("span");
            inner.className = "word-inner";
            inner.textContent = part;
            wrap.appendChild(inner);
            frag.appendChild(wrap);
          }
        });
        return frag;
      }
      if (node.nodeType === 1) {
        var clone = node.cloneNode(false);
        clone.setAttribute("aria-hidden", "true");
        Array.from(node.childNodes).forEach(function (ch) {
          clone.appendChild(transformNode(ch));
        });
        return clone;
      }
      return document.createTextNode("");
    }
    h1El.innerHTML = "";
    Array.from(temp.childNodes).forEach(function (n) {
      h1El.appendChild(transformNode(n));
    });

    window.gsap.fromTo(
      h1El.querySelectorAll(".word-inner"),
      { yPercent: 105, opacity: 0 },
      { yPercent: 0, opacity: 1, duration: 0.68, stagger: 0.028, ease: "power3.out" }
    );
  }

  function renderHeroAppFrame() {
    var L = state.lang;
    var t = DB.ui[L];
    var h = DB.hubs[state.heroHub] || DB.hubs.es;
    var tabsEl = document.getElementById("af-tabs");
    if (tabsEl) {
      tabsEl.innerHTML = DB.order.map(function (id) {
        var item = DB.hubs[id];
        var cls = id === state.heroHub ? "af-tab active" : "af-tab";
        return '<button type="button" class="' + cls + '" data-hero-hub="' + id + '">' + item.flagName[L] + "</button>";
      }).join("");
      tabsEl.querySelectorAll("[data-hero-hub]").forEach(function (b) {
        b.addEventListener("click", function () {
          state.heroHub = b.getAttribute("data-hero-hub");
          renderHeroAppFrame();
        });
      });
    }
    var img = document.getElementById("af-img");
    if (img) {
      img.src = resolvePath(h.shot);
      img.alt = h.title[L];
    }
    setText("af-speed", h.speed + " · 99/100");
    setText("af-sector", h.sector[L]);
    var open = document.getElementById("af-open");
    if (open) {
      var hHref = resolvePath(h.url);
      if (h.url.indexOf("engineering/#") === 0) {
        var hParts = h.url.split("#");
        hHref = resolvePath(hParts[0]) + "?lang=" + (L === "pt_br" ? "pt" : L) + "#" + hParts[1];
      }
      open.href = hHref;
      open.textContent = t.openDemo;
    }
  }

  function renderGlobeConsole() {
    var L = state.lang;
    var t = DB.ui[L];
    var h = DB.hubs[state.globeHub] || DB.hubs.br;

    var selEl = document.getElementById("hub-selector");
    if (selEl) {
      selEl.innerHTML = DB.order.map(function (id) {
        var cls = id === state.globeHub ? "hub-btn active" : "hub-btn";
        return '<button type="button" class="' + cls + '" data-globe-hub="' + id + '">' + DB.hubs[id].flagName[L] + "</button>";
      }).join("");
      selEl.querySelectorAll("[data-globe-hub]").forEach(function (b) {
        b.addEventListener("click", function () {
          var id = b.getAttribute("data-globe-hub");
          state.globeHub = id;
          if (globeCtrl) globeCtrl.focusHub(id);
          renderGlobeConsole();
        });
      });
    }

    var shotEl = document.getElementById("hub-shot");
    if (shotEl) {
      shotEl.src = resolvePath(h.shot);
      shotEl.alt = h.title[L];
    }
    setText("hub-title", h.title[L]);
    setText("hub-desc", h.desc[L]);
    setText("hub-tax-badge", h.taxBadge[L]);
    setText("hub-tax-text", h.taxText[L]);
    var linkEl = document.getElementById("hub-live-link");
    if (linkEl) {
      var gHref = resolvePath(h.url);
      if (h.url.indexOf("engineering/#") === 0) {
        var gParts = h.url.split("#");
        gHref = resolvePath(gParts[0]) + "?lang=" + (L === "pt_br" ? "pt" : L) + "#" + gParts[1];
      }
      linkEl.href = gHref;
      linkEl.textContent = t.openDemo;
    }
  }

  function renderArchInspector() {
    var L = state.lang;
    var layers = DB.archLayers || [];
    if (!layers.length) return;
    var active = layers.find(function (x) { return x.id === state.archId; }) || layers[0];

    var modesEl = document.getElementById("wb-modes");
    if (modesEl) {
      modesEl.innerHTML = layers.map(function (m) {
        var cls = m.id === active.id ? "wb-chip active" : "wb-chip";
        return '<button type="button" role="tab" class="' + cls + '" data-arch-id="' + m.id + '">' + m.tab[L] + "</button>";
      }).join("");
      modesEl.querySelectorAll("[data-arch-id]").forEach(function (b) {
        b.addEventListener("click", function () {
          state.archId = b.getAttribute("data-arch-id");
          renderArchInspector();
        });
      });
    }

    setText("arch-pill", active.pill);
    setText("arch-title", active.title[L]);
    setText("arch-desc", active.desc[L]);
    setText("arch-code", active.code);

    var metEl = document.getElementById("arch-metrics");
    if (metEl && active.metrics) {
      metEl.innerHTML = active.metrics.map(function (mt) {
        return (
          '<div class="am-tile">' +
            '<span class="mono am-val">' + mt.v + "</span>" +
            '<span class="am-lbl">' + mt.k + "</span>" +
          "</div>"
        );
      }).join("");
    }
  }

  function bindSpotlightTorch() {
    document.querySelectorAll(".torch-card").forEach(function (card) {
      card.addEventListener("pointermove", function (e) {
        var r = card.getBoundingClientRect();
        card.style.setProperty("--mx", (e.clientX - r.left).toFixed(1) + "px");
        card.style.setProperty("--my", (e.clientY - r.top).toFixed(1) + "px");
      }, { passive: true });
    });
  }

  function renderAll(animateHero) {
    var L = state.lang;
    var t = DB.ui[L];
    if (!t) return;

    document.documentElement.lang = t.htmlLang;
    document.title = t.title;

    document.querySelectorAll(".lang-pill").forEach(function (b) {
      b.classList.toggle("active", b.getAttribute("data-lang") === L);
    });

    var engQuery = "?lang=" + (L === "pt_br" ? "pt" : L);

    setText("nav-globe", t.navGlobe);
    setText("nav-wb", t.navWb);
    setText("nav-cases", t.navCases);
    setText("nav-pricing", t.navPricing);
    setText("nav-founder", t.navFounder);
    var navEng = document.getElementById("nav-eng");
    if (navEng) {
      navEng.textContent = t.navEng;
      navEng.href = CONTACT.engineeringPath + engQuery;
    }
    setText("header-cta", t.headerCta);

    setText("hero-pill", t.heroPill);
    var h1 = document.getElementById("hero-h1");
    if (animateHero) {
      buildAccessibleWordReveal(h1, t.heroH1Plain, t.heroH1Html);
    } else if (h1) {
      h1.setAttribute("aria-label", t.heroH1Plain);
      h1.innerHTML = t.heroH1Html;
    }

    setText("hero-lead", t.heroLead);
    setText("hf-role", t.hfRole);
    setText("hf-note", t.hfNote);
    setText("hf-more", t.hfMore);
    setText("hero-cta-1", t.heroCta1);
    setText("hero-cta-2", t.heroCta2);

    setText("hm1-t", t.hm1T);
    setText("hm1-s", t.hm1S);
    setText("hm2-t", t.hm2T);
    setText("hm2-s", t.hm2S);
    setText("hm3-t", t.hm3T);
    setText("hm3-s", t.hm3S);

    renderHeroAppFrame();

    setText("proof-caption", t.proofCaption);

    // Chapter 2: Globe
    setText("globe-h2", t.globeH2);
    setText("globe-sub", t.globeSub);
    setText("globe-hint-l", t.globeHintL);
    setText("globe-hint-r", t.globeHintR);
    renderGlobeConsole();

    // Chapter 3: Production Architecture Inspector & 4G Race
    setText("wb-h2", t.wbH2);
    setText("wb-sub", t.wbSub);
    renderArchInspector();

    setText("race-title", t.raceTitle);
    setText("race-sub", t.raceSub);
    setText("race-slow-name", t.raceSlowName);
    setText("race-fast-name", t.raceFastName);
    setHTML("race-slow-pts", t.raceSlowPts.map(function (x) { return "<li>" + x + "</li>"; }).join(""));
    setHTML("race-fast-pts", t.raceFastPts.map(function (x) { return "<li>" + x + "</li>"; }).join(""));
    setText("race-btn", t.raceBtn);

    // Chapter 4: Spotlight Torch Showcase (6 Strategic Verticals)
    setText("cases-h2", t.casesH2);
    setText("cases-sub", t.casesSub);
    var casesGrid = document.getElementById("spotlight-grid");
    if (casesGrid && DB.projects) {
      var engSuffix = "?lang=" + (L === "pt_br" ? "pt" : L);
      casesGrid.innerHTML = DB.projects.map(function (p) {
        var isAnchor = p.url.indexOf("#") === 0;
        var href = isAnchor ? p.url : resolvePath(p.url);
        if (p.url.indexOf("engineering/#") === 0) {
          var parts = p.url.split("#");
          href = resolvePath(parts[0]) + engSuffix + "#" + parts[1];
        }
        var targetAttr = (isAnchor || p.url.indexOf("engineering/") === 0) ? "" : ' target="_blank" rel="noopener"';
        return (
          '<article class="torch-card">' +
            '<a class="tc-shot" href="' + href + '"' + targetAttr + '>' +
              '<img src="' + resolvePath(p.shot) + '" alt="' + p.title[L] + '" loading="lazy" />' +
            '</a>' +
            '<div class="tc-body">' +
              '<div class="tc-meta">' +
                '<span>' + p.tag[L] + '</span>' +
              '</div>' +
              '<h3>' + p.title[L] + '</h3>' +
              '<p>' + p.desc[L] + '</p>' +
              '<div class="tc-foot">' +
                '<span class="telemetry-pill">' + p.badge + '</span>' +
                '<a class="af-open" href="' + href + '"' + targetAttr + '>' + p.cta[L] + '</a>' +
              '</div>' +
            '</div>' +
          '</article>'
        );
      }).join("");
      bindSpotlightTorch();
    }

    // Chapter 5: Daylight Blueprint Pricing
    setText("pricing-h2", t.pricingH2);
    setText("pricing-sub", t.pricingSub);
    setHTML("steps-3", t.steps.map(function (s) {
      return (
        '<div class="step-tile">' +
          '<span class="step-badge">' + s.badge + '</span>' +
          '<h3>' + s.title + '</h3>' +
          '<p>' + s.desc + '</p>' +
        '</div>'
      );
    }).join(""));

    var planSel = document.getElementById("f-plan");
    if (planSel) {
      var extraOptLabel =
        L === "es"
          ? "Consultoría de Arquitectura / Oportunidad Técnica"
          : L === "en"
          ? "Architecture Consulting / Technical Opportunity"
          : "Consultoria de Arquitetura / Oportunidade Técnica";
      planSel.innerHTML =
        t.plans.map(function (p, idx) {
          return '<option value="' + idx + '">' + p.name + "</option>";
        }).join("") +
        '<option value="custom">' + extraOptLabel + "</option>";
    }

    setHTML("plans-3", t.plans.map(function (p, idx) {
      var cls = p.pop ? "plan-card popular" : "plan-card";
      var popHtml = p.pop ? '<span class="plan-pop">' + p.pop + '</span>' : "";
      var btnCls = p.pop ? "btn btn-paper-primary" : "btn btn-paper-secondary";
      var featsHtml = p.feats.map(function (f) {
        return "<li>" + svgCheck() + "<span>" + f + "</span></li>";
      }).join("");
      return (
        '<article class="' + cls + '">' +
          '<div class="plan-top">' +
            '<span class="plan-time">' + p.time + '</span>' +
            popHtml +
          '</div>' +
          '<h3>' + p.name + '</h3>' +
          '<p class="plan-desc">' + p.desc + '</p>' +
          '<div class="plan-price-box">' +
            '<span class="plan-from">' + p.from + '</span>' +
            '<span class="plan-val">' + p.val + '</span>' +
            '<span class="plan-terms">' + p.terms + '</span>' +
          '</div>' +
          '<ul class="plan-feats">' + featsHtml + '</ul>' +
          '<a href="#contato" class="' + btnCls + '" data-pick-plan="' + idx + '">' + p.cta + '</a>' +
        '</article>'
      );
    }).join(""));

    document.querySelectorAll("[data-pick-plan]").forEach(function (b) {
      b.addEventListener("click", function () {
        if (planSel) planSel.value = b.getAttribute("data-pick-plan");
      });
    });

    // Chapter 6: Founder Story, Documentary Field Gallery & Anti-Scam Verification
    setText("founder-h2", t.founderH2);
    setText("founder-p1", t.founderP1);
    setText("founder-p2", t.founderP2);
    setText("founder-p3", t.founderP3);
    setText("fm-cap-1", t.fmCap1);
    setText("fm-cap-2", t.fmCap2);
    setText("fm-cap-3", t.fmCap3);
    setHTML("founder-tags", t.founderTags.map(function (tg) {
      return '<span class="cred-tag">' + tg + '</span>';
    }).join(""));

    setText("founder-call-btn", t.founderCallBtn);
    var engBtn = document.getElementById("eng-archive-btn");
    if (engBtn) {
      engBtn.textContent = t.engArchiveBtn;
      engBtn.href = CONTACT.engineeringPath + engQuery;
    }
    var cvBtn = document.getElementById("cv-pdf-btn");
    if (cvBtn) {
      cvBtn.textContent = t.cvBtnLabel || "Resume / CV (PDF) ↗";
      cvBtn.href = CONTACT.cvPath + engQuery;
    }

    setText("gal-h3", t.galH3);
    setText("gal-sub", t.galSub);
    renderFounderGallery();

    setText("ver-h3", t.verH3);
    setText("ver-sub", t.verSub);
    renderFounderVerification();

    // Chapter 7: FAQ & Briefing Console
    setText("faq-h2", t.faqH2);
    setHTML("faq-stack", t.faqs.map(function (f, i) {
      return (
        '<details class="faq-box"' + (i === 0 ? " open" : "") + '>' +
          '<summary>' + f.q + '</summary>' +
          '<p>' + f.a + '</p>' +
        '</details>'
      );
    }).join(""));

    setText("form-title", t.formTitle);
    setText("form-sub", t.formSub);
    setText("lbl-company", t.lblCompany);
    setText("lbl-site", t.lblSite);
    setText("lbl-plan", t.lblPlan);
    setText("lbl-goal", t.lblGoal);
    setText("form-foot", t.formFoot);

    var cIn = document.getElementById("f-company");
    var sIn = document.getElementById("f-site");
    var gIn = document.getElementById("f-goal");
    if (cIn) cIn.placeholder = t.phCompany;
    if (sIn) sIn.placeholder = t.phSite;
    if (gIn) gIn.placeholder = t.phGoal;

    var btnWa = document.getElementById("btn-wa");
    var btnMail = document.getElementById("btn-mail");
    var euCorp = L === "pt_pt" || L === "es";
    if (btnWa && btnMail) {
      btnWa.textContent = t.btnWa;
      btnMail.textContent = t.btnMail;
      btnWa.className = euCorp ? "btn btn-ghost" : "btn btn-primary";
      btnMail.className = euCorp ? "btn btn-primary" : "btn btn-ghost";
    }

    setText("ft-entity", t.ftEntity);
    setText("ft-compliance", t.ftCompliance);
    setText("ft-founder-link", t.ftFounderLink);
    var ftEng = document.getElementById("ft-eng-link");
    if (ftEng) {
      ftEng.textContent = t.navEng;
      ftEng.href = CONTACT.engineeringPath + engQuery;
    }
    var ftCv = document.getElementById("ft-cv-link");
    if (ftCv) {
      ftCv.textContent = t.ftCvLink || "Resume / CV (PDF)";
      ftCv.href = CONTACT.cvPath + engQuery;
    }
    var ftLegal = document.getElementById("ft-legal-btn");
    if (ftLegal) {
      ftLegal.textContent = t.ftLegalBtn || "Aviso Legal & Privacy";
    }
    setText("cmd-title", t.cmdTitle);
  }

  function buildBriefPayload() {
    var t = DB.ui[state.lang];
    var company = (document.getElementById("f-company").value || "").trim() || "-";
    var site = (document.getElementById("f-site").value || "").trim() || "-";
    var rawPlanVal = document.getElementById("f-plan").value;
    var pIdx = parseInt(rawPlanVal, 10);
    var plan =
      rawPlanVal === "custom"
        ? (state.lang === "es"
            ? "Consultoría de Arquitectura / Oportunidad Técnica"
            : state.lang === "en"
            ? "Architecture Consulting / Technical Opportunity"
            : "Consultoria de Arquitetura / Oportunidade Técnica")
        : (!isNaN(pIdx) && t.plans[pIdx] ? t.plans[pIdx].name : "-");
    var goal = (document.getElementById("f-goal").value || "").trim() || "-";

    if (state.lang === "es") {
      return {
        subject: "Solicitud de propuesta web / 3D — " + company,
        body: "Hola Fernando,\n\nSolicito análisis / propuesta para nuestra empresa:\n• Empresa: " + company + "\n• Web / Maps actual: " + site + "\n• Solución: " + plan + "\n• Objetivo: " + goal + "\n\nUn cordial saludo."
      };
    }
    if (state.lang === "pt_pt") {
      return {
        subject: "Pedido de proposta web / 3D — " + company,
        body: "Olá Fernando,\n\nGostaria de solicitar proposta / maquete para a nossa empresa:\n• Empresa: " + company + "\n• Website / Maps atual: " + site + "\n• Solução: " + plan + "\n• Objetivo: " + goal + "\n\nMelhores cumprimentos."
      };
    }
    if (state.lang === "en") {
      return {
        subject: "Website / 3D Configurator Inquiry — " + company,
        body: "Hi Fernando,\n\nI'd like to request a concept preview / quote for our company:\n• Company: " + company + "\n• Current Site / Maps: " + site + "\n• Package: " + plan + "\n• Goal: " + goal + "\n\nBest regards."
      };
    }
    return {
      subject: "Solicitação de prévia / proposta — " + company,
      body: "Olá Fernando! Vim pelo site principal do estúdio e gostaria de uma proposta:\n• Empresa: " + company + "\n• Site / Instagram atual: " + site + "\n• Pacote: " + plan + "\n• Objetivo: " + goal
    };
  }

  // Initialize WebGL Engines (Hero Optical Shader + 3D Globe — zero primitive box toys)
  if (window.FlagshipWebGL) {
    window.FlagshipWebGL.mountHeroOpticalShader(document.getElementById("hero-shader-canvas"));

    globeCtrl = window.FlagshipWebGL.mountInteractiveGlobe3D(
      document.getElementById("globe-3d-canvas"),
      document.getElementById("globe-pins"),
      function (hubId) {
        state.globeHub = hubId;
        renderGlobeConsole();
      }
    );
  }

  // 4G Live Race Button
  var raceBtn = document.getElementById("race-btn");
  if (raceBtn) {
    raceBtn.addEventListener("click", function () {
      var sf = document.getElementById("fill-slow");
      var ff = document.getElementById("fill-fast");
      var st = document.getElementById("val-slow");
      var ft = document.getElementById("val-fast");
      if (!sf || !ff) return;

      sf.style.transition = "none";
      ff.style.transition = "none";
      sf.style.width = "4%";
      ff.style.width = "4%";
      if (st) st.textContent = "0.0 s";
      if (ft) ft.textContent = "0.0 s";

      void sf.offsetWidth;

      sf.style.transition = "width 2.7s cubic-bezier(0.25, 0.8, 0.4, 1)";
      ff.style.transition = "width 0.44s cubic-bezier(0.16, 1, 0.3, 1)";
      sf.style.width = "100%";
      ff.style.width = "100%";

      setTimeout(function () { if (ft) ft.textContent = "0.7 s ✓"; }, 440);
      setTimeout(function () { if (st) st.textContent = "4.8 s"; }, 2700);
    });
  }

  // Language Switchers
  document.querySelectorAll(".lang-pill").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var next = btn.getAttribute("data-lang");
      if (next && DB.ui[next]) {
        state.lang = next;
        state.globeHub = defaultHubByLang[next] || "es";
        if (globeCtrl) globeCtrl.focusHub(state.globeHub);
        try {
          if (window.localStorage) window.localStorage.setItem("ff_lang", next);
          var u = new URL(window.location.href);
          u.searchParams.set("lang", next.replace("_", "-"));
          window.history.replaceState({}, "", u.toString());
        } catch (_) {}
        renderAll(false);
      }
    });
  });

  // Briefing Dispatch
  var btnWa = document.getElementById("btn-wa");
  if (btnWa) {
    btnWa.addEventListener("click", function () {
      var m = buildBriefPayload();
      window.open("https://wa.me/" + CONTACT.whatsapp + "?text=" + encodeURIComponent(m.body), "_blank", "noopener");
    });
  }
  var btnMail = document.getElementById("btn-mail");
  if (btnMail) {
    btnMail.addEventListener("click", function () {
      var m = buildBriefPayload();
      window.location.href = "mailto:" + CONTACT.email + "?subject=" + encodeURIComponent(m.subject) + "&body=" + encodeURIComponent(m.body);
    });
  }

  // Founder Video Call CTA + Mosaic Photo Triggers + Lightbox Bindings
  var founderCallBtn = document.getElementById("founder-call-btn");
  if (founderCallBtn) {
    founderCallBtn.addEventListener("click", openVideoCallInvite);
  }
  document.querySelectorAll(".fm-photo-trigger[data-open-photo]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      openPhotoLightbox(parseInt(btn.getAttribute("data-open-photo"), 10) || 0);
    });
  });

  var photoLb = document.getElementById("photo-lb");
  var plbPrev = document.getElementById("plb-prev");
  var plbNext = document.getElementById("plb-next");
  var plbClose = document.getElementById("plb-close");
  if (plbPrev) plbPrev.addEventListener("click", function () { openPhotoLightbox(state.lbIndex - 1); });
  if (plbNext) plbNext.addEventListener("click", function () { openPhotoLightbox(state.lbIndex + 1); });
  if (plbClose) plbClose.addEventListener("click", closePhotoLightbox);
  if (photoLb) {
    photoLb.addEventListener("click", function (e) {
      if (e.target === photoLb) closePhotoLightbox();
    });
  }

  // Legal Notice Modal (Aviso Legal LSSI-CE / DL 7/2004 / RGPD / LGPD)
  var legalBackdrop = document.getElementById("legal-backdrop");
  var ftLegalBtn = document.getElementById("ft-legal-btn");
  var legalClose = document.getElementById("legal-close");
  function toggleLegal(force) {
    if (!legalBackdrop) return;
    var next = typeof force === "boolean" ? force : !legalBackdrop.classList.contains("open");
    legalBackdrop.classList.toggle("open", next);
  }
  if (ftLegalBtn) ftLegalBtn.addEventListener("click", function () { toggleLegal(true); });
  if (legalClose) legalClose.addEventListener("click", function () { toggleLegal(false); });
  if (legalBackdrop) {
    legalBackdrop.addEventListener("click", function (e) {
      if (e.target === legalBackdrop) toggleLegal(false);
    });
  }

  // Instant Zero-Latency Command Palette (Ctrl+K / Cmd+K)
  var cmdBackdrop = document.getElementById("cmd-backdrop");
  function toggleCmd(force) {
    if (!cmdBackdrop) return;
    var next = typeof force === "boolean" ? force : !cmdBackdrop.classList.contains("open");
    cmdBackdrop.classList.toggle("open", next);
    if (next) {
      var first = cmdBackdrop.querySelector(".cmd-item");
      if (first) first.focus();
    }
  }
  var cmdTrigger = document.getElementById("cmd-trigger");
  if (cmdTrigger) cmdTrigger.addEventListener("click", function () { toggleCmd(true); });
  if (cmdBackdrop) {
    cmdBackdrop.addEventListener("click", function (e) {
      if (e.target === cmdBackdrop) toggleCmd(false);
    });
    cmdBackdrop.querySelectorAll("[data-cmd-go]").forEach(function (item) {
      item.addEventListener("click", function () {
        var act = item.getAttribute("data-cmd-go");
        var q = "?lang=" + (state.lang === "pt_br" ? "pt" : state.lang);
        toggleCmd(false);
        if (act.indexOf("#") === 0) {
          var el = document.querySelector(act);
          if (el) el.scrollIntoView({ behavior: REDUCED ? "auto" : "smooth" });
        } else if (act === "eng") {
          window.location.href = CONTACT.engineeringPath + q;
        } else if (act === "cv") {
          window.location.href = CONTACT.cvPath + q;
        } else {
          window.open(resolvePath(act), "_blank", "noopener");
        }
      });
    });
  }
  window.addEventListener("keydown", function (e) {
    if (legalBackdrop && legalBackdrop.classList.contains("open") && e.key === "Escape") {
      e.preventDefault();
      toggleLegal(false);
      return;
    }
    if (photoLb && photoLb.classList.contains("open")) {
      if (e.key === "Escape") {
        e.preventDefault();
        closePhotoLightbox();
        return;
      }
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        openPhotoLightbox(state.lbIndex - 1);
        return;
      }
      if (e.key === "ArrowRight") {
        e.preventDefault();
        openPhotoLightbox(state.lbIndex + 1);
        return;
      }
    }
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      toggleCmd();
    } else if (e.key === "Escape" && cmdBackdrop && cmdBackdrop.classList.contains("open")) {
      toggleCmd(false);
    }
  });

  // First Render
  renderAll(true);

  // Sole Smooth-Scroll Engine: Lenis + GSAP ScrollTrigger Choreography
  if (!REDUCED && window.Lenis && window.gsap && window.ScrollTrigger) {
    window.gsap.registerPlugin(window.ScrollTrigger);
    var lenis = new window.Lenis({
      duration: 1.08,
      smoothWheel: true,
      syncTouch: false
    });
    lenis.on("scroll", window.ScrollTrigger.update);
    window.gsap.ticker.add(function (time) {
      lenis.raf(time * 1000);
    });
    window.gsap.ticker.lagSmoothing(0);

    // Subtle section entrance choreography (already readable without JS)
    document.querySelectorAll(".reveal-up").forEach(function (el) {
      window.gsap.fromTo(
        el,
        { y: 26, opacity: 0.01 },
        {
          y: 0,
          opacity: 1,
          duration: 0.65,
          ease: "power3.out",
          scrollTrigger: {
            trigger: el,
            start: "top 88%",
            once: true
          }
        }
      );
    });

    window.addEventListener("beforeunload", function () {
      try { lenis.destroy(); } catch (_) {}
    });
  }
})();
