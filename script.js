/* ==============================================================
   ✏️  PERSONALIZA AQUÍ
   Cambia solo lo que está entre comillas. No borres las comas.
   ============================================================== */
const CONFIG = {
  // Pantalla de inicio (antes del clic)
  textoInicio: "dale click leoncita 🫶",

  // Título que aparece arriba después del clic
  titulo: "TE QUIERO TANTO!",

  // Título de la carta (se abre con el botón 💌)
  tituloCarta: "Amo compartir contigo 💗",

  // Tu carta: pégala entre las comillas invertidas ` `
  // Deja una línea en blanco para separar párrafos.
  carta: `
Llegaste sin aviso, sin buscarte, y hoy no existe un día sin pensarte. No sé qué tiene tu mirada, que convierte en luz mi madrugada. Si el tiempo me ofreciera otro destino, volvería a encontrarte en mi camino. Porque entre tantas almas y lugares, tú eres mi razón para soñar despierto en los días y los mares. No necesito estrellas ni fortuna, si puedo contemplarte bajo la luna. Y aunque el mundo cambie de color, jamás cambiaría este inmenso amor. Si me preguntan qué es felicidad, diré tu nombre con sinceridad. Porque entre todo lo que el cielo me ha ofrecido, tú eres lo más bonito que he vivido. <3
`,

  // Frases que flotan alrededor de la galaxia.
  // Cada frase va entre comillas y termina con una coma.
  frases: [
    "La mas insana del frifai 💜",
    "¿Que milagros necesito teniéndote?",
    "Si, eres tú y otra vez tú <3",
    "A(t) = A₀ · e^(kt) 🤭",
    "Eres mi respuesta sin preguntar 😭✋",
    "Contigo, el infinito tiene sentido!",
    "Mi cabeza de vejiga pechocha 😭💗",
    "Hay algo eterno en mirarte...",
    "Mi Cos²(x) + Sen²(x) 💗",
    "Mi corazón te reconoce.",
    "Quédate donde mi alma te encuentra...",
    "Eres mi razón favorita para sonreír 😸",
    "Ojalá la vida nos alcance juntos...",
    "5/12/2026 👆",
    "Si eres tú, siempre será sí. 👋",
    "Tienes la bonita costumbre de hacerme feliz",
    "Contigo todo es mejor :) ✨",
    "d(Felicidad)/d(Tú) > 0",
    "lim(x→∞) Amor(x) = ∞"
  ],

  // Fotos: copia tus fotos en esta misma carpeta y escribe sus nombres.
  // Ejemplo: fotos: ["foto1.jpg", "foto2.jpg", "foto3.jpg"]
  fotos: ["foto1.jpeg", "foto2.jpeg", "foto3.jpeg", "foto4.jpeg", "foto5.jpeg"],

  // Música: copia tu canción en esta misma carpeta con el nombre
  // cancion.mp3. Para no usar música escribe: musica: ""
  musica: "Heavenly - Cigarettes After Sex - Cigarettes After Sex.mp3",

  // Sonido suave al abrir la carta: true = sí · false = no
  sonidoCarta: true,

  // Color (de 0 a 360): 330 rosa · 350 rojo · 280 morado · 200 azul · 45 dorado
  tono: 330
};

/* ==============================================================
   ⚙️  DE AQUÍ PARA ABAJO NO NECESITAS CAMBIAR NADA
   ============================================================== */
(() => {
  "use strict";

  /* ---------- 1. Configuración (con valores de respaldo) ---------- */
  const BASE = {
    textoInicio: "dale click 🫶",
    titulo: "TE QUIERO TANTO!",
    tituloCarta: "Para ti 💗",
    carta: "",
    frases: [],
    fotos: [],
    musica: "",
    sonidoCarta: true,
    tono: 330
  };
  const C = Object.assign({}, BASE, CONFIG);

  const $ = (sel) => document.querySelector(sel);
  const limitar = (v, min, max) => Math.min(max, Math.max(min, v));
  const TONO = Number.isFinite(Number(C.tono)) ? Number(C.tono) : 330;
  const reducirMovimiento = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const GRANDE = innerWidth * innerHeight > 700000;   // pantalla de computadora

  /* ---------- 2. Textos y color ---------- */
  document.documentElement.style.setProperty("--tono", TONO);
  document.title = C.titulo;
  $("#inicio .texto").textContent = C.textoInicio;
  $("#titulo").textContent = C.titulo;
  $("#tituloCarta").textContent = C.tituloCarta;

  const textoCarta = $("#textoCarta");
  String(C.carta || "").trim().split(/\n\s*\n/).forEach((parrafo) => {
    if (!parrafo.trim()) return;
    const p = document.createElement("p");
    p.textContent = parrafo.trim();
    textoCarta.appendChild(p);
  });

  /* ---------- 3. Lienzo y brillos precalculados ---------- */
  const canvas = $("#escena");
  const ctx = canvas.getContext("2d");
  let W = 0, H = 0, base = 200, cx = 0, cy = 0, fondo = null;

  // Punto de luz con resplandor (se dibuja una vez y se reutiliza)
  function crearBrillo(h, l) {
    const n = 64;
    const c = document.createElement("canvas");
    c.width = c.height = n;
    const g = c.getContext("2d");
    const grad = g.createRadialGradient(n / 2, n / 2, 0, n / 2, n / 2, n / 2);
    grad.addColorStop(0, `hsla(${h}, 100%, 97%, 1)`);
    grad.addColorStop(0.15, `hsla(${h}, 100%, ${l}%, 0.95)`);
    grad.addColorStop(0.4, `hsla(${h}, 100%, ${l}%, 0.28)`);
    grad.addColorStop(1, `hsla(${h}, 100%, ${l}%, 0)`);
    g.fillStyle = grad;
    g.fillRect(0, 0, n, n);
    return c;
  }

  // Corazoncito para la explosión al tocar la pantalla
  function crearCorazonito(h) {
    const n = 64;
    const c = document.createElement("canvas");
    c.width = c.height = n;
    const g = c.getContext("2d");
    g.translate(n / 2, n / 2 - 3);
    g.shadowColor = `hsla(${h}, 100%, 60%, 0.9)`;
    g.shadowBlur = 10;
    g.fillStyle = `hsl(${h}, 100%, 66%)`;
    g.beginPath();
    for (let i = 0; i <= 64; i++) {
      const t = (i / 64) * Math.PI * 2;
      const x = 16 * Math.pow(Math.sin(t), 3);
      const y = -(13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t));
      if (i === 0) g.moveTo(x * 1.15, y * 1.15);
      else g.lineTo(x * 1.15, y * 1.15);
    }
    g.closePath();
    g.fill();
    return c;
  }

  const BRILLOS = [
    crearBrillo(TONO - 12, 60),
    crearBrillo(TONO, 62),
    crearBrillo(TONO + 12, 68),
    crearBrillo(TONO + 35, 70),   // toque morado
    crearBrillo(TONO, 95)         // casi blanco
  ];
  const CORAZONITO = crearCorazonito(TONO);

  /* ---------- 4. Corazón hecho de partículas ---------- */
  // Silueta clásica del corazón: x = 16·sen³t ; y = 13·cos t − 5·cos 2t − 2·cos 3t − cos 4t
  function contorno(t) {
    return [
      16 * Math.pow(Math.sin(t), 3),
      13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t)
    ];
  }

  // Tabla para repartir los puntos de forma pareja a lo largo de la silueta
  const PASOS = 720, largo = [0];
  let previo = contorno(0);
  for (let i = 1; i <= PASOS; i++) {
    const p = contorno((i / PASOS) * Math.PI * 2);
    largo.push(largo[i - 1] + Math.hypot(p[0] - previo[0], p[1] - previo[1]));
    previo = p;
  }
  function anguloParejo() {
    const meta = Math.random() * largo[PASOS];
    let lo = 0, hi = PASOS;
    while (hi - lo > 1) {
      const m = (lo + hi) >> 1;
      if (largo[m] < meta) lo = m; else hi = m;
    }
    return (hi / PASOS) * Math.PI * 2;
  }

  const particulas = [];
  function crearParticulas() {
    const total = GRANDE ? 2200 : 1600;
    const UNIDAD = 0.15 / 16;  // el corazón mide 0.30 de ancho (la nube mide 2)
    const ALTO = 1.25;         // un poco más alto que ancho
    const CENTRO = -3;         // punto interior desde donde se "infla"
    const MITAD = -2.6;        // mitad de la altura del dibujo
    const GROSOR = 0.06;       // qué tan grueso es el corazón
    for (let i = 0; i < total; i++) {
      const [bx, by] = contorno(anguloParejo());
      const tipo = Math.random();
      let s, z;
      if (tipo < 0.6) {                    // 60 %: contorno brillante
        s = 0.985 + Math.random() * 0.03;
        z = (Math.random() - 0.5) * 0.015;
      } else if (tipo < 0.9) {             // 30 %: superficie
        s = Math.sqrt(Math.random());
        z = (Math.random() < 0.5 ? -1 : 1) * GROSOR * Math.sqrt(Math.max(0, 1 - s * s));
      } else {                             // 10 %: relleno
        s = Math.sqrt(Math.random()) * 0.9;
        z = (Math.random() * 2 - 1) * GROSOR * Math.sqrt(Math.max(0, 1 - s * s));
      }
      const py = CENTRO + (by - CENTRO) * s;
      // Punto de partida disperso (para que el corazón "se arme")
      const a = Math.random() * Math.PI * 2;
      const b = Math.acos(Math.random() * 2 - 1);
      const R = 0.6 + Math.random() * 0.8;
      particulas.push({
        x: bx * s * UNIDAD,
        y: -(py - MITAD) * UNIDAD * ALTO - 0.04,   // en pantalla, y crece hacia abajo
        z,
        x0: R * Math.sin(b) * Math.cos(a), y0: R * Math.cos(b), z0: R * Math.sin(b) * Math.sin(a),
        retraso: Math.random() * 0.7,
        tam: 1.4 + Math.random() * 2.6,
        alfa: 0.45 + Math.random() * 0.5,
        fase: Math.random() * Math.PI * 2,
        vel: 1 + Math.random() * 2.5,
        img: BRILLOS[Math.random() < 0.12 ? 4 : Math.floor(Math.random() * 3)]
      });
    }
  }

  /* ---------- 5. Galaxia: disco, anillo de neón y brazos ---------- */
  const polvo = [];
  function crearGalaxia() {
    const total = GRANDE ? 1500 : 1000;
    for (let i = 0; i < total; i++) {
      const tipo = Math.random();
      let r, ang, h, tam, alfa;
      if (tipo < 0.4) {                        // anillo brillante
        r = 0.4 + (Math.random() - 0.5) * 0.035;
        ang = Math.random() * Math.PI * 2;
        h = (Math.random() - 0.5) * 0.01;
        tam = 1 + Math.random() * 1.6;
        alfa = 0.5 + Math.random() * 0.5;
      } else if (tipo < 0.85) {                // dos brazos en espiral
        const u = Math.random();
        r = 0.1 + u * 0.8;
        ang = (Math.random() < 0.5 ? 0 : Math.PI) + u * 4.2 + (Math.random() - 0.5) * 0.6;
        h = (Math.random() - 0.5) * 0.03;
        tam = 0.8 + Math.random() * 1.6;
        alfa = 0.3 + Math.random() * 0.5;
      } else {                                 // polvo suelto
        r = 0.1 + Math.random() * 0.95;
        ang = Math.random() * Math.PI * 2;
        h = (Math.random() - 0.5) * 0.1;
        tam = 0.6 + Math.random() * 1.2;
        alfa = 0.15 + Math.random() * 0.3;
      }
      polvo.push({
        r, ang, h, tam, alfa,
        w: 0.16 / Math.sqrt(r),                // los de adentro giran más rápido
        fase: Math.random() * Math.PI * 2,
        img: BRILLOS[Math.random() < 0.2 ? 4 : Math.floor(Math.random() * 4)]
      });
    }
  }

  /* ---------- 6. Estrellas de fondo ---------- */
  let estrellas = [];
  function crearEstrellas() {
    const total = Math.min(360, Math.round((W * H) / 3000));
    estrellas = Array.from({ length: total }, () => ({
      x: Math.random() * W,
      y: Math.random() * H,
      r: 0.3 + Math.random() * 1.1,
      fase: Math.random() * Math.PI * 2,
      vel: 0.5 + Math.random() * 2
    }));
  }

  function ajustarTamano() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    W = window.innerWidth;
    H = window.innerHeight;
    canvas.width = Math.round(W * dpr);
    canvas.height = Math.round(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    base = Math.min(W * 0.5, H * 0.37);        // radio de la nube de frases
    cx = W / 2;
    cy = H * 0.53;
    fondo = ctx.createRadialGradient(cx, cy, 0, cx, cy, Math.max(W, H) * 0.75);
    fondo.addColorStop(0, `hsl(${TONO}, 70%, 8%)`);
    fondo.addColorStop(0.5, `hsl(${TONO + 10}, 70%, 4%)`);
    fondo.addColorStop(1, "#05000a");
    crearEstrellas();
    if (flotantesListos) medirTitulo();
  }

  // Latido doble (pum-pum)
  function latido(t) {
    const p = (t % 1.15) / 1.15;
    const g = (c, w) => Math.exp(-((p - c) * (p - c)) / (w * w));
    return g(0.1, 0.05) + 0.6 * g(0.3, 0.06);
  }
  const suavizar = (k) => 1 - Math.pow(1 - k, 3);

  /* ---------- 7. Estado de la animación ---------- */
  const DCAM = 3;                // distancia de la cámara
  const INCLINACION = 0.45;      // la galaxia se ve un poco desde arriba
  let iniciado = false, tInicio = 0, t = 0, ultimo = 0, proximaFugaz = 4;
  let giroUsuario = 0, inclinacion = 0, inercia = 0, zoomUsuario = 1;
  let S = 200;                   // escala actual (tamaño de la nube × zoom)

  /* ---------- 8. Corazoncitos al tocar la pantalla ---------- */
  const corazones = [];
  function explosion(x, y) {
    for (let i = 0; i < 16; i++) {
      if (corazones.length > 140) break;
      const a = Math.random() * Math.PI * 2;
      const v = 60 + Math.random() * 170;
      corazones.push({
        x, y,
        vx: Math.cos(a) * v,
        vy: Math.sin(a) * v - 40,
        tam: 9 + Math.random() * 14,
        vida: 1.3 + Math.random() * 0.9,
        edad: 0,
        ang: (Math.random() - 0.5) * 0.6,
        fase: Math.random() * Math.PI * 2
      });
    }
  }

  function dibujarCorazones(dt) {
    for (let i = corazones.length - 1; i >= 0; i--) {
      const c = corazones[i];
      c.edad += dt;
      if (c.edad >= c.vida) { corazones.splice(i, 1); continue; }
      const roce = Math.pow(0.95, dt * 60);
      c.vx *= roce;
      c.vy = c.vy * roce - 30 * dt;              // suben suavemente
      c.x += c.vx * dt;
      c.y += c.vy * dt;
      const q = c.edad / c.vida;
      ctx.save();
      ctx.globalAlpha = Math.min(1, c.edad / 0.15) * (q > 0.7 ? (1 - q) / 0.3 : 1);
      ctx.translate(c.x, c.y);
      ctx.rotate(c.ang + Math.sin(c.edad * 2 + c.fase) * 0.2);
      ctx.drawImage(CORAZONITO, -c.tam, -c.tam, c.tam * 2, c.tam * 2);
      ctx.restore();
    }
  }

  /* ---------- 9. Frases y fotos flotando en 3D ---------- */
  const flotantes = [];
  let flotantesListos = false;

  // Frase con brillo (se dibuja una vez y luego solo se mueve)
  function spriteTexto(texto) {
    const tam = 44, pad = 24;
    const fuente = `600 ${tam}px "Playfair Display", Georgia, serif`;
    const c = document.createElement("canvas");
    const g = c.getContext("2d");
    g.font = fuente;
    c.width = Math.ceil(g.measureText(texto).width) + pad * 2;
    c.height = Math.ceil(tam * 1.4) + pad * 2;
    g.font = fuente;                       // se vuelve a poner al cambiar el tamaño
    g.textAlign = "center";
    g.textBaseline = "middle";
    g.fillStyle = `hsl(${TONO}, 100%, 95%)`;
    g.shadowColor = `hsla(${TONO}, 100%, 62%, 0.95)`;
    g.shadowBlur = 16;
    g.fillText(texto, c.width / 2, c.height / 2);
    g.shadowBlur = 5;
    g.fillText(texto, c.width / 2, c.height / 2);
    return c;
  }

  function rectanguloRedondo(g, x, y, w, h, r) {
    g.beginPath();
    g.moveTo(x + r, y);
    g.arcTo(x + w, y, x + w, y + h, r);
    g.arcTo(x + w, y + h, x, y + h, r);
    g.arcTo(x, y + h, x, y, r);
    g.arcTo(x, y, x + w, y, r);
    g.closePath();
  }

  // Foto con esquinas redondeadas y un brillo suave (mantiene su forma)
  function spriteFoto(img) {
    const maximo = 240, pad = 16;
    const k = maximo / Math.max(img.naturalWidth, img.naturalHeight);
    const w = Math.max(1, Math.round(img.naturalWidth * k));
    const h = Math.max(1, Math.round(img.naturalHeight * k));
    const c = document.createElement("canvas");
    c.width = w + pad * 2;
    c.height = h + pad * 2;
    const g = c.getContext("2d");
    g.shadowColor = `hsla(${TONO}, 100%, 60%, 0.7)`;
    g.shadowBlur = 14;
    g.fillStyle = "#000";
    rectanguloRedondo(g, pad, pad, w, h, 8);
    g.fill();
    g.shadowBlur = 0;
    g.save();
    rectanguloRedondo(g, pad, pad, w, h, 8);
    g.clip();
    g.drawImage(img, pad, pad, w, h);
    g.restore();
    return c;
  }

  // Un lugar al azar dentro de una esfera alrededor de la galaxia
  function agregarFlotante(img, tipo) {
    const u = Math.random() * 2 - 1;
    const th = Math.random() * Math.PI * 2;
    const s = Math.sqrt(1 - u * u);
    const r = 0.3 + 0.7 * Math.cbrt(Math.random());
    flotantes.push({
      img, tipo,
      x: r * s * Math.cos(th), y: r * u, z: r * s * Math.sin(th),
      fase: Math.random() * Math.PI * 2,
      px: 0, py: 0, pz: 0, p: 1
    });
  }

  function prepararFlotantes() {
    if (flotantesListos) return;
    flotantesListos = true;
    medirTitulo();
    const lista = (Array.isArray(C.frases) ? C.frases : [])
      .map((f) => String(f).trim())
      .filter(Boolean);
    if (lista.length) {
      const sprites = lista.map(spriteTexto);
      const tope = GRANDE ? 80 : 60;
      const total = Math.min(tope, Math.max(lista.length * 3, 24));
      for (let i = 0; i < total; i++) agregarFlotante(sprites[i % sprites.length], "texto");
    }
    (Array.isArray(C.fotos) ? C.fotos : []).forEach((ruta) => {
      const img = new Image();
      img.onload = () => {
        const sprite = spriteFoto(img);
        for (let i = 0; i < 4; i++) agregarFlotante(sprite, "foto");
      };
      img.src = ruta;
    });
  }

  // Altura donde termina el título (para que las frases no lo tapen)
  let limiteTitulo = 0;
  function medirTitulo() {
    limiteTitulo = $("#titulo").getBoundingClientRect().bottom + 6;
  }

  function moverFlotantes(te, cyw, syw, cpt, spt) {
    for (const f of flotantes) {
      const x1 = f.x * cyw + f.z * syw;
      const z1 = -f.x * syw + f.z * cyw;
      const y2 = f.y * cpt - z1 * spt;
      const z2 = f.y * spt + z1 * cpt;
      f.p = DCAM / (DCAM + z2);
      f.pz = z2;
      f.px = cx + x1 * S * f.p;
      f.py = cy + (y2 + Math.sin(te * 0.6 + f.fase) * 0.01) * S * f.p;
    }
    flotantes.sort((a, b) => b.pz - a.pz);             // primero los de atrás
  }

  function dibujarFlotantes(deAtras, te) {
    const aparicion = limitar((te - 0.3) / 1.2, 0, 1);
    if (!aparicion || !flotantes.length) return;
    for (const f of flotantes) {
      if ((f.pz > 0) !== deAtras) continue;
      const k = f.tipo === "foto"
        ? (0.22 * S * f.p) / Math.max(f.img.width, f.img.height)
        : (0.034 * S * f.p) / 44;
      const w = f.img.width * k, h = f.img.height * k;
      if (f.px + w / 2 < 0 || f.px - w / 2 > W || f.py + h / 2 < 0 || f.py - h / 2 > H) continue;
      const cercania = limitar(1 - (f.pz + 1) / 2, 0, 1);    // 1 adelante · 0 atrás
      let alfa = aparicion * (0.35 + 0.65 * cercania) * (0.88 + 0.12 * Math.sin(te * 1.3 + f.fase));
      // Se desvanecen al acercarse al título
      alfa *= limitar((f.py - h * 0.3 - limiteTitulo) / 40, 0, 1);
      // Más suaves cuando pasan justo delante del corazón
      if (!deAtras) {
        const dx = (f.px - cx) / (S * 0.3), dy = (f.py - cy) / (S * 0.3);
        alfa *= 1 - 0.45 * Math.exp(-(dx * dx + dy * dy));
      }
      if (alfa <= 0.01) continue;
      ctx.globalAlpha = Math.min(1, alfa);
      ctx.drawImage(f.img, f.px - w / 2, f.py - h / 2, w, h);
    }
  }

  /* ---------- 10. Estrellas fugaces ---------- */
  const fugaces = [];
  function dibujarFugaces(dt) {
    proximaFugaz -= dt;
    if (proximaFugaz <= 0 && !reducirMovimiento) {
      proximaFugaz = 6 + Math.random() * 6;
      const izq = Math.random() < 0.5;
      fugaces.push({
        x: izq ? Math.random() * W * 0.5 : W * (0.5 + Math.random() * 0.5),
        y: Math.random() * H * 0.35,
        ang: (izq ? 0.4 : Math.PI - 0.4) + (Math.random() - 0.5) * 0.3,
        vel: 650 + Math.random() * 350,
        edad: 0,
        vida: 0.9
      });
    }
    ctx.lineWidth = 1.6;
    ctx.lineCap = "round";
    for (let i = fugaces.length - 1; i >= 0; i--) {
      const s = fugaces[i];
      s.edad += dt;
      if (s.edad >= s.vida) { fugaces.splice(i, 1); continue; }
      const hx = s.x + Math.cos(s.ang) * s.vel * s.edad;
      const hy = s.y + Math.sin(s.ang) * s.vel * s.edad;
      const tx = hx - Math.cos(s.ang) * 130;
      const ty = hy - Math.sin(s.ang) * 130;
      const a = Math.sin(Math.PI * s.edad / s.vida);
      const g = ctx.createLinearGradient(hx, hy, tx, ty);
      g.addColorStop(0, `rgba(255, 255, 255, ${a})`);
      g.addColorStop(1, "rgba(255, 255, 255, 0)");
      ctx.globalAlpha = 1;
      ctx.strokeStyle = g;
      ctx.beginPath();
      ctx.moveTo(hx, hy);
      ctx.lineTo(tx, ty);
      ctx.stroke();
    }
  }

  /* ---------- 11. Dibujo de cada cuadro ---------- */
  // Al empezar, la cámara está cerca y se va alejando poco a poco
  function zoomInicial(te) {
    if (reducirMovimiento) return 1;
    const q = limitar((te - 0.5) / 6.5, 0, 1);
    const e = q < 0.5 ? 4 * q * q * q : 1 - Math.pow(-2 * q + 2, 3) / 2;
    return 2 - e;
  }

  // Resplandor del disco y anillo de neón
  function dibujarDisco(aparicion, b, pitch) {
    const aplastado = Math.max(0.12, Math.abs(Math.sin(pitch)));
    ctx.save();
    ctx.translate(cx, cy);
    ctx.scale(1, aplastado);
    const g = ctx.createRadialGradient(0, 0, 0, 0, 0, S * 0.95);
    g.addColorStop(0, `hsla(${TONO}, 100%, 55%, ${0.16 * aparicion})`);
    g.addColorStop(0.42, `hsla(${TONO}, 100%, 55%, ${0.26 * aparicion})`);
    g.addColorStop(0.62, `hsla(${TONO}, 100%, 50%, ${0.1 * aparicion})`);
    g.addColorStop(1, `hsla(${TONO}, 100%, 45%, 0)`);
    ctx.globalAlpha = 1;
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(0, 0, S * 0.95, 0, Math.PI * 2);
    ctx.fill();
    // Anillo: halo ancho, brillo medio y línea central
    const capas = [[0.1, 0.09, 60], [0.04, 0.18, 62], [0.012, 0.45, 76]];
    for (const [ancho, alfa, luz] of capas) {
      ctx.lineWidth = ancho * S;
      ctx.strokeStyle = `hsla(${TONO}, 100%, ${luz}%, ${alfa * aparicion * (0.9 + 0.2 * b)})`;
      ctx.beginPath();
      ctx.arc(0, 0, S * 0.4, 0, Math.PI * 2);
      ctx.stroke();
    }
    ctx.restore();
  }

  function dibujarEscena(dt) {
    const te = t - tInicio;                       // segundos desde el clic
    const b = latido(te);
    const pulso = 1 + 0.07 * b;
    S = base * zoomInicial(te) * zoomUsuario;
    const tamPunto = S / 200;

    // Giro con el dedo o el mouse, con inercia
    if (punteros.size === 0) {
      giroUsuario += inercia * dt * 60;
      inercia *= Math.pow(0.93, dt * 60);
      inclinacion *= Math.pow(0.98, dt * 60);
    }

    // Cámara para la galaxia y la nube (gira despacio)
    const yaw = te * (reducirMovimiento ? 0.03 : 0.08) + giroUsuario;
    const pitch = INCLINACION + inclinacion;
    const cyw = Math.cos(yaw), syw = Math.sin(yaw);
    const cpt = Math.cos(pitch), spt = Math.sin(pitch);

    dibujarFugaces(dt);

    // Frases y fotos que están detrás
    moverFlotantes(te, cyw, syw, cpt, spt);
    dibujarFlotantes(true, te);

    ctx.globalCompositeOperation = "lighter";      // las luces se suman

    // Galaxia
    const aparDisco = limitar(te / 1.5, 0, 1);
    dibujarDisco(aparDisco, b, pitch);
    for (const s of polvo) {
      const a = s.ang + te * s.w;
      const x = s.r * Math.cos(a), z = s.r * Math.sin(a), y = s.h;
      const x1 = x * cyw + z * syw;
      const z1 = -x * syw + z * cyw;
      const y2 = y * cpt - z1 * spt;
      const z2 = y * spt + z1 * cpt;
      const persp = DCAM / (DCAM + z2);
      const px = cx + x1 * S * persp;
      const py = cy + y2 * S * persp;
      ctx.globalAlpha = Math.min(1, s.alfa * aparDisco * (0.75 + 0.25 * Math.sin(te * 2 + s.fase)));
      const d = Math.max(0.8, s.tam * tamPunto * persp);
      ctx.drawImage(s.img, px - d, py - d, d * 2, d * 2);
    }

    // Halo del corazón
    const rh = S * 0.35;
    const halo = ctx.createRadialGradient(cx, cy - S * 0.04, 0, cx, cy - S * 0.04, rh);
    halo.addColorStop(0, `hsla(${TONO}, 100%, 60%, ${(0.22 + 0.12 * b) * aparDisco})`);
    halo.addColorStop(1, `hsla(${TONO}, 100%, 50%, 0)`);
    ctx.globalAlpha = 1;
    ctx.fillStyle = halo;
    ctx.fillRect(cx - rh, cy - S * 0.04 - rh, rh * 2, rh * 2);

    // Corazón (siempre de frente, con un leve balanceo)
    const giro = Math.sin(te * 0.55) * (reducirMovimiento ? 0.2 : 0.45) + giroUsuario;
    const incl = Math.sin(te * 0.6) * 0.1 + inclinacion * 0.5;
    const cg = Math.cos(giro), sg = Math.sin(giro);
    const ci = Math.cos(incl), si = Math.sin(incl);
    for (const p of particulas) {
      const q = limitar((te - p.retraso) / 1.8, 0, 1);
      const e = suavizar(q);
      const resp = 1 + 0.015 * Math.sin(te * p.vel + p.fase);
      const x = (p.x0 + (p.x - p.x0) * e) * resp;
      const y = (p.y0 + (p.y - p.y0) * e) * resp;
      const z = (p.z0 + (p.z - p.z0) * e) * resp;
      const x1 = x * cg + z * sg;                  // giro horizontal
      const z1 = -x * sg + z * cg;
      const y2 = y * ci - z1 * si;                 // inclinación
      const z2 = y * si + z1 * ci;
      if (DCAM + z2 < 0.5) continue;
      const persp = DCAM / (DCAM + z2);
      const px = cx + x1 * S * persp * pulso;
      const py = cy + y2 * S * persp * pulso;
      const titilar = 0.7 + 0.3 * Math.sin(te * p.vel * 1.7 + p.fase);
      ctx.globalAlpha = Math.min(1, p.alfa * titilar * (0.3 + 0.7 * e) * (0.85 + 0.3 * b));
      const d = Math.min(30, Math.max(1.1, p.tam * tamPunto * persp * (1 + 0.15 * b)));
      ctx.drawImage(p.img, px - d, py - d, d * 2, d * 2);
    }

    ctx.globalCompositeOperation = "source-over";
    dibujarFlotantes(false, te);                   // frases y fotos de adelante
    dibujarCorazones(dt);
  }

  function cuadro(ahora) {
    const dt = Math.min(0.05, Math.max(0, (ahora - ultimo) / 1000));
    ultimo = ahora;
    t += dt;

    ctx.globalCompositeOperation = "source-over";
    ctx.globalAlpha = 1;
    ctx.fillStyle = fondo;
    ctx.fillRect(0, 0, W, H);

    ctx.fillStyle = "#fff";
    for (const s of estrellas) {
      ctx.globalAlpha = 0.2 + 0.6 * (0.5 + 0.5 * Math.sin(t * s.vel + s.fase));
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fill();
    }

    if (iniciado) dibujarEscena(dt);
    requestAnimationFrame(cuadro);
  }

  /* ---------- 12. Arrastrar para girar · dos dedos o rueda para zoom · tocar ---------- */
  const punteros = new Map();
  let distanciaPinza = 0, huboPinza = false, recorrido = 0, tiempoToque = 0;

  function distanciaEntrePunteros() {
    const [a, b] = [...punteros.values()];
    return Math.hypot(a.x - b.x, a.y - b.y);
  }

  canvas.addEventListener("pointerdown", (e) => {
    if (!iniciado) return;
    punteros.set(e.pointerId, { x: e.clientX, y: e.clientY });
    try { canvas.setPointerCapture(e.pointerId); } catch (_) { /* sin captura */ }
    if (punteros.size === 1) {
      recorrido = 0;
      huboPinza = false;
      inercia = 0;
      tiempoToque = performance.now();
    } else if (punteros.size === 2) {
      distanciaPinza = distanciaEntrePunteros();
      huboPinza = true;
    }
  });

  canvas.addEventListener("pointermove", (e) => {
    const previo = punteros.get(e.pointerId);
    if (!previo) return;
    const dx = e.clientX - previo.x, dy = e.clientY - previo.y;
    previo.x = e.clientX;
    previo.y = e.clientY;
    if (punteros.size >= 2) {                     // zoom con dos dedos
      const d = distanciaEntrePunteros();
      if (distanciaPinza > 0) zoomUsuario = limitar(zoomUsuario * d / distanciaPinza, 0.6, 2.5);
      distanciaPinza = d;
      return;
    }
    recorrido += Math.abs(dx) + Math.abs(dy);
    giroUsuario += dx * 0.008;
    inercia = dx * 0.008;
    inclinacion = limitar(inclinacion + dy * 0.004, -0.35, 0.6);
  });

  function soltar(e) {
    if (!punteros.has(e.pointerId)) return;
    punteros.delete(e.pointerId);
    if (punteros.size < 2) distanciaPinza = 0;
    if (e.type === "pointerup" && punteros.size === 0 && !huboPinza &&
        recorrido < 10 && performance.now() - tiempoToque < 400) {
      explosion(e.clientX, e.clientY);
    }
  }
  canvas.addEventListener("pointerup", soltar);
  canvas.addEventListener("pointercancel", soltar);

  canvas.addEventListener("wheel", (e) => {          // zoom con la rueda del mouse
    if (!iniciado) return;
    e.preventDefault();
    zoomUsuario = limitar(zoomUsuario * Math.exp(-e.deltaY * 0.0012), 0.6, 2.5);
  }, { passive: false });

  /* ---------- 13. Inicio y música ---------- */
  const inicio = $("#inicio");
  const btnMusica = $("#btnMusica");
  let audio = null;
  if (C.musica) {
    audio = new Audio(C.musica);
    audio.loop = true;
    audio.preload = "none";
  }

  function empezar() {
    if (iniciado) return;
    iniciado = true;
    tInicio = t;
    inicio.classList.add("oculto");
    document.body.classList.add("iniciado");
    // Espera la letra bonita antes de dibujar las frases
    const fuente = document.fonts && document.fonts.load
      ? document.fonts.load('600 44px "Playfair Display"').catch(() => {})
      : Promise.resolve();
    fuente.then(prepararFlotantes);
    if (audio) {
      audio.play()
        .then(() => btnMusica.classList.add("visible"))
        .catch(() => { /* no hay canción o el navegador la bloqueó */ });
    }
  }
  inicio.addEventListener("click", empezar);
  inicio.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") { e.preventDefault(); empezar(); }
  });

  btnMusica.addEventListener("click", () => {
    if (!audio) return;
    if (audio.paused) {
      audio.play().catch(() => {});
      btnMusica.textContent = "🔊";
      btnMusica.setAttribute("aria-label", "Pausar música");
    } else {
      audio.pause();
      btnMusica.textContent = "🔇";
      btnMusica.setAttribute("aria-label", "Reanudar música");
    }
  });

  /* ---------- 14. Carta (con sonido suave al abrir) ---------- */
  const modal = $("#carta");
  const btnCarta = $("#btnCarta");
  const btnCerrar = $("#cerrar");
  let sonido = null;

  function campanita() {
    if (!C.sonidoCarta) return;
    try {
      sonido = sonido || new (window.AudioContext || window.webkitAudioContext)();
      if (sonido.state === "suspended") sonido.resume();
      const ahora = sonido.currentTime;
      [880, 1318.5, 1760].forEach((frecuencia, i) => {   // tres notas cortas
        const osc = sonido.createOscillator();
        const volumen = sonido.createGain();
        const inicioNota = ahora + i * 0.09;
        osc.type = "sine";
        osc.frequency.value = frecuencia;
        volumen.gain.setValueAtTime(0, inicioNota);
        volumen.gain.linearRampToValueAtTime(0.12, inicioNota + 0.02);
        volumen.gain.exponentialRampToValueAtTime(0.001, inicioNota + 1.2);
        osc.connect(volumen);
        volumen.connect(sonido.destination);
        osc.start(inicioNota);
        osc.stop(inicioNota + 1.25);
      });
    } catch (_) { /* el navegador no permite sonido */ }
  }

  function abrirCarta() {
    modal.classList.add("abierta");
    modal.setAttribute("aria-hidden", "false");
    btnCerrar.focus();
    campanita();
  }
  function cerrarCarta() {
    modal.classList.remove("abierta");
    modal.setAttribute("aria-hidden", "true");
    btnCarta.focus();
  }
  btnCarta.addEventListener("click", abrirCarta);
  btnCerrar.addEventListener("click", cerrarCarta);
  modal.addEventListener("click", (e) => { if (e.target === modal) cerrarCarta(); });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal.classList.contains("abierta")) cerrarCarta();
  });

  /* ---------- 15. Arranque ---------- */
  ajustarTamano();
  crearParticulas();
  crearGalaxia();
  window.addEventListener("resize", ajustarTamano);
  requestAnimationFrame((ahora) => { ultimo = ahora; cuadro(ahora); });
})();