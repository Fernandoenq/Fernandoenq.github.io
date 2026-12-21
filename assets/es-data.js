export function applySpanishLocalization(PORTFOLIO_DATA) {
  PORTFOLIO_DATA.ui.es = {
    pageTitle: "Fernando Filho — Arquitectura de Software, Cloud, Juegos y Sistemas 3D (España · UE · Global)",
    nav: {
      software: "Open Source",
      games: "Juegos y Unity",
      projects: "Casos y Festivales",
      career: "Trayectoria",
      robotics: "Robótica y Grado",
      gh: "github.com/Fernandoenq →"
    },
    hero: {
      loc: "Operación Internacional B2B · España / Unión Europea (Horario CET Madrid) y Global",
      pill: "INGENIERÍA DE SISTEMAS · ARQUITECTURA CLOUD · 3D EN TIEMPO REAL, JUEGOS E IOT",
      h1_a: "Software nativo, plataformas B2B en la nube y ",
      h1_b: "configuradores 3D, WebAR y juegos en tiempo real.",
      lead: "Arquitecto de Software, ex-DevOps Tech Lead en megafestivales (Rock in Rio, Lollapalooza, The Town), Publisher oficial en Unity Asset Store, ex-BTG Pactual y Campeón Nacional de Robótica (OBR · seleccionado RoboCup Burdeos, Francia). Desarrollo desde aplicaciones nativas en Rust (~6 MB) y configuradores 3D/CAD WebGL en el navegador hasta plataformas empresariales y activaciones táctiles para ferias y stands.",
      cta1: "Abrir Estudio Skape 3D WebGL →",
      cta2: "Explorar Juegos y Sistemas",
      cta3: "Trayectoria y Contacto",
      stageDrag: "Arrastra para rotar el modelo 3D",
      stageFps: "60 FPS · Geometría Interactiva",
      stageTabs: ["B-Rep CAD", "Rover OBR", "Malla Toroidal"],
      metrics: [
        { val: "4 Suites", lbl: "Productos Open-Source v1.0.0 (Rust y 3D)" },
        { val: "15+ Juegos", lbl: "Unity Asset Store, Móvil, WebGL y Unreal" },
        { val: "21+ Casos", lbl: "Plataformas B2B y Festivales (100% Uptime)" },
        { val: "24 Modelos", lbl: "Portfolio 3D en Sketchfab (3.000+ visitas)" },
        { val: "1.580+", lbl: "Contribuciones de código en los últimos 12 meses" },
        { val: "1.º Puesto", lbl: "Campeón Nacional Robótica · RoboCup Francia" }
      ]
    },
    secSoftware: {
      eyebrow: "Software Open-Source en Producción",
      title: "Suite Flagship de Sistemas y 3D (v1.0.0)",
      sub: "Aplicaciones de escritorio nativas multiplataforma (Windows y Linux) en Rust y motores 3D CAD/WebGL autónomos publicados bajo licencia MIT con ejecutables listos para descargar."
    },
    secGames: {
      eyebrow: "Desarrollo de Videojuegos · Unity Asset Store · Modelado 3D",
      title: "Juegos Originales, Motores Comerciales Unity y Arte 3D",
      sub: "Desde juegos móviles en Unity 6 y herramientas B2B publicadas como Publisher en Unity Asset Store hasta títulos indie en itch.io, entornos en Unreal Engine y 24 modelos 3D.",
      filters: [
        { id: "all", label: "Todos (9 Visuales)" },
        { id: "game", label: "Juegos y Simuladores" },
        { id: "asset", label: "Motores Unity Asset Store" }
      ],
      indieHeading: "Juegos Publicados en itch.io, Google Play y Portfolio 3D (Sketchfab / ArtStation)"
    },
    secProjects: {
      eyebrow: "Ingeniería B2B, IA Generativa, Pantallas Táctiles y Grandes Eventos",
      title: "Plataformas Empresariales y Activaciones para Ferias y Festivales",
      sub: "Arquitecturas B2B/SaaS entregadas a empresas y agencias en marca blanca, junto con más de 15 operaciones críticas lideradas para marcas globales (Rock in Rio, Coca-Cola, FedEx, AWS Summit) con cero caídas.",
      filters: [
        { id: "all", label: "Todos (23)" },
        { id: "b2b", label: "Plataformas B2B y SaaS (8)" },
        { id: "festival", label: "Festivales e IA Generativa (6)" },
        { id: "iot", label: "Hardware, RFID e IoT (4)" },
        { id: "advergame", label: "Advergames y Tótem Táctil (5)" }
      ]
    },
    secCareer: {
      eyebrow: "Trayectoria Profesional",
      title: "Experiencia y Liderazgo Técnico",
      sub: "9 etapas profesionales combinando arquitectura de software B2B internacional, recontratación sénior por antiguo empleador, dirección DevOps en grandes eventos, BTG Pactual (Summer Intern) y robótica."
    },
    secRobotics: {
      eyebrow: "Raíces en la Ingeniería, Academia y Stack Vertical",
      title: "Robótica de Competición, Titulación Superior y Dominios Técnicos",
      sub: "Desde la programación autónoma de robots campeones nacionales hasta la titulación universitaria tecnológica con mérito académico y dominio completo del hardware a la nube.",
      robBadge: "🏆 CAMPEÓN NACIONAL — OBR 2019 Y SELECCIONADO ROBOCUP BURDEOS (FRANCIA)",
      robTitle: "Bicampeón de la Olimpiada de Robótica (Equipo SESI Fran Robots)",
      robP1: "Campeón Regional y Campeón Nacional en la modalidad Práctica (Nivel 2), programando y calibrando robots autónomos de rescate para superar obstáculos, rampas y zonas de salvamento mediante fusión de sensores en tiempo real.",
      robP2: "Seleccionado oficialmente para representar al país en el mundial RoboCup International 2020 en Burdeos, Francia (edición aplazada por la pandemia), hito que dio origen a mi primer contrato profesional en laboratorio tecnológico.",
      robSteps: [
        { k: "2× Campeón OBR", v: "Ganador Regional y Nacional (Rescate Nivel 2)" },
        { k: "RoboCup Francia", v: "Seleccionado para el mundial de Burdeos (2020)" },
        { k: "Monitor 3D", v: "Instructor asistente de Modelado 3D en Laboratorio SESI" },
        { k: "Entrenador OBR", v: "Años después regresé preparando a nuevos equipos de alumnos" }
      ],
      robGalleryHeading: "Trofeos, Robot de Rescate Fran Robots y Podio Nacional (OBR 2019)",
      eduBadge: "🎓 TITULACIÓN UNIVERSITARIA Y MÉRITO ACADÉMICO",
      eduTitle: "Grado Tecnológico en Análisis y Desarrollo de Sistemas — FATEC",
      eduP1: "Titulado por la Facultad de Tecnología de Franca (CEETEPS, 2020–2024). Seleccionado en el Programa de Intercambio Cultural de CEETEPS (2022) por expediente académico sobresaliente.",
      eduP2: "Trabajo Fin de Grado: FATEC Simulator / FatecGame — simulación 3D interactiva en Unity con Realidad Aumentada y mando arcade físico propio, catalogada permanentemente en el repositorio académico oficial RIC-CPS.",
      eduSteps: [
        { k: "FATEC São Paulo", v: "Análisis y Desarrollo de Sistemas · Diploma n.º 202451030" },
        { k: "Tesis RIC-CPS", v: "Proyecto Unity + Realidad Aumentada en archivo estatal" },
        { k: "Cyber y RGPD/LGPD", v: "Cisco Cybersecurity · FIAP Blockchain (40h) · Privacidad Datos" },
        { k: "+300h Certificaciones", v: "AWS Cloud, Python, Blender (144h), C#/.NET, Industria 4.0 y 5G" }
      ]
    },
    secTrust: {
      eyebrow: "Contratación Internacional B2B · España, Unión Europea y Global",
      title: "Cómo Trabajamos con Empresas, Industrias y Agencias en España",
      sub: "Estructura B2B ágil y sin fricciones fiscales ni horarias para proyectos directos a medida o colaboración en marca blanca (IFEMA Madrid, Fira Barcelona y toda España)."
    },
    footer: {
      eyebrow: "Contacto Directo y Perfiles Oficiales",
      title: "Disponible para Configuradores 3D/WebAR, Desarrollo Web B2B y Marca Blanca en España y la UE",
      copyLeft: "© Fernando Almeida da Silva Filho · Ingeniería de Software, Cloud y Sistemas 3D",
      copyRight: "Cero cookies de rastreo · Cumplimiento RGPD / LOPDGDD · GitHub Pages"
    }
  };

  const flagshipEs = [
    {
      es: "Editor y visor 3D autónomo de archivos .skp, motor topológico sólido B-Rep en Python puro (Zero-DLL, más de 540 pruebas geométricas), sidecar FastAPI y estudio CAD/BIM Three.js WebGL en navegador con Outliner, Capas, gizmos RGB y exportación OBJ/DXF/IFC.",
      linksEs: ["🌐 Probar Estudio 3D en Navegador", "⬇ Release v1.0.0", "Código Fuente →"]
    },
    {
      es: "Controlador nativo a 1000Hz ultraligero (~6 MB, 0% CPU en reposo) para mandos PlayStation DualSense, Edge, DS4 y DS3 en Windows y Linux. Incluye 21 modos de gatillos adaptativos, telemetría UDP, cambio automático de perfiles Steam y emulación ViGEmBus/uinput.",
      linksEs: ["⬇ Descargar v1.0.0 (.exe)", "Código y Estudio HID →"]
    },
    {
      es: "Suite multimedia nativa multiplataforma (~7,8 MB, sin Electron) con descarga 4K/listas, conversor FFmpeg de 23 perfiles, recorte vertical 9:16 Shorts, grabador real de pantalla/audio/webcam, transcripción local por IA (Whisper GGML) y voz TTS nativa.",
      linksEs: ["⬇ Descargar v1.0.0 (Win/Linux)", "Código Fuente →"]
    },
    {
      es: "Conversor por lotes 100% offline (~6,3 MB) para fotos Apple HEIC/HEIF y vídeos HEVC en Rust puro, con eliminación forense de metadatos GPS (privacidad RGPD), cuantización PNG 8-bit PLTE, exportación WebP y lectura recursiva DCIM.",
      linksEs: ["⬇ Descargar v1.0.0 (Win/Linux)", "Código Fuente →"]
    }
  ];
  PORTFOLIO_DATA.flagships.forEach((f, i) => {
    if (flagshipEs[i]) {
      f.es = flagshipEs[i].es;
      f.links.forEach((lk, j) => {
        if (flagshipEs[i].linksEs[j]) lk.es = flagshipEs[i].linksEs[j];
      });
    }
  });

  const gamesEs = [
    "Juego móvil híbrido-casual 9:16 en Unity 6 (iOS, Android y WebGL) con apuntado láser táctico, escudo deflector activo en tiempo real, 8 fusiones elementales deterministas, Constelación de 24 Habilidades, backend Cloudflare Workers + Supabase y Playable Ad HTML5 <25 KB.",
    "Motor comercial B2B y editor visual para Unity 6 con inventario espacial de poliominós 8×7, rotación de 90°, sinergias de adyacencia, fusión de recetas, tienda ponderada y simulador Auto-Battler en tiempo real con medidor de DPS.",
    "Toolkit de QA por puesto para estudios Unity: captura limpia de fotograma con anotación en pantalla (lápiz, recuadro, flecha), tira de repetición de 6 segundos, búfer de 200 logs y envío cifrado AES-256 a Discord sin servidor.",
    "Starter kit modular 2D de Pachinko/Plinko Roguelike a 60Hz determinista con 8 tipos de clavijas sinérgicas, 6 reliquias pasivas e inspector matemático Chips × Mult en tiempo real.",
    "Sistema de recompensas diarias y racha blindado en 3 capas contra manipulación del reloj del dispositivo (verificación UTC de red + guardia monotónica + firma local), con coste cero de servidor.",
    "¡Publicado oficialmente en Unity Asset Store! Kit arcade 2D modular (52 KB C# puro) con física determinista a 60Hz, ladrillos blindados, 4 potenciadores acumulables y síntesis de audio retro procedural.",
    "¡Publicado oficialmente en Unity Asset Store! Reconstrucción fiel 1:1 de física endless runner pixelado (49 KB C# puro) con sprites y efectos de sonido PCM 100% generados por código.",
    "Juego interactivo autónomo 24/7 de carreras de canicas para directos de TikTok Live vía OBS: los comentarios crean canicas, los 'me gusta' dan saltos y los regalos activan Nitro Boost.",
    "Simulador battle-royale vertical 9:16 a 60 FPS con banderas de países, colisiones elásticas, audio procedural y grabador nativo Full HD 1080×1920 .webm listo para TikTok y Reels."
  ];
  PORTFOLIO_DATA.visualGames.forEach((g, i) => {
    if (gamesEs[i]) g.es = gamesEs[i];
  });

  const indieEs = [
    { es: "Simulación gamificada del campus universitario combinando exploración 3D, Realidad Aumentada y joystick físico propio. Catalogada oficialmente en el repositorio académico RIC-CPS.", ctaEs: "Ver en itch.io →" },
    { es: "Versión completa en HTML5 WebGL jugable directamente en el navegador sin necesidad de instalación.", ctaEs: "Jugar en Navegador →" },
    { es: "Runner 3D de acción para un jugador ambientado en un complejo corporativo futurista, creado en Unreal Engine con escenarios en Autodesk 3ds Max.", ctaEs: "Ver en itch.io →" },
    { es: "Réplica 3D interactiva del centro educativo creada para clases de diseño de videojuegos, con modo individual offline y multijugador en red local Wi-Fi/LAN.", ctaEs: "Ver en itch.io →" },
    { es: "Primeros videojuegos móviles publicados en Unity para Android: Bases Breaker (itch.io) y el arcade casual Catch the Itens (Google Play).", ctaEs: "Bases Breaker →" },
    { es: "24 modelos y animaciones 3D publicados (Lego Kratos, R2-D2 animado, Crash Bandicoot, Portal Gun, bota industrial, datáfono TPV) modelados en Blender, ZBrush, 3ds Max y Fusion 360.", ctaEs: "Abrir Sketchfab 3D →", cta2Es: "ArtStation →" }
  ];
  PORTFOLIO_DATA.indieAnd3D.forEach((it, i) => {
    if (indieEs[i]) {
      it.es = indieEs[i].es;
      it.ctaEs = indieEs[i].ctaEs;
      if (indieEs[i].cta2Es) it.cta2Es = indieEs[i].cta2Es;
    }
  });

  const casesEs = [
    ["EdTech Corporativa · Recontratado como Arquitecto B2B", "Plataforma Marca Blanca con 20 Agentes IA y Clean Architecture NestJS 11", "Invitado a regresar años después por un antiguo empleador como arquitecto B2B externo para definir la arquitectura global (NestJS 11 + Prisma 6 + PostgreSQL + Redis) y una plataforma con 20 agentes IA encadenados.", "Monorepo React 19 + Vite 8 + NestJS 11 con SSO transparente y validación estricta Zod."],
    ["Gráficos en Tiempo Real · Shaders GPU Deterministas", "18 Pipelines Procedurales WebGL2 y Renderizado GPU Rust/Bevy", "Suite de ingeniería gráfica combinando shaders GLSL WebGL2 puros y composición GPU determinista (Rust/Bevy ECS) para simulaciones físicas, cáusticas ópticas y visualización científica a 60 FPS.", "Cero vídeos MP4 pesados: escenas matemáticas en GPU que cargan en milisegundos."],
    ["Plataforma B2B · Industria y Venta Técnica", "Sistema Comercial B2B y Motor 3D en Navegador (250 MB GLB/FBX)", "Plataforma corporativa de presupuestos, ingeniería de producto y visualización 3D en navegador capaz de transmitir mallas CAD pesadas de hasta 250 MB a 60 FPS con LOD dinámico.", "Respaldada por 274 pruebas automatizadas en Pytest cubriendo reglas comerciales, seguridad y pipeline 3D."],
    ["EdTech y Simulación · Consultoría B2B", "Metaverso Educativo 3D WebGL y App Móvil", "Showroom y campus virtual 3D multijugador en el navegador integrado con aplicación móvil React Native/Expo para grandes ferias educativas.", "Comunicación en tiempo real vía WebSockets y compresión avanzada de activos para WebGL."],
    ["Producto Propio · Gráficos 3D en Tiempo Real", "Arena POV 3D — Gemelo Digital de Estadios (20.000+ Asientos)", "Plataforma de venta de entradas con gemelo digital 3D completo del recinto, renderizando más de 20.000 localidades a 60 FPS con vuelo de cámara y vista en primera persona desde cada butaca.", "Elimina la incertidumbre de visibilidad al comprar entradas desde el móvil u ordenador."],
    ["Producto Propio · Arquitectura y Automatización 3D", "ArquiBuild — De Plano 2D a Maqueta 3D y Blender Cycles", "Plataforma web que transforma planos arquitectónicos 2D en modelos volumétricos 3D navegables y lanza renders fotorrealistas automatizados con Blender Cycles.", "Pipeline asíncrono conectando la vista previa Three.js en navegador con renderizado físico."],
    ["EdTech B2B · Automatización a Escala", "Motor Industrial E-Learning (50 Cursos · 5.000 Lecciones)", "Línea automatizada de producción académica capaz de generar, auditar y sincronizar 50 cursos completos (500 módulos y 5.000 clases) con diapositivas, manuales, exámenes e integración LMS.", "Redujo meses de ensamblaje editorial manual a un flujo determinista y auditable."],
    ["SaaS y Open-Source · FinTech / MarTech", "SaaS de Publicidad con IA + Motores Fiscales Open-Source", "Gestor SaaS full-stack de campañas Meta Ads con generación de creatividades por IA, pasarela de pago y automatización por WhatsApp, junto a motores tributarios open-source.", "Construido sobre arquitectura limpia en capas (FastAPI + Next.js + PostgreSQL + Docker)."],
    ["Bradesco · Lollapalooza 2025", "Ruleta Física Arduino y Estudio Musical con IA Generativa", "Activación de gran afluencia integrando registro en React, ruleta física conectada por Arduino, monedero de puntos y pipeline Stable Diffusion en GPU estilizando retratos por género musical.", "Entrega instantánea por código QR (AWS S3/EC2) durante todas las jornadas del festival."],
    ["Braskem · Rock in Rio 2024", "Plataforma 24/7 de Reciclaje Gamificado en Rock in Rio", "Ecosistema distribuido en múltiples estaciones con apps Unity/Android en tablets, motor FastAPI de puntuación e inventario de premios en tiempo real y panel operativo React.", "100% de disponibilidad (cero caídas) durante 7 días ininterrumpidos de Rock in Rio."],
    ["Bauducco · The Town 2025", "Karaoke Interactivo con Análisis Vocal DSP en Tiempo Real", "Experiencia musical de escenario con interfaz Next.js mostrando la curva de afinación en directo y backend Python DSP calculando la precisión vocal de cada participante.", "Premios escalonados según la puntuación vocal mantuvieron colas continuas durante todo el evento."],
    ["Latam Airlines · Disney D23", "Sistema de Reservas de Alta Demanda y Avisos por WhatsApp", "Plataforma web de reserva de turnos, reprogramación y control de acceso para el stand de Latam Airlines en D23 Disney, con recordatorios automáticos por WhatsApp Business 15 min antes.", "Eliminó las colas físicas en el stand y redujo drásticamente las ausencias."],
    ["Sky TV · Estreno House of the Dragon", "Tótem Inmersivo FaceSwap con IA Generativa en GPU Local", "Orquestación en Python sobre ComfyUI + Stable Diffusion ejecutándose en GPU dedicada en el propio recinto para transformar invitados VIP en personajes de la serie.", "Inferencia local ultrarrápida inmune a variaciones en el internet del recinto ferial."],
    ["Coca-Cola FEMSA y AfroPunk", "Galería Fotográfica Instantánea (Impresión + WhatsApp en <30s)", "Sistema de captura, selección táctil, código QR, impresión térmica al instante y envío automático por WhatsApp Business respaldado en AWS S3.", "Arquitectura modular reutilizada en múltiples festivales entregando cada foto en menos de 30 segundos."],
    ["AFYA Educación Médica · Congreso 2025", "Cubos Inteligentes ESP32 y Recorrido NFC/RFID", "Cubos físicos equipados con microcontroladores ESP32 y lectores RFID/NFC RC522 sincronizados con servidor local Raspberry Pi, backend FastAPI/PostgreSQL y panel Next.js.", "Telemetría en tiempo real de cada interacción de los asistentes médicos en red local."],
    ["Lollapalooza · Hardware Arcade Propio", "Plataforma Física de Baile (Células de Carga HX711 + LEDs + Unity)", "Diseño electrónico y firmware C++ de pista de baile arcade con sensores industriales de presión HX711, tiras LED direccionables WS2812 sincronizadas y juego rítmico en Unity.", "Latencia inferior a 10 ms entre la pisada, el destello LED y la puntuación en pantalla."],
    ["FedEx · Feria de Aviación LABACE 2024", "Mesa Interactiva de Bloques RFID y Captación Ejecutiva", "Mesa táctil física donde bloques de madera con etiquetas RFID RC522 son leídos por Arduino y validados en Python/MySQL para desbloquear premios al instante.", "Experiencia física sin fricción con altísima conversión de leads directivos para FedEx."],
    ["FedEx · Beauty Fair 2024", "Videojuego Unity Sin Manos con Seguimiento Facial por IA", "Arcade 3D en Unity + Blender con doble modo de control: pantalla táctil tradicional o visión artificial en tiempo real que permite jugar moviendo únicamente el rostro.", "El juego sin manos se convirtió en el principal imán visual de todo el pabellón ferial."],
    ["Schweppes (Coca-Cola FEMSA) · 2025", "Máquina de Gancho 3D Física (Unity 6 HDRP) y Quiz Táctil", "Simulador realista de máquina de feria (claw machine) en Unity 6 HDRP con control horario determinista de stock de premios, reposición automática de latas y quiz React/AWS.", "Combinó física 3D realista en pantalla gigante con control exacto del inventario promocional por hora."],
    ["LATBUS · Tótem Vertical 9:16", "Infinity Run 3D — Endless Runner Completo para Ferias", "Endless runner 3D de tres carriles en Unity URP con autobuses personalizados y flujo completo de stand: modo atracción, registro RGPD, selección de vehículo y ranking Top 5.", "Base de mi arquitectura modular para videojuegos de ferias y congresos."],
    ["Fanta (FEMSA) y Palo Alto Networks (AWS Summit 2025)", "Arcade 3D Táctil de Corte Físico para Ferias", "Motor 3D de corte parabólico en Unity/C# con modelado Blender propio, personalizado tanto para Fanta como para el stand de ciberseguridad de Palo Alto Networks en AWS Summit.", "Partidas ágiles de 45 segundos que maximizaron la rotación de público y captación de leads."],
    ["VEEAM y FedEx (Meli Experience 2024)", "Clásicos Arcade 3D a Medida y Tótem Táctil de 2 Metros", "Recreación completa en Unity/C# + Blender de arcades temáticos para VEEAM (con registro previo de leads) y juego de memoria progresivo en pantalla táctil gigante de 2 metros para FedEx.", "Familiaridad inmediata con 100% de los participantes registrados para el equipo comercial."],
    ["Algar (Cyber Security Summit 2025) y Benner (Fenalaw)", "Desafío Doble de Ciberseguridad y Game Box Corporativo", "Juegos B2B en Unity 3D/C#: reto técnico en dos fases para Algar en Cyber Security Summit y juego 3D en stand para Benner en la mayor feria jurídica.", "Alta participación de perfiles directivos entre ponencias con cualificación rápida de contactos."]
  ];
  PORTFOLIO_DATA.cases.forEach((c, i) => {
    if (casesEs[i]) {
      c.metaEs = casesEs[i][0];
      c.titleEs = casesEs[i][1];
      c.descEs = casesEs[i][2];
      c.impactEs = casesEs[i][3];
    }
  });

  const careerEs = [
    ["Oct 2026 — Actualidad", "Arquitecto de Software Full-Stack y WebGL (Consultor B2B Recontratado)", "Ecosistema TWE / CFD Educación · Remoto (Arquitectura B2B Externa)", "Invitado a regresar años después de mi primera etapa (2022–2023), ahora como arquitecto B2B independiente, definiendo el estándar Clean Architecture (NestJS 11, Prisma 6, PostgreSQL 15, Redis 7), hub SSO de juegos/LMS, plataforma con 20 agentes IA encadenados (React 19 + Vite 8) y showroom 3D WebGL en Unity 6 URP + Cloudflare R2."],
    ["Jul 2024 — Actualidad", "Fundador, Arquitecto de Software y Consultor B2B Internacional", "Fernando Filho — Ingeniería de Software y Sistemas 3D · Remoto (España, UE, EE. UU. y Brasil)", "Estudio B2B independiente (CNPJ 55.839.541/0001-08) diseñando webs <1s, plataformas empresariales full-stack (274 tests Pytest), configuradores 3D/CAD en navegador, suites nativas en Rust (~6 MB), motores en Unity Asset Store y código de seguridad fusionado en repositorios internacionales Stellar."],
    ["Jun 2024 — Sep 2026", "DevOps Tech Lead", "PICBRAND · São Paulo", "Dirigí el departamento de tecnología y un equipo de más de 5 desarrolladores desde la arquitectura hasta la operación presencial crítica. Desplegué infraestructuras AWS/Docker, pipelines de IA generativa en GPU local, videojuegos Unity 3D e integraciones de hardware (ESP32, RFID/NFC, células de carga) en más de 20 activaciones para Coca-Cola, Bradesco, FedEx, Braskem, Latam y Sky TV en Rock in Rio, Lollapalooza y The Town."],
    ["Oct 2023 — Mar 2024", "Profesor de Tecnología, Robótica y Entrenador OBR", "Ip Control Tecnologias y Colegio Samaritano", "Docencia en programación, electrónica embebida (Arduino/sensores) y robótica educativa, entrenando a equipos estudiantiles para la Olimpiada Nacional de Robótica (Niveles 1 y 2)."],
    ["Jul 2023 — Oct 2023", "Software Developer (Summer Intern)", "Banco de Inversión BTG Pactual · São Paulo", "Desarrollo de automatizaciones internas, interfaces web en React.js y APIs en Python/Flask en el mayor banco de inversión de América Latina, optimizando flujos críticos en producción junto al equipo de Discovery."],
    ["2023", "Analista de E-Commerce y Performance Media", "Comercio Digital y Marketplaces", "Gestión analítica de embudos de conversión y campañas de captación de pago en Google Ads, Meta Ads y marketplaces, base comercial que integro hoy en proyectos web de alta conversión."],
    ["Jul 2022 — Jun 2023", "Modelador 3D, Animador y Desarrollador Unity C#", "TW Educação · Remoto", "Modelado y animación 3D en Blender, composición de escenas y programación en C# sobre Unity para software educativo interactivo (empresa que posteriormente volvió a contratarme como arquitecto B2B)."],
    ["Mar 2021 — Mar 2022", "Instructor de Programación y Desarrollo de Videojuegos", "Microcamp Tecnologia", "Formación práctica en lógica de programación y motores 3D (Unity y Unreal Engine), creando una réplica 3D multijugador en red local del propio centro en Unreal Engine."],
    ["Ene 2020 — Abr 2020", "Asistente de Laboratorio Tecnológico y Seleccionado RoboCup", "SESI São Paulo (Unidad 109)", "Primer contrato profesional obtenido en SESI tras ganar el Campeonato Nacional de Robótica OBR 2019, apoyando los laboratorios de robótica durante la preparación hacia RoboCup Internacional 2020."]
  ];
  PORTFOLIO_DATA.career.forEach((c, i) => {
    if (careerEs[i]) {
      c.periodEs = careerEs[i][0];
      c.roleEs = careerEs[i][1];
      c.companyEs = careerEs[i][2];
      c.descEs = careerEs[i][3];
    }
  });

  const pillarsEs = [
    ["Aplicaciones Nativas Ultraligeras", "Software de escritorio para Windows y Linux compilado en un único ejecutable (<10 MB) con interfaz vectorial egui, drivers USB/Bluetooth a 1000Hz y pipelines FFmpeg/Whisper."],
    ["Plataformas Cloud y Software a Medida", "Arquitectura empresarial limpia en capas, bases de datos asíncronas PostgreSQL, seguridad multiempresa, cumplimiento RGPD y despliegues en Docker/AWS con +270 tests Pytest."],
    ["Configuradores 3D, WebAR y Juegos para Stands", "Configuradores de producto 3D y Realidad Aumentada (WebAR) en el móvil sin instalar apps, estudios CAD Three.js WebGL y videojuegos táctiles en Unity 6 para ferias."],
    ["Tótems Táctiles, IoT y Sistemas Offline-First", "Soluciones probadas ante miles de asistentes en grandes festivales: pantallas táctiles interactivas offline-first, microcontroladores ESP32, sensores RFID/NFC y telemetría local."]
  ];
  PORTFOLIO_DATA.pillars.forEach((p, i) => {
    if (pillarsEs[i]) {
      p.titleEs = pillarsEs[i][0];
      p.descEs = pillarsEs[i][1];
    }
  });

  const trustEs = [
    [
      "[UE / SEPA] FACTURACIÓN Y PAGO B2B",
      "Facturación B2B sin IVA (Reverse Charge) e IBAN SEPA (€)",
      "Emisión de Commercial Invoice B2B con el NIF/CIF de su empresa validado en VIES (sin IVA por inversión del sujeto pasivo — Art. 84.Uno.2.º Ley 37/1992 del IVA y Art. 196 Directiva 2006/112/CE — junto con Certificado de Residencia Fiscal según Convenio Brasil-España) y pago local en Euros mediante transferencia SEPA ordinaria sin comisiones SWIFT.",
      "Factura B2B c/ NIF-IVA · Convenio Fiscal · Transferencia SEPA en Euros (€)"
    ],
    [
      "[MADRID · BARCELONA] HORARIO COMPATIBLE CET",
      "Horario Compatible con Madrid y Barcelona (CET)",
      "Franja diaria dedicada al horario comercial de España (10:30–18:30 hora peninsular CET). Trato directo con el arquitecto de software sénior por correo, WhatsApp o Google Meet, sin intermediarios.",
      "10:30–18:30 Hora de Madrid · Trato Directo Sénior · Sprints de 48h a 7 días"
    ],
    [
      "[RGPD / LSSI-CE] NORMATIVA ESPAÑOLA Y PROPIEDAD",
      "Cumplimiento RGPD / LSSI-CE y Dominio .ES a su Nombre",
      "Sitios web y sistemas preparados técnicamente para la normativa española y europea (RGPD / LOPDGDD, bloqueo técnico de cookies según Guía AEPD con botón Rechazar y Aviso Legal LSSI-CE), con el 100% del código y dominio .es/.com a nombre del cliente.",
      "RGPD y Guía Cookies AEPD · Aviso Legal LSSI-CE · 100% Propiedad del Cliente"
    ],
    [
      "[PRUEBA REAL] DEMO PREVIA Y MARCA BLANCA",
      "Demostración Funcional Previa y Marca Blanca (IFEMA / Fira)",
      "Pruebe el prototipo interactivo en su móvil antes de publicar. Pago seguro por hitos (50% al inicio y 50% tras aprobar en entorno de pruebas antes de subir al dominio final) y acuerdos NDA de marca blanca para agencias y montadores de stands en IFEMA Madrid y Fira Barcelona.",
      "50% Inicio / 50% Aprobación · 30 Días de Garantía · NDA Marca Blanca Agencias"
    ]
  ];
  PORTFOLIO_DATA.b2bTrust.forEach((b, i) => {
    if (trustEs[i]) {
      b.numEs = trustEs[i][0];
      b.titleEs = trustEs[i][1];
      b.descEs = trustEs[i][2];
      b.footEs = trustEs[i][3];
    }
  });
}
