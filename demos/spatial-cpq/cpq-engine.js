/* ==========================================================================
   FF SPATIAL CPQ ENGINE — ARCHITECTURAL 3D MAQUETTE & 1:50 CAD BLUEPRINT
   Dual-mode live spatial planner (Fernando Filho Studio)
   ========================================================================== */
(function () {
  "use strict";

  /* ------------------------------------------------------------------------
     1. 3D Architectural Maquette Engine (Three.js)
     ------------------------------------------------------------------------ */
  function createMaquette3D(canvas, wrap) {
    if (!canvas || !wrap || typeof window.THREE === "undefined") return null;
    var THREE = window.THREE;
    var reduced =
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    var renderer;
    try {
      renderer = new THREE.WebGLRenderer({
        canvas: canvas,
        antialias: true,
        alpha: false,
        powerPreference: "high-performance"
      });
    } catch (e) {
      return null;
    }

    var dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    renderer.setPixelRatio(dpr);
    renderer.setClearColor(0xeae6dd, 1);

    var scene = new THREE.Scene();
    var camera = new THREE.PerspectiveCamera(34, 1.5, 0.1, 80);

    var hemi = new THREE.HemisphereLight(0xfffcf5, 0xc7bfb0, 0.96);
    scene.add(hemi);

    var sun = new THREE.DirectionalLight(0xffffff, 0.85);
    sun.position.set(10, 16, 11);
    scene.add(sun);

    var fill = new THREE.DirectionalLight(0xf3ede2, 0.36);
    fill.position.set(-10, 8, -9);
    scene.add(fill);

    // Pavilion concrete floor reference grid
    var hallFloor = new THREE.Mesh(
      new THREE.PlaneGeometry(42, 42),
      new THREE.MeshBasicMaterial({ color: 0xe3dfd5 })
    );
    hallFloor.rotation.x = -Math.PI / 2;
    hallFloor.position.y = -0.02;
    scene.add(hallFloor);

    var gridHelper = new THREE.GridHelper(24, 24, 0xc4bdb0, 0xd5cfc3);
    gridHelper.position.y = -0.01;
    scene.add(gridHelper);

    // Reusable Architectural Maquette Materials
    var MAT = {
      deckWood: new THREE.MeshStandardMaterial({ color: 0xd4b48c, roughness: 0.62, metalness: 0.04 }),
      deckEdge: new THREE.MeshStandardMaterial({ color: 0x1e1d1b, roughness: 0.4, metalness: 0.4 }),
      wallWhite: new THREE.MeshStandardMaterial({ color: 0xfaf8f4, roughness: 0.55, metalness: 0.02 }),
      wallPlaster: new THREE.MeshStandardMaterial({ color: 0xe4dfd4, roughness: 0.7, metalness: 0.02 }),
      slatWood: new THREE.MeshStandardMaterial({ color: 0xa67c52, roughness: 0.58, metalness: 0.05 }),
      carbon: new THREE.MeshStandardMaterial({ color: 0x181715, roughness: 0.38, metalness: 0.25 }),
      crimson: new THREE.MeshStandardMaterial({ color: 0xc21735, roughness: 0.34, metalness: 0.12 }),
      ledScreen: new THREE.MeshBasicMaterial({ color: 0x162436 }),
      ledAccent: new THREE.MeshBasicMaterial({ color: 0xe02447 }),
      touchScreen: new THREE.MeshBasicMaterial({ color: 0xc21735 }),
      glass: new THREE.MeshStandardMaterial({
        color: 0xd9e6ec,
        transparent: true,
        opacity: 0.36,
        roughness: 0.12,
        metalness: 0.1
      }),
      steel: new THREE.MeshStandardMaterial({ color: 0x9aa0a6, roughness: 0.3, metalness: 0.72 })
    };

    var root = new THREE.Group();
    scene.add(root);

    var booth = new THREE.Group();
    root.add(booth);

    var camState = {
      yaw: 0.62,
      pitch: 0.46,
      dist: 15.5,
      targetYaw: 0.62,
      targetPitch: 0.46,
      targetDist: 15.5
    };

    function clearObj(g) {
      while (g.children.length > 0) {
        var c = g.children[0];
        g.remove(c);
        if (c.geometry) c.geometry.dispose();
        if (c.children && c.children.length) clearObj(c);
      }
    }

    function box(w, h, d, mat, x, y, z) {
      var m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
      m.position.set(x, y, z);
      return m;
    }

    function cyl(rt, rb, h, seg, mat, x, y, z) {
      var m = new THREE.Mesh(new THREE.CylinderGeometry(rt, rb, h, seg), mat);
      m.position.set(x, y, z);
      return m;
    }

    function buildTableSet(parent, cx, cz, deckH) {
      // Round meeting table + 4 chairs
      parent.add(cyl(0.52, 0.52, 0.04, 20, MAT.wallWhite, cx, deckH + 0.74, cz));
      parent.add(cyl(0.05, 0.05, 0.72, 10, MAT.carbon, cx, deckH + 0.37, cz));
      parent.add(cyl(0.24, 0.24, 0.02, 16, MAT.carbon, cx, deckH + 0.02, cz));
      var dirs = [
        [0.72, 0],
        [-0.72, 0],
        [0, 0.72],
        [0, -0.72]
      ];
      dirs.forEach(function (d) {
        var sx = cx + d[0];
        var sz = cz + d[1];
        parent.add(cyl(0.21, 0.21, 0.04, 14, MAT.carbon, sx, deckH + 0.45, sz));
        parent.add(cyl(0.03, 0.03, 0.44, 8, MAT.steel, sx, deckH + 0.22, sz));
      });
    }

    function buildMaquette(cfg) {
      clearObj(booth);

      var W = cfg.widthM;  // X axis (front width: 4..16m)
      var D = cfg.depthM;  // Z axis (depth: 3..12m)
      var wallH = cfg.layout === "doble" ? 3.2 : 3.4;
      var deckH = 0.12;

      // Auto-scale camera distance cleanly to booth diagonal
      var diag = Math.sqrt(W * W + D * D);
      camState.targetDist = Math.max(10.5, Math.min(24.5, diag * 1.42));

      // 1. Raised timber platform + carbon aluminum trim + front PMR ramp
      booth.add(box(W + 0.06, deckH - 0.01, D + 0.06, MAT.deckEdge, 0, deckH / 2, 0));
      booth.add(box(W, deckH, D, MAT.deckWood, 0, deckH / 2 + 0.005, 0));
      // PMR accessible entry ramp on front aisle (+Z)
      booth.add(box(1.4, 0.04, 0.36, MAT.steel, -W * 0.22, 0.025, D / 2 + 0.18));

      // 2. Perimeter / Neighbour Walls depending on layout
      var wallT = 0.16;
      if (cfg.layout === "esquina") {
        // Back wall (-Z) + Left wall (-X)
        booth.add(box(W, wallH, wallT, MAT.wallWhite, 0, deckH + wallH / 2, -D / 2 + wallT / 2));
        booth.add(box(wallT, wallH, D, MAT.wallWhite, -W / 2 + wallT / 2, deckH + wallH / 2, 0));
        // Crimson architectural vertical fin at corner
        booth.add(box(0.22, wallH + 0.25, 0.22, MAT.crimson, -W / 2 + 0.11, deckH + (wallH + 0.25) / 2, D / 2 - 0.11));
      } else if (cfg.layout === "peninsula") {
        // Back wall (-Z) only; 3 open aisles
        booth.add(box(W, wallH, wallT, MAT.wallWhite, 0, deckH + wallH / 2, -D / 2 + wallT / 2));
        // Architectural side portal fins
        booth.add(box(0.18, wallH, 0.9, MAT.crimson, -W / 2 + 0.1, deckH + wallH / 2, -D / 2 + 0.45));
        booth.add(box(0.18, wallH, 0.9, MAT.crimson, W / 2 - 0.1, deckH + wallH / 2, -D / 2 + 0.45));
      } else {
        // Isla (4 open sides) or Doble Altura: Central/offset architectural core spine
        var spineW = Math.min(W * 0.62, W - 1.8);
        booth.add(box(spineW, wallH, 0.22, MAT.wallWhite, 0, deckH + wallH / 2, -D * 0.18));
        // Crimson architectural frame portal wrapping spine
        booth.add(box(0.2, wallH + 0.22, 1.1, MAT.crimson, -spineW / 2 - 0.1, deckH + (wallH + 0.22) / 2, -D * 0.18));
      }

      // 3. Concealed Storage & Electrical Room (Almacén + Cuadro Fira)
      var stW = Math.max(1.5, Math.min(2.6, W * 0.26));
      var stD = Math.max(1.4, Math.min(2.2, D * 0.32));
      var stX = -W / 2 + stW / 2 + 0.16;
      var stZ = -D / 2 + stD / 2 + 0.16;
      booth.add(box(stW, wallH * 0.94, stD, MAT.wallPlaster, stX, deckH + (wallH * 0.94) / 2, stZ));
      // Flush service door outline on right face of storage
      booth.add(box(0.03, 2.05, 0.82, MAT.carbon, stX + stW / 2 + 0.01, deckH + 1.03, stZ));

      // 4. Timber Slatted Architectural Screen (Carpintería Propia BCN)
      if (cfg.addons.carpinteria) {
        var slatCount = 7;
        for (var s = 0; s < slatCount; s++) {
          booth.add(
            box(
              0.06,
              wallH * 0.9,
              0.14,
              MAT.slatWood,
              W / 2 - 0.22,
              deckH + (wallH * 0.9) / 2,
              -D * 0.22 + s * 0.28
            )
          );
        }
      }

      // 5. Meeting / B2B Lounge Area
      var meetX = W / 2 - Math.max(1.35, W * 0.24);
      var meetZ = -D * 0.12;
      buildTableSet(booth, meetX, meetZ, deckH);
      if (W >= 9 && D >= 6) {
        buildTableSet(booth, meetX - 1.95, meetZ, deckH);
      }

      // 6. Front Reception Counter + Backlit Crimson Plinth
      var recW = Math.max(1.4, Math.min(2.4, W * 0.26));
      var recX = -W * 0.22;
      var recZ = D / 2 - 0.65;
      booth.add(box(recW, 1.02, 0.56, MAT.wallWhite, recX, deckH + 0.51, recZ));
      booth.add(box(recW + 0.04, 0.12, 0.6, MAT.carbon, recX, deckH + 1.02, recZ));
      booth.add(box(recW * 0.72, 0.16, 0.03, MAT.crimson, recX, deckH + 0.74, recZ + 0.29));

      // 7. Interactive 55" Touchscreen Kiosk / Lead-Capture Game Totem
      if (cfg.addons.tactil) {
        var tx = W * 0.26;
        var tz = D / 2 - 0.68;
        var totemGrp = new THREE.Group();
        totemGrp.position.set(tx, deckH, tz);
        totemGrp.rotation.y = -0.22;
        totemGrp.add(box(0.76, 0.06, 0.56, MAT.carbon, 0, 0.03, 0));
        totemGrp.add(box(0.68, 1.88, 0.14, MAT.carbon, 0, 0.96, 0));
        totemGrp.add(box(0.58, 1.12, 0.02, MAT.touchScreen, 0, 1.24, 0.08));
        totemGrp.add(box(0.46, 0.18, 0.03, MAT.wallWhite, 0, 1.48, 0.09));
        booth.add(totemGrp);
      }

      // 8. LED Video Wall + Overhead Suspended Rigging Canopy (like HP Canopy!)
      if (cfg.addons.led) {
        var ledW = Math.min(3.2, W * 0.42);
        var ledZ = cfg.layout === "isla" || cfg.layout === "doble" ? -D * 0.18 + 0.13 : -D / 2 + 0.18;
        booth.add(box(ledW, 1.75, 0.06, MAT.ledScreen, 0.15, deckH + 1.85, ledZ));
        booth.add(box(ledW * 0.35, 1.55, 0.07, MAT.ledAccent, 0.15 - ledW * 0.25, deckH + 1.85, ledZ + 0.01));

        // Suspended Aerial Rigging Banner Ring at H = 4.6m
        var rigY = cfg.layout === "doble" ? 5.3 : 4.45;
        var rigW = W * 0.78;
        var rigD = D * 0.68;
        var rigH = 0.52;
        var rigT = 0.1;
        booth.add(box(rigW, rigH, rigT, MAT.wallWhite, 0, rigY, rigD / 2));
        booth.add(box(rigW, rigH, rigT, MAT.wallWhite, 0, rigY, -rigD / 2));
        booth.add(box(rigT, rigH, rigD, MAT.crimson, -rigW / 2, rigY, 0));
        booth.add(box(rigT, rigH, rigD, MAT.crimson, rigW / 2, rigY, 0));
      }

      // 9. Hospitality / Espresso & Tasting Bar
      if (cfg.addons.catering) {
        var barX = stX + stW / 2 + 1.05;
        var barZ = -D / 2 + 1.1;
        booth.add(box(1.55, 1.06, 0.58, MAT.carbon, barX, deckH + 0.53, barZ));
        booth.add(box(1.62, 0.06, 0.64, MAT.slatWood, barX, deckH + 1.08, barZ));
        booth.add(cyl(0.18, 0.18, 0.04, 12, MAT.crimson, barX - 0.42, deckH + 0.74, barZ + 0.56));
        booth.add(cyl(0.03, 0.03, 0.72, 8, MAT.steel, barX - 0.42, deckH + 0.37, barZ + 0.56));
        booth.add(cyl(0.18, 0.18, 0.04, 12, MAT.crimson, barX + 0.42, deckH + 0.74, barZ + 0.56));
        booth.add(cyl(0.03, 0.03, 0.72, 8, MAT.steel, barX + 0.42, deckH + 0.37, barZ + 0.56));
      }

      // 10. Product Display Plinths (Podios Expositores)
      if (cfg.addons.podios) {
        var pBaseX = -W * 0.02;
        var pBaseZ = D * 0.16;
        booth.add(box(0.55, 0.92, 0.55, MAT.wallWhite, pBaseX - 0.45, deckH + 0.46, pBaseZ));
        booth.add(box(0.55, 0.72, 0.55, MAT.wallPlaster, pBaseX + 0.32, deckH + 0.36, pBaseZ + 0.32));
        booth.add(box(0.32, 0.26, 0.32, MAT.crimson, pBaseX - 0.45, deckH + 1.05, pBaseZ));
      }

      // 11. Double-Deck VIP Mezzanine + Staircase + Glass Balustrade
      if (cfg.layout === "doble") {
        var mzW = Math.max(3.2, W * 0.54);
        var mzD = Math.max(2.4, D * 0.48);
        var mzX = -W / 2 + mzW / 2 + 0.2;
        var mzZ = -D / 2 + mzD / 2 + 0.2;
        var mzY = deckH + 2.95;

        // Structural steel columns
        [
          [mzX - mzW / 2 + 0.12, mzZ - mzD / 2 + 0.12],
          [mzX + mzW / 2 - 0.12, mzZ - mzD / 2 + 0.12],
          [mzX - mzW / 2 + 0.12, mzZ + mzD / 2 - 0.12],
          [mzX + mzW / 2 - 0.12, mzZ + mzD / 2 - 0.12]
        ].forEach(function (pt) {
          booth.add(box(0.16, 2.95, 0.16, MAT.carbon, pt[0], deckH + 1.475, pt[1]));
        });

        // Upper slab
        booth.add(box(mzW, 0.22, mzD, MAT.wallWhite, mzX, mzY, mzZ));
        booth.add(box(mzW + 0.02, 0.08, mzD + 0.02, MAT.crimson, mzX, mzY - 0.11, mzZ));

        // Glass perimeter balustrades
        booth.add(box(mzW, 1.0, 0.04, MAT.glass, mzX, mzY + 0.61, mzZ + mzD / 2 - 0.02));
        booth.add(box(0.04, 1.0, mzD, MAT.glass, mzX + mzW / 2 - 0.02, mzY + 0.61, mzZ));

        // Upper VIP lounge table
        buildTableSet(booth, mzX, mzZ, mzY + 0.11);

        // Stepped staircase along right edge of mezzanine
        var steps = 8;
        for (var st = 0; st < steps; st++) {
          var prog = (st + 1) / steps;
          booth.add(
            box(
              0.92,
              0.12,
              0.34,
              MAT.carbon,
              mzX + mzW / 2 + 0.52,
              deckH + prog * 2.85,
              mzZ + mzD / 2 - st * 0.31
            )
          );
        }
      }
    }

    function resize() {
      var r = wrap.getBoundingClientRect();
      if (r.width < 10 || r.height < 10) return;
      var w = Math.floor(r.width);
      var h = Math.floor(r.height);
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    }

    var dragging = false;
    var lx = 0;
    var ly = 0;
    wrap.addEventListener("pointerdown", function (e) {
      if (e.target.closest("button")) return;
      dragging = true;
      lx = e.clientX;
      ly = e.clientY;
      if (wrap.setPointerCapture) {
        try {
          wrap.setPointerCapture(e.pointerId);
        } catch (_) {}
      }
    });
    wrap.addEventListener("pointermove", function (e) {
      if (!dragging) return;
      var dx = e.clientX - lx;
      var dy = e.clientY - ly;
      lx = e.clientX;
      ly = e.clientY;
      camState.targetYaw += dx * 0.008;
      camState.targetPitch = Math.max(0.18, Math.min(1.28, camState.targetPitch + dy * 0.006));
    });
    function endDrag() {
      dragging = false;
    }
    wrap.addEventListener("pointerup", endDrag);
    wrap.addEventListener("pointercancel", endDrag);

    var isVis = true;
    var isTab = !document.hidden;
    var active = true;
    var raf = null;

    function renderFrame() {
      if (!isVis || !isTab || !active) {
        raf = null;
        return;
      }
      var k = reduced ? 1 : 0.12;
      camState.yaw += (camState.targetYaw - camState.yaw) * k;
      camState.pitch += (camState.targetPitch - camState.pitch) * k;
      camState.dist += (camState.targetDist - camState.dist) * k;

      var cp = Math.cos(camState.pitch);
      camera.position.set(
        Math.sin(camState.yaw) * cp * camState.dist,
        Math.sin(camState.pitch) * camState.dist,
        Math.cos(camState.yaw) * cp * camState.dist
      );
      camera.lookAt(0, 1.35, 0);

      renderer.render(scene, camera);
      raf = window.requestAnimationFrame(renderFrame);
    }

    function wake() {
      if (isVis && isTab && active && raf === null) {
        raf = window.requestAnimationFrame(renderFrame);
      }
    }

    window.addEventListener("resize", resize, { passive: true });
    document.addEventListener("visibilitychange", function () {
      isTab = !document.hidden;
      wake();
    });

    if ("IntersectionObserver" in window) {
      var io = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            isVis = entry.isIntersecting;
            wake();
          });
        },
        { threshold: 0.02 }
      );
      io.observe(wrap);
    }

    return {
      update: function (cfg) {
        resize();
        buildMaquette(cfg);
        wake();
      },
      setCameraPreset: function (preset) {
        if (preset === "iso") {
          camState.targetYaw = 0.62;
          camState.targetPitch = 0.46;
        } else if (preset === "top") {
          camState.targetYaw = 0.0;
          camState.targetPitch = 1.24;
        } else if (preset === "front") {
          camState.targetYaw = -0.18;
          camState.targetPitch = 0.22;
        }
        wake();
      },
      setActive: function (on) {
        active = on;
        if (on) {
          resize();
          wake();
        }
      }
    };
  }

  /* ------------------------------------------------------------------------
     2. 1:50 Scaled Architectural CAD SVG Blueprint Renderer
     ------------------------------------------------------------------------ */
  function renderCADBlueprint(svgEl, cfg, lang) {
    if (!svgEl) return;

    var W = cfg.widthM;
    var D = cfg.depthM;
    var fmt = function (n) {
      var s = n.toFixed(2);
      return lang === "en" ? s : s.replace(".", ",");
    };

    var T = {
      es: {
        aisleMain: "PASILLO PRINCIPAL · FLUJO DE VISITANTES",
        aisleSide: "PASILLO LATERAL",
        wallAdj: "MEDIANERA PABELLÓN COLINDANTE",
        storage: "ALMACÉN",
        elec: "380V",
        meet: "ZONA REUNIÓN B2B",
        rec: "RECEPCIÓN",
        ramp: "RAMPA PMR",
        touch: "TÓTEM TÁCTIL 55\"",
        led: "PÓRTICO RIGGING + LED",
        bar: "BAR / CATA",
        plinths: "PODIOS",
        mezz: "2ª PLANTA VIP (+2,95 m)",
        slats: "CELOSÍA MADERA",
        tbProj: "ESTUDIO TÉCNICO CAD + CPQ · FERNANDO FILHO STUDIO",
        tbScale: "ESCALA 1:50 · COTAS EN METROS",
        tbPower: "POTENCIA / ALTURA MÁX."
      },
      ca: {
        aisleMain: "PASSADÍS PRINCIPAL · FLUX DE VISITANTS",
        aisleSide: "PASSADÍS LATERAL",
        wallAdj: "MITGERA PAVELLÓ COL·LINDANT",
        storage: "MAGATZEM",
        elec: "380V",
        meet: "ZONA REUNIÓ B2B",
        rec: "RECEPCIÓ",
        ramp: "RAMPA PMR",
        touch: "TÒTEM TÀCTIL 55\"",
        led: "PÒRTIC RIGGING + LED",
        bar: "BAR / TAST",
        plinths: "PODIS",
        mezz: "2a PLANTA VIP (+2,95 m)",
        slats: "GELOSIA FUSTA",
        tbProj: "ESTUDI TÈCNIC CAD + CPQ · FERNANDO FILHO STUDIO",
        tbScale: "ESCALA 1:50 · COTES EN METRES",
        tbPower: "POTÈNCIA / ALÇADA MÀX."
      },
      en: {
        aisleMain: "MAIN AISLE · VISITOR TRAFFIC FLOW",
        aisleSide: "SIDE AISLE",
        wallAdj: "ADJACENT EXHIBITION NEIGHBOUR WALL",
        storage: "STORAGE",
        elec: "380V",
        meet: "B2B MEETING LOUNGE",
        rec: "RECEPTION",
        ramp: "ADA RAMP",
        touch: "55\" TOUCH KIOSK",
        led: "RIGGING TRUSS + LED",
        bar: "BAR / TASTING",
        plinths: "PLINTHS",
        mezz: "VIP MEZZANINE (+2.95 m)",
        slats: "TIMBER SLATS",
        tbProj: "ARCHITECTURAL CAD & CPQ PLAN · FERNANDO FILHO STUDIO",
        tbScale: "SCALE 1:50 · DIMENSIONS IN METERS",
        tbPower: "POWER LOAD / MAX HEIGHT"
      }
    }[lang] || {};

    // Available drawing area inside 760 x 520 viewBox (title block occupies y 462..508)
    var maxDrawW = 490;
    var maxDrawH = 285;
    var pxPerM = Math.min(maxDrawW / W, maxDrawH / D);
    var bw = Math.round(W * pxPerM);
    var bh = Math.round(D * pxPerM);
    var bx = Math.round((760 - bw) / 2);
    var by = Math.round(74 + (maxDrawH - bh) / 2);

    var out = [];

    // Defs: fine CAD millimeter grid + diagonal wall hatch
    out.push(
      '<defs>' +
        '<pattern id="cadMinor" width="16" height="16" patternUnits="userSpaceOnUse">' +
          '<path d="M 16 0 L 0 0 0 16" fill="none" stroke="#E2DDD3" stroke-width="0.7"/>' +
        '</pattern>' +
        '<pattern id="cadMajor" width="80" height="80" patternUnits="userSpaceOnUse">' +
          '<rect width="80" height="80" fill="url(#cadMinor)"/>' +
          '<path d="M 80 0 L 0 0 0 80" fill="none" stroke="#D1CABE" stroke-width="1"/>' +
        '</pattern>' +
        '<pattern id="wallHatch" width="8" height="8" patternTransform="rotate(45 0 0)" patternUnits="userSpaceOnUse">' +
          '<line x1="0" y1="0" x2="0" y2="8" stroke="#8C8579" stroke-width="1.4"/>' +
        '</pattern>' +
      '</defs>'
    );

    // Sheet background & outer technical border
    out.push('<rect x="0" y="0" width="760" height="520" fill="#F6F3EC"/>');
    out.push('<rect x="12" y="12" width="736" height="496" fill="url(#cadMajor)" stroke="#151413" stroke-width="1.5"/>');

    // Structural Axes (A, B, C horizontally & 1, 2 vertically)
    var axesX = [
      [bx, "A"],
      [Math.round(bx + bw / 2), "B"],
      [bx + bw, "C"]
    ];
    axesX.forEach(function (ax) {
      out.push('<line x1="' + ax[0] + '" y1="36" x2="' + ax[0] + '" y2="' + (by + bh + 22) + '" stroke="#B8B0A2" stroke-width="0.8" stroke-dasharray="6 4"/>');
      out.push('<circle cx="' + ax[0] + '" cy="28" r="9" fill="#FAF8F4" stroke="#151413" stroke-width="1"/>');
      out.push('<text x="' + ax[0] + '" y="31.5" text-anchor="middle" font-size="9.5" font-weight="700" fill="#151413">' + ax[1] + "</text>");
    });

    var axesY = [
      [by, "1"],
      [by + bh, "2"]
    ];
    axesY.forEach(function (ay) {
      out.push('<line x1="42" y1="' + ay[0] + '" x2="' + (bx + bw + 32) + '" y2="' + ay[0] + '" stroke="#B8B0A2" stroke-width="0.8" stroke-dasharray="6 4"/>');
      out.push('<circle cx="31" cy="' + ay[0] + '" r="9" fill="#FAF8F4" stroke="#151413" stroke-width="1"/>');
      out.push('<text x="31" y="' + (ay[0] + 3.5) + '" text-anchor="middle" font-size="9.5" font-weight="700" fill="#151413">' + ay[1] + "</text>");
    });

    // Neighbouring walls vs Open Aisles labels
    var hasBackWall = cfg.layout === "esquina" || cfg.layout === "peninsula";
    var hasLeftWall = cfg.layout === "esquina";

    if (hasBackWall) {
      out.push('<rect x="' + (bx - 8) + '" y="' + (by - 12) + '" width="' + (bw + 16) + '" height="12" fill="url(#wallHatch)" stroke="#66615A" stroke-width="0.8"/>');
      out.push('<text x="' + (bx + bw / 2) + '" y="' + (by - 17) + '" text-anchor="middle" font-size="8.5" font-weight="600" fill="#66615A" letter-spacing="0.8">' + T.wallAdj + "</text>");
    } else {
      out.push('<text x="' + (bx + bw / 2) + '" y="' + (by - 14) + '" text-anchor="middle" font-size="8.5" font-weight="600" fill="#66615A" letter-spacing="0.8">' + T.aisleSide + "</text>");
    }

    if (hasLeftWall) {
      out.push('<rect x="' + (bx - 12) + '" y="' + by + '" width="12" height="' + bh + '" fill="url(#wallHatch)" stroke="#66615A" stroke-width="0.8"/>');
    }

    // Main Raised Platform Footprint (+0.12m)
    out.push('<rect x="' + bx + '" y="' + by + '" width="' + bw + '" height="' + bh + '" fill="#FFFFFF" stroke="#151413" stroke-width="2.2"/>');

    // Thick structural perimeter walls where applicable
    if (hasBackWall) {
      out.push('<rect x="' + bx + '" y="' + by + '" width="' + bw + '" height="7" fill="#151413"/>');
    } else {
      // Central architectural spine wall for Island / Double-Deck
      var spW = Math.round(bw * 0.56);
      var spX = Math.round(bx + (bw - spW) / 2);
      var spY = Math.round(by + bh * 0.28);
      out.push('<rect x="' + spX + '" y="' + spY + '" width="' + spW + '" height="7" fill="#151413"/>');
      out.push('<rect x="' + (spX - 6) + '" y="' + (spY - 8) + '" width="7" height="23" fill="#C21735"/>');
    }
    if (hasLeftWall) {
      out.push('<rect x="' + bx + '" y="' + by + '" width="7" height="' + bh + '" fill="#151413"/>');
    }

    // 1. Storage & Electrical Room (top-left) + Architectural Door Swing Arc!
    var stW_m = Math.max(1.5, Math.min(2.6, W * 0.26));
    var stD_m = Math.max(1.4, Math.min(2.2, D * 0.32));
    var stW = Math.round(stW_m * pxPerM);
    var stH = Math.round(stD_m * pxPerM);
    var stX = bx + 7;
    var stY = by + 7;
    out.push('<rect x="' + stX + '" y="' + stY + '" width="' + stW + '" height="' + stH + '" fill="#EAE5DB" stroke="#151413" stroke-width="1.6"/>');
    // Diagonal technical crosslines subtle
    out.push('<line x1="' + stX + '" y1="' + stY + '" x2="' + (stX + stW) + '" y2="' + (stY + stH) + '" stroke="#CFC9BD" stroke-width="0.8"/>');
    // Door opening + 90-deg swing arc on right side of storage
    var doorR = Math.min(24, Math.round(stH * 0.42));
    var doorHingeY = stY + stH - 8;
    var doorX = stX + stW;
    out.push('<line x1="' + doorX + '" y1="' + (doorHingeY - doorR) + '" x2="' + doorX + '" y2="' + doorHingeY + '" stroke="#EAE5DB" stroke-width="3"/>');
    out.push('<line x1="' + doorX + '" y1="' + doorHingeY + '" x2="' + (doorX + doorR) + '" y2="' + doorHingeY + '" stroke="#151413" stroke-width="1.4"/>');
    out.push('<path d="M ' + (doorX + doorR) + " " + doorHingeY + " A " + doorR + " " + doorR + " 0 0 0 " + doorX + " " + (doorHingeY - doorR) + '" fill="none" stroke="#66615A" stroke-width="0.9" stroke-dasharray="2 2"/>');
    // Electrical board icon + compact storage labels inside stW
    out.push('<rect x="' + (stX + 5) + '" y="' + (stY + 4) + '" width="26" height="9.5" rx="1" fill="#151413"/>');
    out.push('<text x="' + (stX + 18) + '" y="' + (stY + 10.8) + '" text-anchor="middle" font-size="5.8" font-weight="700" fill="#FFFFFF">DB ' + T.elec + "</text>");
    out.push('<text x="' + (stX + stW / 2 + 2) + '" y="' + (stY + stH / 2 + 4) + '" text-anchor="middle" font-size="7.2" font-weight="700" fill="#151413">' + T.storage + "</text>");
    out.push('<text x="' + (stX + stW / 2 + 2) + '" y="' + (stY + stH / 2 + 13.5) + '" text-anchor="middle" font-size="6.4" fill="#5A554E">' + fmt(stW_m) + "×" + fmt(stD_m) + "m</text>");

    // 2. Slatted Timber Screen along right side (Carpintería Propia) — rotated vertical CAD callout
    if (cfg.addons.carpinteria) {
      var slX = bx + bw - 9;
      var slY1 = by + Math.round(bh * 0.16);
      var slY2 = by + Math.round(bh * 0.68);
      for (var sy = slY1; sy <= slY2; sy += 11) {
        out.push('<rect x="' + (slX - 3.5) + '" y="' + sy + '" width="7" height="3.8" fill="#8C5E35"/>');
      }
      var slMidY = Math.round((slY1 + slY2) / 2);
      out.push('<text x="' + (slX - 7) + '" y="' + slMidY + '" text-anchor="middle" font-size="6.6" font-weight="700" fill="#8C5E35" transform="rotate(-90 ' + (slX - 7) + " " + slMidY + ')">' + T.slats + "</text>");
    }

    // 3. B2B Meeting Lounge (Table + 4 Chairs in plan view)
    function drawMeetingTable(cx, cy, r) {
      var offs = [
        [0, -(r + 6.5)],
        [0, r + 6.5],
        [-(r + 6.5), 0],
        [r + 6.5, 0]
      ];
      offs.forEach(function (o) {
        out.push('<circle cx="' + (cx + o[0]) + '" cy="' + (cy + o[1]) + '" r="5" fill="#EAE5DB" stroke="#151413" stroke-width="1.1"/>');
      });
      out.push('<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="#FAF8F4" stroke="#151413" stroke-width="1.4"/>');
    }

    var mZoneW = Math.round(bw * 0.35);
    var mZoneH = Math.round(bh * 0.42);
    var mZoneX = bx + bw - mZoneW - 24;
    var mZoneY = by + 14;
    out.push('<rect x="' + mZoneX + '" y="' + mZoneY + '" width="' + mZoneW + '" height="' + mZoneH + '" rx="3" fill="#F6F3EC" stroke="#B5AEA0" stroke-width="1" stroke-dasharray="4 3"/>');
    var tblR = Math.max(11, Math.min(16, Math.round(pxPerM * 0.46)));
    if (W >= 10) {
      drawMeetingTable(Math.round(mZoneX + mZoneW * 0.31), Math.round(mZoneY + mZoneH * 0.45), tblR - 2);
      drawMeetingTable(Math.round(mZoneX + mZoneW * 0.71), Math.round(mZoneY + mZoneH * 0.45), tblR - 2);
    } else {
      drawMeetingTable(Math.round(mZoneX + mZoneW * 0.50), Math.round(mZoneY + mZoneH * 0.45), tblR);
    }
    out.push('<text x="' + Math.round(mZoneX + mZoneW / 2) + '" y="' + (mZoneY + mZoneH - 5.5) + '" text-anchor="middle" font-size="7.4" font-weight="700" fill="#3C3934">' + T.meet + "</text>");

    // 4. Hospitality / Tasting Bar (top-center, or below storage on compact narrow stands)
    if (cfg.addons.catering) {
      var gapAvail = mZoneX - (stX + stW + 28);
      var barW = Math.max(52, Math.min(76, gapAvail >= 52 ? gapAvail : Math.round(bw * 0.24)));
      var barX = gapAvail >= 52 ? Math.round(stX + stW + 18 + (gapAvail - barW) / 2) : stX + 4;
      var barY = gapAvail >= 52 ? by + 15 : stY + stH + 12;
      out.push('<rect x="' + barX + '" y="' + barY + '" width="' + barW + '" height="17" rx="2" fill="#2E2C29"/>');
      out.push('<circle cx="' + (barX + 12) + '" cy="' + (barY + 25) + '" r="4" fill="#C21735"/>');
      out.push('<circle cx="' + Math.round(barX + barW / 2) + '" cy="' + (barY + 25) + '" r="4" fill="#C21735"/>');
      out.push('<circle cx="' + (barX + barW - 12) + '" cy="' + (barY + 25) + '" r="4" fill="#C21735"/>');
      out.push('<text x="' + Math.round(barX + barW / 2) + '" y="' + (barY + 11) + '" text-anchor="middle" font-size="6.8" font-weight="700" fill="#FFFFFF">' + T.bar + "</text>");
    }

    // 5. Product Display Plinths (left-middle showcase, well clear of storage & reception)
    if (cfg.addons.podios) {
      var px0 = bx + Math.round(bw * 0.14);
      var py0 = Math.max(stY + stH + 14, by + Math.round(bh * 0.50));
      out.push('<rect x="' + px0 + '" y="' + py0 + '" width="16" height="16" fill="#FAF8F4" stroke="#151413" stroke-width="1.3"/>');
      out.push('<rect x="' + (px0 + 21) + '" y="' + (py0 + 6) + '" width="14" height="14" fill="#EAE5DB" stroke="#151413" stroke-width="1.3"/>');
      out.push('<text x="' + (px0 + 17) + '" y="' + (py0 + 31) + '" text-anchor="middle" font-size="6.8" font-weight="700" fill="#4A4640">' + T.plinths + "</text>");
    }

    // 6. Front Reception Counter + 2 Stools + PMR Ramp
    var recW = Math.max(72, Math.round(bw * 0.25));
    var recX = bx + Math.round(bw * 0.10);
    var recY = by + bh - 33;
    out.push('<rect x="' + recX + '" y="' + recY + '" width="' + recW + '" height="17" rx="2" fill="#151413"/>');
    out.push('<circle cx="' + Math.round(recX + recW * 0.32) + '" cy="' + (recY - 6.5) + '" r="4" fill="#EAE5DB" stroke="#151413" stroke-width="1"/>');
    out.push('<circle cx="' + Math.round(recX + recW * 0.68) + '" cy="' + (recY - 6.5) + '" r="4" fill="#EAE5DB" stroke="#151413" stroke-width="1"/>');
    out.push('<text x="' + Math.round(recX + recW / 2) + '" y="' + (recY + 11) + '" text-anchor="middle" font-size="7.2" font-weight="700" fill="#FFFFFF">' + T.rec + "</text>");

    // PMR Ramp at front threshold (58px wide for comfortable text padding)
    var rmpX = recX + 7;
    var rmpY = by + bh;
    out.push('<rect x="' + rmpX + '" y="' + (rmpY - 2) + '" width="58" height="12" fill="#EAE5DB" stroke="#151413" stroke-width="1"/>');
    out.push('<text x="' + (rmpX + 29) + '" y="' + (rmpY + 6.8) + '" text-anchor="middle" font-size="6.4" font-weight="700" fill="#151413">' + T.ramp + "</text>");

    // 7. Interactive 55" Touchscreen Kiosk + Visitor Interaction Radius!
    if (cfg.addons.tactil) {
      var tkX = bx + bw - 92;
      var tkY = by + bh - 39;
      out.push('<circle cx="' + (tkX + 35) + '" cy="' + (tkY + 10) + '" r="25" fill="rgba(194,23,53,0.09)" stroke="#C21735" stroke-width="0.9" stroke-dasharray="3 2"/>');
      out.push('<rect x="' + tkX + '" y="' + tkY + '" width="70" height="18" rx="3" fill="#C21735"/>');
      out.push('<text x="' + (tkX + 35) + '" y="' + (tkY + 11.5) + '" text-anchor="middle" font-size="6.9" font-weight="700" fill="#FFFFFF">' + T.touch + "</text>");
    }

    // 8. LED Video Wall Strip + Overhead Rigging Truss Projection (clean white-pill CAD tag in open floor)
    if (cfg.addons.led) {
      var ledBarW = Math.round(bw * 0.34);
      var ledBarX = Math.round(bx + (bw - ledBarW) / 2);
      var ledBarY = hasBackWall ? by + 7 : Math.round(by + bh * 0.28) + 7;
      out.push('<rect x="' + ledBarX + '" y="' + ledBarY + '" width="' + ledBarW + '" height="3.5" fill="#C21735"/>');

      var rigPadX = Math.round(bw * 0.06);
      var rigPadY = Math.round(bh * 0.11);
      out.push(
        '<rect x="' + (bx + rigPadX) + '" y="' + (by + rigPadY) + '" width="' + (bw - rigPadX * 2) + '" height="' + (bh - rigPadY * 2) + '" fill="none" stroke="#C21735" stroke-width="1.4" stroke-dasharray="8 4"/>'
      );
      var tagCX = bx + Math.round(bw * 0.56);
      var tagCY = by + Math.round(bh * 0.62);
      var tagW = 122;
      out.push('<rect x="' + (tagCX - tagW / 2) + '" y="' + (tagCY - 8) + '" width="' + tagW + '" height="14" rx="2" fill="#FAF8F4" stroke="#C21735" stroke-width="0.9"/>');
      out.push(
        '<text x="' + tagCX + '" y="' + (tagCY + 1.5) + '" text-anchor="middle" font-size="6.9" font-weight="700" fill="#C21735">' + T.led + "</text>"
      );
    }

    // 9. Double-Deck Mezzanine Projection + Staircase Treads
    if (cfg.layout === "doble") {
      var mzW = Math.round(bw * 0.48);
      var mzH = Math.round(bh * 0.48);
      out.push('<rect x="' + (bx + 10) + '" y="' + (by + 10) + '" width="' + mzW + '" height="' + mzH + '" fill="rgba(194,23,53,0.08)" stroke="#C21735" stroke-width="1.8"/>');
      var stcX = bx + 10 + mzW;
      var stcY = by + 16;
      out.push('<rect x="' + stcX + '" y="' + stcY + '" width="22" height="48" fill="#FAF8F4" stroke="#151413" stroke-width="1.2"/>');
      for (var tr = 1; tr < 6; tr++) {
        out.push('<line x1="' + stcX + '" y1="' + (stcY + tr * 8) + '" x2="' + (stcX + 22) + '" y2="' + (stcY + tr * 8) + '" stroke="#151413" stroke-width="0.9"/>');
      }
      out.push('<rect x="' + (bx + 14) + '" y="' + (by + 10 + mzH - 16) + '" width="110" height="13" rx="2" fill="#FAF8F4"/>');
      out.push('<text x="' + (bx + 18) + '" y="' + (by + 10 + mzH - 6.5) + '" font-size="7.2" font-weight="700" fill="#C21735">' + T.mezz + "</text>");
    }

    // 10. Architectural Dimension Chains (Cotas Exteriores Horizontal + Vertical)
    // Bottom total width dimension line
    var dimY = by + bh + 28;
    out.push('<line x1="' + bx + '" y1="' + (by + bh + 4) + '" x2="' + bx + '" y2="' + (dimY + 5) + '" stroke="#151413" stroke-width="0.8"/>');
    out.push('<line x1="' + (bx + bw) + '" y1="' + (by + bh + 4) + '" x2="' + (bx + bw) + '" y2="' + (dimY + 5) + '" stroke="#151413" stroke-width="0.8"/>');
    out.push('<line x1="' + (bx - 5) + '" y1="' + dimY + '" x2="' + (bx + bw + 5) + '" y2="' + dimY + '" stroke="#151413" stroke-width="1.1"/>');
    // 45-degree architectural ticks
    out.push('<line x1="' + (bx - 4) + '" y1="' + (dimY + 4) + '" x2="' + (bx + 4) + '" y2="' + (dimY - 4) + '" stroke="#151413" stroke-width="1.4"/>');
    out.push('<line x1="' + (bx + bw - 4) + '" y1="' + (dimY + 4) + '" x2="' + (bx + bw + 4) + '" y2="' + (dimY - 4) + '" stroke="#151413" stroke-width="1.4"/>');
    out.push('<rect x="' + (bx + bw / 2 - 34) + '" y="' + (dimY - 8) + '" width="68" height="15" fill="#F6F3EC"/>');
    out.push('<text x="' + (bx + bw / 2) + '" y="' + (dimY + 3.5) + '" text-anchor="middle" font-size="10.5" font-weight="700" fill="#151413">' + fmt(W) + " m</text>");

    // Right total depth dimension line
    var dimX = bx + bw + 28;
    out.push('<line x1="' + (bx + bw + 4) + '" y1="' + by + '" x2="' + (dimX + 5) + '" y2="' + by + '" stroke="#151413" stroke-width="0.8"/>');
    out.push('<line x1="' + (bx + bw + 4) + '" y1="' + (by + bh) + '" x2="' + (dimX + 5) + '" y2="' + (by + bh) + '" stroke="#151413" stroke-width="0.8"/>');
    out.push('<line x1="' + dimX + '" y1="' + (by - 5) + '" x2="' + dimX + '" y2="' + (by + bh + 5) + '" stroke="#151413" stroke-width="1.1"/>');
    out.push('<line x1="' + (dimX - 4) + '" y1="' + (by + 4) + '" x2="' + (dimX + 4) + '" y2="' + (by - 4) + '" stroke="#151413" stroke-width="1.4"/>');
    out.push('<line x1="' + (dimX - 4) + '" y1="' + (by + bh + 4) + '" x2="' + (dimX + 4) + '" y2="' + (by + bh - 4) + '" stroke="#151413" stroke-width="1.4"/>');
    out.push('<text x="' + (dimX + 14) + '" y="' + (by + bh / 2 + 4) + '" font-size="10.5" font-weight="700" fill="#151413">' + fmt(D) + " m</text>");

    // Main Aisle label along bottom
    out.push('<text x="380" y="446" text-anchor="middle" font-size="9" font-weight="700" fill="#C21735" letter-spacing="1.2">▲  ' + T.aisleMain + "  ▲</text>");

    // 11. CAD Architectural Title Block (Cajetín Técnico Oficial) at bottom y=460..508
    var totalArea = cfg.layout === "doble" ? Math.round(W * D * 1.45) : Math.round(W * D);
    out.push('<rect x="12" y="460" width="736" height="48" fill="#FAF8F4" stroke="#151413" stroke-width="1.5"/>');
    out.push('<line x1="330" y1="460" x2="330" y2="508" stroke="#151413" stroke-width="1"/>');
    out.push('<line x1="560" y1="460" x2="560" y2="508" stroke="#151413" stroke-width="1"/>');

    out.push('<text x="24" y="478" font-size="8.5" font-weight="700" fill="#C21735">' + T.tbProj + "</text>");
    out.push('<text x="24" y="495" font-size="9.5" font-weight="600" fill="#151413">' + cfg.fair + "</text>");

    out.push('<text x="342" y="478" font-size="8" font-weight="600" fill="#66615A">' + T.tbScale + "</text>");
    out.push('<text x="342" y="495" font-size="10" font-weight="700" fill="#151413">' + fmt(W) + " × " + fmt(D) + " m  (" + totalArea + " m²)</text>");

    out.push('<text x="572" y="478" font-size="8" font-weight="600" fill="#66615A">' + T.tbPower + "</text>");
    var kw = (3.2 + (W * D) * 0.06 + (cfg.addons.led ? 3.5 : 0) + (cfg.addons.tactil ? 0.8 : 0) + (cfg.addons.catering ? 2.2 : 0)).toFixed(1);
    var maxH = cfg.layout === "doble" ? "5,80 m" : cfg.addons.led ? "4,50 m" : "3,60 m";
    out.push('<text x="572" y="495" font-size="10" font-weight="700" fill="#151413">' + (lang === "en" ? kw : kw.replace(".", ",")) + " kW  ·  H " + (lang === "en" ? maxH.replace(",", ".") : maxH) + "</text>");

    svgEl.innerHTML = out.join("");
  }

  window.NexoStandEngine = {
    createMaquette3D: createMaquette3D,
    renderCADBlueprint: renderCADBlueprint
  };
})();
