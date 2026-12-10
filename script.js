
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

const $ = (selector, element = document) =>
  element.querySelector(selector);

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

const fmt = (seconds) =>
  Number.isFinite(seconds)
    ? `${Math.floor(seconds / 60)}:${String(
        Math.floor(seconds % 60)
      ).padStart(2, "0")}`
    : "0:00";

/* =========================================
   LISTA DE BEATS
   ========================================= */

const list = $("#tracks");

if (list) {
  list.innerHTML = BEATS.map((beat, index) => `
    <li class="track" data-i="${index}">
      <button
        class="pbtn"
        type="button"
        aria-label="Tocar ${beat.title}"
      >
        ${I.play}
      </button>

      <div
        class="cover"
        style="background-image:url('${beat.cover}')"
        role="img"
        aria-label="Capa de ${beat.title}"
      ></div>

      <div class="track-description">
        <div class="track-title">${beat.title}</div>
        <div class="track-sub">${beat.genre}</div>
      </div>

      <div class="track-meta">
        <span>${beat.bpm ? `${beat.bpm} BPM` : ""}</span>
        <span>${beat.key || ""}</span>
      </div>

      <a
        class="btn btn-line buy"
        target="_blank"
        rel="noopener"
        href="${wa(`Olá! Quero licenciar o beat "${beat.title}".`)}"
      >
        Licenciar
      </a>
    </li>
  `).join("");

  list.addEventListener("click", (event) => {
    const button = event.target.closest(".pbtn");

    if (button) {
      const row = button.closest(".track");
      toggle(Number(row.dataset.i));
    }
  });
}

/* =========================================
   ELEMENTOS DO PLAYER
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

if (
  el.bar &&
  el.title &&
  el.sub &&
  el.cover &&
  el.toggle &&
  el.prev &&
  el.next &&
  el.range &&
  el.cur &&
  el.dur
) {
  el.prev.innerHTML = I.prev;
  el.next.innerHTML = I.next;
  el.toggle.innerHTML = I.play;
}

/* =========================================
   CARREGAR E REPRODUZIR
   ========================================= */

function load(index) {
  if (index < 0 || index >= BEATS.length) return;

  cur = index;

  const beat = BEATS[index];

  audio.pause();
  audio.src = beat.audio;
  audio.load();

  if (el.bar) {
    el.bar.hidden = false;
  }

  document.body.classList.add("has-player");

  if (el.title) {
    el.title.textContent = beat.title;
  }

  if (el.sub) {
    el.sub.textContent =
      `${beat.genre}${beat.bpm ? ` · ${beat.bpm} BPM` : ""}`;
  }

  if (el.cover) {
    el.cover.style.backgroundImage = `url('${beat.cover}')`;
  }

  if (el.range) el.range.value = 0;
  if (el.cur) el.cur.textContent = "0:00";
  if (el.dur) el.dur.textContent = "0:00";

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
    console.error("Erro ao reproduzir o áudio:", error);

    if (el.sub) {
      el.sub.textContent =
        "Não foi possível reproduzir. Verifique o arquivo de áudio.";
    }
  }
}

function toggle(index) {
  if (index !== cur) {
    load(index);
  }

  if (audio.paused) {
    play();
  } else {
    audio.pause();
  }
}

function step(direction) {
  if (!BEATS.length) return;

  const nextIndex =
    cur < 0
      ? 0
      : (cur + direction + BEATS.length) % BEATS.length;

  load(nextIndex);
  play();
}

/* =========================================
   SINCRONIZAÇÃO DO PLAYER
   ========================================= */

function sync() {
  const playing = !audio.paused;

  document.body.classList.toggle("is-playing", playing);

  if (el.toggle) {
    el.toggle.innerHTML = playing ? I.pause : I.play;
    el.toggle.setAttribute(
      "aria-label",
      playing ? "Pausar" : "Tocar"
    );
  }

  document.querySelectorAll(".track").forEach((row, index) => {
    const active = index === cur;
    const isPlaying = active && playing;

    row.classList.toggle("active", active);

    const button = $(".pbtn", row);

    if (button) {
      button.innerHTML = isPlaying ? I.pause : I.play;

      button.setAttribute(
        "aria-label",
        `${isPlaying ? "Pausar" : "Tocar"} ${BEATS[index].title}`
      );
    }

    if (!active) {
      row.style.removeProperty("--p");
    }
  });
}

["play", "pause", "ended"].forEach((eventName) => {
  audio.addEventListener(eventName, sync);
});

audio.addEventListener("ended", () => {
  step(1);
});

audio.addEventListener("loadedmetadata", () => {
  if (el.dur) {
    el.dur.textContent = fmt(audio.duration);
  }
});

audio.addEventListener("error", () => {
  if (cur >= 0 && el.sub) {
    el.sub.textContent =
      "Prévia indisponível. Verifique o arquivo de áudio.";
  }
});

audio.addEventListener("timeupdate", () => {
  const progress = audio.duration
    ? audio.currentTime / audio.duration
    : 0;

  if (el.range) {
    el.range.value = progress * 1000;
  }

  if (el.cur) {
    el.cur.textContent = fmt(audio.currentTime);
  }

  const row = $(`.track[data-i="${cur}"]`);

  if (row) {
    row.style.setProperty("--p", progress);
  }
});

/* =========================================
   CONTROLES DO PLAYER
   ========================================= */

if (el.range) {
  el.range.addEventListener("input", () => {
    if (audio.duration) {
      audio.currentTime =
        (Number(el.range.value) / 1000) * audio.duration;
    }
  });
}

if (el.toggle) {
  el.toggle.addEventListener("click", () => {
    toggle(cur < 0 ? 0 : cur);
  });
}

if (el.prev) {
  el.prev.addEventListener("click", () => step(-1));
}

if (el.next) {
  el.next.addEventListener("click", () => step(1));
}

document.addEventListener("keydown", (event) => {
  const target = event.target;

  if (
    event.code === "Space" &&
    !target.closest("input, textarea, select, button, a") &&
    BEATS.length
  ) {
    event.preventDefault();
    toggle(cur < 0 ? 0 : cur);
  }
});

/* =========================================
   EQUALIZADOR EM TEMPO REAL
   ========================================= */

const canvas = $("#audio-visualizer");
const ctx = canvas ? canvas.getContext("2d") : null;

let audioContext = null;
let analyser = null;
let source = null;
let frequencyData = null;
let animationFrame = null;

function setupVisualizer() {
  if (audioContext || !canvas || !ctx) return;

  const AudioContextClass =
    window.AudioContext || window.webkitAudioContext;

  if (!AudioContextClass) return;

  try {
    audioContext = new AudioContextClass();

    analyser = audioContext.createAnalyser();
    analyser.fftSize = 256;
    analyser.smoothingTimeConstant = 0.82;

    frequencyData = new Uint8Array(
      analyser.frequencyBinCount
    );

    source = audioContext.createMediaElementSource(audio);

    source.connect(analyser);
    analyser.connect(audioContext.destination);

  } catch (error) {
    console.warn(
      "Não foi possível iniciar o equalizador:",
      error
    );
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

  if (analyser && !audio.paused && frequencyData) {
    analyser.getByteFrequencyData(frequencyData);
  }

  const barCount = Math.max(24, Math.floor(width / 7));
  const gap = 3;
  const barWidth = Math.max(
    1,
    (width - gap * (barCount - 1)) / barCount
  );

  for (let index = 0; index < barCount; index++) {
    let value = 0;

    if (analyser && !audio.paused && frequencyData) {
      const dataIndex = Math.floor(
        (index / barCount) * frequencyData.length
      );

      value = frequencyData[dataIndex] / 255;
    }

    const barHeight = Math.max(3, value * height * 0.92);
    const x = index * (barWidth + gap);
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
    ctx.fillRect(x, y, barWidth, barHeight);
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
   CONTATO E WHATSAPP
   ========================================= */

document.querySelectorAll("[data-contact]").forEach((link) => {
  const type = link.dataset.contact;

  link.href =
    type === "whatsapp"
      ? wa("Olá! Vim pelo site do ISMANOBEAT.")
      : type === "email"
        ? `mailto:${CONFIG.email}`
        : CONFIG[type] || "#";
});

const form = $("#form");

if (form) {
  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const name = form.elements.namedItem("nome");
    const service = form.elements.namedItem("servico");
    const message = form.elements.namedItem("msg");
    const feedback = $("#form-msg");

    const nome = name.value.trim();
    const mensagem = message.value.trim();

    if (!nome || !mensagem) {
      if (feedback) {
        feedback.textContent =
          "Preencha seu nome e a mensagem.";
      }
      return;
    }

    if (feedback) {
      feedback.textContent = "Abrindo o WhatsApp...";
    }

    const text =
      `Olá! Sou ${nome}. Serviço: ${service.value}.\n${mensagem}`;

    window.open(
      wa(text),
      "_blank",
      "noopener,noreferrer"
    );
  });
}

/* =========================================
   CABEÇALHO AO ROLAR A PÁGINA
   ========================================= */

const header = $("#header");

function onScroll() {
  if (header) {
    header.classList.toggle("solid", window.scrollY > 40);
  }
}

onScroll();

window.addEventListener("scroll", onScroll, {
  passive: true
});

/* =========================================
   ANIMAÇÕES DAS SEÇÕES
   ========================================= */

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  document.querySelectorAll(".reveal").forEach((element) => {
    observer.observe(element);
  });
} else {
  document.querySelectorAll(".reveal").forEach((element) => {
    element.classList.add("in");
  });
}

/* =========================================
   ANO AUTOMÁTICO NO RODAPÉ
   ========================================= */

const year = $("#year");

if (year) {
  year.textContent = new Date().getFullYear();
}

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
  hero.addEventListener("pointermove", (event) => {
    const rect = hero.getBoundingClientRect();

    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;

    disc.style.setProperty("--disc-x", `${x * -24}px`);
    disc.style.setProperty("--disc-y", `${y * -24}px`);
  });

  hero.addEventListener("pointerleave", () => {
    disc.style.setProperty("--disc-x", "0px");
    disc.style.setProperty("--disc-y", "0px");
  });
}
