/* ==========================================================================
   FERNANDO FILHO STUDIO — FLAGSHIP CONTROLLER (WebGL + GSAP + Lenis + i18n)
   ========================================================================== */
(function () {
  var PREFIX = window.__FLAGSHIP_PREFIX || "./";
  var CONTACT = {
    email: "fernandohenriquefilho09@gmail.com",
    whatsapp: "5516993437792",
    linkedin: "https://www.linkedin.com/in/fernandofilho-9047a21a0/",
    engineeringPath: PREFIX + "engineering/"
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

  function detectLang() {
    try {
      var p = new URLSearchParams(window.location.search);
      var q = (p.get("lang") || "").toLowerCase().replace("-", "_");
      if (q === "pt_pt" || q === "ptpt") return "pt_pt";
      if (q === "pt_br" || q === "pt" || q === "br") return "pt_br";
      if (q === "es" || q === "es_es") return "es";
      if (q === "en" || q === "us") return "en";
    } catch (_) {}

    try {
      var tz = Intl.DateTimeFormat().resolvedOptions().timeZone || "";
      if (tz === "Europe/Lisbon" || tz === "Atlantic/Madeira" || tz === "Atlantic/Azores") return "pt_pt";
      if (tz === "Europe/Madrid" || tz === "Atlantic/Canary") return "es";
      if (tz.indexOf("America/Sao_Paulo") === 0 || tz.indexOf("America/Fortaleza") === 0) return "pt_br";
    } catch (_) {}

    var nav = (navigator.language || "").toLowerCase();
    if (nav === "pt-pt") return "pt_pt";
    if (nav.indexOf("pt") === 0) return "pt_br";
    if (nav.indexOf("es") === 0) return "es";
    return "en";
  }

  var initialLang = detectLang();
  var defaultHubByLang = { pt_br: "br", pt_pt: "pt", es: "es", en: "us" };

  var state = {
    lang: initialLang,
    heroHub: defaultHubByLang[initialLang] || "us",
    globeHub: defaultHubByLang[initialLang] || "us",
    wbMode: "stand",
    wbFinish: "anodized"
  };

  var globeCtrl = null;
  var wbCtrl = null;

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
      open.href = resolvePath(h.url);
      open.textContent = t.openDemo;
    }
  }

  function renderGlobeConsole() {
    var L = state.lang;
    var t = DB.ui[L];
    var h = DB.hubs[state.globeHub] || DB.hubs.es;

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
      linkEl.href = resolvePath(h.url);
      linkEl.textContent = t.openDemo;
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

    // Chapter 3: 3D Workbench & 4G Race
    setText("wb-h2", t.wbH2);
    setText("wb-sub", t.wbSub);

    var modesEl = document.getElementById("wb-modes");
    if (modesEl) {
      modesEl.innerHTML = t.wbModes.map(function (m) {
        var cls = m.id === state.wbMode ? "wb-chip active" : "wb-chip";
        return '<button type="button" class="' + cls + '" data-wb-mode="' + m.id + '">' + m.label + "</button>";
      }).join("");
      modesEl.querySelectorAll("[data-wb-mode]").forEach(function (b) {
        b.addEventListener("click", function () {
          state.wbMode = b.getAttribute("data-wb-mode");
          if (wbCtrl) wbCtrl.setMode(state.wbMode);
          modesEl.querySelectorAll(".wb-chip").forEach(function (x) {
            x.classList.toggle("active", x.getAttribute("data-wb-mode") === state.wbMode);
          });
        });
      });
    }

    var finEl = document.getElementById("wb-finishes");
    if (finEl) {
      finEl.innerHTML = t.wbFinishes.map(function (f) {
        var cls = f.id === state.wbFinish ? "swatch-btn active" : "swatch-btn";
        return '<button type="button" class="' + cls + '" data-wb-fin="' + f.id + '">' + f.label + "</button>";
      }).join("");
      finEl.querySelectorAll("[data-wb-fin]").forEach(function (b) {
        b.addEventListener("click", function () {
          state.wbFinish = b.getAttribute("data-wb-fin");
          if (wbCtrl) wbCtrl.setFinish(state.wbFinish);
          finEl.querySelectorAll(".swatch-btn").forEach(function (x) {
            x.classList.toggle("active", x.getAttribute("data-wb-fin") === state.wbFinish);
          });
        });
      });
    }

    setText("wb-wire-btn", t.wbWireBtn);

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
        var href = resolvePath(p.url);
        if (p.url.indexOf("engineering/#") === 0) {
          var parts = p.url.split("#");
          href = resolvePath(parts[0]) + engSuffix + "#" + parts[1];
        }
        var targetAttr = p.url.indexOf("engineering/") === 0 ? "" : ' target="_blank" rel="noopener"';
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
      planSel.innerHTML = t.plans.map(function (p, idx) {
        return '<option value="' + idx + '">' + p.name + " (" + p.val + ")</option>";
      }).join("");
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

    // Chapter 6: Founder & Engineering Archive
    setText("founder-h2", t.founderH2);
    setText("founder-p1", t.founderP1);
    setText("founder-p2", t.founderP2);
    setHTML("founder-tags", t.founderTags.map(function (tg) {
      return '<span class="cred-tag">' + tg + '</span>';
    }).join(""));

    var engBtn = document.getElementById("eng-archive-btn");
    if (engBtn) {
      engBtn.textContent = t.engArchiveBtn;
      engBtn.href = CONTACT.engineeringPath + engQuery;
    }
    var liBtn = document.getElementById("linkedin-btn");
    if (liBtn) {
      liBtn.textContent = t.linkedinBtn;
      liBtn.href = CONTACT.linkedin;
    }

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
    var ftEng = document.getElementById("ft-eng-link");
    if (ftEng) {
      ftEng.textContent = t.navEng;
      ftEng.href = CONTACT.engineeringPath + engQuery;
    }
    setText("cmd-title", t.cmdTitle);
  }

  function buildBriefPayload() {
    var t = DB.ui[state.lang];
    var company = (document.getElementById("f-company").value || "").trim() || "-";
    var site = (document.getElementById("f-site").value || "").trim() || "-";
    var pIdx = parseInt(document.getElementById("f-plan").value, 10) || 0;
    var plan = t.plans[pIdx] ? t.plans[pIdx].name + " (" + t.plans[pIdx].val + ")" : "-";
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

  // Initialize WebGL Engines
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

    wbCtrl = window.FlagshipWebGL.mountStudioWorkbench3D(
      document.getElementById("workbench-3d-canvas"),
      document.getElementById("wb-hud")
    );
  }

  // Wireframe button
  var wireBtn = document.getElementById("wb-wire-btn");
  if (wireBtn) {
    wireBtn.addEventListener("click", function () {
      if (!wbCtrl) return;
      var on = wbCtrl.toggleWireframe();
      wireBtn.classList.toggle("active", on);
    });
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
        toggleCmd(false);
        if (act.indexOf("#") === 0) {
          var el = document.querySelector(act);
          if (el) el.scrollIntoView({ behavior: REDUCED ? "auto" : "smooth" });
        } else if (act === "eng") {
          window.location.href = CONTACT.engineeringPath;
        } else {
          window.open(resolvePath(act), "_blank", "noopener");
        }
      });
    });
  }
  window.addEventListener("keydown", function (e) {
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
