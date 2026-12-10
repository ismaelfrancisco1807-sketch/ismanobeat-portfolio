
/* =========================================
   ISMANOBEAT — CONFIGURAÇÕES
========================================= */

const CONFIG = {
  whatsapp: "5511976755080",
  instagram: "https://instagram.com/ismanobeat",
  youtube: "https://youtube.com/@ismanobeat",
  email: "ismaefreire72@gmail.com"
};

/* =========================================
   BEATS
========================================= */

const BEATS = [
  {
    id: 1,
    title: "ARRUME-SE",
    genre: "Trap",
    bpm: 156,
    key: "Dó menor",
    cover: "assets/capa-beat-01.jpg",
    audio: "assets/audio/ismanobeat-assets/audio/arrumese.mp3"
  },
  {
    id: 2,
    title: "CAUÃ",
    genre: "Trap",
    bpm: 138,
    key: "Sol menor",
    cover: "assets/capa-beat-02.jpg",
    audio: "assets/audio/ismanobeat-assets/audio/beat-caua-e-gu-138-bpm-g-minor.mp3"
  },
  {
    id: 3,
    title: "BOAVENTURA",
    genre: "Trap",
    bpm: 123,
    key: "Ré menor",
    cover: "assets/capa-beat-03.jpg",
    audio: "assets/audio/ismanobeat-assets/audio/boaventura-beat-complto-2.mp3"
  },
  {
    id: 4,
    title: "CREED",
    genre: "Trap",
    bpm: 99,
    key: "Sol maior",
    cover: "assets/capa-beat-04.jpg",
    audio: "assets/audio/ismanobeat-assets/audio/creed.mp3"
  },
  {
    id: 5,
    title: "EGO",
    genre: "Trap",
    bpm: 152,
    key: "Fá menor",
    cover: "assets/capa-beat-05.jpg",
    audio: "assets/audio/ismanobeat-assets/audio/ego-2.mp3"
  },
  {
    id: 6,
    title: "SOZINHO",
    genre: "Trap",
    bpm: 131,
    key: "Dó sustenido menor",
    cover: "assets/capa-beat-06.jpg",
    audio: "assets/audio/ismanobeat-assets/audio/funk-131-deixando-sozinho.mp3"
  },
  {
    id: 7,
    title: "FUNK",
    genre: "Trap",
    bpm: "",
    key: "",
    cover: "assets/capa-beat-07.jpg",
    audio: "assets/audio/ismanobeat-assets/audio/g-a-funk.mp3"
  },
  {
    id: 8,
    title: "G.A",
    genre: "Trap",
    bpm: "",
    key: "",
    cover: "assets/capa-beat-08.jpg",
    audio: "assets/audio/ismanobeat-assets/audio/funkk-we.mp3"
  },
  {
    id: 9,
    title: "NEMZZZ",
    genre: "Trap",
    bpm: 144,
    key: "Dó sustenido maior",
    cover: "assets/capa-beat-09.jpg",
    audio: "assets/audio/ismanobeat-assets/audio/nemzzz.mp3"
  },
  {
    id: 10,
    title: "OKLEY",
    genre: "Trap",
    bpm: "",
    key: "",
    cover: "assets/capa-beat-10.jpg",
    audio: "assets/audio/ismanobeat-assets/audio/okley-2.mp3"
  }
];

/* =========================================
   ELEMENTOS
========================================= */

const $ = (selector) => document.querySelector(selector);

const trackList = $("#track-list");
const player = $("#player");
const playerTitle = $("#player-title");
const playerGenre = $("#player-genre");
const playerCover = $("#player-cover");
const playButton = $("#play-button");
const previousButton = $("#previous-button");
const nextButton = $("#next-button");
const playerRange = $("#player-range");
const currentTime = $("#current-time");
const durationDisplay = $("#duration");

const audio = new Audio();
audio.preload = "metadata";

let currentIndex = -1;
let animationFrame = null;

let audioContext = null;
let analyser = null;
let audioSource = null;
let frequencyData = null;

/* =========================================
   CONTATOS
========================================= */

$("#contact-whatsapp").href =
  `https://wa.me/${CONFIG.whatsapp}`;

$("#contact-instagram").href = CONFIG.instagram;

$("#contact-email").href =
  `mailto:${CONFIG.email}`;

$("#year").textContent = new Date().getFullYear();

/* =========================================
   LISTA DE BEATS
========================================= */

function createTrackList() {
  trackList.innerHTML = BEATS.map((beat, index) => {
    const bpmText = beat.bpm ? `${beat.bpm} BPM` : "";
    const keyText = beat.key || "";

    return `
      <article class="track" data-index="${index}">

        <span class="track-number">
          ${String(index + 1).padStart(2, "0")}
        </span>

        <img
          class="track-cover"
          src="${beat.cover}"
          alt="Capa do beat ${beat.title}"
          onerror="this.style.visibility='hidden'"
        >

        <div class="track-main">
          <div class="track-title">${beat.title}</div>

          <div class="track-meta">
            <span>${beat.genre}</span>
            ${bpmText ? `<span>${bpmText}</span>` : ""}
            ${keyText ? `<span>${keyText}</span>` : ""}
          </div>
        </div>

        <canvas
          class="track-wave"
          data-wave="${index}"
          aria-label="Visualização do áudio ${beat.title}"
        ></canvas>

        <div class="track-actions">
          <button
            class="track-play"
            data-play="${index}"
            aria-label="Reproduzir ${beat.title}"
          >▶</button>

          <a
            class="track-license"
            href="https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(`Olá! Tenho interesse no beat ${beat.title}.`)}"
            target="_blank"
            rel="noopener"
          >LICENCIAR ↗</a>
        </div>

      </article>
    `;
  }).join("");

  $("#beat-count").textContent = `${BEATS.length} FAIXAS`;

  document.querySelectorAll("[data-play]").forEach(button => {
    button.addEventListener("click", () => {
      const index = Number(button.dataset.play);

      if (currentIndex === index && !audio.paused) {
        audio.pause();
      } else {
        playTrack(index);
      }
    });
  });

  drawAllWaves();
}

/* =========================================
   VISUALIZAÇÃO DAS ONDAS
========================================= */

function getWaveCanvas(index) {
  return document.querySelector(`[data-wave="${index}"]`);
}

function drawWave(index) {
  const canvas = getWaveCanvas(index);

  if (!canvas) return;

  const rect = canvas.getBoundingClientRect();
  if (!rect.width || !rect.height) return;

  const dpr = Math.min(window.devicePixelRatio || 1, 2);

  canvas.width = Math.floor(rect.width * dpr);
  canvas.height = Math.floor(rect.height * dpr);

  const ctx = canvas.getContext("2d");
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

  const width = rect.width;
  const height = rect.height;

  ctx.clearRect(0, 0, width, height);

  const barCount = Math.max(25, Math.floor(width / 4));
  const gap = 2;
  const barWidth = Math.max(1, (width - barCount * gap) / barCount);

  const isCurrent = currentIndex === index;
  const isPlaying = isCurrent && !audio.paused;

  const progress = isCurrent && audio.duration
    ? audio.currentTime / audio.duration
    : 0;

  for (let i = 0; i < barCount; i++) {
    const seed = Math.sin(i * 12.9898 + index * 78.233) * 43758.5453;
    const random = seed - Math.floor(seed);

    let amplitude = 0.18 + random * 0.72;

    if (isPlaying && analyser && frequencyData) {
      const frequencyIndex = Math.floor(
        (i / barCount) * frequencyData.length
      );

      const liveValue = frequencyData[frequencyIndex] / 255;

      amplitude = Math.max(
        0.12,
        Math.min(1, liveValue * 1.5 + random * 0.12)
      );
    }

    const barHeight = Math.max(3, amplitude * (height - 5));
    const x = i * (barWidth + gap);
    const y = (height - barHeight) / 2;

    const played = i / barCount <= progress;

    ctx.fillStyle = played || (!isCurrent && false)
      ? "#f04b52"
      : "#493333";

    if (isCurrent && isPlaying && played) {
      ctx.fillStyle = "#ff646a";
    }

    ctx.beginPath();
    ctx.roundRect(x, y, barWidth, barHeight, 2);
    ctx.fill();
  }

  // Linha vertical que indica a posição da música.
  if (isCurrent) {
    const position = progress * width;

    ctx.fillStyle = "#ffffff";
    ctx.fillRect(position, 0, 1.5, height);
  }
}

function drawAllWaves() {
  BEATS.forEach((_, index) => drawWave(index));
}

function animateWaves() {
  if (analyser && frequencyData && !audio.paused) {
    analyser.getByteFrequencyData(frequencyData);
  }

  if (currentIndex >= 0) {
    drawWave(currentIndex);
  }

  if (!audio.paused) {
    animationFrame = requestAnimationFrame(animateWaves);
  }
}

function startWaveAnimation() {
  cancelAnimationFrame(animationFrame);
  animateWaves();
}

function stopWaveAnimation() {
  cancelAnimationFrame(animationFrame);
  drawAllWaves();
}

/* =========================================
   ANALISADOR DE ÁUDIO
========================================= */

function setupAudioAnalyzer() {
  if (audioContext) return;

  const AudioContextClass =
    window.AudioContext || window.webkitAudioContext;

  if (!AudioContextClass) return;

  try {
    audioContext = new AudioContextClass();

    analyser = audioContext.createAnalyser();
    analyser.fftSize = 256;
    analyser.smoothingTimeConstant = 0.82;

    frequencyData = new Uint8Array(analyser.frequencyBinCount);

    audioSource = audioContext.createMediaElementSource(audio);

    audioSource.connect(analyser);
    analyser.connect(audioContext.destination);

  } catch (error) {
    console.warn("Não foi possível iniciar o analisador de áudio:", error);
  }
}

/* =========================================
   REPRODUÇÃO
========================================= */

async function playTrack(index) {
  const beat = BEATS[index];

  if (!beat) return;

  if (currentIndex === index) {
    if (audio.paused) {
      await resumeAndPlay();
    } else {
      audio.pause();
    }
    return;
  }

  currentIndex = index;

  audio.pause();
  audio.src = beat.audio;
  audio.load();

  player.hidden = false;

  playerTitle.textContent = beat.title;
  playerGenre.textContent = `${beat.genre}${beat.bpm ? " • " + beat.bpm + " BPM" : ""}`;
  playerCover.textContent = "IB";

  const image = new Image();
  image.onload = () => {
    playerCover.style.backgroundImage = `url("${beat.cover}")`;
    playerCover.style.backgroundSize = "cover";
    playerCover.textContent = "";
  };
  image.onerror = () => {
    playerCover.style.backgroundImage = "none";
    playerCover.textContent = "IB";
  };
  image.src = beat.cover;

  updateTrackButtons();
  drawAllWaves();

  await resumeAndPlay();
}

async function resumeAndPlay() {
  setupAudioAnalyzer();

  if (audioContext && audioContext.state === "suspended") {
    await audioContext.resume();
  }

  try {
    await audio.play();
  } catch (error) {
    console.error("Erro ao reproduzir o áudio:", error);
    alert("Não foi possível reproduzir essa faixa. Verifique o arquivo de áudio.");
  }
}

function updateTrackButtons() {
  document.querySelectorAll(".track").forEach((track, index) => {
    const button = track.querySelector(".track-play");

    const isCurrent = index === currentIndex;
    const isPlaying = isCurrent && !audio.paused;

    track.classList.toggle("playing", isCurrent);
    button.textContent = isPlaying ? "Ⅱ" : "▶";
    button.setAttribute(
      "aria-label",
      isPlaying ? "Pausar faixa" : "Reproduzir faixa"
    );
  });

  playButton.textContent = audio.paused ? "▶" : "Ⅱ";
}

/* =========================================
   CONTROLES DO PLAYER
========================================= */

playButton.addEventListener("click", async () => {
  if (currentIndex < 0) {
    await playTrack(0);
    return;
  }

  if (audio.paused) {
    await resumeAndPlay();
  } else {
    audio.pause();
  }
});

previousButton.addEventListener("click", () => {
  if (currentIndex < 0) return;

  const previous = (currentIndex - 1 + BEATS.length) % BEATS.length;
  playTrack(previous);
});

nextButton.addEventListener("click", () => {
  if (currentIndex < 0) return;

  const next = (currentIndex + 1) % BEATS.length;
  playTrack(next);
});

/* =========================================
   EVENTOS DO ÁUDIO
========================================= */

audio.addEventListener("play", () => {
  updateTrackButtons();
  startWaveAnimation();
});

audio.addEventListener("pause", () => {
  updateTrackButtons();
  stopWaveAnimation();
});

audio.addEventListener("ended", () => {
  const next = (currentIndex + 1) % BEATS.length;
  playTrack(next);
});

audio.addEventListener("loadedmetadata", () => {
  durationDisplay.textContent = formatTime(audio.duration);
});

audio.addEventListener("timeupdate", () => {
  if (!audio.duration) return;

  const progress = audio.currentTime / audio.duration;

  playerRange.value = progress * 1000;
  currentTime.textContent = formatTime(audio.currentTime);

  if (audio.paused && currentIndex >= 0) {
    drawWave(currentIndex);
  }
});

playerRange.addEventListener("input", () => {
  if (!audio.duration) return;

  audio.currentTime =
    (Number(playerRange.value) / 1000) * audio.duration;
});

/* =========================================
   TEMPO
========================================= */

function formatTime(seconds) {
  if (!Number.isFinite(seconds)) return "0:00";

  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = Math.floor(seconds % 60);

  return `${minutes}:${String(remainingSeconds).padStart(2, "0")}`;
}

/* =========================================
   REDIMENSIONAMENTO
========================================= */

window.addEventListener("resize", () => {
  drawAllWaves();
});

/* =========================================
   INICIALIZAÇÃO
========================================= */

createTrackList();
