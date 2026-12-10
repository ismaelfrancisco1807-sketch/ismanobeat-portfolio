
/* =========================================
   ISMANOBEAT — CONFIGURAÇÃO
   ========================================= */

const CONFIG = {
  whatsapp: "5511976755080",
  instagram: "https://instagram.com/ismanobeat",
  youtube: "https://youtube.com/@ismanobeat",
  email: "ismaefreire72@gmail.com"
};

const BEATS = [
  {
    id: 1,
    title: "ARRUME-SE",
    genre: "Hard Type Beat",
    bpm: 156,
    key: "Dó menor",
    cover: "assets/capas/capa-arrume-se.jpg",
    audio: "assets/audio/ismanobeat-assets/audio/arrumese.mp3"
  },
  {
    id: 2,
    title: "CAUÃ",
    genre: "Hoodtrap Type",
    bpm: 138,
    key: "Sol menor",
    cover: "assets/capas/capa-caua.jpg",
    audio: "assets/audio/ismanobeat-assets/audio/beat-caua-e-gu-138-bpm-g-minor.mp3"
  },
  {
    id: 3,
    title: "BOAVENTURA",
    genre: "Trap",
    bpm: 123,
    key: "Ré menor",
    cover: "assets/capas/capa-boaventura.jpg",
    audio: "assets/audio/ismanobeat-assets/audio/boaventura-beat-complto-2.mp3"
  },
  {
    id: 4,
    title: "CREED",
    genre: "Hoodtrap",
    bpm: 99,
    key: "Sol maior",
    cover: "assets/capas/capa-creed.jpg",
    audio: "assets/audio/ismanobeat-assets/audio/creed.mp3"
  },
  {
    id: 5,
    title: "EGO",
    genre: "Hoodtrap r&b",
    bpm: 152,
    key: "Fá menor",
    cover: "assets/capas/capa-ego.jpg",
    audio: "assets/audio/ismanobeat-assets/audio/ego-2.mp3"
  },
  {
    id: 6,
    title: "SOZINHO",
    genre: "Funk",
    bpm: 131,
    key: "Dó sustenido menor",
    cover: "assets/capas/capa-sozinho.jpg",
    audio: "assets/audio/ismanobeat-assets/audio/funk-131-deixando-sozinho.mp3"
  },
  {
    id: 7,
    title: "FUNK",
    genre: "Funk",
    bpm: "",
    key: "",
    cover: "assets/capas/capa-funk.jpg",
    audio: "assets/audio/ismanobeat-assets/audio/g-a-funk.mp3"
  },
  {
    id: 8,
    title: "G.A",
    genre: "Type beat",
    bpm: "",
    key: "",
    cover: "assets/capas/capa-ga.jpg",
    audio: "assets/audio/ismanobeat-assets/audio/funkk-we.mp3"
  },
  {
    id: 9,
    title: "NEMZZZ",
    genre: "Hoodtrap r&b",
    bpm: 144,
    key: "Dó sustenido maior",
    cover: "assets/capas/capa-nemzzz.jpg",
    audio: "assets/audio/ismanobeat-assets/audio/nemzzz.mp3"
  },
  {
    id: 10,
    title: "OKLEY",
    genre: "Type Beat",
    bpm: "",
    key: "",
    cover: "assets/capas/capa-okley.jpg",
    audio: "assets/audio/ismanobeat-assets/audio/okley-2.mp3"
  }
];

/* =========================================
   FUNÇÕES BÁSICAS
   ========================================= */

const $ = (s, el = document) => el.querySelector(s);

const I = {
  play: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>',
  pause: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 5h4v14H7zM13 5h4v14h-4z"/></svg>',
  prev: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 5h2v14H6zM20 5v14L9 12z"/></svg>',
  next: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M16 5h2v14h-2zM4 5v14l11-7z"/></svg>'
};

const audio = new Audio();
audio.preload = "none";

let cur = -1;

const wa = (msg) =>
  `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(msg)}`;

const fmt = (s) =>
  (isFinite(s)
    ? `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`
    : "0:00");

/* =========================================
   LISTA DE BEATS
   ========================================= */

const list = $("#tracks");

list.innerHTML = BEATS.map((b, i) => `
  <li class="track" data-i="${i}">
    <button class="pbtn" type="button" aria-label="Tocar ${b.title}">
      ${I.play}
    </button>

    <div class="cover" style="background-image:url('${b.cover}')"></div>

    <div>
      <div class="track-title">${b.title}</div>
      <div class="track-sub">${b.genre}</div>
    </div>

    <div class="track-meta">
      <span>${b.bpm ? `${b.bpm} BPM` : ""}</span>
      <span>${b.key || ""}</span>
    </div>

    <a
      class="btn btn-line buy"
      target="_blank"
      rel="noopener"
      href="${wa(`Olá! Quero licenciar o beat "${b.title}".`)}"
    >
      Licenciar
    </a>
  </li>
`).join("");

list.addEventListener("click", (e) => {
  const btn = e.target.closest(".pbtn");

  if (btn) {
    toggle(+btn.closest(".track").dataset.i);
  }
});

/* =========================================
   PLAYER
   ========================================= */

const el = {
  bar: $("#player"),
  title: $("#p-title"),
  sub: $("#p-sub"),
  cover: $("#p-cover"),
  toggle: $("#p-toggle"),
  prev: $("#p-prev"),
  next: $("#p-next"),
  range: $("#p-range"),
  cur: $("#p-current"),
  dur: $("#p-duration")
};

el.prev.innerHTML = I.prev;
el.next.innerHTML = I.next;
el.toggle.innerHTML = I.play;

function load(i) {
  cur = i;

  const b = BEATS[i];

  audio.src = b.audio;

  el.bar.hidden = false;
  document.body.classList.add("has-player");

  el.title.textContent = b.title;
  el.sub.textContent = `${b.genre}${b.bpm ? ` · ${b.bpm} BPM` : ""}`;

  el.cover.style.backgroundImage = `url('${b.cover}')`;

  el.range.value = 0;
  el.cur.textContent = "0:00";
  el.dur.textContent = "0:00";

  sync();
}

async function play() {
  try {
    setupVisualizer();

    if (audioContext && audioContext.state === "suspended") {
      await audioContext.resume();
    }

    await audio.play();
  } catch (error) {
    el.sub.textContent = "Não foi possível reproduzir. Verifique o arquivo de áudio.";
  }
}

function toggle(i) {
  if (i !== cur) {
    load(i);
  }

  if (audio.paused) {
    play();
  } else {
    audio.pause();
  }
}

const step = (d) => {
  if (BEATS.length) {
    load((cur + d + BEATS.length) % BEATS.length);
    play();
  }
};

/* =========================================
   SINCRONIZAÇÃO DO PLAYER
   ========================================= */

function sync() {
  const on = !audio.paused;

  document.body.classList.toggle("is-playing", on);

  el.toggle.innerHTML = on ? I.pause : I.play;

  el.toggle.setAttribute(
    "aria-label",
    on ? "Pausar" : "Tocar"
  );

  document.querySelectorAll(".track").forEach((row, i) => {
    const active = i === cur;
    const playing = active && on;

    row.classList.toggle("active", active);

    const b = $(".pbtn", row);

    b.innerHTML = playing ? I.pause : I.play;

    b.setAttribute(
      "aria-label",
      `${playing ? "Pausar" : "Tocar"} ${BEATS[i].title}`
    );

    if (!active) {
      row.style.removeProperty("--p");
    }
  });
}

["play", "pause", "ended"].forEach((ev) => {
  audio.addEventListener(ev, sync);
});

audio.addEventListener("ended", () => step(1));

audio.addEventListener("loadedmetadata", () => {
  el.dur.textContent = fmt(audio.duration);
});

audio.addEventListener("error", () => {
  if (cur >= 0) {
    el.sub.textContent = "Prévia indisponível. Verifique o arquivo de áudio.";
  }
});

audio.addEventListener("timeupdate", () => {
  const p = audio.duration
    ? audio.currentTime / audio.duration
    : 0;

  el.range.value = p * 1000;
  el.cur.textContent = fmt(audio.currentTime);

  const row = $(`.track[data-i="${cur}"]`);

  if (row) {
    row.style.setProperty("--p", p);
  }
});

/* CONTROLES */

el.range.addEventListener("input", () => {
  if (audio.duration) {
    audio.currentTime =
      (el.range.value / 1000) * audio.duration;
  }
});

el.toggle.addEventListener("click", () => {
  cur < 0 ? toggle(0) : toggle(cur);
});

el.prev.addEventListener("click", () => step(-1));
el.next.addEventListener("click", () => step(1));

document.addEventListener("keydown", (e) => {
  if (
    e.code === "Space" &&
    !e.target.closest("input,textarea,select,button,a") &&
    BEATS.length
  ) {
    e.preventDefault();
    toggle(cur < 0 ? 0 : cur);
  }
});

/* =========================================
   EQUALIZADOR EM TEMPO REAL
   ========================================= */

const canvas = $("#audio-visualizer");
const ctx = canvas.getContext("2d");

let audioContext = null;
let analyser = null;
let source = null;
let frequencyData = null;
let animationFrame = null;

function setupVisualizer() {
  if (audioContext || !canvas) return;

  const AudioContextClass =
    window.AudioContext || window.webkitAudioContext;

  if (!AudioContextClass) return;

  try {
    audioContext = new AudioContextClass();

    analyser = audioContext.createAnalyser();
    analyser.fftSize = 256;
    analyser.smoothingTimeConstant = 0.82;

    frequencyData = new Uint8Array(analyser.frequencyBinCount);

    source = audioContext.createMediaElementSource(audio);

    source.connect(analyser);
    analyser.connect(audioContext.destination);

  } catch (error) {
    console.warn("Não foi possível iniciar o equalizador:", error);
  }
}

function resizeVisualizer() {
  if (!canvas || !ctx) return;

  const rect = canvas.getBoundingClientRect();
  const dpr = Math.min(window.devicePixelRatio || 1, 2);

  canvas.width = Math.max(1, Math.floor(rect.width * dpr));
  canvas.height = Math.max(1, Math.floor(rect.height * dpr));

  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
}

function drawVisualizer() {
  if (!canvas || !ctx) return;

  const width = canvas.clientWidth;
  const height = canvas.clientHeight;

  if (!width || !height) return;

  ctx.clearRect(0, 0, width, height);

  if (analyser && !audio.paused) {
    analyser.getByteFrequencyData(frequencyData);
  }

  const barCount = Math.max(24, Math.floor(width / 7));
  const gap = 3;
  const barWidth = Math.max(1, (width - gap * (barCount - 1)) / barCount);

  for (let i = 0; i < barCount; i++) {
    let value = 0;

    if (analyser && !audio.paused) {
      const index = Math.floor(
        (i / barCount) * frequencyData.length
      );

      value = frequencyData[index] / 255;
    }

    const barHeight = Math.max(
      3,
      value * height * 0.92
    );

    const x = i * (barWidth + gap);
    const y = (height - barHeight) / 2;

    const gradient = ctx.createLinearGradient(
      0,
      y,
      0,
      y + barHeight
    );

    gradient.addColorStop(0, "#e34a50");
    gradient.addColorStop(0.55, "#c12b32");
    gradient.addColorStop(1, "#651216");

    ctx.fillStyle = gradient;

    ctx.fillRect(
      x,
      y,
      barWidth,
      barHeight
    );
  }

  if (!audio.paused) {
    animationFrame = requestAnimationFrame(drawVisualizer);
  }
}

function startVisualizer() {
  if (!canvas) return;

  cancelAnimationFrame(animationFrame);
  resizeVisualizer();
  drawVisualizer();
}

function stopVisualizer() {
  cancelAnimationFrame(animationFrame);

  if (canvas && ctx) {
    resizeVisualizer();
    drawVisualizer();
  }
}

audio.addEventListener("play", startVisualizer);
audio.addEventListener("pause", stopVisualizer);
audio.addEventListener("ended", stopVisualizer);

window.addEventListener("resize", () => {
  resizeVisualizer();

  if (audio.paused) {
    drawVisualizer();
  }
});

/* =========================================
   CONTATO
   ========================================= */

document.querySelectorAll("[data-contact]").forEach((a) => {
  const k = a.dataset.contact;

  a.href =
    k === "whatsapp"
      ? wa("Olá! Vim pelo site do ismanobeat.")
      : k === "email"
        ? `mailto:${CONFIG.email}`
        : CONFIG[k];
});

$("#form").addEventListener("submit", (e) => {
  e.preventDefault();

  const f = e.target;
  const msg = $("#form-msg");

  if (!f.nome.value.trim() || !f.msg.value.trim()) {
    msg.textContent = "Preencha seu nome e a mensagem.";
    return;
  }

  msg.textContent = "";

  window.open(
    wa(
      `Olá! Sou ${f.nome.value.trim()}. Serviço: ${f.servico.value}.\n${f.msg.value.trim()}`
    ),
    "_blank",
    "noopener"
  );
});

/* =========================================
   CABEÇALHO E ANIMAÇÕES DAS SEÇÕES
   ========================================= */

const header = $("#header");

const onScroll = () => {
  header.classList.toggle("solid", scrollY > 40);
};

onScroll();

addEventListener("scroll", onScroll, { passive: true });

const io = new IntersectionObserver(
  (es) => {
    es.forEach((x) => {
      if (x.isIntersecting) {
        x.target.classList.add("in");
        io.unobserve(x.target);
      }
    });
  },
  { threshold: 0.12 }
);

document.querySelectorAll(".reveal").forEach((n) => {
  io.observe(n);
});

$("#year").textContent = new Date().getFullYear();

/* =========================================
   MOVIMENTO DO DISCO COM O MOUSE
   ========================================= */

const hero = document.querySelector(".hero");
const disc = document.querySelector(".disc");

if (
  hero &&
  disc &&
  window.matchMedia("(hover: hover) and (pointer: fine)").matches &&
  !window.matchMedia("(prefers-reduced-motion: reduce)").matches
) {
  hero.addEventListener("pointermove", (e) => {
    const rect = hero.getBoundingClientRect();

    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;

    disc.style.setProperty("--disc-x", `${x * -24}px`);
    disc.style.setProperty("--disc-y", `${y * -24}px`);
  });

  hero.addEventListener("pointerleave", () => {
    disc.style.setProperty("--disc-x", "0px");
    disc.style.setProperty("--disc-y", "0px");
  });
}
