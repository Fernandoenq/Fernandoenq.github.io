(function () {
  function normalizeLang(raw) {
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
      var q = normalizeLang(p.get("lang"));
      if (q) return q;
    } catch (_) {}
    try {
      var s = normalizeLang(window.localStorage && window.localStorage.getItem("ff_lang"));
      if (s) return s;
    } catch (_) {}
    try {
      var list = (navigator.languages && navigator.languages.length) ? navigator.languages : [navigator.language || ""];
      for (var i = 0; i < list.length; i++) {
        var d = normalizeLang(list[i]);
        if (d) return d;
      }
    } catch (_) {}
    return "en";
  }

  var state = {
    lang: detectLang(),
    mode: "career"
  };

  var DATA = {
    en: {
      htmlLang: "en",
      tbStudio: "← Studio",
      tbEng: "← Portfolio",
      modeCareer: "Job / Role CV (Personal Email)",
      modeB2b: "B2B Consulting CV (Tax ID)",
      printBtn: "🖨️ Print / Save PDF (A4)",
      role: "Senior Full-Stack, Native Rust, Cloud & Real-Time 3D Software Engineer",
      locCareer: "Franca & São Paulo, SP, Brazil (Remote) · fernandoasfilho74@gmail.com",
      locB2b: "Franca & São Paulo, SP, Brazil · Tax ID (CNPJ) 55.839.541/0001-08 · fernando@fernandofilho.com",
      secSummary: "Professional Summary",
      summary: "Software Engineer, Systems Architect, and former Festival DevOps Tech Lead with 6+ years of hands-on delivery across full-stack web platforms (TypeScript, React/Next.js, NestJS, Python/FastAPI, PostgreSQL), ~6 MB native Rust desktop tools, commercial Unity Asset Store C# engines, and WebGL2/Three.js 3D CAD systems. Proven track record in mission-critical 100,000-attendee live operations (Rock in Rio, Lollapalooza, The Town), automated test suites (274+ Pytest & 1,544-test open-source merges), and 1st Place National Robotics engineering.",
      secSkills: "Core Technical Stack",
      skills: [
        ["Languages:", "TypeScript, Python, Rust, C#, JavaScript (Node.js/ESNext), SQL, C/C++ (Embedded), GLSL"],
        ["Frontend & 3D:", "React 19, Next.js (App Router), Vite 8, Tailwind CSS, Three.js, WebGL2 Shaders, Unity 6 (URP/HDRP), Blender"],
        ["Backend & Cloud:", "FastAPI, NestJS 11, Prisma 6, SQLAlchemy 2, PostgreSQL, Redis, Docker, AWS (EC2/S3/RDS), Cloudflare R2, Linux"],
        ["Security & Quality:", "Pytest, Jest/Vitest, GitHub CodeQL, JWT/RBAC/2FA, Clean Architecture, StrKey/CRC16 Cryptography, WCAG 2.2"]
      ],
      secExp: "Professional Experience",
      jobs: [
        {
          title: "External B2B Software & WebGL Architect (Rehired by Former Employer)",
          date: "Oct 2026 – Present",
          sub: "TWE / CFD Education Ecosystem · Remote (Independent B2B Consultant)",
          bullets: [
            "Invited back years after my 2022–2023 role as an external Software Architect defining organization-wide Clean Architecture standards in NestJS 11, Prisma 6, PostgreSQL 15, Redis 7, and strict Zod validation.",
            "Architected a white-label npm-workspaces monorepo (React 19 + Vite 8 + NestJS 11) orchestrating 20 chained AI sales agents, unified SSO LMS/game hubs, and a Unity 6 URP WebGL 3D showroom deployed on Cloudflare R2."
          ]
        },
        {
          title: "Principal Full-Stack, Systems & 3D Software Engineer",
          date: "Jul 2024 – Present",
          sub: "Independent Software Engineering Practice · Remote (Brazil, US & EU)",
          bullets: [
            "Architected an enterprise B2B commercial & ERP platform in FastAPI + PostgreSQL + Next.js featuring a 250 MB 3D GLB/FBX browser engine, RBAC/2FA, paginated A4 PDF contracts, and 274 automated Pytest tests (100% pass rate).",
            "Shipped 4 v1.0.0 MIT open-source suites: Skape 3D Studio (Zero-DLL Python B-Rep kernel + 540 geometry tests + WebGL CAD) and 3 pure-Rust desktop apps (~6–7.8 MB binaries: SenseDeck 1000Hz HID driver, Media Catcher Whisper AI, HEIC Pro).",
            "Published commercial C# game engines approved by Unity Asset Store technical review (Retro Brick Breaker Engine #427810 & Retro Pixel Runner Engine #427668)."
          ]
        },
        {
          title: "DevOps Tech Lead & Full-Stack / IoT Architect",
          date: "Jun 2024 – Sep 2026",
          sub: "PICBRAND · São Paulo, SP, Brazil",
          bullets: [
            "Led an engineering team of 5+ developers from cloud/hardware architecture to on-site operation across 20+ high-traffic activations at Rock in Rio 40th Anniversary, Lollapalooza 2025/2026, The Town, FEBRABAN Tech, and AWS Summit (100% uptime).",
            "Delivered AWS/Docker FastAPI & React/Next.js backends, local-GPU Generative AI pipelines (ComfyUI/Stable Diffusion), Unity 3D touch kiosks, and ESP32/RFID/load-cell hardware for Coca-Cola, Bradesco, FedEx, Braskem, Latam, and Palo Alto Networks."
          ]
        },
        {
          title: "Software Developer (Summer Intern)",
          date: "Jul 2023 – Oct 2023",
          sub: "BTG Pactual Investment Bank · São Paulo, SP, Brazil",
          bullets: [
            "Developed internal workflow automations, React.js web interfaces, and Python/Flask backend APIs with the Discovery engineering team at Latin America's largest investment bank."
          ]
        },
        {
          title: "3D Unity Developer & Robotics / Programming Instructor",
          date: "Jan 2020 – Mar 2024",
          sub: "TW Educação (2022–23) · Ip Control Tecnologias (2023–24) · Microcamp (2021–22) · SESI-SP (2020)",
          bullets: [
            "Built interactive 3D scenes and C# systems in Unity/Blender (TW Educação), created a LAN-multiplayer 3D campus in Unreal Engine (Microcamp), and coached student teams for the Brazilian Robotics Olympiad (SESI & Ip Control)."
          ]
        }
      ],
      secOss: "Audited International Open-Source Contributions (2026)",
      oss: [
        "enliven17/talos-stellar (Merged PR #1834): Eliminated floating-point drift and asset-spoofing in Stellar Horizon token purchases via exact integer stroops and USDC issuer verification (1,544 automated tests passing).",
        "davz7/MananaSeguro (Merged PR #160): Engineered full 3-locale reactive SSR internationalization (EN/ES/PT) for a Stellar Soroban micro-insurance platform.",
        "nextellarlabs/nextellar (PRs #1638 & #1639): Built an RFC-compliant CRC16-XModem StrKey Stellar secret-seed CI detector (18/18 Jest tests) and split multi-template GitHub CodeQL AST scanning."
      ],
      secEdu: "Education, Robotics Honors & Certifications",
      eduTitle: "B.Tech (Tecnólogo) in Systems Analysis & Development — FATEC Franca (CEETEPS)",
      eduDate: "2020 – Aug 2024 · Diploma #202451030",
      eduBullets: [
        "Capstone Thesis permanently archived in São Paulo's RIC-CPS repository (handle 123456789/29449): Unity 3D + Augmented Reality campus simulator with custom physical arcade hardware. Selected for the 2022 CEETEPS Academic Merit Exchange.",
        "1st Place National Champion — Brazilian Robotics Olympiad (OBR 2019, Autonomous Rescue Level 2), officially nominated to represent Brazil at RoboCup International 2020 in Bordeaux, France.",
        "Certifications: Cisco Cybersecurity (FATEC), FIAP Blockchain Advanced (40h), SENAI Data Privacy / LGPD, AWS Cloud Practitioner Track, Blender 3D (144h), Industry 4.0 & 5G."
      ]
    },

    pt_br: {
      htmlLang: "pt-BR",
      tbStudio: "← Estúdio",
      tbEng: "← Portfólio",
      modeCareer: "Modo Candidatura (E-mail Pessoal)",
      modeB2b: "Modo B2B / PJ (CNPJ)",
      printBtn: "🖨️ Imprimir / Salvar PDF (A4)",
      role: "Engenheiro de Software Sênior Full-Stack, Sistemas Nativos (Rust), Cloud & 3D em Tempo Real",
      locCareer: "Franca & São Paulo, SP — Brasil (Remoto) · fernandoasfilho74@gmail.com",
      locB2b: "Franca & São Paulo, SP — Brasil · CNPJ 55.839.541/0001-08 · fernando@fernandofilho.com",
      secSummary: "Resumo Profissional",
      summary: "Engenheiro e Arquiteto de Software, ex-DevOps Tech Lead em megaeventos com mais de 6 anos de experiência prática construindo plataformas web full-stack (TypeScript, React/Next.js, NestJS, Python/FastAPI, PostgreSQL), ferramentas desktop nativas em Rust (~6 MB), engines comerciais em C# aprovadas na Unity Asset Store e sistemas CAD/3D WebGL2. Histórico comprovado em operações críticas para 100.000 pessoas/dia (Rock in Rio, Lollapalooza, The Town), suítes automatizadas de testes (274+ Pytest e merges internacionais com 1.544 testes) e Campeão Nacional da Olimpíada Brasileira de Robótica (OBR).",
      secSkills: "Stack Técnica Principal",
      skills: [
        ["Linguagens:", "TypeScript, Python, Rust, C#, JavaScript (Node.js/ESNext), SQL, C/C++ (Embarcados), GLSL"],
        ["Frontend & 3D:", "React 19, Next.js (App Router), Vite 8, Tailwind CSS, Three.js, WebGL2 Shaders, Unity 6 (URP/HDRP), Blender"],
        ["Backend & Cloud:", "FastAPI, NestJS 11, Prisma 6, SQLAlchemy 2, PostgreSQL, Redis, Docker, AWS (EC2/S3/RDS), Cloudflare R2, Linux"],
        ["Segurança & Qualidade:", "Pytest, Jest/Vitest, GitHub CodeQL, JWT/RBAC/2FA, Clean Architecture, Criptografia StrKey/CRC16, LGPD/RGPD"]
      ],
      secExp: "Experiência Profissional",
      jobs: [
        {
          title: "Arquiteto de Software Full-Stack & WebGL (Consultor PJ Recontratado por Ex-Empregador)",
          date: "Out 2026 – Presente",
          sub: "Ecossistema TWE / CFD Educação · Remoto",
          bullets: [
            "Convidado a retornar anos após a primeira passagem (2022–2023), agora como Arquiteto de Software externo definindo o padrão oficial de backend em Clean Architecture (NestJS 11, Prisma 6, PostgreSQL 15, Redis 7 e Zod).",
            "Arquitetura de monorepo white-label (React 19 + Vite 8 + NestJS 11) com 20 robôs de IA encadeados em 4 trilhas comerciais, hub unificado SSO de jogos/LMS e showroom 3D WebGL em Unity 6 URP + Cloudflare R2."
          ]
        },
        {
          title: "Engenheiro & Arquiteto de Software Full-Stack, Sistemas & 3D",
          date: "Jul 2024 – Presente",
          sub: "Consultoria Independente & Produtos Próprios · Remoto (Brasil, EUA & Europa)",
          bullets: [
            "Arquitetei e entreguei plataforma comercial/ERP B2B em FastAPI + PostgreSQL + Next.js com motor 3D GLB/FBX (até 250 MB a 60 FPS), RBAC/2FA, contratos PDF A4 e 274 testes automatizados em Pytest (100% pass rate).",
            "Publiquei 4 suítes open-source MIT v1.0.0: Skape 3D Studio (kernel sólido B-Rep Python Zero-DLL com 540+ testes + WebGL CAD) e 3 softwares nativos em Rust (~6 a 7,8 MB: driver 1000Hz SenseDeck, Media Catcher Whisper IA e HEIC Pro).",
            "Publisher oficial na Unity Asset Store com engines C# aprovadas pela curadoria global da Unity (Retro Brick Breaker Engine #427810 e Retro Pixel Runner Engine #427668)."
          ]
        },
        {
          title: "DevOps Tech Lead & Arquiteto Full-Stack / IoT",
          date: "Jun 2024 – Set 2026",
          sub: "PICBRAND · São Paulo, SP",
          bullets: [
            "Liderei toda a área de tecnologia e equipe de 5+ desenvolvedores da arquitetura à operação presencial crítica em +20 ativações no Rock in Rio 40 Anos, Lollapalooza 2025/2026, The Town, FEBRABAN Tech e AWS Summit (100% uptime).",
            "Entreguei backends AWS/Docker (FastAPI + React/Next.js), pipelines de IA generativa em GPU local (ComfyUI/Stable Diffusion), totens Unity 3D e hardware ESP32/RFID/células de carga para Coca-Cola, Bradesco, FedEx, Braskem, Latam e Palo Alto Networks."
          ]
        },
        {
          title: "Software Developer (Summer Intern)",
          date: "Jul 2023 – Out 2023",
          sub: "Banco BTG Pactual · São Paulo, SP",
          bullets: [
            "Desenvolvimento de automações internas, interfaces React.js e APIs Python/Flask junto ao time de Discovery no maior banco de investimentos da América Latina."
          ]
        },
        {
          title: "Desenvolvedor 3D Unity & Instrutor de Programação e Robótica",
          date: "Jan 2020 – Mar 2024",
          sub: "TW Educação (2022–23) · Ip Control Tecnologias (2023–24) · Microcamp (2021–22) · SESI-SP (2020)",
          bullets: [
            "Modelagem 3D e programação C# na Unity (TW Educação), criação de campus 3D multiplayer LAN na Unreal Engine (Microcamp) e preparação técnica de equipes estudantis para a OBR (SESI e Ip Control)."
          ]
        }
      ],
      secOss: "Contribuições Open-Source Internacionais Auditadas (2026)",
      oss: [
        "enliven17/talos-stellar (PR #1834 Mergeado): Blindagem financeira de pagamentos Stellar Horizon em stroops inteiros exatos e verificação de ativo/emissor USDC (1.544 testes automatizados aprovados).",
        "davz7/MananaSeguro (PR #160 Mergeado): Arquitetura completa de internacionalização SSR em 3 idiomas (EN/ES/PT) para plataforma descentralizada Soroban/Next.js.",
        "nextellarlabs/nextellar (PRs #1638 & #1639): Detector criptográfico CI de chaves secretas Stellar StrKey CRC16-XModem (18/18 testes Jest) e pipeline dedicado GitHub CodeQL AST."
      ],
      secEdu: "Formação Acadêmica, Premiações & Certificações",
      eduTitle: "Tecnólogo em Análise e Desenvolvimento de Sistemas — FATEC Franca (CEETEPS)",
      eduDate: "2020 – Ago 2024 · Diploma nº 202451030",
      eduBullets: [
        "TCC publicado permanentemente no repositório estadual RIC-CPS (handle 123456789/29449): simulador 3D em Unity + Realidade Aumentada com joystick arcade físico. Selecionado no Intercâmbio Cultural CEETEPS 2022 por mérito acadêmico.",
        "1º Lugar Campeão Nacional — Olimpíada Brasileira de Robótica (OBR 2019, Resgate Autônomo Nível 2), convocado oficialmente para representar o Brasil na RoboCup Internacional 2020 em Bordeaux, França.",
        "Certificações: Cisco Cybersecurity (FATEC), FIAP Blockchain Advanced (40h), SENAI Privacidade e Proteção de Dados (LGPD), Formação AWS Cloud, Blender 3D (144h), Indústria 4.0 & 5G."
      ]
    }
  };

  DATA.pt_pt = Object.assign({}, DATA.pt_br, {
    htmlLang: "pt-PT",
    tbStudio: "← Estúdio",
    tbEng: "← Portefólio",
    modeCareer: "Modo Candidatura (E-mail Pessoal)",
    modeB2b: "Modo B2B / Consultoria (SEPA)",
    printBtn: "🖨️ Imprimir / Guardar PDF (A4)",
    role: "Engenheiro de Software Sénior Full-Stack, Sistemas Nativos (Rust), Cloud & 3D em Tempo Real"
  });

  DATA.es = Object.assign({}, DATA.en, {
    htmlLang: "es-ES",
    tbStudio: "← Estudio",
    tbEng: "← Portafolio",
    modeCareer: "Modo Candidatura (Email Personal)",
    modeB2b: "Modo B2B / Consultoría (SEPA)",
    printBtn: "🖨️ Imprimir / Guardar PDF (A4)",
    role: "Ingeniero de Software Sénior Full-Stack, Sistemas Nativos (Rust), Cloud y 3D en Tiempo Real",
    locCareer: "Franca y São Paulo, Brasil (Remoto) · fernandoasfilho74@gmail.com",
    locB2b: "Franca y São Paulo, Brasil · Registro Fiscal (CNPJ) 55.839.541/0001-08 · fernando@fernandofilho.com",
    secSummary: "Perfil Profesional",
    secSkills: "Stack Técnico Principal",
    secExp: "Experiencia Profesional",
    secOss: "Contribuciones Open-Source Internacionales Auditadas (2026)",
    secEdu: "Formación Universitaria, Premios y Certificaciones"
  });

  function render() {
    var L = DATA[state.lang] ? state.lang : "en";
    var d = DATA[L];
    document.documentElement.lang = d.htmlLang;

    var qFlagship = L.replace("_", "-");
    var qArchive = L === "pt_br" ? "pt" : L;
    var stLink = document.getElementById("tb-studio");
    var enLink = document.getElementById("tb-eng");
    if (stLink) {
      stLink.textContent = d.tbStudio;
      stLink.href = "../?lang=" + qFlagship;
    }
    if (enLink) {
      enLink.textContent = d.tbEng;
      enLink.href = "../engineering/?lang=" + qArchive;
    }

    var mc = document.getElementById("mode-career");
    var mb = document.getElementById("mode-b2b");
    if (mc) {
      mc.textContent = d.modeCareer;
      mc.classList.toggle("active", state.mode === "career");
    }
    if (mb) {
      mb.textContent = d.modeB2b;
      mb.classList.toggle("active", state.mode === "b2b");
    }

    var pb = document.getElementById("btn-print");
    if (pb) pb.textContent = d.printBtn;

    document.querySelectorAll(".tb-lang").forEach(function (b) {
      b.classList.toggle("active", b.getAttribute("data-lang") === L);
    });

    var locLine = state.mode === "b2b" ? d.locB2b : d.locCareer;
    var skillsHtml = d.skills.map(function (row) {
      return "<div><strong>" + row[0] + "</strong> " + row[1] + "</div>";
    }).join("");

    var jobsHtml = d.jobs.map(function (j) {
      var lis = j.bullets.map(function (b) { return "<li>" + b + "</li>"; }).join("");
      return (
        '<div class="cv-item">' +
          '<div class="cv-item-head">' +
            '<span class="cv-item-title">' + j.title + "</span>" +
            '<span class="cv-item-date">' + j.date + "</span>" +
          "</div>" +
          '<div class="cv-item-sub">' + j.sub + "</div>" +
          '<ul class="cv-list">' + lis + "</ul>" +
        "</div>"
      );
    }).join("");

    var ossHtml = d.oss.map(function (item) {
      return "<li>" + item + "</li>";
    }).join("");

    var eduHtml = d.eduBullets.map(function (item) {
      return "<li>" + item + "</li>";
    }).join("");

    var sheet = document.getElementById("cv-sheet");
    if (!sheet) return;
    sheet.innerHTML =
      '<header class="cv-head">' +
        "<div>" +
          "<h1>Fernando Almeida da Silva Filho</h1>" +
          '<div class="cv-role">' + d.role + "</div>" +
          '<div class="cv-contact">' +
            locLine + "<br/>" +
            '<a href="https://fernandofilho.com">fernandofilho.com</a> &bull; ' +
            '<a href="https://fernandofilho.com/engineering/">fernandofilho.com/engineering</a> &bull; ' +
            '<a href="https://github.com/Fernandoenq">github.com/Fernandoenq</a> &bull; ' +
            '<a href="https://www.linkedin.com/in/fernandofilho-9047a21a0/">linkedin.com/in/fernandofilho-9047a21a0</a> &bull; ' +
            '<a href="https://assetstore.unity.com/packages/slug/retro-brick-breaker-engine-modular-2d-arcade-starter-kit-427810">Unity Asset Store</a>' +
          "</div>" +
        "</div>" +
        '<img class="cv-avatar" src="../assets/photos/profile.jpg" alt="Fernando Almeida da Silva Filho" />' +
      "</header>" +
      '<section class="cv-sec">' +
        "<h2>" + d.secSummary + "</h2>" +
        '<p class="cv-summary">' + d.summary + "</p>" +
      "</section>" +
      '<section class="cv-sec">' +
        "<h2>" + d.secSkills + "</h2>" +
        '<div class="cv-skills">' + skillsHtml + "</div>" +
      "</section>" +
      '<section class="cv-sec">' +
        "<h2>" + d.secExp + "</h2>" +
        jobsHtml +
      "</section>" +
      '<section class="cv-sec">' +
        "<h2>" + d.secOss + "</h2>" +
        '<ul class="cv-list">' + ossHtml + "</ul>" +
      "</section>" +
      '<section class="cv-sec">' +
        "<h2>" + d.secEdu + "</h2>" +
        '<div class="cv-item">' +
          '<div class="cv-item-head">' +
            '<span class="cv-item-title">' + d.eduTitle + "</span>" +
            '<span class="cv-item-date">' + d.eduDate + "</span>" +
          "</div>" +
          '<ul class="cv-list">' + eduHtml + "</ul>" +
        "</div>" +
      "</section>";
  }

  document.querySelectorAll(".tb-lang").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var next = btn.getAttribute("data-lang");
      if (DATA[next]) {
        state.lang = next;
        try {
          if (window.localStorage) window.localStorage.setItem("ff_lang", next);
          var u = new URL(window.location.href);
          u.searchParams.set("lang", next.replace("_", "-"));
          window.history.replaceState({}, "", u.toString());
        } catch (_) {}
        render();
      }
    });
  });

  document.querySelectorAll("[data-mode]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      state.mode = btn.getAttribute("data-mode") || "career";
      render();
    });
  });

  var printBtn = document.getElementById("btn-print");
  if (printBtn) {
    printBtn.addEventListener("click", function () {
      window.print();
    });
  }

  render();
})();
