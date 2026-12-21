import { PORTFOLIO_DATA } from "./data.js";

function normalizeArchiveLang(raw) {
  const v = (raw || "").toLowerCase().replace("-", "_");
  if (v === "pt_pt" || v === "ptpt") return "pt_pt";
  if (v === "pt" || v === "pt_br" || v === "ptbr" || v.startsWith("pt_")) return "pt";
  if (v === "es" || v === "es_es" || v === "eses" || v.startsWith("es_")) return "es";
  if (v === "en" || v === "us" || v.startsWith("en_")) return "en";
  return "";
}

function detectInitialLang() {
  try {
    const params = new URLSearchParams(window.location.search);
    const fromQuery = normalizeArchiveLang(params.get("lang"));
    if (fromQuery) return fromQuery;
  } catch (_) {}

  try {
    const saved = normalizeArchiveLang(window.localStorage && window.localStorage.getItem("ff_lang"));
    if (saved) return saved;
  } catch (_) {}

  try {
    const navList = navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language || ""];
    for (const item of navList) {
      const detected = normalizeArchiveLang(item);
      if (detected) return detected;
    }
  } catch (_) {}

  return "en";
}

function pick(obj, L, baseKey) {
  if (L === "pt_pt") {
    return obj[`${baseKey}PtPt`] || obj[`${baseKey}Pt`] || obj[baseKey] || "";
  }
  if (L === "es") {
    return obj[`${baseKey}Es`] || obj[`${baseKey}En`] || obj[baseKey] || "";
  }
  if (L === "pt") {
    return obj[`${baseKey}Pt`] || obj[baseKey] || "";
  }
  return obj[`${baseKey}En`] || obj[baseKey] || "";
}

const state = {
  lang: detectInitialLang(),
  gameFilter: "all",
  caseFilter: "all",
  stageModel: 0
};

function setText(id, val) {
  const el = document.getElementById(id);
  if (el) el.textContent = val;
}

const resolveAsset = (u) =>
  u && u.startsWith("./assets/") && window.__ASSET_PREFIX ? window.__ASSET_PREFIX + u.slice(2) : u;

function openLightbox(src, title) {
  const lb = document.getElementById("lightbox");
  document.getElementById("lb-img").src = resolveAsset(src);
  document.getElementById("lb-title").textContent = title;
  lb.classList.add("open");
}

function renderAll() {
  const L = PORTFOLIO_DATA.ui[state.lang] ? state.lang : "pt";
  const t = PORTFOLIO_DATA.ui[L];
  document.documentElement.lang = L === "pt_pt" ? "pt-PT" : L === "pt" ? "pt-BR" : L === "es" ? "es-ES" : "en";
  if (t.pageTitle) document.title = t.pageTitle;

  document.querySelectorAll(".lang-btn").forEach((b) => {
    b.classList.toggle("active", b.dataset.lang === L);
  });

  // Nav
  const studioLang = L === "pt" ? "pt-br" : L.replace("_", "-");
  const studioBase = window.__STUDIO_HOME || "./";
  const navStudioEl = document.getElementById("nav-studio");
  if (navStudioEl) {
    navStudioEl.href = `${studioBase}?lang=${studioLang}`;
    navStudioEl.textContent =
      L === "pt_pt" ? "← Estúdio Principal" : L === "es" ? "← Estudio Principal" : L === "en" ? "← Main Web & 3D Studio" : "← Estúdio Principal";
  }
  const heroStudioEl = document.getElementById("hero-studio-btn");
  if (heroStudioEl) {
    heroStudioEl.href = `${studioBase}?lang=${studioLang}`;
    heroStudioEl.textContent =
      L === "pt_pt"
        ? "Contratar Website / Configurador 3D →"
        : L === "es"
        ? "Contratar Web / Configurador 3D →"
        : L === "en"
        ? "Hire Web & 3D Studio →"
        : "Contratar Site / Configurador 3D →";
  }
  const cvHref = `${studioBase}cv/?lang=${studioLang}`;
  const navCvEl = document.getElementById("nav-cv");
  if (navCvEl) {
    navCvEl.href = cvHref;
    navCvEl.textContent =
      L === "es" ? "📄 Currículum / CV (PDF)" : L === "en" ? "📄 Resume / CV (PDF)" : "📄 Currículo / CV (PDF)";
  }
  const heroCvEl = document.getElementById("hero-cv-btn");
  if (heroCvEl) {
    heroCvEl.href = cvHref;
    heroCvEl.textContent =
      L === "es"
        ? "📄 Abrir Currículum Imprimible (PDF A4) →"
        : L === "en"
        ? "📄 Printable Resume / CV (PDF A4) →"
        : "📄 Abrir Currículo / CV Imprimível (PDF) →";
  }
  const ftCvEl = document.getElementById("ft-cv-btn");
  if (ftCvEl) {
    ftCvEl.href = cvHref;
    ftCvEl.textContent =
      L === "es" ? "Currículum / CV (PDF)" : L === "en" ? "Resume / CV (PDF)" : "Currículo / CV (PDF)";
  }
  const eduRicEl = document.getElementById("edu-link-ric");
  if (eduRicEl) {
    eduRicEl.textContent =
      L === "es"
        ? "Tesis Oficial RIC-CPS ↗"
        : L === "en"
        ? "RIC-CPS Official Thesis ↗"
        : "Consultar Tese RIC-CPS ↗";
  }
  const eduWebglEl = document.getElementById("edu-link-webgl");
  if (eduWebglEl) {
    eduWebglEl.textContent =
      L === "es" ? "Probar Tesis WebGL ↗" : L === "en" ? "Play WebGL Thesis ↗" : "Jogar TCC em WebGL ↗";
  }
  setText("nav-software", t.nav.software);
  setText("nav-games", t.nav.games);
  setText("nav-projects", t.nav.projects);
  setText("nav-career", t.nav.career);
  setText("nav-robotics", t.nav.robotics);
  setText("nav-gh", t.nav.gh);

  // Hero
  setText("hero-loc", t.hero.loc);
  setText("hero-pill", t.hero.pill);
  document.getElementById("hero-h1").innerHTML = `${t.hero.h1_a}<span>${t.hero.h1_b}</span>`;
  setText("hero-lead", t.hero.lead);
  setText("hero-cta1", t.hero.cta1);
  setText("hero-cta2", t.hero.cta2);
  setText("hero-cta3", t.hero.cta3);
  setText("stage-drag", t.hero.stageDrag);
  setText("fps-readout", t.hero.stageFps);

  const tabsWrap = document.getElementById("stage-tabs");
  tabsWrap.innerHTML = "";
  t.hero.stageTabs.forEach((lbl, idx) => {
    const btn = document.createElement("button");
    btn.className = "stage-tab" + (state.stageModel === idx ? " active" : "");
    btn.textContent = lbl;
    btn.addEventListener("click", () => {
      state.stageModel = idx;
      renderAll();
    });
    tabsWrap.appendChild(btn);
  });

  const metricsWrap = document.getElementById("hero-metrics");
  metricsWrap.innerHTML = t.hero.metrics
    .map((m) => `<div><div class="metric-val">${m.val}</div><div class="metric-lbl">${m.lbl}</div></div>`)
    .join("");

  // Section 2: Flagships
  setText("sw-eyebrow", t.secSoftware.eyebrow);
  setText("sw-title", t.secSoftware.title);
  setText("sw-sub", t.secSoftware.sub);

  const swGrid = document.getElementById("flagships-grid");
  swGrid.innerHTML = "";
  PORTFOLIO_DATA.flagships.forEach((p) => {
    const card = document.createElement("article");
    card.className = "proj-card";
    const tagsHtml = p.tags.map((x) => `<span class="tag">${x}</span>`).join("");
    const linksHtml = p.links
      .map(
        (lk) =>
          `<a class="act-link ${lk.primary ? "act-primary" : "act-secondary"}" href="${lk.url}" target="_blank" rel="noopener">${lk[L] || lk.pt || lk.en}</a>`
      )
      .join("");
    card.innerHTML = `
      <div class="proj-shot">
        <img src="${resolveAsset(p.shot)}" alt="${p.title}" loading="eager" />
      </div>
      <div class="proj-body">
        <div class="proj-top">
          <h3>${p.title}</h3>
          <span class="release-tag">${p.badge}</span>
        </div>
        <p class="proj-desc">${p[L] || p.pt}</p>
        <div class="tag-row">${tagsHtml}</div>
        <div class="proj-actions">${linksHtml}</div>
      </div>
    `;
    card.querySelector(".proj-shot").addEventListener("click", () => openLightbox(p.shot, p.title));
    swGrid.appendChild(card);
  });

  // Section 2B: Third-Party Audited International Open-Source PRs
  setText(
    "oss-eyebrow",
    L === "es"
      ? "Open-Source Internacional Auditado por Terceros (2026)"
      : L === "en"
      ? "Third-Party Audited Global Open-Source (2026)"
      : "Open-Source Internacional Auditado por Terceiros (2026)"
  );
  setText(
    "oss-heading",
    L === "es"
      ? "PRs Públicos Aprobados y Fusionados en Repositorios Internacionales (Ecosistema Stellar)"
      : L === "en"
      ? "Merged & Reviewed PRs in International Repositories (Stellar Ecosystem)"
      : L === "pt_pt"
      ? "PRs Públicos Revistos e Integrados em Repositórios Internacionais (Rede Stellar)"
      : "PRs Públicos Revisados e Mergeados em Repositórios Internacionais (Rede Stellar)"
  );
  setText(
    "oss-gh-link",
    L === "es" ? "Verificar Commits en GitHub ↗" : L === "en" ? "Verify Commits on GitHub ↗" : "Verificar Commits no GitHub ↗"
  );
  const ossGrid = document.getElementById("oss-audits-grid");
  if (ossGrid && PORTFOLIO_DATA.openSourceAudits) {
    ossGrid.innerHTML = "";
    PORTFOLIO_DATA.openSourceAudits.forEach((o) => {
      const title = pick(o, L, "title");
      const desc = pick(o, L, "desc");
      const imp = pick(o, L, "impact");
      const cta1 = pick(o, L, "cta");
      const cta2 = o.url2
        ? `<a class="act-link act-secondary" href="${o.url2}" target="_blank" rel="noopener">${pick(o, L, "cta2")}</a>`
        : "";
      const tagsHtml = (o.tags || []).map((x) => `<span class="tag">${x}</span>`).join("");
      const card = document.createElement("article");
      card.className = "case-card";
      card.innerHTML = `
        <div class="case-meta">
          <span>${o.repo}</span>
          <span class="${o.badgeClass}">${o.badge}</span>
        </div>
        <h4>${title}</h4>
        <p>${desc}</p>
        <div class="case-impact">${imp}</div>
        <div class="tag-row">${tagsHtml}</div>
        <div class="proj-actions">
          <a class="act-link act-primary" href="${o.url}" target="_blank" rel="noopener">${cta1}</a>
          ${cta2}
        </div>
      `;
      ossGrid.appendChild(card);
    });
  }

  // Section 3: Games, Unity Asset Store & 3D
  setText("gm-eyebrow", t.secGames.eyebrow);
  setText("gm-title", t.secGames.title);
  setText("gm-sub", t.secGames.sub);
  setText("gm-indie-heading", t.secGames.indieHeading);

  const gmFilters = document.getElementById("games-filters");
  gmFilters.innerHTML = "";
  t.secGames.filters.forEach((f) => {
    const btn = document.createElement("button");
    btn.className = "filter-pill" + (state.gameFilter === f.id ? " active" : "");
    btn.textContent = f.label;
    btn.addEventListener("click", () => {
      state.gameFilter = f.id;
      renderAll();
    });
    gmFilters.appendChild(btn);
  });

  const gmGrid = document.getElementById("games-visual-grid");
  gmGrid.innerHTML = "";
  PORTFOLIO_DATA.visualGames
    .filter((g) => state.gameFilter === "all" || g.cat === state.gameFilter)
    .forEach((g) => {
      const card = document.createElement("article");
      card.className = "proj-card";
      const tagsHtml = g.tags.map((x) => `<span class="tag">${x}</span>`).join("");
      const linksHtml =
        g.links && g.links.length
          ? `<div class="proj-actions">${g.links
              .map(
                (lk) =>
                  `<a class="act-link ${lk.primary ? "act-primary" : "act-secondary"}" href="${lk.url}" target="_blank" rel="noopener">${lk[L] || lk.pt || lk.en}</a>`
              )
              .join("")}</div>`
          : "";
      card.innerHTML = `
        <div class="proj-shot">
          <img src="${resolveAsset(g.shot)}" alt="${g.title}" loading="eager" />
        </div>
        <div class="proj-body">
          <div class="proj-top">
            <h3>${g.title}</h3>
            <span class="release-tag ${g.badgeClass || ""}">${g.badge}</span>
          </div>
          <p class="proj-desc">${g[L] || g.pt}</p>
          <div class="tag-row">${tagsHtml}</div>
          ${linksHtml}
        </div>
      `;
      card.querySelector(".proj-shot").addEventListener("click", () => openLightbox(g.shot, g.title));
      gmGrid.appendChild(card);
    });

  const indieGrid = document.getElementById("indie-3d-grid");
  indieGrid.innerHTML = "";
  PORTFOLIO_DATA.indieAnd3D.forEach((item) => {
    const card = document.createElement("article");
    card.className = "proj-card";
    const tagsHtml = (item.tags || []).map((x) => `<span class="tag">${x}</span>`).join("");
    const ctaMain = pick(item, L, "cta");
    const ctaExtra = item.url2
      ? `<a class="act-link act-secondary" href="${item.url2}" target="_blank" rel="noopener">${pick(item, L, "cta2")}</a>`
      : "";
    card.innerHTML = `
      <div class="proj-shot">
        <img src="${resolveAsset(item.shot)}" alt="${item.title}" loading="eager" />
      </div>
      <div class="proj-body">
        <div class="proj-top">
          <h3>${item.title}</h3>
          <span class="release-tag ${item.badgeClass || ""}">${item.badge}</span>
        </div>
        <p class="proj-desc">${item[L] || item.pt}</p>
        <div class="tag-row">${tagsHtml}</div>
        <div class="proj-actions">
          <a class="act-link act-primary" href="${item.url}" target="_blank" rel="noopener">${ctaMain}</a>
          ${ctaExtra}
        </div>
      </div>
    `;
    card.querySelector(".proj-shot").addEventListener("click", () => openLightbox(item.shot, item.title));
    indieGrid.appendChild(card);
  });

  // Section 4: Enterprise B2B & Festival Activations
  setText("pr-eyebrow", t.secProjects.eyebrow);
  setText("pr-title", t.secProjects.title);
  setText("pr-sub", t.secProjects.sub);

  const festStrip = document.getElementById("festival-photos-strip");
  if (festStrip) {
    festStrip.innerHTML = "";
    (PORTFOLIO_DATA.festivalStrip || []).forEach((ph) => {
      const tile = document.createElement("div");
      tile.className = "photo-tile";
      tile.innerHTML = `<img src="${resolveAsset(ph.src)}" alt="${ph.title}" loading="eager" />`;
      tile.addEventListener("click", () => openLightbox(ph.src, ph.title));
      festStrip.appendChild(tile);
    });
  }

  const prFilters = document.getElementById("projects-filters");
  prFilters.innerHTML = "";
  t.secProjects.filters.forEach((f) => {
    const btn = document.createElement("button");
    btn.className = "filter-pill" + (state.caseFilter === f.id ? " active" : "");
    btn.textContent = f.label;
    btn.addEventListener("click", () => {
      state.caseFilter = f.id;
      renderAll();
    });
    prFilters.appendChild(btn);
  });

  const prGrid = document.getElementById("cases-grid");
  prGrid.innerHTML = "";
  PORTFOLIO_DATA.cases
    .filter((c) => state.caseFilter === "all" || c.cat === state.caseFilter)
    .forEach((c) => {
      const meta = pick(c, L, "meta");
      const title = pick(c, L, "title");
      const desc = pick(c, L, "desc");
      const imp = pick(c, L, "impact");
      const tagsHtml = c.tags.map((x) => `<span class="tag">${x}</span>`).join("");
      const card = document.createElement("article");
      card.className = "case-card";
      card.innerHTML = `
        <div class="case-meta"><span class="${c.badgeClass}">${meta}</span></div>
        <h4>${title}</h4>
        <p>${desc}</p>
        <div class="case-impact">${imp}</div>
        <div class="tag-row">${tagsHtml}</div>
      `;
      if (c.photos && c.photos.length) {
        const strip = document.createElement("div");
        strip.className = "inline-thumbs";
        c.photos.forEach((ph) => {
          const th = document.createElement("div");
          th.className = "inline-thumb";
          th.innerHTML = `<img src="${resolveAsset(ph.src)}" alt="${ph.title}" style="${ph.pos ? `object-position:${ph.pos}` : ""}" loading="eager" />`;
          th.addEventListener("click", () => openLightbox(ph.src, ph.title));
          strip.appendChild(th);
        });
        card.appendChild(strip);
      }
      prGrid.appendChild(card);
    });

  // Section 5: Career Timeline
  setText("ca-eyebrow", t.secCareer.eyebrow);
  setText("ca-title", t.secCareer.title);
  setText("ca-sub", t.secCareer.sub);

  const tlWrap = document.getElementById("career-timeline");
  tlWrap.innerHTML = "";
  PORTFOLIO_DATA.career.forEach((c) => {
    const role = pick(c, L, "role");
    const period = pick(c, L, "period");
    const comp = pick(c, L, "company");
    const desc = pick(c, L, "desc");
    const tagsHtml = c.tags.map((x) => `<span class="tag">${x}</span>`).join("");
    const item = document.createElement("div");
    item.className = "tl-item";
    item.innerHTML = `
      <div class="tl-dot"></div>
      <div class="tl-card">
        <div class="tl-top">
          <h3 class="tl-role">${role}</h3>
          <span class="tl-period">${period}</span>
        </div>
        <div class="tl-company">${comp}</div>
        <p class="tl-desc">${desc}</p>
        <div class="tag-row">${tagsHtml}</div>
      </div>
    `;
    if (c.photos && c.photos.length) {
      const strip = document.createElement("div");
      strip.className = "inline-thumbs";
      c.photos.forEach((ph) => {
        const th = document.createElement("div");
        th.className = "inline-thumb";
        th.innerHTML = `<img src="${resolveAsset(ph.src)}" alt="${ph.title}" loading="eager" />`;
        th.addEventListener("click", () => openLightbox(ph.src, ph.title));
        strip.appendChild(th);
      });
      item.querySelector(".tl-card").appendChild(strip);
    }
    tlWrap.appendChild(item);
  });

  // Section 6: Robotics, Degree & Stack
  setText("rb-eyebrow", t.secRobotics.eyebrow);
  setText("rb-title", t.secRobotics.title);
  setText("rb-sub", t.secRobotics.sub);
  setText("rob-badge", t.secRobotics.robBadge);
  setText("rob-h3", t.secRobotics.robTitle);
  setText("rob-p1", t.secRobotics.robP1);
  setText("rob-p2", t.secRobotics.robP2);
  document.getElementById("rob-steps").innerHTML = t.secRobotics.robSteps
    .map((s) => `<div class="mini-step"><strong>${s.k}</strong><span>${s.v}</span></div>`)
    .join("");

  setText("edu-badge", t.secRobotics.eduBadge);
  setText("edu-h3", t.secRobotics.eduTitle);
  setText("edu-p1", t.secRobotics.eduP1);
  setText("edu-p2", t.secRobotics.eduP2);
  document.getElementById("edu-steps").innerHTML = t.secRobotics.eduSteps
    .map((s) => `<div class="mini-step"><strong>${s.k}</strong><span>${s.v}</span></div>`)
    .join("");

  setText("rob-gallery-heading", t.secRobotics.robGalleryHeading);
  const robGrid = document.getElementById("robotics-photos-grid");
  if (robGrid) {
    robGrid.innerHTML = "";
    (PORTFOLIO_DATA.roboticsGallery || []).forEach((ph) => {
      const tile = document.createElement("div");
      tile.className = "photo-tile";
      tile.innerHTML = `<img src="${resolveAsset(ph.src)}" alt="${ph.title}" loading="eager" />`;
      tile.addEventListener("click", () => openLightbox(ph.src, ph.title));
      robGrid.appendChild(tile);
    });
  }

  document.getElementById("pillars-grid").innerHTML = PORTFOLIO_DATA.pillars
    .map((p) => {
      const title = pick(p, L, "title");
      const desc = pick(p, L, "desc");
      return `
        <div class="pillar">
          <span class="pillar-num">${p.num}</span>
          <h3>${title}</h3>
          <p>${desc}</p>
          <div class="pillar-list">${p.stack}</div>
        </div>
      `;
    })
    .join("");

  // Section 7: International B2B & EU Trust
  if (t.secTrust) {
    setText("tr-eyebrow", t.secTrust.eyebrow);
    setText("tr-title", t.secTrust.title);
    setText("tr-sub", t.secTrust.sub);
  }
  const trustGrid = document.getElementById("trust-grid");
  if (trustGrid && PORTFOLIO_DATA.b2bTrust) {
    trustGrid.innerHTML = PORTFOLIO_DATA.b2bTrust
      .map((item) => {
        const num = pick(item, L, "num") || item.num;
        const title = pick(item, L, "title");
        const desc = pick(item, L, "desc");
        const foot = pick(item, L, "foot");
        return `
          <div class="pillar">
            <span class="pillar-num">${num}</span>
            <h3>${title}</h3>
            <p>${desc}</p>
            <div class="pillar-list">${foot}</div>
          </div>
        `;
      })
      .join("");
  }

  // Footer
  setText("ft-eyebrow", t.footer.eyebrow);
  setText("ft-title", t.footer.title);
  setText("ft-left", t.footer.copyLeft);
  setText("ft-right", t.footer.copyRight);
}

// Language switch handlers
document.querySelectorAll(".lang-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    state.lang = btn.dataset.lang;
    try {
      localStorage.setItem("ff_lang", state.lang === "pt" ? "pt_br" : state.lang);
      const u = new URL(window.location.href);
      u.searchParams.set("lang", state.lang === "pt" ? "pt-br" : state.lang.replace("_", "-"));
      window.history.replaceState({}, "", u.toString());
    } catch (_) {}
    renderAll();
  });
});

// Lightbox close handlers
const lb = document.getElementById("lightbox");
document.getElementById("lb-close").addEventListener("click", () => lb.classList.remove("open"));
lb.addEventListener("click", (e) => {
  if (e.target === lb) lb.classList.remove("open");
});
window.addEventListener("keydown", (e) => {
  if (e.key === "Escape") lb.classList.remove("open");
});

const avatarBox = document.getElementById("hero-avatar-box");
if (avatarBox) {
  avatarBox.addEventListener("click", () => openLightbox("./assets/photos/profile.jpg", "Fernando Almeida da Silva Filho"));
}

renderAll();
if (window.location.hash) {
  try {
    const rawId = decodeURIComponent(window.location.hash.slice(1));
    const target = rawId ? document.getElementById(rawId) : null;
    if (target) target.scrollIntoView({ behavior: "instant" });
  } catch (_) {}
}

// Interactive 60 FPS 3D Multi-Model Stage (0: B-Rep Architectural Pavilion, 1: OBR Rescue Rover, 2: Toroidal Mesh)
(() => {
  const canvas = document.getElementById("brep-canvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");

  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const rect = canvas.getBoundingClientRect();
    canvas.width = rect.width * dpr;
    canvas.height = rect.height * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  resize();
  window.addEventListener("resize", resize);

  // Model 0: B-Rep Architectural Pavilion
  const model0 = {
    verts: [
      [-1.6, -0.9, -1.2], [ 1.6, -0.9, -1.2], [ 1.6, -0.9,  1.2], [-1.6, -0.9,  1.2],
      [-1.6, -0.6, -1.2], [ 1.6, -0.6, -1.2], [ 1.6, -0.6,  1.2], [-1.6, -0.6,  1.2],
      [-1.4,  0.85,-1.0], [ 1.4,  0.85,-1.0], [ 1.4,  0.85, 1.0], [-1.4,  0.85, 1.0],
      [-1.7,  1.05,-1.3], [ 1.7,  1.05,-1.3], [ 1.7,  1.05, 1.3], [-1.7,  1.05, 1.3],
      [-0.3, -0.6, -0.8], [ 1.1, -0.6, -0.8], [ 1.1, -0.6,  0.6], [-0.3, -0.6,  0.6],
      [-0.3,  0.85,-0.8], [ 1.1,  0.85,-0.8], [ 1.1,  0.85, 0.6], [-0.3,  0.85, 0.6]
    ],
    edges: [
      [0,1],[1,2],[2,3],[3,0], [4,5],[5,6],[6,7],[7,4], [0,4],[1,5],[2,6],[3,7],
      [8,9],[9,10],[10,11],[11,8], [12,13],[13,14],[14,15],[15,12], [8,12],[9,13],[10,14],[11,15],
      [4,8],[5,9],[6,10],[7,11],
      [16,17],[17,18],[18,19],[19,16], [20,21],[21,22],[22,23],[23,20], [16,20],[17,21],[18,22],[19,23]
    ],
    faces: [
      { idx: [4,5,6,7], fill: "rgba(34, 211, 238, 0.09)" },
      { idx: [12,13,14,15], fill: "rgba(129, 140, 248, 0.13)" },
      { idx: [16,17,21,20], fill: "rgba(52, 211, 153, 0.16)" },
      { idx: [17,18,22,21], fill: "rgba(52, 211, 153, 0.11)" }
    ]
  };

  // Model 1: OBR Autonomous Rescue Rover (Chassis + Turret + Claw Arm + 4 Treads)
  const model1 = {
    verts: [
      [-1.3,-0.4,-0.9],[ 1.3,-0.4,-0.9],[ 1.3,-0.4, 0.9],[-1.3,-0.4, 0.9], // chassis low
      [-1.1, 0.15,-0.85],[ 1.1, 0.15,-0.85],[ 1.1, 0.15, 0.85],[-1.1, 0.15, 0.85], // chassis top
      [-0.45,0.15,-0.5],[ 0.55,0.15,-0.5],[ 0.55,0.15, 0.5],[-0.45,0.15, 0.5], // sensor turret base
      [-0.35,0.68,-0.4],[ 0.45,0.68,-0.4],[ 0.45,0.68, 0.4],[-0.35,0.68, 0.4], // turret head
      [ 1.1, 0.0, -0.35],[ 1.75, 0.35,-0.35],[ 1.75, 0.35, 0.35],[ 1.1, 0.0, 0.35], // front rescue scoop
      [-1.45,-0.75,-1.05],[ 1.45,-0.75,-1.05],[ 1.45,-0.75, 1.05],[-1.45,-0.75, 1.05] // wheel base
    ],
    edges: [
      [0,1],[1,2],[2,3],[3,0], [4,5],[5,6],[6,7],[7,4], [0,4],[1,5],[2,6],[3,7],
      [8,9],[9,10],[10,11],[11,8], [12,13],[13,14],[14,15],[15,12], [8,12],[9,13],[10,14],[11,15],
      [1,16],[16,17],[17,18],[18,19],[19,2],[16,19],
      [0,20],[1,21],[2,22],[3,23],[20,21],[22,23]
    ],
    faces: [
      { idx: [4,5,6,7], fill: "rgba(251, 146, 60, 0.14)" },
      { idx: [12,13,14,15], fill: "rgba(34, 211, 238, 0.18)" },
      { idx: [16,17,18,19], fill: "rgba(52, 211, 153, 0.16)" }
    ]
  };

  // Model 2: Procedural Torus Mesh
  const torusVerts = [];
  const torusEdges = [];
  const U = 16, V = 8, R = 1.25, r = 0.45;
  for (let i = 0; i < U; i++) {
    const u = (i / U) * Math.PI * 2;
    for (let j = 0; j < V; j++) {
      const v = (j / V) * Math.PI * 2;
      const x = (R + r * Math.cos(v)) * Math.cos(u);
      const y = r * Math.sin(v);
      const z = (R + r * Math.cos(v)) * Math.sin(u);
      torusVerts.push([x, y, z]);
      const cur = i * V + j;
      const nextJ = i * V + ((j + 1) % V);
      const nextI = ((i + 1) % U) * V + j;
      torusEdges.push([cur, nextJ], [cur, nextI]);
    }
  }
  const model2 = { verts: torusVerts, edges: torusEdges, faces: [] };
  const MODELS = [model0, model1, model2];

  let yaw = 0.62, pitch = 0.36;
  let dragging = false, lx = 0, ly = 0;

  canvas.addEventListener("pointerdown", (e) => {
    dragging = true; lx = e.clientX; ly = e.clientY;
    canvas.setPointerCapture(e.pointerId);
  });
  canvas.addEventListener("pointermove", (e) => {
    if (!dragging) return;
    yaw += (e.clientX - lx) * 0.009;
    pitch = Math.max(-1.15, Math.min(1.15, pitch + (e.clientY - ly) * 0.009));
    lx = e.clientX; ly = e.clientY;
  });
  canvas.addEventListener("pointerup", () => { dragging = false; });

  function project([x, y, z], w, h) {
    const cy = Math.cos(yaw), sy = Math.sin(yaw);
    const cp = Math.cos(pitch), sp = Math.sin(pitch);
    const x1 = x * cy - z * sy;
    const z1 = x * sy + z * cy;
    const y2 = y * cp - z1 * sp;
    const z2 = y * sp + z1 * cp + 5.2;
    const scale = (Math.min(w, h) * 0.72) / z2;
    return [w / 2 + x1 * scale, h / 2 - y2 * scale];
  }

  function draw() {
    if (!dragging) yaw += 0.0045;
    const rect = canvas.getBoundingClientRect();
    const w = rect.width, h = rect.height;
    ctx.clearRect(0, 0, w, h);

    ctx.strokeStyle = "rgba(56, 189, 248, 0.055)";
    ctx.lineWidth = 1;
    for (let gx = 0; gx < w; gx += 28) {
      ctx.beginPath(); ctx.moveTo(gx, 0); ctx.lineTo(gx, h); ctx.stroke();
    }
    for (let gy = 0; gy < h; gy += 28) {
      ctx.beginPath(); ctx.moveTo(0, gy); ctx.lineTo(w, gy); ctx.stroke();
    }

    const M = MODELS[state.stageModel] || model0;
    const pts = M.verts.map((v) => project(v, w, h));

    for (const f of M.faces) {
      ctx.fillStyle = f.fill;
      ctx.beginPath();
      f.idx.forEach((vi, i) => {
        const [px, py] = pts[vi];
        if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
      });
      ctx.closePath();
      ctx.fill();
    }

    const accentStroke = state.stageModel === 1
      ? "rgba(251, 146, 60, 0.78)"
      : state.stageModel === 2
      ? "rgba(129, 140, 248, 0.65)"
      : "rgba(56, 189, 248, 0.72)";

    for (const [a, b] of M.edges) {
      const pa = pts[a], pb = pts[b];
      ctx.strokeStyle = accentStroke;
      ctx.lineWidth = state.stageModel === 2 ? 1.05 : 1.45;
      ctx.beginPath();
      ctx.moveTo(pa[0], pa[1]);
      ctx.lineTo(pb[0], pb[1]);
      ctx.stroke();
    }

    if (pts.length <= 40) {
      for (let i = 0; i < pts.length; i++) {
        const [px, py] = pts[i];
        ctx.fillStyle = state.stageModel === 1 ? "#fb923c" : "#22d3ee";
        ctx.beginPath();
        ctx.arc(px, py, 2.4, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    requestAnimationFrame(draw);
  }
  draw();
})();
