(function () {
  var CONTACT = {
    email: "fernandohenriquefilho09@gmail.com",
    whatsapp: "5516993437792",
    linkedin: "https://www.linkedin.com/in/fernandofilho-9047a21a0/",
    engineeringUrl: "../"
  };

  var data = window.STUDIO_I18N;
  if (!data) return;

  var state = {
    lang: detectInitialLang(),
    activeCaseIdx: 0
  };

  function detectInitialLang() {
    var params = new URLSearchParams(window.location.search);
    var q = (params.get("lang") || "").toLowerCase().replace("-", "_");
    if (q === "pt_pt" || q === "pt") {
      if (q === "pt_pt") return "pt_pt";
    }
    if (q === "pt_br" || q === "br") return "pt_br";
    if (q === "es" || q === "es_es") return "es";
    if (q === "en" || q === "us") return "en";

    try {
      var tz = Intl.DateTimeFormat().resolvedOptions().timeZone || "";
      if (tz === "Europe/Lisbon" || tz === "Atlantic/Madeira" || tz === "Atlantic/Azores") return "pt_pt";
      if (tz === "Europe/Madrid" || tz === "Atlantic/Canary") return "es";
      if (tz.indexOf("America/Sao_Paulo") === 0 || tz.indexOf("America/Fortaleza") === 0 || tz.indexOf("America/Recife") === 0) return "pt_br";
    } catch (_) {}

    var nav = (navigator.language || "").toLowerCase();
    if (nav === "pt-pt") return "pt_pt";
    if (nav.indexOf("pt") === 0) return "pt_br";
    if (nav.indexOf("es") === 0) return "es";
    return "en";
  }

  function svgCheck() {
    return '<svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M3.2 8.4L6.4 11.6L12.8 4.8" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  }

  function svgCross() {
    return '<svg class="bench-icon" width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M4.5 4.5L11.5 11.5M11.5 4.5L4.5 11.5" stroke="#F07167" stroke-width="1.7" stroke-linecap="round"/></svg>';
  }

  function svgFastCheck() {
    return '<svg class="bench-icon" width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M3.2 8.4L6.4 11.6L12.8 4.8" stroke="#38D399" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  }

  function setText(id, val) {
    var el = document.getElementById(id);
    if (el) el.textContent = val;
  }

  function setHTML(id, val) {
    var el = document.getElementById(id);
    if (el) el.innerHTML = val;
  }

  function renderStage() {
    var c = data.cases[state.activeCaseIdx] || data.cases[0];
    var t = data.copy[state.lang];
    var tabsEl = document.getElementById("stage-tabs");
    if (tabsEl) {
      tabsEl.innerHTML = data.cases.map(function (item, idx) {
        var cls = idx === state.activeCaseIdx ? "stage-tab active" : "stage-tab";
        return '<button type="button" class="' + cls + '" data-case-idx="' + idx + '">' + item.tab + '</button>';
      }).join("");
      tabsEl.querySelectorAll("[data-case-idx]").forEach(function (btn) {
        btn.addEventListener("click", function () {
          state.activeCaseIdx = parseInt(btn.getAttribute("data-case-idx"), 10) || 0;
          renderStage();
        });
      });
    }

    var img = document.getElementById("stage-img");
    if (img) {
      img.src = c.shot;
      img.alt = c.title[state.lang];
    }
    setText("stage-speed", c.speed);
    setText("stage-sector", c.sector[state.lang]);
    var openEl = document.getElementById("stage-open");
    if (openEl) {
      openEl.href = c.url;
      openEl.textContent = t.stageOpen;
    }
  }

  function renderAll() {
    var lang = state.lang;
    var t = data.copy[lang];
    if (!t) return;

    document.documentElement.lang = t.htmlLang;
    document.title = t.metaTitle;

    document.querySelectorAll(".lang-pill").forEach(function (btn) {
      btn.classList.toggle("active", btn.getAttribute("data-lang") === lang);
    });

    setText("brand-sub", t.brandSub);
    setText("nav-cases", t.navCases);
    setText("nav-bench", t.navBench);
    setText("nav-pricing", t.navPricing);
    setText("nav-founder", t.navFounder);
    setText("nav-faq", t.navFaq);
    setText("header-cta", t.headerCta);

    setHTML("hero-h1", t.heroH1);
    setText("hero-lead", t.heroLead);
    setText("hero-cta-1", t.heroCta1);
    setText("hero-cta-2", t.heroCta2);

    setText("g1-title", t.g1Title);
    setText("g1-sub", t.g1Sub);
    setText("g2-title", t.g2Title);
    setText("g2-sub", t.g2Sub);
    setText("g3-title", t.g3Title);
    setText("g3-sub", t.g3Sub);

    renderStage();

    setText("proof-label", t.proofLabel);

    // Live Cases 2x2
    setText("cases-h2", t.casesH2);
    setText("cases-sub", t.casesSub);
    var gridEl = document.getElementById("cases-grid");
    if (gridEl) {
      gridEl.innerHTML = data.cases.map(function (c) {
        return (
          '<article class="case-card">' +
            '<a class="case-thumb" href="' + c.url + '" target="_blank" rel="noopener">' +
              '<img src="' + c.shot + '" alt="' + c.title[lang] + '" loading="lazy" />' +
            '</a>' +
            '<div class="case-body">' +
              '<div class="case-top-meta">' +
                '<span>' + c.sector[lang] + '</span>' +
                '<span class="speed-badge">' + c.speed + ' · 99/100</span>' +
              '</div>' +
              '<h3>' + c.title[lang] + '</h3>' +
              '<p>' + c.desc[lang] + '</p>' +
              '<div class="case-footer">' +
                '<span class="num">' + c.tab + '</span>' +
                '<a class="case-link" href="' + c.url + '" target="_blank" rel="noopener">' + t.caseOpenBtn + '</a>' +
              '</div>' +
            '</div>' +
          '</article>'
        );
      }).join("");
    }

    // Benchmark Section
    setText("bench-h2", t.benchH2);
    setText("bench-sub", t.benchSub);
    setText("bench-slow-title", t.benchSlowTitle);
    setText("bench-fast-title", t.benchFastTitle);
    setText("bench-run-btn", t.benchRunBtn);
    setText("bench-note", t.benchNote);

    setHTML("bench-slow-list", t.slowItems.map(function (item) {
      return "<li>" + svgCross() + "<span>" + item + "</span></li>";
    }).join(""));

    setHTML("bench-fast-list", t.fastItems.map(function (item) {
      return "<li>" + svgFastCheck() + "<span>" + item + "</span></li>";
    }).join(""));

    // Steps & Pricing
    setText("pricing-h2", t.pricingH2);
    setText("pricing-sub", t.pricingSub);

    setHTML("steps-row", t.steps.map(function (s) {
      return (
        '<div class="step-box">' +
          '<span class="step-num">' + s.num + '</span>' +
          '<h3>' + s.title + '</h3>' +
          '<p>' + s.desc + '</p>' +
        '</div>'
      );
    }).join(""));

    var planSelect = document.getElementById("f-plan");
    if (planSelect) {
      planSelect.innerHTML = t.plans.map(function (p, i) {
        return '<option value="' + i + '">' + p.name + " (" + p.price + ")</option>";
      }).join("");
    }

    setHTML("pricing-grid", t.plans.map(function (p, idx) {
      var cls = p.popular ? "price-card popular" : "price-card";
      var popBadge = p.popular ? '<span class="pop-pill">' + p.popular + '</span>' : "";
      var feats = p.features.map(function (f) {
        return "<li>" + svgCheck() + "<span>" + f + "</span></li>";
      }).join("");
      var btnCls = p.popular ? "btn btn-primary" : "btn btn-secondary";
      return (
        '<article class="' + cls + '">' +
          '<div class="price-tag-top">' +
            '<span class="delivery-pill">' + p.delivery + '</span>' +
            popBadge +
          '</div>' +
          '<h3>' + p.name + '</h3>' +
          '<p class="price-desc">' + p.desc + '</p>' +
          '<div class="price-amount-box">' +
            '<span class="price-from">' + p.fromLabel + '</span>' +
            '<span class="price-value">' + p.price + '</span>' +
            '<span class="price-terms">' + p.terms + '</span>' +
          '</div>' +
          '<ul class="price-features">' + feats + '</ul>' +
          '<a href="#contato" class="' + btnCls + '" data-select-plan="' + idx + '">' + p.cta + '</a>' +
        '</article>'
      );
    }).join(""));

    document.querySelectorAll("[data-select-plan]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var idx = btn.getAttribute("data-select-plan");
        if (planSelect) planSelect.value = idx;
      });
    });

    // Founder Authority
    setText("founder-h2", t.founderH2);
    setText("founder-p1", t.founderP1);
    setText("founder-p2", t.founderP2);
    setHTML("founder-pills", t.founderPills.map(function (pill) {
      return '<span class="cred-pill">' + pill + '</span>';
    }).join(""));

    var engBtn = document.getElementById("founder-eng-btn");
    if (engBtn) {
      engBtn.textContent = t.founderEngBtn;
      engBtn.href = CONTACT.engineeringUrl + "?lang=" + (lang === "pt_br" ? "pt" : lang);
    }
    var liBtn = document.getElementById("founder-li-btn");
    if (liBtn) {
      liBtn.textContent = t.founderLiBtn;
      liBtn.href = CONTACT.linkedin;
    }

    // FAQ
    setText("faq-h2", t.faqH2);
    setHTML("faq-list", t.faqs.map(function (f, idx) {
      return (
        '<details class="faq-item"' + (idx === 0 ? " open" : "") + '>' +
          '<summary>' + f.q + '</summary>' +
          '<p>' + f.a + '</p>' +
        '</details>'
      );
    }).join(""));

    // Form & Channel Priority (Email primary for PT-PT / ES; WhatsApp primary for PT-BR / EN)
    setText("form-title", t.formTitle);
    setText("form-sub", t.formSub);
    setText("lbl-company", t.lblCompany);
    setText("lbl-site", t.lblSite);
    setText("lbl-plan", t.lblPlan);
    setText("lbl-goal", t.lblGoal);
    setText("form-note", t.formNote);

    var inpCompany = document.getElementById("f-company");
    var inpSite = document.getElementById("f-site");
    var inpGoal = document.getElementById("f-goal");
    if (inpCompany) inpCompany.placeholder = t.phCompany;
    if (inpSite) inpSite.placeholder = t.phSite;
    if (inpGoal) inpGoal.placeholder = t.phGoal;

    var btnWa = document.getElementById("btn-send-wa");
    var btnMail = document.getElementById("btn-send-mail");
    var isEuCorporate = lang === "pt_pt" || lang === "es";
    if (btnWa && btnMail) {
      btnWa.textContent = t.btnSendWa;
      btnMail.textContent = t.btnSendMail;
      btnWa.className = isEuCorporate ? "btn btn-secondary" : "btn btn-primary";
      btnMail.className = isEuCorporate ? "btn btn-primary" : "btn btn-secondary";
    }

    // Footer
    setText("footer-entity", t.footerEntity);
    setText("footer-compliance", t.footerCompliance);
    var ftEng = document.getElementById("footer-eng-link");
    if (ftEng) {
      ftEng.textContent = t.footerEngLink;
      ftEng.href = CONTACT.engineeringUrl + "?lang=" + (lang === "pt_br" ? "pt" : lang);
    }
  }

  function buildInquiryMessage() {
    var t = data.copy[state.lang];
    var company = (document.getElementById("f-company").value || "").trim() || "-";
    var site = (document.getElementById("f-site").value || "").trim() || "-";
    var planIdx = parseInt(document.getElementById("f-plan").value, 10) || 0;
    var plan = (t.plans[planIdx] ? t.plans[planIdx].name + " (" + t.plans[planIdx].price + ")" : "-");
    var goal = (document.getElementById("f-goal").value || "").trim() || "-";

    if (state.lang === "es") {
      return {
        subject: "Solicitud de propuesta web / 3D — " + company,
        body: "Hola Fernando,\n\nSolicito información / maqueta para nuestra empresa:\n• Empresa: " + company + "\n• Web / Maps actual: " + site + "\n• Solución de interés: " + plan + "\n• Objetivo: " + goal + "\n\nUn saludo."
      };
    }
    if (state.lang === "pt_pt") {
      return {
        subject: "Pedido de proposta web / 3D — " + company,
        body: "Olá Fernando,\n\nGostaria de solicitar análise / proposta para a nossa empresa:\n• Empresa: " + company + "\n• Website / Maps atual: " + site + "\n• Solução pretendida: " + plan + "\n• Objetivo: " + goal + "\n\nMelhores cumprimentos."
      };
    }
    if (state.lang === "en") {
      return {
        subject: "Website / 3D Project Inquiry — " + company,
        body: "Hi Fernando,\n\nI'd like to request a concept preview / quote for our business:\n• Company: " + company + "\n• Current Site / Maps: " + site + "\n• Package: " + plan + "\n• Goal: " + goal + "\n\nBest regards."
      };
    }
    return {
      subject: "Solicitação de prévia / proposta de site — " + company,
      body: "Olá Fernando! Vim pelo site do estúdio e gostaria de uma análise para minha empresa:\n• Empresa: " + company + "\n• Site / Instagram atual: " + site + "\n• Pacote: " + plan + "\n• Objetivo: " + goal
    };
  }

  // Event bindings
  document.querySelectorAll(".lang-pill").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var next = btn.getAttribute("data-lang");
      if (next && data.copy[next]) {
        state.lang = next;
        var url = new URL(window.location.href);
        url.searchParams.set("lang", next.replace("_", "-"));
        window.history.replaceState({}, "", url.toString());
        renderAll();
      }
    });
  });

  var runBtn = document.getElementById("bench-run-btn");
  if (runBtn) {
    runBtn.addEventListener("click", function () {
      var slowBar = document.getElementById("bar-slow");
      var fastBar = document.getElementById("bar-fast");
      var slowTxt = document.getElementById("time-slow");
      var fastTxt = document.getElementById("time-fast");
      if (!slowBar || !fastBar) return;

      slowBar.style.transition = "none";
      fastBar.style.transition = "none";
      slowBar.style.width = "4%";
      fastBar.style.width = "4%";
      if (slowTxt) slowTxt.textContent = "0.0 s";
      if (fastTxt) fastTxt.textContent = "0.0 s";

      void slowBar.offsetWidth;

      slowBar.style.transition = "width 2.6s cubic-bezier(0.25, 0.8, 0.4, 1)";
      fastBar.style.transition = "width 0.45s cubic-bezier(0.16, 1, 0.3, 1)";
      slowBar.style.width = "100%";
      fastBar.style.width = "100%";

      setTimeout(function () {
        if (fastTxt) fastTxt.textContent = "0.7 s ✓";
      }, 450);
      setTimeout(function () {
        if (slowTxt) slowTxt.textContent = "4.8 s";
      }, 2600);
    });
  }

  var btnWa = document.getElementById("btn-send-wa");
  if (btnWa) {
    btnWa.addEventListener("click", function () {
      var msg = buildInquiryMessage();
      window.open("https://wa.me/" + CONTACT.whatsapp + "?text=" + encodeURIComponent(msg.body), "_blank", "noopener");
    });
  }

  var btnMail = document.getElementById("btn-send-mail");
  if (btnMail) {
    btnMail.addEventListener("click", function () {
      var msg = buildInquiryMessage();
      window.location.href = "mailto:" + CONTACT.email + "?subject=" + encodeURIComponent(msg.subject) + "&body=" + encodeURIComponent(msg.body);
    });
  }

  renderAll();
})();
