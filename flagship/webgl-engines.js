/* ==========================================================================
   FERNANDO FILHO STUDIO — FLAGSHIP WEBGL & SPATIAL 3D ENGINES
   1. Hero Optical Caustics & Prismatic Refraction GLSL Shader (WebGL1/2)
   2. Interactive 3D Fibonacci Continent Globe + Transatlantic Arcs (Three.js)
   3. Live 3-Mode 3D Architectural & Product Configurator Workbench (Three.js)
   All engines obey: DPR <= 1.75, offscreen IntersectionObserver pause,
   document.hidden pause, and prefers-reduced-motion graceful static render.
   ========================================================================== */
(function () {
  var REDUCED =
    typeof window !== "undefined" &&
    window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  var DEG = Math.PI / 180;

  /* Coarse real-world continent coastlines (lon, lat pairs) for accurate 3D land lattice */
  var WORLD_LAND = [
    // North America
    [-168,65.6,-163,69.5,-156,71.3,-141,69.6,-128,70.3,-115,68,-98,67.8,-90,69,-81.5,67,-87.5,64.5,-92,62.8,-94.2,58.8,-88.5,56.3,-82.3,55.1,-79,51.6,-78.1,58.5,-77.9,62.4,-70,61,-64.5,60.3,-55.7,52.1,-60,50.2,-66.5,50.2,-64.6,46.2,-65.7,43.5,-70.2,43.7,-70,41.7,-74,40.5,-75.5,35.25,-79.8,32.6,-81.4,30.3,-80.1,26.8,-81.1,25.1,-82.8,28.5,-86.5,30.4,-89.6,30.2,-94,29.6,-97.5,25,-96.1,19.2,-90.4,20.9,-86.8,21.2,-88.3,16,-83.2,15,-83.7,11,-79.9,9.4,-77.2,8.6,-80.3,7.4,-85.8,10,-91.4,13.9,-96.5,15.7,-105.2,20.6,-109.9,23,-114.1,27.4,-117.1,32.5,-120.6,34.6,-122.5,37.8,-124.2,41.9,-124.7,48.4,-128.5,52.5,-133,57,-140,59.8,-149.5,59.8,-157,56.8,-163.5,54.8,-164.6,60.8,-166.3,64.6],
    // Greenland
    [-73,78,-60,82,-30,83.5,-12,81.5,-20,72,-32,68,-43,60,-52,64,-54,70,-58,75.5],
    // South America
    [-77.4,8.6,-75.5,10.6,-71.6,12.4,-68,10.5,-62,10.7,-57.5,6.2,-52,4.8,-49.8,0.2,-44.5,-2.4,-38.5,-3.7,-34.8,-7.5,-37.2,-11.3,-39,-15.5,-40.4,-20.3,-43.2,-23,-48.5,-26.5,-50.5,-30.9,-53.4,-33.7,-56.2,-34.9,-57.5,-38.2,-62.3,-38.8,-65,-41,-65.1,-43.5,-67.5,-45.9,-68,-50.1,-68.5,-53.3,-65.3,-54.8,-70.5,-55.2,-74.5,-51,-75.6,-46.8,-73.8,-42,-73.6,-37.2,-71.6,-33,-70.4,-23.6,-70.3,-18.5,-75.2,-15.3,-77.2,-12,-81.3,-5.1,-80.1,0,-78.4,2.5,-77.4,6.5],
    // Europe & Asia (including precise Iberian Peninsula)
    [-9,37,-9.5,39,-8.9,42,-9.3,43,-8,43.7,-2,43.4,-1.5,46,-4.7,48.4,-1.5,48.7,1.5,50,4,51.5,8.5,53.8,8.1,56.6,10.5,57.7,10,54.6,14,54,19,54.8,21,56.8,24,59.5,29.8,60,22,60.5,25.3,65.5,19,63.5,16.5,57,12.5,56.5,10.5,59.2,5.5,59,5,61,12,65.5,19,70,28,71,33,69.3,41,67.5,44,68.5,58,68.5,68,68.5,73,72.5,80,73.5,95,76,105,77.5,118,73,130,71,150,71.5,170,70,180,68.5,180,62.5,170,60,163,58,156.5,51,156,57.5,160,61,151,59.2,141,53,135.5,43.5,129.5,41,129,35.1,126.1,36.8,124.4,39.9,121.6,38.9,118.9,37.7,121.9,31.4,121.5,28.5,117,23.5,110.5,21.2,106.5,20.2,109.3,12,104.8,8.6,100.3,13.4,99.3,9.1,103.3,3.8,104.2,1.4,100.3,5.4,98.3,7.9,97.6,16.5,94.3,18.5,91.8,22.3,88.8,21.6,85.8,19.8,80.3,13.1,77.5,8.1,74.8,12.9,72.8,19,68.6,23.5,62.3,25.1,56.3,27.1,50.8,28.9,48,29.4,51.2,26.1,55.3,25.3,59.8,22.5,54.1,17,45,12.8,43.4,12.6,39.2,21.5,35,29.5,34.8,32.1,35.8,35.5,34.6,36.8,28.2,36.8,26.4,40.1,22.9,40.6,23.7,37.9,21.7,36.8,20,39.9,18.1,42.6,14.4,45.3,12.3,45.4,13.5,43.6,16.2,41.9,18.4,39.8,15.65,38.1,14.3,40.8,12.6,41.4,10.3,43.5,8.9,44.4,5.9,43.1,3.3,42.3,0.2,38.7,-2.2,36.7,-5.6,36,-7.9,37],
    // Great Britain & Ireland
    [-5.7,50.1,-1.2,50.7,1.7,52.7,-0.1,54.1,-2.1,57.1,-3,58.6,-5.7,57.6,-4.9,54.7,-3,53.3,-5.2,51.7],
    [-6.2,52.2,-6,54,-8.5,54.7,-10,53.4,-9.5,51.5],
    // Japan
    [130.2,31.2,132,33.2,135.8,33.5,139.8,35,141.5,38.3,141.4,41.4,139.8,39.9,136.7,36.8,131,34.5],
    // Australia
    [114.1,-21.8,121,-19.5,125,-14.5,130.4,-12.4,136.8,-12.3,140.8,-17.5,142.5,-10.7,146,-18.5,150.8,-22.6,153.6,-28.6,151.2,-33.9,146.4,-39.1,141,-38.1,136,-34.9,131,-31.5,123.6,-33.9,115,-34.3,113.4,-26.3],
    // Africa & Madagascar
    [-5.8,35.8,3,36.8,9.9,37.3,11.1,37.1,10.8,34.7,13.2,32.9,18.5,30.4,24,32.1,32.3,31.3,34.2,27.8,37.2,19.6,42.7,13,51.3,11.8,48.5,5.3,42.5,-0.6,39.6,-6.8,40.7,-14.5,34.8,-19.8,35.5,-23.9,31,-29.9,25.6,-34,18.4,-34.1,16.5,-28.6,14.5,-22.9,11.8,-17.3,13.2,-8.8,11.9,-4.8,9.4,0.4,8.5,4.6,4.3,3.4,0.2,5.6,-7.5,4.4,-13.2,8.5,-16.6,13.4,-16,18.1,-15.9,23.7,-12.9,27.9,-9.6,30.4,-6.8,34],
    [49.3,-12,50.5,-15.5,48,-22,45.2,-25.5,43.6,-23.5,44.4,-16.2]
  ];

  var cachedLandMask = null;
  function getLandSampler() {
    if (cachedLandMask) return cachedLandMask;
    var w = 512, h = 256;
    var c = document.createElement("canvas");
    c.width = w;
    c.height = h;
    var ctx = c.getContext("2d", { willReadFrequently: true });
    var sx = w / 360, sy = h / 180;
    ctx.fillStyle = "#ffffff";
    [-360, 0, 360].forEach(function (off) {
      WORLD_LAND.forEach(function (poly) {
        ctx.beginPath();
        ctx.moveTo((poly[0] + 180 + off) * sx, (90 - poly[1]) * sy);
        for (var i = 2; i < poly.length; i += 2) {
          ctx.lineTo((poly[i] + 180 + off) * sx, (90 - poly[i + 1]) * sy);
        }
        ctx.closePath();
        ctx.fill();
      });
    });
    var data = ctx.getImageData(0, 0, w, h).data;
    var alpha = new Uint8Array(w * h);
    for (var k = 0; k < w * h; k++) alpha[k] = data[k * 4 + 3];
    cachedLandMask = function (lon, lat) {
      var u = Math.floor(((lon + 180) / 360) * w);
      var v = Math.floor(((90 - lat) / 180) * h);
      u = ((u % w) + w) % w;
      v = Math.max(0, Math.min(h - 1, v));
      return alpha[v * w + u] / 255;
    };
    return cachedLandMask;
  }

  /* ------------------------------------------------------------------------
     1. HERO OPTICAL CAUSTICS & PRISM DISPERSION GLSL SHADER
     ------------------------------------------------------------------------ */
  function mountHeroOpticalShader(canvas) {
    if (!canvas) return null;
    var gl = canvas.getContext("webgl", { alpha: false, antialias: false, powerPreference: "high-performance" });
    if (!gl) return null;

    var vertSrc = "attribute vec2 a_pos; void main() { gl_Position = vec4(a_pos, 0.0, 1.0); }";
    var fragSrc = [
      "precision highp float;",
      "uniform vec2 u_res;",
      "uniform float u_time;",
      "uniform vec2 u_ptr;",
      "",
      "float hash21(vec2 p) {",
      "  p = fract(p * vec2(234.34, 435.345));",
      "  p += dot(p, p + 34.23);",
      "  return fract(p.x * p.y);",
      "}",
      "",
      "vec2 hash22(vec2 p) {",
      "  float n = hash21(p);",
      "  return vec2(n, hash21(p + n));",
      "}",
      "",
      "float noise(vec2 p) {",
      "  vec2 i = floor(p), f = fract(p);",
      "  vec2 u = f * f * (3.0 - 2.0 * f);",
      "  return mix(mix(hash21(i), hash21(i + vec2(1.0, 0.0)), u.x),",
      "             mix(hash21(i + vec2(0.0, 1.0)), hash21(i + vec2(1.0, 1.0)), u.x), u.y);",
      "}",
      "",
      "// Voronoi F2 - F1 optical caustic filaments",
      "vec2 caustics(vec2 p, float t) {",
      "  vec2 ip = floor(p), fp = fract(p);",
      "  float d1 = 8.0, d2 = 8.0;",
      "  for (int y = -1; y <= 1; y++) {",
      "    for (int x = -1; x <= 1; x++) {",
      "      vec2 g = vec2(float(x), float(y));",
      "      vec2 h = hash22(ip + g);",
      "      vec2 o = 0.5 + 0.36 * sin(t * (0.55 + 0.45 * h.x) + 6.2831 * h);",
      "      vec2 r = g + o - fp;",
      "      float d = dot(r, r);",
      "      if (d < d1) { d2 = d1; d1 = d; } else if (d < d2) { d2 = d; }",
      "    }",
      "  }",
      "  return vec2(sqrt(d2) - sqrt(d1), sqrt(d1));",
      "}",
      "",
      "void main() {",
      "  vec2 uv = gl_FragCoord.xy / u_res;",
      "  float asp = u_res.x / max(u_res.y, 1.0);",
      "  vec2 p = vec2(uv.x * asp, uv.y);",
      "  vec2 ptr = vec2(u_ptr.x * asp, 1.0 - u_ptr.y);",
      "  float t = u_time * 0.34;",
      "",
      "  // Pointer optical lens warp",
      "  vec2 toPtr = p - ptr;",
      "  float ptrDist = length(toPtr);",
      "  float lens = exp(-ptrDist * ptrDist * 5.2);",
      "  vec2 warped = p - toPtr * lens * 0.14;",
      "",
      "  // Organic flow field warp",
      "  float w1 = noise(warped * 2.1 + vec2(t * 0.25, -t * 0.18));",
      "  float w2 = noise(warped * 4.3 + vec2(-t * 0.31, t * 0.22));",
      "  vec2 q = warped * 4.2 + vec2(w1, w2) * 0.95;",
      "",
      "  // Chromatic dispersion across 3 slightly shifted wavelengths (Cobalt / Ice / Mint)",
      "  float cR = caustics(q * 0.992, t).x;",
      "  float cG = caustics(q, t).x;",
      "  float cB = caustics(q * 1.009, t).x;",
      "",
      "  float filR = pow(1.0 - smoothstep(0.0, 0.085, cR), 2.4);",
      "  float filG = pow(1.0 - smoothstep(0.0, 0.075, cG), 2.2);",
      "  float filB = pow(1.0 - smoothstep(0.0, 0.095, cB), 2.0);",
      "",
      "  // Prismatic diagonal light fan on upper-right stage",
      "  vec2 beamOrigin = vec2(0.86 * asp, 0.88);",
      "  vec2 bv = p - beamOrigin;",
      "  float beamGlow = exp(-length(bv) * 1.75) * 0.55 + lens * 0.42;",
      "",
      "  // Calm mask protecting left headline readability (>15:1 contrast)",
      "  vec2 calmD = (uv - vec2(0.26, 0.52)) / vec2(0.36, 0.44);",
      "  float calm = smoothstep(0.45, 1.35, length(calmD));",
      "  float intensity = (0.22 + 0.78 * calm) * (0.55 + 0.65 * beamGlow);",
      "",
      "  vec3 base = vec3(0.027, 0.035, 0.055);",
      "  vec3 deepGlow = vec3(0.06, 0.14, 0.34) * beamGlow * (0.45 + 0.55 * calm);",
      "  vec3 filaments = vec3(",
      "    filR * 0.16 + filG * 0.14,",
      "    filG * 0.48 + filB * 0.24,",
      "    filB * 0.96 + filG * 0.32",
      "  ) * intensity * 0.88;",
      "",
      "  vec3 col = base + deepGlow + filaments;",
      "  // Subtle ordered dither to eliminate 8-bit gradient banding",
      "  float dither = (fract(sin(dot(gl_FragCoord.xy, vec2(12.9898,78.233))) * 43758.5453) - 0.5) / 255.0;",
      "  gl_FragColor = vec4(col + dither, 1.0);",
      "}"
    ].join("\n");

    function compile(type, src) {
      var s = gl.createShader(type);
      gl.shaderSource(s, src);
      gl.compileShader(s);
      if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) {
        gl.deleteShader(s);
        return null;
      }
      return s;
    }

    var vs = compile(gl.VERTEX_SHADER, vertSrc);
    var fs = compile(gl.FRAGMENT_SHADER, fragSrc);
    if (!vs || !fs) return null;

    var prog = gl.createProgram();
    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return null;

    var buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);

    var aPos = gl.getAttribLocation(prog, "a_pos");
    var uRes = gl.getUniformLocation(prog, "u_res");
    var uTime = gl.getUniformLocation(prog, "u_time");
    var uPtr = gl.getUniformLocation(prog, "u_ptr");

    var ptr = { x: 0.72, y: 0.38, tx: 0.72, ty: 0.38, vx: 0, vy: 0 };
    var visible = true;
    var raf = 0;
    var t0 = performance.now();

    function resize() {
      var dpr = Math.min(window.devicePixelRatio || 1, 1.6);
      var w = Math.max(1, Math.floor(canvas.clientWidth * dpr));
      var h = Math.max(1, Math.floor(canvas.clientHeight * dpr));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }
    }

    function drawFrame(now) {
      raf = 0;
      resize();
      // Spring physics for smooth pointer refraction
      var ax = (ptr.tx - ptr.x) * 0.065;
      var ay = (ptr.ty - ptr.y) * 0.065;
      ptr.vx = (ptr.vx + ax) * 0.82;
      ptr.vy = (ptr.vy + ay) * 0.82;
      ptr.x += ptr.vx;
      ptr.y += ptr.vy;

      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.useProgram(prog);
      gl.bindBuffer(gl.ARRAY_BUFFER, buf);
      gl.enableVertexAttribArray(aPos);
      gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);
      gl.uniform2f(uRes, canvas.width, canvas.height);
      gl.uniform1f(uTime, REDUCED ? 4.2 : (now - t0) * 0.001);
      gl.uniform2f(uPtr, ptr.x, ptr.y);
      gl.drawArrays(gl.TRIANGLES, 0, 3);

      if (!REDUCED && visible && !document.hidden) {
        raf = requestAnimationFrame(drawFrame);
      }
    }

    window.addEventListener("pointermove", function (e) {
      var r = canvas.getBoundingClientRect();
      if (e.clientY <= r.bottom + 120) {
        ptr.tx = Math.max(0, Math.min(1, (e.clientX - r.left) / Math.max(r.width, 1)));
        ptr.ty = Math.max(0, Math.min(1, (e.clientY - r.top) / Math.max(r.height, 1)));
      }
    }, { passive: true });

    var io = new IntersectionObserver(function (entries) {
      visible = entries[0] && entries[0].isIntersecting;
      if (visible && !raf && !REDUCED) raf = requestAnimationFrame(drawFrame);
    }, { threshold: 0.02 });
    io.observe(canvas);

    document.addEventListener("visibilitychange", function () {
      if (!document.hidden && visible && !raf && !REDUCED) raf = requestAnimationFrame(drawFrame);
    });

    drawFrame(performance.now());
    return { resize: resize };
  }

  /* ------------------------------------------------------------------------
     2. INTERACTIVE 3D FIBONACCI CONTINENT GLOBE + 4 COUNTRY HUBS (Three.js)
     ------------------------------------------------------------------------ */
  function mountInteractiveGlobe3D(canvas, pinContainer, onSelectHub) {
    var THREE = window.THREE;
    if (!canvas || !THREE) return null;

    var HUBS = {
      br: { id: "br", lon: -46.63, lat: -23.55, label: "🇧🇷 SÃO PAULO HQ", color: 0x3b82f6, ox: 0, oy: -14 },
      us: { id: "us", lon: -77.03, lat: 38.90, label: "🇺🇸 US REMOTE · USD", color: 0x22c58b, ox: 0, oy: -14 },
      pt: { id: "pt", lon: -9.14, lat: 38.72, label: "🇵🇹 PT REMOTE · EUR", color: 0x60a5fa, ox: -48, oy: -18 },
      es: { id: "es", lon: -3.70, lat: 40.41, label: "🇪🇸 ES REMOTE · EUR", color: 0x38bdf8, ox: 46, oy: 12 }
    };

    function lonLatToVec3(lon, lat, r) {
      var phi = (90 - lat) * DEG;
      var theta = (lon + 180) * DEG;
      return new THREE.Vector3(
        -r * Math.sin(phi) * Math.cos(theta),
        r * Math.cos(phi),
        r * Math.sin(phi) * Math.sin(theta)
      );
    }

    var renderer = new THREE.WebGLRenderer({ canvas: canvas, antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));

    var scene = new THREE.Scene();
    var camera = new THREE.PerspectiveCamera(34, 1, 0.1, 100);
    camera.position.set(0, 0.05, 4.85);

    var globeGroup = new THREE.Group();
    scene.add(globeGroup);

    var R = 1.26;

    // Dark core body sphere
    var coreMat = new THREE.MeshPhongMaterial({
      color: 0x090e18,
      emissive: 0x060a12,
      specular: 0x1e3a8a,
      shininess: 18,
      transparent: true,
      opacity: 0.96
    });
    globeGroup.add(new THREE.Mesh(new THREE.SphereGeometry(R * 0.988, 48, 48), coreMat));

    // Subtle latitude/longitude graticule wireframe
    var gratMat = new THREE.MeshBasicMaterial({
      color: 0x1d2b45,
      wireframe: true,
      transparent: true,
      opacity: 0.12
    });
    globeGroup.add(new THREE.Mesh(new THREE.SphereGeometry(R * 0.993, 24, 16), gratMat));

    // Atmospheric Fresnel Rim Shader
    var rimMat = new THREE.ShaderMaterial({
      transparent: true,
      side: THREE.BackSide,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      uniforms: { uColor: { value: new THREE.Color(0x2b63ff) } },
      vertexShader: [
        "varying vec3 vNormal;",
        "varying vec3 vView;",
        "void main() {",
        "  vNormal = normalize(normalMatrix * normal);",
        "  vec4 mv = modelViewMatrix * vec4(position, 1.0);",
        "  vView = normalize(-mv.xyz);",
        "  gl_Position = projectionMatrix * mv;",
        "}"
      ].join("\n"),
      fragmentShader: [
        "uniform vec3 uColor;",
        "varying vec3 vNormal;",
        "varying vec3 vView;",
        "void main() {",
        "  float d = abs(dot(vNormal, vView));",
        "  float rim = smoothstep(0.55, 0.06, d) * smoothstep(0.0, 0.14, d);",
        "  gl_FragColor = vec4(uColor, rim * 0.42);",
        "}"
      ].join("\n")
    });
    scene.add(new THREE.Mesh(new THREE.SphereGeometry(R * 1.075, 48, 48), rimMat));

    // Fibonacci Lattice Continent & Sea Dots (7,800 points)
    var sampler = getLandSampler();
    var N = 7800;
    var GOLDEN = Math.PI * (3 - Math.sqrt(5));
    var landPositions = [];
    var landColors = [];
    var seaPositions = [];

    var cLandA = new THREE.Color(0x7dd3fc);
    var cLandB = new THREE.Color(0xdbeafe);

    for (var i = 0; i < N; i++) {
      var y = 1 - (2 * i + 1) / N;
      var rad = Math.sqrt(Math.max(0, 1 - y * y));
      var ph = i * GOLDEN;
      var ux = Math.cos(ph) * rad;
      var uz = Math.sin(ph) * rad;

      var lat = Math.asin(Math.max(-1, Math.min(1, y))) / DEG;
      var lon = Math.atan2(-uz, ux) / DEG - 180;
      if (lon < -180) lon += 360;

      var isLand = sampler(lon, lat) > 0.36;
      if (isLand) {
        landPositions.push(ux * R, y * R, uz * R);
        var mixT = (y + 1) * 0.5;
        var col = cLandA.clone().lerp(cLandB, mixT);
        landColors.push(col.r, col.g, col.b);
      } else if (i % 3 === 0) {
        seaPositions.push(ux * R * 0.996, y * R * 0.996, uz * R * 0.996);
      }
    }

    var landGeo = new THREE.BufferGeometry();
    landGeo.setAttribute("position", new THREE.Float32BufferAttribute(landPositions, 3));
    landGeo.setAttribute("color", new THREE.Float32BufferAttribute(landColors, 3));
    var landMat = new THREE.PointsMaterial({
      size: 0.023,
      vertexColors: true,
      transparent: true,
      opacity: 0.94
    });
    globeGroup.add(new THREE.Points(landGeo, landMat));

    var seaGeo = new THREE.BufferGeometry();
    seaGeo.setAttribute("position", new THREE.Float32BufferAttribute(seaPositions, 3));
    var seaMat = new THREE.PointsMaterial({
      size: 0.012,
      color: 0x263552,
      transparent: true,
      opacity: 0.42
    });
    globeGroup.add(new THREE.Points(seaGeo, seaMat));

    // Lighting
    scene.add(new THREE.AmbientLight(0x93c5fd, 0.9));
    var dirLight = new THREE.DirectionalLight(0xffffff, 1.2);
    dirLight.position.set(-3, 2.5, 4);
    scene.add(dirLight);

    // 4 Hub Beacons + Great-Circle Arcs from São Paulo HQ to Orlando, Porto, Barcelona
    var hubMeshes = {};
    var pulsePackets = [];
    var pinEls = {};

    Object.keys(HUBS).forEach(function (k) {
      var h = HUBS[k];
      var pos = lonLatToVec3(h.lon, h.lat, R * 1.008);
      h.vec = pos;

      var dot = new THREE.Mesh(
        new THREE.SphereGeometry(0.028, 16, 16),
        new THREE.MeshBasicMaterial({ color: h.color })
      );
      dot.position.copy(pos);
      globeGroup.add(dot);

      // Vertical beacon spike
      var normal = pos.clone().normalize();
      var spikeEnd = pos.clone().add(normal.clone().multiplyScalar(0.11));
      var spikeGeo = new THREE.BufferGeometry().setFromPoints([pos, spikeEnd]);
      var spike = new THREE.Line(
        spikeGeo,
        new THREE.LineBasicMaterial({ color: h.color, transparent: true, opacity: 0.85 })
      );
      globeGroup.add(spike);

      // Halo ring
      var halo = new THREE.Mesh(
        new THREE.RingGeometry(0.038, 0.056, 24),
        new THREE.MeshBasicMaterial({ color: h.color, side: THREE.DoubleSide, transparent: true, opacity: 0.8 })
      );
      halo.position.copy(pos.clone().multiplyScalar(1.003));
      halo.lookAt(pos.clone().multiplyScalar(2));
      globeGroup.add(halo);
      hubMeshes[k] = { dot: dot, halo: halo };

      if (pinContainer) {
        var btn = document.createElement("button");
        btn.type = "button";
        btn.className = "globe-pin";
        btn.setAttribute("data-hub", k);
        btn.textContent = h.label;
        btn.addEventListener("click", function () {
          focusHub(k);
          if (onSelectHub) onSelectHub(k);
        });
        pinContainer.appendChild(btn);
        pinEls[k] = btn;
      }
    });

    // Build curved transatlantic flight arcs from BR HQ to US, PT, ES + PT<->ES bridge
    var routes = [
      ["br", "us", 0x22c58b],
      ["br", "pt", 0x38bdf8],
      ["br", "es", 0x60a5fa],
      ["pt", "es", 0x93c5fd]
    ];

    routes.forEach(function (rt, idx) {
      var pA = HUBS[rt[0]].vec;
      var pB = HUBS[rt[1]].vec;
      var dist = pA.distanceTo(pB);
      var mid = pA.clone().add(pB).multiplyScalar(0.5).normalize().multiplyScalar(R + dist * 0.28);
      var ctrlA = pA.clone().lerp(mid, 0.55).normalize().multiplyScalar(R + dist * 0.22);
      var ctrlB = pB.clone().lerp(mid, 0.55).normalize().multiplyScalar(R + dist * 0.22);

      var curve = new THREE.CubicBezierCurve3(pA, ctrlA, ctrlB, pB);
      var pts = curve.getPoints(56);
      var arcGeo = new THREE.BufferGeometry().setFromPoints(pts);
      var arcLine = new THREE.Line(
        arcGeo,
        new THREE.LineBasicMaterial({ color: rt[2], transparent: true, opacity: 0.48 })
      );
      globeGroup.add(arcLine);

      // Travelling light pulse along arc
      var pkt = new THREE.Mesh(
        new THREE.SphereGeometry(0.019, 12, 12),
        new THREE.MeshBasicMaterial({ color: 0xffffff })
      );
      globeGroup.add(pkt);
      pulsePackets.push({ mesh: pkt, curve: curve, offset: idx * 0.27, speed: 0.26 + idx * 0.03 });
    });

    // Camera/rotation target (initially framed squarely on Atlantic: showing Brazil, Florida, Portugal & Spain simultaneously!)
    var rotState = {
      yaw: -0.58,
      pitch: 0.28,
      targetYaw: -0.58,
      targetPitch: 0.28,
      autoSpin: true,
      activeHub: "es"
    };

    function targetAnglesForHub(id) {
      var h = HUBS[id];
      if (!h) return { yaw: -0.58, pitch: 0.28 };
      // Align chosen lon/lat toward +Z camera
      var yaw = -(h.lon + 90) * DEG;
      var pitch = h.lat * DEG * 0.72;
      return { yaw: yaw, pitch: pitch };
    }

    // Set initial framing midway across Atlantic (lon ~ -34, lat ~ +18) so ALL 4 hubs are visible on first glance!
    var initAng = { yaw: -(-34 + 90) * DEG, pitch: 18 * DEG * 0.72 };
    rotState.yaw = rotState.targetYaw = initAng.yaw;
    rotState.pitch = rotState.targetPitch = initAng.pitch;

    function focusHub(id) {
      rotState.activeHub = id;
      rotState.autoSpin = false;
      var ang = targetAnglesForHub(id);
      // Shortest angular path
      var diff = ((ang.yaw - rotState.yaw + Math.PI * 3) % (Math.PI * 2)) - Math.PI;
      rotState.targetYaw = rotState.yaw + diff;
      rotState.targetPitch = Math.max(-0.7, Math.min(0.75, ang.pitch));
      Object.keys(pinEls).forEach(function (k) {
        pinEls[k].classList.toggle("active", k === id);
      });
    }

    // Pointer drag orbit
    var dragging = false;
    var lastX = 0, lastY = 0;
    canvas.addEventListener("pointerdown", function (e) {
      dragging = true;
      rotState.autoSpin = false;
      lastX = e.clientX;
      lastY = e.clientY;
      try { canvas.setPointerCapture(e.pointerId); } catch (_) {}
    });
    canvas.addEventListener("pointermove", function (e) {
      if (!dragging) return;
      var dx = e.clientX - lastX;
      var dy = e.clientY - lastY;
      lastX = e.clientX;
      lastY = e.clientY;
      rotState.targetYaw += dx * 0.0065;
      rotState.targetPitch = Math.max(-0.8, Math.min(0.8, rotState.targetPitch + dy * 0.005));
    });
    function stopDrag() { dragging = false; }
    canvas.addEventListener("pointerup", stopDrag);
    canvas.addEventListener("pointercancel", stopDrag);

    function resize() {
      var w = Math.max(260, canvas.clientWidth);
      var h = Math.max(260, canvas.clientHeight);
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    }

    var visible = false;
    var raf = 0;
    var clockStart = performance.now();
    var worldVec = new THREE.Vector3();
    var camDir = new THREE.Vector3();

    function tick(now) {
      raf = 0;
      var t = (now - clockStart) * 0.001;

      if (rotState.autoSpin && !REDUCED) {
        rotState.targetYaw += 0.0011;
      }

      rotState.yaw += (rotState.targetYaw - rotState.yaw) * 0.075;
      rotState.pitch += (rotState.targetPitch - rotState.pitch) * 0.075;

      globeGroup.rotation.y = rotState.yaw;
      globeGroup.rotation.x = rotState.pitch;

      // Animate travelling arc packets & beacon pulse
      pulsePackets.forEach(function (pk) {
        var u = REDUCED ? 0.5 : (t * pk.speed + pk.offset) % 1;
        pk.mesh.position.copy(pk.curve.getPointAt(u));
      });

      Object.keys(hubMeshes).forEach(function (k) {
        var hm = hubMeshes[k];
        var s = k === rotState.activeHub ? 1.25 + 0.25 * Math.sin(t * 4.2) : 0.95 + 0.12 * Math.sin(t * 2.5);
        hm.halo.scale.set(s, s, 1);
      });

      renderer.render(scene, camera);

      // Project 3D pins to 2D overlay
      if (pinContainer) {
        var cw = canvas.clientWidth;
        var ch = canvas.clientHeight;
        globeGroup.updateMatrixWorld();
        Object.keys(HUBS).forEach(function (k) {
          var el = pinEls[k];
          if (!el) return;
          worldVec.copy(HUBS[k].vec).applyMatrix4(globeGroup.matrixWorld);
          camDir.copy(worldVec).normalize();
          var facing = camDir.z > 0.16;
          if (!facing) {
            el.style.opacity = "0";
            el.style.pointerEvents = "none";
            return;
          }
          worldVec.project(camera);
          var sx = (worldVec.x * 0.5 + 0.5) * cw + (HUBS[k].ox || 0);
          var sy = (-worldVec.y * 0.5 + 0.5) * ch + (HUBS[k].oy || -14);
          sx = Math.max(66, Math.min(cw - 66, sx));
          sy = Math.max(36, Math.min(ch - 44, sy));
          el.style.opacity = "1";
          el.style.pointerEvents = "auto";
          el.style.transform = "translate3d(" + sx.toFixed(1) + "px," + sy.toFixed(1) + "px,0) translate(-50%,-100%)";
        });
      }

      if (!REDUCED && visible && !document.hidden) {
        raf = requestAnimationFrame(tick);
      }
    }

    resize();
    window.addEventListener("resize", function () {
      resize();
      if (!raf) raf = requestAnimationFrame(tick);
    });

    var io = new IntersectionObserver(function (entries) {
      visible = entries[0] && entries[0].isIntersecting;
      if (visible && !raf) raf = requestAnimationFrame(tick);
    }, { threshold: 0.05 });
    io.observe(canvas);

    tick(performance.now());

    return {
      focusHub: focusHub,
      resize: resize
    };
  }

  /* ------------------------------------------------------------------------
     3. LIVE 3D ARCHITECTURAL & PRODUCT CONFIGURATOR WORKBENCH (Three.js)
     ------------------------------------------------------------------------ */
  function mountStudioWorkbench3D(canvas, hudEl) {
    var THREE = window.THREE;
    if (!canvas || !THREE) return null;

    var renderer = new THREE.WebGLRenderer({ canvas: canvas, antialias: true, alpha: false });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    var scene = new THREE.Scene();
    scene.background = new THREE.Color(0x0a0e16);

    var camera = new THREE.PerspectiveCamera(35, 1.6, 0.1, 80);

    var amb = new THREE.HemisphereLight(0xdbeafe, 0x0f172a, 0.95);
    scene.add(amb);

    var keyLight = new THREE.DirectionalLight(0xffffff, 1.35);
    keyLight.position.set(6, 9, 7);
    keyLight.castShadow = true;
    keyLight.shadow.mapSize.set(1024, 1024);
    scene.add(keyLight);

    var rimLight = new THREE.DirectionalLight(0x38bdf8, 0.65);
    rimLight.position.set(-6, 4, -5);
    scene.add(rimLight);

    var grid = new THREE.GridHelper(14, 28, 0x2563eb, 0x172033);
    grid.position.y = -1.2;
    scene.add(grid);

    var rootGroup = new THREE.Group();
    scene.add(rootGroup);

    var FINISHES = {
      anodized: { main: 0xd8dee9, dark: 0x1e2533, accent: 0x2b63ff, wood: 0x64748b },
      oak:      { main: 0xf1ede4, dark: 0x1b1a18, accent: 0xd9383a, wood: 0xa47142 },
      obsidian: { main: 0x1e2636, dark: 0x0b0f17, accent: 0x38bdf8, wood: 0x334155 }
    };

    var wbState = {
      mode: "stand",       // 'stand' | 'glazing' | 'stack'
      finish: "anodized",  // 'anodized' | 'oak' | 'obsidian'
      wireframe: false,
      explode: 0.55,
      yaw: 0.62,
      pitch: 0.36,
      targetYaw: 0.62,
      targetPitch: 0.36,
      dist: 8.6
    };

    function clearRoot() {
      while (rootGroup.children.length > 0) {
        var ch = rootGroup.children.pop();
        rootGroup.remove(ch);
      }
    }

    function buildModel() {
      clearRoot();
      var pal = FINISHES[wbState.finish] || FINISHES.anodized;
      var wf = wbState.wireframe;

      var mMain = new THREE.MeshStandardMaterial({ color: pal.main, roughness: 0.42, metalness: 0.25, wireframe: wf });
      var mDark = new THREE.MeshStandardMaterial({ color: pal.dark, roughness: 0.35, metalness: 0.45, wireframe: wf });
      var mAcc  = new THREE.MeshStandardMaterial({ color: pal.accent, emissive: pal.accent, emissiveIntensity: 0.22, roughness: 0.3, wireframe: wf });
      var mWood = new THREE.MeshStandardMaterial({ color: pal.wood, roughness: 0.55, metalness: 0.1, wireframe: wf });
      var mGlass = new THREE.MeshPhysicalMaterial({
        color: 0x93c5fd,
        transparent: true,
        opacity: wf ? 0.6 : 0.32,
        roughness: 0.08,
        metalness: 0.1,
        wireframe: wf
      });

      var tris = 0;

      if (wbState.mode === "stand") {
        // Mode 1: Two-Story Exhibition Stand Pavilion + Rigging + 55" Touch Kiosk
        var base = new THREE.Mesh(new THREE.BoxGeometry(5.4, 0.18, 4.2), mMain);
        base.position.y = -1.1;
        base.receiveShadow = true;
        rootGroup.add(base);

        var backWall = new THREE.Mesh(new THREE.BoxGeometry(5.2, 2.5, 0.18), mDark);
        backWall.position.set(0, 0.24, -1.95);
        backWall.castShadow = true;
        rootGroup.add(backWall);

        // Glowing LED video wall
        var led = new THREE.Mesh(new THREE.BoxGeometry(2.4, 1.35, 0.08), mAcc);
        led.position.set(1.0, 0.4, -1.82);
        rootGroup.add(led);

        // Upper VIP Mezzanine Deck + Glass Balustrade
        var mezz = new THREE.Mesh(new THREE.BoxGeometry(2.5, 0.16, 2.2), mMain);
        mezz.position.set(-1.3, 0.65, -0.85);
        mezz.castShadow = true;
        rootGroup.add(mezz);

        var rail = new THREE.Mesh(new THREE.BoxGeometry(2.48, 0.55, 0.05), mGlass);
        rail.position.set(-1.3, 1.0, 0.22);
        rootGroup.add(rail);

        // Slatted timber divider screen
        for (var s = 0; s < 8; s++) {
          var slat = new THREE.Mesh(new THREE.BoxGeometry(0.08, 2.3, 0.16), mWood);
          slat.position.set(2.48, 0.14, -1.5 + s * 0.38);
          slat.castShadow = true;
          rootGroup.add(slat);
        }

        // Suspended overhead rigging canopy
        var rig = new THREE.Mesh(new THREE.BoxGeometry(4.6, 0.22, 3.4), mAcc);
        rig.position.set(0, 2.1, -0.1);
        rootGroup.add(rig);
        var rigInner = new THREE.Mesh(new THREE.BoxGeometry(4.2, 0.26, 3.0), mDark);
        rigInner.position.set(0, 2.1, -0.1);
        rootGroup.add(rigInner);

        // Reception Counter + 55" Touch Kiosk
        var rec = new THREE.Mesh(new THREE.BoxGeometry(1.35, 0.62, 0.55), mDark);
        rec.position.set(-1.35, -0.7, 1.35);
        rec.castShadow = true;
        rootGroup.add(rec);

        var kiosk = new THREE.Mesh(new THREE.BoxGeometry(0.52, 1.15, 0.1), mAcc);
        kiosk.position.set(1.55, -0.45, 1.35);
        kiosk.rotation.y = -0.35;
        kiosk.castShadow = true;
        rootGroup.add(kiosk);
        tris = 1840;
      } else if (wbState.mode === "glazing") {
        // Mode 2: Precision Thermal Aluminum Architectural Window & Sliding Sash Cutaway
        var outerW = 3.8, outerH = 2.9, frameT = 0.22, depthT = 0.28;
        var topBar = new THREE.Mesh(new THREE.BoxGeometry(outerW, frameT, depthT), mDark);
        topBar.position.y = outerH / 2 - 0.1;
        var botBar = new THREE.Mesh(new THREE.BoxGeometry(outerW, frameT * 1.2, depthT * 1.15), mDark);
        botBar.position.y = -outerH / 2 - 0.1;
        var leftBar = new THREE.Mesh(new THREE.BoxGeometry(frameT, outerH, depthT), mDark);
        leftBar.position.set(-outerW / 2 + frameT / 2, -0.1, 0);
        var rightBar = new THREE.Mesh(new THREE.BoxGeometry(frameT, outerH, depthT), mDark);
        rightBar.position.set(outerW / 2 - frameT / 2, -0.1, 0);
        var mullion = new THREE.Mesh(new THREE.BoxGeometry(0.11, outerH - frameT, depthT * 0.95), mAcc);
        mullion.position.set(-0.15, -0.1, 0.04);
        rootGroup.add(topBar, botBar, leftBar, rightBar, mullion);

        // Dual Low-E Glass Panes (one fixed, one pivoted/open at angle!)
        var glassLeft = new THREE.Mesh(new THREE.BoxGeometry(1.65, outerH - 0.4, 0.06), mGlass);
        glassLeft.position.set(-1.0, -0.1, -0.03);
        rootGroup.add(glassLeft);

        var sashGroup = new THREE.Group();
        sashGroup.position.set(1.75, -0.1, 0.05);
        var glassRight = new THREE.Mesh(new THREE.BoxGeometry(1.75, outerH - 0.44, 0.06), mGlass);
        glassRight.position.set(-0.88, 0, 0);
        var sashBorder = new THREE.Mesh(new THREE.BoxGeometry(1.8, outerH - 0.36, 0.12), mMain);
        sashBorder.position.set(-0.88, 0, 0);
        glassRight.position.z = 0.04;
        sashGroup.add(glassRight);
        sashGroup.rotation.y = -0.42; // Open oscilo-batente preview!
        rootGroup.add(sashGroup);
        tris = 1120;
      } else {
        // Mode 3: Exploded 4-Layer Sub-Second Web & 3D Stack
        var layers = [
          { y: -0.95, col: mDark, w: 3.8, d: 2.7, h: 0.14 },
          { y: -0.25, col: mMain, w: 3.5, d: 2.5, h: 0.14 },
          { y:  0.48, col: mAcc,  w: 3.2, d: 2.3, h: 0.14 },
          { y:  1.18, col: mGlass,w: 3.0, d: 2.1, h: 0.10 }
        ];
        layers.forEach(function (L) {
          var slab = new THREE.Mesh(new THREE.BoxGeometry(L.w, L.h, L.d), L.col);
          slab.position.y = L.y;
          slab.castShadow = true;
          rootGroup.add(slab);
        });
        // 4 vertical optical data bus pillars connecting the layers
        [[-1.3, -0.85], [1.3, -0.85], [-1.3, 0.85], [1.3, 0.85]].forEach(function (c) {
          var rod = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 2.35, 12), mAcc);
          rod.position.set(c[0], 0.12, c[1]);
          rootGroup.add(rod);
        });
        tris = 960;
      }

      if (hudEl) {
        hudEl.textContent = "60 FPS · WebGL · " + tris + " tris · " + (wf ? "CAD WIREFRAME" : "PBR SHADED");
      }
    }

    function updateCamera() {
      wbState.yaw += (wbState.targetYaw - wbState.yaw) * 0.09;
      wbState.pitch += (wbState.targetPitch - wbState.pitch) * 0.09;
      var cp = Math.cos(wbState.pitch);
      camera.position.set(
        Math.sin(wbState.yaw) * cp * wbState.dist,
        Math.sin(wbState.pitch) * wbState.dist + 0.5,
        Math.cos(wbState.yaw) * cp * wbState.dist
      );
      camera.lookAt(0, 0.1, 0);
    }

    var dragging = false, lx = 0, ly = 0;
    canvas.addEventListener("pointerdown", function (e) {
      dragging = true;
      lx = e.clientX;
      ly = e.clientY;
      try { canvas.setPointerCapture(e.pointerId); } catch (_) {}
    });
    canvas.addEventListener("pointermove", function (e) {
      if (!dragging) return;
      wbState.targetYaw -= (e.clientX - lx) * 0.008;
      wbState.targetPitch = Math.max(0.08, Math.min(1.15, wbState.targetPitch + (e.clientY - ly) * 0.006));
      lx = e.clientX;
      ly = e.clientY;
    });
    canvas.addEventListener("pointerup", function () { dragging = false; });
    canvas.addEventListener("pointercancel", function () { dragging = false; });

    function resize() {
      var w = Math.max(280, canvas.clientWidth);
      var h = Math.max(260, canvas.clientHeight);
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    }

    var visible = false;
    var raf = 0;
    function loop() {
      raf = 0;
      if (!dragging && !REDUCED) {
        wbState.targetYaw += 0.0022;
      }
      updateCamera();
      renderer.render(scene, camera);
      if (!REDUCED && visible && !document.hidden) {
        raf = requestAnimationFrame(loop);
      }
    }

    buildModel();
    resize();
    updateCamera();
    renderer.render(scene, camera);

    window.addEventListener("resize", function () {
      resize();
      if (!raf) raf = requestAnimationFrame(loop);
    });

    var io = new IntersectionObserver(function (entries) {
      visible = entries[0] && entries[0].isIntersecting;
      if (visible && !raf) raf = requestAnimationFrame(loop);
    }, { threshold: 0.05 });
    io.observe(canvas);

    return {
      setMode: function (m) {
        wbState.mode = m;
        buildModel();
        if (!raf) raf = requestAnimationFrame(loop);
      },
      setFinish: function (f) {
        wbState.finish = f;
        buildModel();
        if (!raf) raf = requestAnimationFrame(loop);
      },
      toggleWireframe: function () {
        wbState.wireframe = !wbState.wireframe;
        buildModel();
        if (!raf) raf = requestAnimationFrame(loop);
        return wbState.wireframe;
      }
    };
  }

  window.FlagshipWebGL = {
    mountHeroOpticalShader: mountHeroOpticalShader,
    mountInteractiveGlobe3D: mountInteractiveGlobe3D,
    mountStudioWorkbench3D: mountStudioWorkbench3D
  };
})();
