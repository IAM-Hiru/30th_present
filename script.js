/* ==========================================================================
   THE BIRTHDAY QUEST — Central Configuration & Interactive Game Engine
   ==========================================================================
   PERSONALISATION GUIDE:
   Edit the CONFIG object below to customise names, dates, photo captions,
   quiz questions, treasure hunt clues, secret code, music, video, and letter.
   ========================================================================== */

const CONFIG = {
  sisterName: "BHANU MAJJI",
  birthdayDate: "December 30, 2026",
  secretCode: "LOVE30",

  // Relative paths for your media files
  photosFolder: "assets/photos/",
  musicFile: "assets/audio/birthday-music.mp3",

  // 18 Photos for Level 1 Gallery, Level 2 Puzzle, and Level 5 Moments
  // Replace photo1.jpeg .. photo18.jpeg inside assets/photos/ with your real pictures!
  photos: [
    "photo1.jpeg",
    "photo2.jpeg",
    "photo3.jpeg",
    "photo4.jpeg",
    "photo5.jpeg",
    "photo6.jpeg",
    "photo7.jpeg",
    "photo8.jpeg",
    "photo9.jpeg",
    "photo10.jpeg",
    "photo11.jpeg",
    "photo12.jpeg",
    "photo13.jpeg",
    "photo14.jpeg",
    "photo15.jpeg",
    "photo16.jpeg",
    "photo17.jpeg",
    "photo18.jpeg"
  ],

  // Captions corresponding to photos[0] .. photos[17]
  photoCaptions: [
    "Where our brightest adventures first began ✨",
    "Sweet smiles and lavender-lit afternoons 💜",
    "Laughter that turns ordinary days into gold 🌸",
    "Under the same moon, dreaming big together 🌙",
    "Chasing butterflies and sunny weekend skies 🦋",
    "Golden hour glow and unforgettable memories ✨",
    "Cozy evening talks that lasted past midnight 💫",
    "Your kindness makes every room warmer 💖",
    "Side by side through every single season 🌟",
    "Little moments that mean the whole world 🌷",
    "Quiet magic in every candid snapshot ✨",
    "Sparkling joy wherever your footsteps go 🎉",
    "Two hearts written in the same constellation ⭐",
    "Soft petals, warm hugs, and endless giggles 💕",
    "Celebrating the light you bring into our lives 🌈",
    "Sisters by heart, best friends for eternity 👑",
    "Shining brighter with every passing year ✨",
    "Cheers to December 30, 2026 and all your dreams! 🎂"
  ],

  puzzleDefaultPhoto: "photo1.jpeg",

  // Level 3: Quiz Questions (edit freely!)
  quizQuestions: [
    {
      question: "What makes our sister time truly unforgettable?",
      options: [
        "Late-night talks & unstoppable laughter",
        "Silent staring contests",
        "Doing chores in silence",
        "Waking up at 4 AM for no reason"
      ],
      correctIndex: 0,
      note: "Nothing beats our endless late-night conversations and inside jokes!"
    },
    {
      question: "If we could teleport anywhere for a birthday weekend, what matches our vibe best?",
      options: [
        "A magical café & scenic stroll full of photos",
        "An empty waiting room",
        "A math textbook convention",
        "A noisy construction zone"
      ],
      correctIndex: 0,
      note: "Good food, pretty views, and a hundred selfies together!"
    },
    {
      question: "Which superpower fits you best as a sister?",
      options: [
        "Turning any gloomy day into sunshine",
        "Invisibility during dishwashing",
        "Talking to traffic lights",
        "Speed-reading grocery receipts"
      ],
      correctIndex: 0,
      note: "Your warmth and smile always brighten everyone around you."
    },
    {
      question: "What is the golden rule of our bond?",
      options: [
        "Always have each other's back, no matter what",
        "Never share snacks",
        "Forget birthdays on purpose",
        "Only text once a leap year"
      ],
      correctIndex: 0,
      note: "Through every high and low, we are always team sisters!"
    },
    {
      question: "What snack or treat instantly lifts our mood?",
      options: [
        "Cake, chocolate & something sweet to celebrate",
        "Plain steamed celery",
        "Unsalted ice cubes",
        "Dry crackers"
      ],
      correctIndex: 0,
      note: "Sweet treats for the sweetest sister!"
    },
    {
      question: "What happens whenever we take 'just one' photo together?",
      options: [
        "It turns into 25 hilarious takes until we get the perfect one",
        "We finish in 2 seconds",
        "We forget to smile",
        "We drop the camera immediately"
      ],
      correctIndex: 0,
      note: "And every single outtake ends up being our favorite memory!"
    },
    {
      question: "Which date deserves fireworks, cake, and pure magic?",
      options: [
        "December 30, 2026 — Your Birthday!",
        "February 30",
        "Monday morning traffic",
        "Tax filing day"
      ],
      correctIndex: 0,
      note: "December 30 is officially the brightest day on the calendar!"
    },
    {
      question: "How much are you appreciated and loved?",
      options: [
        "More than all the stars in the sky",
        "Just a tiny bit",
        "Only on leap years",
        "Less than a rainy Tuesday"
      ],
      correctIndex: 0,
      note: "Always, endlessly, and beyond words."
    }
  ],

  quizSurpriseMessage:
    "No matter what the scoreboard says, you already know my heart better than almost anyone in this world. Thank you for being my confidante, my cheerleader, and my forever friend!",

  // Level 4: Treasure Hunt Clues (at least 5 clues; answers match case-insensitively)
  treasureClues: [
    {
      title: "Clue 1: The Whisper of Affection",
      prompt:
        "I have no voice, yet I speak from the heart. I grow stronger when shared between sisters, and without me this whole quest wouldn't exist. What four-letter word am I?",
      answers: ["love"],
      hint: "It starts with 'L' and rhymes with 'dove'."
    },
    {
      title: "Clue 2: The Keeper of Time",
      prompt:
        "I arrive once every year with candles, wishes, and cake, celebrating the wonderful day you came into this world. What day am I?",
      answers: ["birthday", "my birthday", "your birthday"],
      hint: "Happy ________ to you!"
    },
    {
      title: "Clue 3: The Unbreakable Bond",
      prompt:
        "By blood or by heart, I am someone who shares your secrets, borrows your favorite things, and stands beside you forever. Who am I to you?",
      answers: ["sister", "sis", "sisters"],
      hint: "Look at who this gift is dedicated to!"
    },
    {
      title: "Clue 4: The Glowing Night Sky",
      prompt:
        "We twinkle high above in the violet sky, and people make wishes upon us when they dream big. What are we?",
      answers: ["stars", "star"],
      hint: "Twinkle, twinkle, little ____."
    },
    {
      title: "Clue 5: The Final Key",
      prompt:
        "Put together the sweet expression on your face whenever you open a surprise made with love. What lights up a room instantly?",
      answers: ["smile", "a smile", "laughter"],
      hint: "Curve of happiness on your face (5 letters, starts with S)."
    }
  ],

  treasureSecretMessage:
    "You unlocked the enchanted chest! The true treasure was never gold or jewels—it's every single laugh, hug, and memory we've shared. Keep shining, because the world is so much brighter with you in it!",

  // Level 5: Our Special Moments (Timeline + Slideshow)
  specialMoments: [
    {
      photoIndex: 0,
      date: "Chapter I • Early Days",
      title: "Little Footsteps & Big Smiles",
      caption: "From our very first memories together, you filled every day with wonder and giggles."
    },
    {
      photoIndex: 2,
      date: "Chapter II • Golden Days",
      title: "Unstoppable Laughter",
      caption: "The moments where we laughed until our cheeks hurt over things nobody else understood."
    },
    {
      photoIndex: 4,
      date: "Chapter III • Sunny Escapes",
      title: "Chasing Butterflies",
      caption: "Every adventure felt like a fairytale simply because you were right there beside me."
    },
    {
      photoIndex: 7,
      date: "Chapter IV • Heart to Heart",
      title: "Quiet Support & Kindness",
      caption: "Thank you for always listening, encouraging me, and believing in me even when things got tough."
    },
    {
      photoIndex: 11,
      date: "Chapter V • Sparkling Milestones",
      title: "Proud of Who You Are",
      caption: "Watching you grow, shine, and chase your dreams is one of my greatest joys."
    },
    {
      photoIndex: 17,
      date: "Chapter VI • December 30, 2026",
      title: "Your Magical Birthday",
      caption: "Today we celebrate everything you are—radiant, kind, strong, and deeply loved."
    }
  ],

  // Level 6: Secret Message (revealed after entering CONFIG.secretCode)
  secretMessage:
    "Dearest Sister, if you are reading this, you've unlocked the secret chamber of my heart. Thank you for every moment you've comforted me, celebrated with me, and stayed true to who you are. No matter how far life's roads take us, you will always have a forever home in my heart.",

  // Level 7: Long Emotional Birthday Letter
  birthdayLetter: `My Beloved Sister BHANU MAJJI,

Happy Birthday! Today, December 30, 2026, isn't just another date on the calendar—it is a celebration of the day the world became warmer, brighter, and infinitely more joyful because you arrived in it.

Looking back through our memories, I realize how lucky I am to walk through life with you by my side. You have a rare magic about you: the way you bring comfort without needing a hundred words, the way your laughter turns ordinary afternoons into treasures, and the quiet strength with which you face everything you do.

My wish for you in this new chapter of your life is simple yet boundless: may your days be wrapped in peace, your dreams bloom larger than you ever imagined, and your heart always know how deeply you are cherished. Never forget how brilliant, capable, and irreplaceable you truly are.

Thank you for being you—for every smile, every secret, every adventure, and every ounce of love you share so freely.

Happy Birthday, my dear sister. May this year bring you everything your heart has been wishing for and more.`
};

/* ==========================================================================
   Level Metadata for the 7-Chapter Adventure Map
   ========================================================================== */
const LEVEL_DEFINITIONS = [
  {
    id: 1,
    icon: "📸",
    title: "Our Beautiful Memories",
    description: "Explore 18 cherished photo frames, open the lightbox, and relive our favorite snapshots."
  },
  {
    id: 2,
    icon: "🧩",
    title: "Memory Jigsaw Puzzle",
    description: "Piece together a special photo across 3×3, 4×4, or 5×5 modes with confetti celebration."
  },
  {
    id: 3,
    icon: "💭",
    title: "How Well Do You Know Me?",
    description: "Play a heartfelt sisterhood quiz filled with fun questions and an emotional reward."
  },
  {
    id: 4,
    icon: "🗝️",
    title: "The Secret Treasure Hunt",
    description: "Solve 5 mystical clues with helpful hints to crack open the glowing treasure chest."
  },
  {
    id: 5,
    icon: "🌸",
    title: "Our Special Moments",
    description: "Experience a glowing photo slideshow and interactive timeline of our journey together."
  },
  {
    id: 6,
    icon: "🔐",
    title: "The Secret Message",
    description: "Enter the magic birthday code to unlock a hidden message straight from the heart."
  },
  {
    id: 7,
    icon: "🎂",
    title: "The Grand Birthday Finale",
    description: "Blow out birthday candles, launch fireworks, open your letter, and watch your video!"
  }
];

/* ==========================================================================
   Application State & Persistence
   ========================================================================== */
const STORAGE_KEY = "birthday_quest_progress_v1";
const VIEW_STORAGE_KEY = "birthday_quest_view_v1";

const appState = {
  currentView: "welcome",
  progress: loadProgress(),
  viewedGalleryIndices: new Set(),
  lightbox: {
    isOpen: false,
    index: 0,
    slideshowTimer: null
  },
  puzzle: {
    gridSize: 3,
    photoIndex: 0,
    tiles: [], // data URLs for each piece 0..N*N-1
    board: [], // board[slot] = pieceId
    moves: 0,
    selectedSlot: null,
    solved: false
  },
  quiz: {
    currentIndex: 0,
    answers: [], // selected option index or null
    score: 0
  },
  treasure: {
    currentClue: 0,
    solvedCount: 0
  },
  moments: {
    index: 0,
    isPlaying: true,
    timer: null
  },
  vaultUnlocked: false,
  cake: {
    blownCount: 0,
    totalCandles: 7
  },
  music: {
    enabled: false,
    playing: false,
    usingFallbackSynth: false,
    synthCtx: null,
    synthTimer: null,
    synthGain: null,
    mp3Checked: false,
    mp3Failed: false
  }
};

function loadProgress() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      const completed = Array.isArray(parsed.completedLevels)
        ? parsed.completedLevels.filter((n) => Number.isInteger(n) && n >= 1 && n <= 7)
        : [];
      const unlocked =
        Number.isInteger(parsed.unlockedLevel) && parsed.unlockedLevel >= 1 && parsed.unlockedLevel <= 7
          ? parsed.unlockedLevel
          : 1;
      return { unlockedLevel: unlocked, completedLevels: [...new Set(completed)] };
    }
  } catch {
    // Fallback cleanly if storage is unavailable
  }
  return { unlockedLevel: 1, completedLevels: [] };
}

function saveProgress() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(appState.progress));
  } catch {
    // Ignore storage quota errors
  }
}

function completeLevel(levelNumber) {
  if (!appState.progress.completedLevels.includes(levelNumber)) {
    appState.progress.completedLevels.push(levelNumber);
  }
  const next = Math.min(7, levelNumber + 1);
  if (appState.progress.unlockedLevel < next) {
    appState.progress.unlockedLevel = next;
  }
  saveProgress();
  updateHudProgress();
  renderAdventureMap();
}

/* ==========================================================================
   Helper Utilities
   ========================================================================== */
function getPhotoItem(index) {
  const entry = CONFIG.photos[index];
  if (typeof entry === "object" && entry !== null) {
    return {
      src: `${CONFIG.photosFolder}${entry.file}`,
      caption: entry.caption || CONFIG.photoCaptions[index] || `Memory ${index + 1}`
    };
  }
  return {
    src: `${CONFIG.photosFolder}${entry}`,
    caption: CONFIG.photoCaptions[index] || `Cherished Memory #${index + 1}`
  };
}

function createStyledFallbackElement(index, caption) {
  const div = document.createElement("div");
  div.className = "photo-fallback-card";
  div.innerHTML = `
    <div class="fb-icon" aria-hidden="true">💖</div>
    <div class="fb-title">Memory #${index + 1}</div>
    <div class="fb-sub">${escapeHtml(caption)}</div>
  `;
  return div;
}

function escapeHtml(text) {
  const div = document.createElement("div");
  div.textContent = text;
  return div.innerHTML;
}

function showToast(message) {
  const container = document.getElementById("toast-container");
  if (!container) return;
  const toast = document.createElement("div");
  toast.className = "toast";
  toast.textContent = message;
  container.appendChild(toast);
  setTimeout(() => {
    toast.style.opacity = "0";
    toast.style.transform = "translateY(8px)";
    toast.style.transition = "opacity 0.25s ease, transform 0.25s ease";
    setTimeout(() => toast.remove(), 260);
  }, 3400);
}

function applyPersonalisation() {
  document.querySelectorAll("[data-sister-name]").forEach((el) => {
    el.textContent = CONFIG.sisterName;
  });
  document.querySelectorAll("[data-birthday-date]").forEach((el) => {
    el.textContent = CONFIG.birthdayDate;
  });
}

/* ==========================================================================
   Navigation & Smooth Transitions
   ========================================================================== */
function isViewAllowed(viewName) {
  if (viewName === "welcome" || viewName === "map") return true;
  const match = /^level-(\d+)$/.exec(viewName);
  if (!match) return false;
  const lvl = parseInt(match[1], 10);
  if (lvl < 1 || lvl > 7) return false;
  return lvl <= appState.progress.unlockedLevel || appState.progress.completedLevels.includes(lvl);
}

function saveCurrentView(viewName, pushHistory = false) {
  try {
    localStorage.setItem(VIEW_STORAGE_KEY, viewName);
  } catch {
    // Ignore storage errors
  }
  const targetHash = `#${viewName}`;
  if (window.location.hash !== targetHash) {
    if (pushHistory) {
      history.pushState({ view: viewName }, "", targetHash);
    } else {
      history.replaceState({ view: viewName }, "", targetHash);
    }
  }
}

function resolveInitialView() {
  const hashView = window.location.hash ? window.location.hash.slice(1) : "";
  if (hashView && document.getElementById(`view-${hashView}`) && isViewAllowed(hashView)) {
    return hashView;
  }
  try {
    const saved = localStorage.getItem(VIEW_STORAGE_KEY);
    if (saved && document.getElementById(`view-${saved}`) && isViewAllowed(saved)) {
      return saved;
    }
  } catch {
    // Ignore storage errors
  }
  return "welcome";
}

function activateViewDom(viewName) {
  const allViews = document.querySelectorAll(".view");
  const target = document.getElementById(`view-${viewName}`);
  if (!target) return;

  if (appState.currentView === "level-5" && viewName !== "level-5") {
    stopMomentsAutoplay();
  }

  allViews.forEach((v) => {
    v.classList.add("hidden");
    v.classList.remove("view-active");
  });

  target.classList.remove("hidden");
  target.classList.add("view-active");
  appState.currentView = viewName;
  updateHudForView(viewName);
  window.scrollTo({ top: 0, behavior: "instant" });

  if (viewName === "map") {
    renderAdventureMap();
  } else if (viewName === "level-2") {
    ensurePuzzleInitialized();
  } else if (viewName === "level-5") {
    renderMomentsSlide();
    if (appState.moments.isPlaying) startMomentsAutoplay();
  } else if (viewName === "level-7") {
    initFinaleView();
  }
}

function navigateTo(viewName, options = {}) {
  const { pushHistory = true } = options;
  const veil = document.getElementById("transition-veil");
  const target = document.getElementById(`view-${viewName}`);
  if (!target) return;

  saveCurrentView(viewName, pushHistory);

  veil.classList.add("active");
  setTimeout(() => {
    activateViewDom(viewName);
    setTimeout(() => veil.classList.remove("active"), 180);
  }, 220);
}

function updateHudForView(viewName) {
  const hud = document.getElementById("top-hud");
  const startBtn = document.getElementById("btn-back-start");
  const backBtn = document.getElementById("btn-back-map");
  const brand = document.getElementById("hud-brand");
  const progressPill = document.getElementById("hud-progress-pill");

  if (viewName === "welcome") {
    hud.classList.add("is-welcome-mode");
    startBtn.classList.add("hidden");
    backBtn.classList.add("hidden");
    brand.classList.add("hidden");
    progressPill.classList.add("hidden");
  } else if (viewName === "map") {
    hud.classList.remove("is-welcome-mode");
    startBtn.classList.remove("hidden");
    backBtn.classList.add("hidden");
    brand.classList.remove("hidden");
    progressPill.classList.remove("hidden");
  } else {
    hud.classList.remove("is-welcome-mode");
    startBtn.classList.remove("hidden");
    backBtn.classList.remove("hidden");
    brand.classList.add("hidden");
    progressPill.classList.remove("hidden");
  }
}

function updateHudProgress() {
  const count = appState.progress.completedLevels.length;
  const hudText = document.getElementById("hud-progress-text");
  if (hudText) hudText.textContent = `${count} / 7 Completed`;
}

/* ==========================================================================
   Background Music System (MP3 + Graceful Web Audio Music Box Fallback)
   ========================================================================== */
function initMusicSystem() {
  const audio = document.getElementById("bg-music");
  const toggleBtn = document.getElementById("btn-music-toggle");
  const welcomeMusicBtn = document.getElementById("btn-welcome-music");
  const playPauseBtn = document.getElementById("btn-music-playpause");
  const volumeSlider = document.getElementById("music-volume");

  audio.volume = parseFloat(volumeSlider.value);

  const handleMp3Error = () => {
    if (!appState.music.mp3Failed) {
      appState.music.mp3Failed = true;
      if (appState.music.enabled && appState.music.playing) {
        startFallbackMusicBox();
        showToast("Using built-in magical music box! Add assets/audio/birthday-music.mp3 for your own song.");
      }
    }
  };

  audio.addEventListener("error", handleMp3Error);

  toggleBtn.addEventListener("click", () => toggleMusicEnabled());
  welcomeMusicBtn.addEventListener("click", () => toggleMusicEnabled());

  playPauseBtn.addEventListener("click", () => {
    if (!appState.music.enabled) {
      toggleMusicEnabled();
      return;
    }
    if (appState.music.playing) {
      pauseMusic();
    } else {
      resumeMusic();
    }
  });

  volumeSlider.addEventListener("input", (e) => {
    const vol = parseFloat(e.target.value);
    audio.volume = vol;
    if (appState.music.synthGain && appState.music.synthCtx) {
      appState.music.synthGain.gain.setTargetAtTime(vol * 0.14, appState.music.synthCtx.currentTime, 0.05);
    }
  });
}

function toggleMusicEnabled() {
  if (appState.music.enabled) {
    turnMusicOff();
  } else {
    turnMusicOn();
  }
}

function turnMusicOn() {
  const audio = document.getElementById("bg-music");
  appState.music.enabled = true;
  appState.music.playing = true;

  if (!appState.music.mp3Failed) {
    if (!appState.music.mp3Checked) {
      appState.music.mp3Checked = true;
      audio.src = CONFIG.musicFile;
    }
    const playPromise = audio.play();
    if (playPromise && typeof playPromise.catch === "function") {
      playPromise.catch(() => {
        appState.music.mp3Failed = true;
        if (appState.music.enabled && appState.music.playing) {
          startFallbackMusicBox();
          showToast("Playing magical music box! Place your MP3 at assets/audio/birthday-music.mp3 anytime.");
        }
      });
    }
  } else {
    startFallbackMusicBox();
  }
  updateMusicUI();
}

function turnMusicOff() {
  const audio = document.getElementById("bg-music");
  appState.music.enabled = false;
  appState.music.playing = false;
  audio.pause();
  stopFallbackMusicBox();
  updateMusicUI();
}

function pauseMusic() {
  const audio = document.getElementById("bg-music");
  appState.music.playing = false;
  audio.pause();
  stopFallbackMusicBox();
  updateMusicUI();
}

function resumeMusic() {
  const audio = document.getElementById("bg-music");
  appState.music.playing = true;
  if (!appState.music.mp3Failed) {
    audio.play().catch(() => {
      appState.music.mp3Failed = true;
      startFallbackMusicBox();
    });
  } else {
    startFallbackMusicBox();
  }
  updateMusicUI();
}

function updateMusicUI() {
  const toggleBtn = document.getElementById("btn-music-toggle");
  const label = document.getElementById("music-status-label");
  const playPauseBtn = document.getElementById("btn-music-playpause");
  const playPauseIcon = document.getElementById("music-playpause-icon");
  const welcomeBtn = document.getElementById("btn-welcome-music");
  const welcomeLabel = document.getElementById("welcome-music-label");

  toggleBtn.setAttribute("aria-pressed", String(appState.music.enabled));
  welcomeBtn.setAttribute("aria-pressed", String(appState.music.enabled));

  if (appState.music.enabled) {
    label.textContent = appState.music.playing ? "Music: ON" : "Music: PAUSED";
    welcomeLabel.textContent = "Music: ON ♪";
    playPauseBtn.classList.remove("hidden");
    playPauseIcon.textContent = appState.music.playing ? "⏸" : "▶";
    toggleBtn.classList.toggle("is-playing", appState.music.playing);
  } else {
    label.textContent = "Music: OFF";
    welcomeLabel.textContent = "Music: OFF (Tap to Enable)";
    playPauseBtn.classList.add("hidden");
    toggleBtn.classList.remove("is-playing");
  }
}

function startFallbackMusicBox() {
  stopFallbackMusicBox();
  const AudioCtx = window.AudioContext || window.webkitAudioContext;
  if (!AudioCtx) return;

  if (!appState.music.synthCtx) {
    appState.music.synthCtx = new AudioCtx();
    appState.music.synthGain = appState.music.synthCtx.createGain();
    appState.music.synthGain.connect(appState.music.synthCtx.destination);
  }
  const ctx = appState.music.synthCtx;
  if (ctx.state === "suspended") ctx.resume();

  const vol = parseFloat(document.getElementById("music-volume").value || "0.6");
  appState.music.synthGain.gain.setValueAtTime(vol * 0.14, ctx.currentTime);

  // Gentle music-box Happy Birthday melody frequencies (Hz)
  const melody = [
    [392.0, 0.36], [392.0, 0.24], [440.0, 0.55], [392.0, 0.55], [523.25, 0.55], [493.88, 0.95],
    [392.0, 0.36], [392.0, 0.24], [440.0, 0.55], [392.0, 0.55], [587.33, 0.55], [523.25, 0.95],
    [392.0, 0.36], [392.0, 0.24], [783.99, 0.55], [659.25, 0.55], [523.25, 0.55], [493.88, 0.55], [440.0, 0.85],
    [698.46, 0.36], [698.46, 0.24], [659.25, 0.55], [523.25, 0.55], [587.33, 0.55], [523.25, 1.1]
  ];
  let step = 0;

  const scheduleNext = () => {
    if (!appState.music.enabled || !appState.music.playing) return;
    const [freq, dur] = melody[step % melody.length];
    step += 1;

    const osc = ctx.createOscillator();
    const noteGain = ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(freq, ctx.currentTime);

    noteGain.gain.setValueAtTime(0.001, ctx.currentTime);
    noteGain.gain.exponentialRampToValueAtTime(1.0, ctx.currentTime + 0.03);
    noteGain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + dur * 0.95);

    osc.connect(noteGain);
    noteGain.connect(appState.music.synthGain);
    osc.start(ctx.currentTime);
    osc.stop(ctx.currentTime + dur);

    appState.music.synthTimer = setTimeout(scheduleNext, dur * 1000);
  };

  appState.music.usingFallbackSynth = true;
  scheduleNext();
}

function stopFallbackMusicBox() {
  if (appState.music.synthTimer) {
    clearTimeout(appState.music.synthTimer);
    appState.music.synthTimer = null;
  }
}

/* ==========================================================================
   Level Selection Map
   ========================================================================== */
function renderAdventureMap() {
  const grid = document.getElementById("levels-map-grid");
  const completedCount = appState.progress.completedLevels.length;
  const pct = Math.round((completedCount / 7) * 100);

  document.getElementById("map-completed-count").textContent = `${completedCount} / 7 Chapters Completed`;
  document.getElementById("map-progress-fill").style.width = `${pct}%`;
  document.getElementById("map-progress-bar-wrap").setAttribute("aria-valuenow", String(completedCount));

  grid.innerHTML = "";
  LEVEL_DEFINITIONS.forEach((lvl) => {
    const isCompleted = appState.progress.completedLevels.includes(lvl.id);
    const isUnlocked = lvl.id <= appState.progress.unlockedLevel || isCompleted;

    const card = document.createElement("article");
    card.className = `level-node glass-card ${
      isCompleted ? "is-completed is-unlocked" : isUnlocked ? "is-unlocked" : "is-locked"
    }`;
    card.setAttribute("role", "listitem");

    const badgeClass = isCompleted ? "badge-completed" : isUnlocked ? "badge-unlocked" : "badge-locked";
    const badgeLabel = isCompleted ? "Completed ✓" : isUnlocked ? "Unlocked ✨" : "Locked 🔒";
    const btnText = isCompleted ? "Replay Chapter" : isUnlocked ? "Enter Chapter" : "Locked";

    card.innerHTML = `
      <div class="node-top">
        <div class="node-icon" aria-hidden="true">${lvl.icon}</div>
        <span class="node-status-badge ${badgeClass}">${badgeLabel}</span>
      </div>
      <div class="node-chapter">Chapter ${lvl.id} of 7</div>
      <h3 class="node-title">${escapeHtml(lvl.title)}</h3>
      <p class="node-desc">${escapeHtml(lvl.description)}</p>
      <button
        type="button"
        class="btn ${isUnlocked ? "btn-primary" : "btn-glass"} node-cta"
        aria-label="${isUnlocked ? `Open Level ${lvl.id}: ${lvl.title}` : `Level ${lvl.id} is locked`}"
      >
        <span>${btnText}</span>
        <span aria-hidden="true">${isUnlocked ? "→" : "🔒"}</span>
      </button>
    `;

    card.addEventListener("click", () => {
      if (isUnlocked) {
        navigateTo(`level-${lvl.id}`);
      } else {
        card.classList.remove("shake");
        void card.offsetWidth;
        card.classList.add("shake");
        showToast(`Complete Chapter ${lvl.id - 1} first to unlock "${lvl.title}"!`);
      }
    });

    grid.appendChild(card);
  });
}

function initMapControls() {
  document.getElementById("btn-start-journey").addEventListener("click", () => {
    navigateTo("map");
  });

  document.getElementById("btn-back-start").addEventListener("click", () => {
    navigateTo("welcome");
  });

  document.getElementById("btn-back-map").addEventListener("click", () => {
    navigateTo("map");
  });

  document.getElementById("btn-continue-journey").addEventListener("click", () => {
    const nextIncomplete = LEVEL_DEFINITIONS.find(
      (l) => l.id <= appState.progress.unlockedLevel && !appState.progress.completedLevels.includes(l.id)
    );
    const targetLevel = nextIncomplete ? nextIncomplete.id : appState.progress.unlockedLevel;
    navigateTo(`level-${targetLevel}`);
  });

  const resetModal = document.getElementById("reset-modal");
  document.getElementById("btn-reset-progress").addEventListener("click", () => {
    resetModal.classList.remove("hidden");
  });

  const closeReset = () => resetModal.classList.add("hidden");
  document.getElementById("btn-reset-cancel").addEventListener("click", closeReset);
  resetModal.querySelector("[data-close-reset]").addEventListener("click", closeReset);

  document.getElementById("btn-reset-confirm").addEventListener("click", () => {
    appState.progress = { unlockedLevel: 1, completedLevels: [] };
    saveProgress();
    resetInteractiveStates();
    updateHudProgress();
    renderAdventureMap();
    closeReset();
    showToast("Quest progress has been reset. Ready for a fresh adventure!");
  });
}

function resetInteractiveStates() {
  appState.viewedGalleryIndices.clear();
  updateGalleryViewedCounter();

  puzzleInitialized = false;
  appState.puzzle.solved = false;

  appState.quiz = { currentIndex: 0, answers: new Array(CONFIG.quizQuestions.length).fill(null), score: 0 };
  renderQuizQuestion();

  appState.treasure = { currentClue: 0, solvedCount: 0 };
  initTreasureHunt();

  appState.vaultUnlocked = false;
  resetVaultUI();

  appState.cake.blownCount = 0;
  renderCakeCandles();
  document.getElementById("cake-wish-banner").classList.add("hidden");
  document.getElementById("btn-blow-candles").classList.remove("hidden");
  document.getElementById("btn-relight-candles").classList.add("hidden");

  const envelope = document.getElementById("letter-envelope");
  const paper = document.getElementById("birthday-letter-paper");
  envelope.classList.remove("hidden", "is-opening");
  paper.classList.add("hidden");
}

/* ==========================================================================
   LEVEL 1: OUR BEAUTIFUL MEMORIES (18-Photo Gallery + Lightbox + Slideshow)
   ========================================================================== */
function initLevel1Gallery() {
  const grid = document.getElementById("gallery-grid");
  grid.innerHTML = "";

  const layoutVariants = ["layout-polaroid", "layout-arched", "", "layout-featured", "", "layout-polaroid"];

  CONFIG.photos.forEach((_, idx) => {
    const photo = getPhotoItem(idx);
    const variant = layoutVariants[idx % layoutVariants.length];

    const card = document.createElement("article");
    card.className = `memory-card ${variant}`;
    card.tabIndex = 0;
    card.setAttribute("role", "button");
    card.setAttribute("aria-label", `View memory ${idx + 1}: ${photo.caption}`);

    const thumbWrap = document.createElement("div");
    thumbWrap.className = "memory-thumb-wrap";

    const img = document.createElement("img");
    img.src = photo.src;
    img.alt = photo.caption;
    img.addEventListener("error", () => {
      img.remove();
      thumbWrap.prepend(createStyledFallbackElement(idx, photo.caption));
    });

    const numPill = document.createElement("span");
    numPill.className = "memory-number-pill";
    numPill.textContent = `#${String(idx + 1).padStart(2, "0")}`;

    const heartBadge = document.createElement("span");
    heartBadge.className = "memory-heart-badge";
    heartBadge.setAttribute("aria-hidden", "true");
    heartBadge.textContent = "💖";

    thumbWrap.append(img, numPill, heartBadge);

    const captionArea = document.createElement("div");
    captionArea.className = "memory-caption-area";
    captionArea.innerHTML = `<p class="memory-caption">${escapeHtml(photo.caption)}</p>`;

    card.append(thumbWrap, captionArea);

    const open = () => openLightbox(idx, false);
    card.addEventListener("click", open);
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        open();
      }
    });

    grid.appendChild(card);
  });

  document.getElementById("btn-l1-slideshow").addEventListener("click", () => {
    openLightbox(0, true);
  });

  const finishL1 = () => {
    completeLevel(1);
    showToast("Level 1 Complete! Chapter 2: Memory Jigsaw Puzzle unlocked ✨");
    navigateTo("map");
  };

  document.getElementById("btn-complete-l1").addEventListener("click", finishL1);
  document.getElementById("btn-complete-l1-bottom").addEventListener("click", finishL1);

  initLightboxControls();
}

function updateGalleryViewedCounter() {
  const el = document.getElementById("l1-viewed-count");
  if (el) {
    el.textContent = `Explored: ${appState.viewedGalleryIndices.size} / ${CONFIG.photos.length} Memories`;
  }
}

function initLightboxControls() {
  const modal = document.getElementById("lightbox-modal");
  document.getElementById("btn-lightbox-close").addEventListener("click", closeLightbox);
  modal.querySelector("[data-close-lightbox]").addEventListener("click", closeLightbox);

  document.getElementById("btn-lightbox-prev").addEventListener("click", () => stepLightbox(-1));
  document.getElementById("btn-lightbox-next").addEventListener("click", () => stepLightbox(1));

  document.getElementById("btn-lightbox-slideshow").addEventListener("click", () => {
    if (appState.lightbox.slideshowTimer) {
      stopLightboxSlideshow();
    } else {
      startLightboxSlideshow();
    }
  });

  document.addEventListener("keydown", (e) => {
    if (!appState.lightbox.isOpen) return;
    if (e.key === "Escape") closeLightbox();
    if (e.key === "ArrowLeft") stepLightbox(-1);
    if (e.key === "ArrowRight") stepLightbox(1);
  });
}

function openLightbox(index, autoplay) {
  appState.lightbox.isOpen = true;
  appState.lightbox.index = index;
  document.getElementById("lightbox-modal").classList.remove("hidden");
  renderLightboxFrame();
  if (autoplay) startLightboxSlideshow();
  else stopLightboxSlideshow();
}

function closeLightbox() {
  appState.lightbox.isOpen = false;
  stopLightboxSlideshow();
  document.getElementById("lightbox-modal").classList.add("hidden");
}

function stepLightbox(delta) {
  const total = CONFIG.photos.length;
  appState.lightbox.index = (appState.lightbox.index + delta + total) % total;
  renderLightboxFrame();
}

function renderLightboxFrame() {
  const idx = appState.lightbox.index;
  const photo = getPhotoItem(idx);
  appState.viewedGalleryIndices.add(idx);
  updateGalleryViewedCounter();

  const media = document.getElementById("lightbox-media");
  media.innerHTML = "";
  const img = document.createElement("img");
  img.src = photo.src;
  img.alt = photo.caption;
  img.addEventListener("error", () => {
    img.remove();
    const fb = createStyledFallbackElement(idx, photo.caption);
    fb.style.minHeight = "320px";
    media.appendChild(fb);
  });
  media.appendChild(img);

  document.getElementById("lightbox-counter").textContent = `${idx + 1} / ${CONFIG.photos.length}`;
  document.getElementById("lightbox-caption").textContent = photo.caption;
}

function startLightboxSlideshow() {
  stopLightboxSlideshow();
  const btn = document.getElementById("btn-lightbox-slideshow");
  btn.textContent = "⏸ Pause";
  btn.setAttribute("aria-pressed", "true");
  appState.lightbox.slideshowTimer = setInterval(() => {
    stepLightbox(1);
  }, 2600);
}

function stopLightboxSlideshow() {
  if (appState.lightbox.slideshowTimer) {
    clearInterval(appState.lightbox.slideshowTimer);
    appState.lightbox.slideshowTimer = null;
  }
  const btn = document.getElementById("btn-lightbox-slideshow");
  if (btn) {
    btn.textContent = "▶ Slideshow";
    btn.setAttribute("aria-pressed", "false");
  }
}

/* ==========================================================================
   LEVEL 2: MEMORY JIGSAW PUZZLE (3x3, 4x4, 5x5 Real Working Puzzle)
   ========================================================================== */
let puzzleInitialized = false;

function initLevel2Controls() {
  const select = document.getElementById("puzzle-photo-select");
  select.innerHTML = "";
  CONFIG.photos.forEach((_, idx) => {
    const p = getPhotoItem(idx);
    const opt = document.createElement("option");
    opt.value = String(idx);
    opt.textContent = `Memory #${idx + 1} — ${p.caption.slice(0, 32)}`;
    if (CONFIG.photos[idx] === CONFIG.puzzleDefaultPhoto) {
      opt.selected = true;
      appState.puzzle.photoIndex = idx;
    }
    select.appendChild(opt);
  });

  select.addEventListener("change", (e) => {
    appState.puzzle.photoIndex = parseInt(e.target.value, 10) || 0;
    buildNewPuzzle();
  });

  document.querySelectorAll(".diff-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".diff-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      appState.puzzle.gridSize = parseInt(btn.dataset.grid, 10);
      buildNewPuzzle();
    });
  });

  document.getElementById("btn-puzzle-restart").addEventListener("click", () => {
    buildNewPuzzle();
  });

  document.getElementById("btn-puzzle-preview").addEventListener("click", () => {
    const box = document.getElementById("puzzle-reference-box");
    const btn = document.getElementById("btn-puzzle-preview");
    const isHidden = box.classList.toggle("hidden");
    btn.setAttribute("aria-pressed", String(!isHidden));
  });

  document.getElementById("btn-puzzle-next").addEventListener("click", () => {
    navigateTo("level-3");
  });
}

function ensurePuzzleInitialized() {
  if (!puzzleInitialized) {
    puzzleInitialized = true;
    buildNewPuzzle();
  }
}

function buildNewPuzzle() {
  const n = appState.puzzle.gridSize;
  const total = n * n;
  const photo = getPhotoItem(appState.puzzle.photoIndex);

  appState.puzzle.moves = 0;
  appState.puzzle.selectedSlot = null;
  appState.puzzle.solved = false;

  document.getElementById("puzzle-win-banner").classList.add("hidden");
  document.getElementById("puzzle-moves").textContent = "0";
  document.getElementById("puzzle-matched").textContent = `0 / ${total}`;

  const refImg = document.getElementById("puzzle-reference-img");
  refImg.src = photo.src;

  const img = new Image();
  img.onload = () => {
    sliceImageToPuzzleTiles(img, n);
  };
  img.onerror = () => {
    const fallbackCanvas = createProceduralPuzzleCanvas(appState.puzzle.photoIndex);
    sliceImageToPuzzleTiles(fallbackCanvas, n);
    refImg.src = fallbackCanvas.toDataURL("image/jpeg", 0.9);
  };
  img.src = photo.src;
}

function createProceduralPuzzleCanvas(idx) {
  const c = document.createElement("canvas");
  c.width = 600;
  c.height = 600;
  const ctx = c.getContext("2d");
  const grad = ctx.createLinearGradient(0, 0, 600, 600);
  grad.addColorStop(0, "#ec4899");
  grad.addColorStop(0.5, "#9333ea");
  grad.addColorStop(1, "#3b0764");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 600, 600);

  ctx.fillStyle = "rgba(255,255,255,0.2)";
  ctx.beginPath();
  ctx.arc(160, 170, 90, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = "rgba(253, 224, 71, 0.35)";
  ctx.beginPath();
  ctx.arc(440, 420, 110, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = "#fff";
  ctx.font = "bold 42px Georgia";
  ctx.textAlign = "center";
  ctx.fillText(`Memory #${idx + 1}`, 300, 300);
  return c;
}

function sliceImageToPuzzleTiles(source, n) {
  const total = n * n;
  const srcW = source.naturalWidth || source.width;
  const srcH = source.naturalHeight || source.height;
  const squareSide = Math.min(srcW, srcH);
  const offsetX = (srcW - squareSide) / 2;
  const offsetY = (srcH - squareSide) / 2;
  const tileSrcSize = squareSide / n;
  const outSize = Math.floor(600 / n);

  const tiles = [];
  for (let row = 0; row < n; row++) {
    for (let col = 0; col < n; col++) {
      const pieceCanvas = document.createElement("canvas");
      pieceCanvas.width = outSize;
      pieceCanvas.height = outSize;
      const pCtx = pieceCanvas.getContext("2d");
      pCtx.drawImage(
        source,
        offsetX + col * tileSrcSize,
        offsetY + row * tileSrcSize,
        tileSrcSize,
        tileSrcSize,
        0,
        0,
        outSize,
        outSize
      );
      tiles.push(pieceCanvas.toDataURL("image/jpeg", 0.92));
    }
  }

  appState.puzzle.tiles = tiles;

  // Create shuffled board guaranteed not to start already solved
  const board = Array.from({ length: total }, (_, i) => i);
  do {
    for (let i = board.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [board[i], board[j]] = [board[j], board[i]];
    }
  } while (board.every((val, idx) => val === idx));

  appState.puzzle.board = board;
  renderPuzzleBoard();
}

function renderPuzzleBoard() {
  const boardEl = document.getElementById("puzzle-board");
  const n = appState.puzzle.gridSize;
  const total = n * n;
  boardEl.style.gridTemplateColumns = `repeat(${n}, 1fr)`;
  boardEl.innerHTML = "";

  let matchedCount = 0;
  let dragSourceSlot = null;

  appState.puzzle.board.forEach((pieceId, slotIdx) => {
    const isCorrect = pieceId === slotIdx;
    if (isCorrect) matchedCount++;

    const tileBtn = document.createElement("button");
    tileBtn.type = "button";
    tileBtn.className = "puzzle-tile";
    if (isCorrect) tileBtn.classList.add("is-correct");
    if (appState.puzzle.selectedSlot === slotIdx) tileBtn.classList.add("is-selected");
    tileBtn.draggable = !appState.puzzle.solved;
    tileBtn.dataset.slot = String(slotIdx);
    tileBtn.setAttribute("aria-label", `Puzzle slot ${slotIdx + 1}, piece ${pieceId + 1}`);

    const img = document.createElement("img");
    img.src = appState.puzzle.tiles[pieceId];
    img.alt = "";
    tileBtn.appendChild(img);

    // Drag & Drop handlers
    tileBtn.addEventListener("dragstart", (e) => {
      if (appState.puzzle.solved) return;
      dragSourceSlot = slotIdx;
      e.dataTransfer.effectAllowed = "move";
      e.dataTransfer.setData("text/plain", String(slotIdx));
    });

    tileBtn.addEventListener("dragover", (e) => {
      if (appState.puzzle.solved) return;
      e.preventDefault();
      tileBtn.classList.add("is-drag-over");
    });

    tileBtn.addEventListener("dragleave", () => {
      tileBtn.classList.remove("is-drag-over");
    });

    tileBtn.addEventListener("drop", (e) => {
      e.preventDefault();
      tileBtn.classList.remove("is-drag-over");
      if (appState.puzzle.solved) return;
      const fromData = parseInt(e.dataTransfer.getData("text/plain"), 10);
      const fromSlot = Number.isNaN(fromData) ? dragSourceSlot : fromData;
      if (fromSlot !== null && fromSlot !== slotIdx) {
        swapPuzzleSlots(fromSlot, slotIdx);
      }
    });

    // Click / Tap / Keyboard swap handler (works seamlessly on mobile & desktop)
    tileBtn.addEventListener("click", () => {
      if (appState.puzzle.solved) return;
      if (appState.puzzle.selectedSlot === null) {
        appState.puzzle.selectedSlot = slotIdx;
        renderPuzzleBoard();
      } else if (appState.puzzle.selectedSlot === slotIdx) {
        appState.puzzle.selectedSlot = null;
        renderPuzzleBoard();
      } else {
        const fromSlot = appState.puzzle.selectedSlot;
        appState.puzzle.selectedSlot = null;
        swapPuzzleSlots(fromSlot, slotIdx);
      }
    });

    boardEl.appendChild(tileBtn);
  });

  document.getElementById("puzzle-moves").textContent = String(appState.puzzle.moves);
  document.getElementById("puzzle-matched").textContent = `${matchedCount} / ${total}`;
}

function swapPuzzleSlots(slotA, slotB) {
  const b = appState.puzzle.board;
  [b[slotA], b[slotB]] = [b[slotB], b[slotA]];
  appState.puzzle.moves += 1;

  const isSolved = b.every((pieceId, idx) => pieceId === idx);
  if (isSolved) {
    appState.puzzle.solved = true;
    renderPuzzleBoard();
    onPuzzleSolved();
  } else {
    renderPuzzleBoard();
  }
}

function onPuzzleSolved() {
  completeLevel(2);
  launchCelebrationBurst("confetti");
  const banner = document.getElementById("puzzle-win-banner");
  document.getElementById("puzzle-win-stats").textContent =
    `You restored the memory in ${appState.puzzle.moves} moves! Level 3 is now unlocked!`;
  banner.classList.remove("hidden");
  showToast("Memory Jigsaw Solved! Chapter 3 is unlocked 🎉");
}

/* ==========================================================================
   LEVEL 3: HOW WELL DO YOU KNOW ME? (Quiz)
   ========================================================================== */
function initLevel3Quiz() {
  appState.quiz.answers = new Array(CONFIG.quizQuestions.length).fill(null);

  document.getElementById("btn-quiz-prev").addEventListener("click", () => {
    if (appState.quiz.currentIndex > 0) {
      appState.quiz.currentIndex -= 1;
      renderQuizQuestion();
    }
  });

  document.getElementById("btn-quiz-next").addEventListener("click", () => {
    if (appState.quiz.currentIndex < CONFIG.quizQuestions.length - 1) {
      appState.quiz.currentIndex += 1;
      renderQuizQuestion();
    } else {
      showQuizResults();
    }
  });

  document.getElementById("btn-quiz-retake").addEventListener("click", () => {
    appState.quiz = {
      currentIndex: 0,
      answers: new Array(CONFIG.quizQuestions.length).fill(null),
      score: 0
    };
    document.getElementById("quiz-results-card").classList.add("hidden");
    document.getElementById("quiz-card").classList.remove("hidden");
    renderQuizQuestion();
  });

  document.getElementById("btn-complete-l3").addEventListener("click", () => {
    completeLevel(3);
    showToast("Quiz Completed! Chapter 4: Secret Treasure Hunt unlocked ✨");
    navigateTo("map");
  });

  renderQuizQuestion();
}

function renderQuizQuestion() {
  const total = CONFIG.quizQuestions.length;
  const idx = appState.quiz.currentIndex;
  const q = CONFIG.quizQuestions[idx];
  const chosen = appState.quiz.answers[idx];

  document.getElementById("quiz-progress-text").textContent = `Question ${idx + 1} of ${total}`;
  document.getElementById("quiz-progress-fill").style.width = `${((idx + 1) / total) * 100}%`;

  const currentScore = appState.quiz.answers.reduce((acc, ans, i) => {
    return acc + (ans === CONFIG.quizQuestions[i].correctIndex ? 1 : 0);
  }, 0);
  appState.quiz.score = currentScore;
  document.getElementById("quiz-score-pill").textContent = `Score: ${currentScore}`;

  document.getElementById("quiz-question-text").textContent = q.question;

  const optionsWrap = document.getElementById("quiz-options");
  optionsWrap.innerHTML = "";
  const letters = ["A", "B", "C", "D"];

  q.options.forEach((optText, optIdx) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "quiz-option-btn";
    btn.innerHTML = `<span class="option-letter">${letters[optIdx] || optIdx + 1}</span><span>${escapeHtml(optText)}</span>`;

    if (chosen !== null) {
      btn.disabled = true;
      if (optIdx === q.correctIndex) btn.classList.add("is-correct");
      else if (optIdx === chosen) btn.classList.add("is-wrong");
    } else {
      btn.addEventListener("click", () => {
        appState.quiz.answers[idx] = optIdx;
        renderQuizQuestion();
      });
    }
    optionsWrap.appendChild(btn);
  });

  const feedback = document.getElementById("quiz-feedback");
  if (chosen !== null) {
    feedback.classList.remove("hidden", "correct", "wrong");
    if (chosen === q.correctIndex) {
      feedback.classList.add("correct");
      feedback.textContent = `✨ Spot on! ${q.note}`;
    } else {
      feedback.classList.add("wrong");
      feedback.textContent = `💜 Close! The best answer was "${q.options[q.correctIndex]}". ${q.note}`;
    }
  } else {
    feedback.classList.add("hidden");
  }

  document.getElementById("btn-quiz-prev").disabled = idx === 0;
  const nextBtn = document.getElementById("btn-quiz-next");
  nextBtn.disabled = chosen === null;
  nextBtn.innerHTML =
    idx === total - 1
      ? `<span>See Final Score</span><span aria-hidden="true">✨</span>`
      : `<span>Next Question</span><span aria-hidden="true">→</span>`;
}

function showQuizResults() {
  const total = CONFIG.quizQuestions.length;
  const score = appState.quiz.score;
  const ratio = score / total;

  document.getElementById("quiz-card").classList.add("hidden");
  document.getElementById("quiz-results-card").classList.remove("hidden");
  document.getElementById("quiz-final-score").textContent = `${score} / ${total}`;

  let tier = "Sweetest Sister Award 💖";
  if (ratio === 1) tier = "100% Soulmate Sisters! 👑";
  else if (ratio >= 0.75) tier = "Best Friends Forever! ✨";
  else if (ratio >= 0.5) tier = "Heart of Gold Sister! 🌸";

  document.getElementById("quiz-result-badge").textContent = tier;
  document.getElementById("quiz-emotional-message").textContent = CONFIG.quizSurpriseMessage;

  if (ratio >= 0.5) launchCelebrationBurst("confetti");
}

/* ==========================================================================
   LEVEL 4: THE SECRET TREASURE HUNT
   ========================================================================== */
function initTreasureHunt() {
  const chest = document.getElementById("treasure-chest");
  chest.classList.remove("is-open");
  document.getElementById("treasure-clue-panel").classList.remove("hidden");
  document.getElementById("treasure-reveal-panel").classList.add("hidden");
  document.getElementById("treasure-secret-message").textContent = CONFIG.treasureSecretMessage;
  renderTreasureClue();
}

function initLevel4Events() {
  initTreasureHunt();

  document.getElementById("treasure-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const input = document.getElementById("treasure-answer-input");
    const feedback = document.getElementById("treasure-feedback");
    const userAns = input.value.trim().toLowerCase();

    if (!userAns) {
      feedback.className = "treasure-feedback error";
      feedback.textContent = "Type your answer before unlocking the seal!";
      feedback.classList.remove("hidden");
      return;
    }

    const clue = CONFIG.treasureClues[appState.treasure.currentClue];
    const isCorrect = clue.answers.some((ans) => ans.toLowerCase() === userAns);

    if (isCorrect) {
      appState.treasure.solvedCount += 1;
      input.value = "";
      document.getElementById("treasure-hint-box").classList.add("hidden");

      if (appState.treasure.currentClue < CONFIG.treasureClues.length - 1) {
        feedback.className = "treasure-feedback success";
        feedback.textContent = "✨ Clue unlocked! Advancing to the next riddle...";
        feedback.classList.remove("hidden");
        setTimeout(() => {
          appState.treasure.currentClue += 1;
          renderTreasureClue();
        }, 650);
      } else {
        openTreasureChest();
      }
    } else {
      feedback.className = "treasure-feedback error";
      feedback.textContent = "Not quite that word—try again or peek at the hint!";
      feedback.classList.remove("hidden");
    }
  });

  document.getElementById("btn-treasure-hint").addEventListener("click", () => {
    const clue = CONFIG.treasureClues[appState.treasure.currentClue];
    const hintBox = document.getElementById("treasure-hint-box");
    hintBox.textContent = `💡 Hint: ${clue.hint}`;
    hintBox.classList.toggle("hidden");
  });

  document.getElementById("btn-complete-l4").addEventListener("click", () => {
    completeLevel(4);
    showToast("Treasure Claimed! Chapter 5: Our Special Moments unlocked ✨");
    navigateTo("map");
  });
}

function renderTreasureClue() {
  const total = CONFIG.treasureClues.length;
  const idx = appState.treasure.currentClue;
  const clue = CONFIG.treasureClues[idx];

  document.getElementById("clue-number-badge").textContent = `Clue ${idx + 1} of ${total}`;
  document.getElementById("clue-title").textContent = clue.title;
  document.getElementById("clue-prompt").textContent = clue.prompt;
  document.getElementById("treasure-hint-box").classList.add("hidden");
  document.getElementById("treasure-feedback").classList.add("hidden");

  const dotsWrap = document.getElementById("treasure-dots");
  dotsWrap.innerHTML = "";
  for (let i = 0; i < total; i++) {
    const dot = document.createElement("span");
    dot.className = "clue-dot";
    if (i < appState.treasure.solvedCount) dot.classList.add("is-solved");
    else if (i === idx) dot.classList.add("is-active");
    dotsWrap.appendChild(dot);
  }
}

function openTreasureChest() {
  const total = CONFIG.treasureClues.length;
  appState.treasure.solvedCount = total;
  renderTreasureClue();

  document.getElementById("treasure-chest").classList.add("is-open");
  document.getElementById("treasure-clue-panel").classList.add("hidden");
  document.getElementById("treasure-reveal-panel").classList.remove("hidden");
  launchCelebrationBurst("confetti");
}

/* ==========================================================================
   LEVEL 5: OUR SPECIAL MOMENTS (Slideshow + Timeline)
   ========================================================================== */
function initLevel5Moments() {
  const timelineWrap = document.getElementById("moments-timeline");
  const dotsWrap = document.getElementById("moments-dots");
  timelineWrap.innerHTML = "";
  dotsWrap.innerHTML = "";

  CONFIG.specialMoments.forEach((m, idx) => {
    const item = document.createElement("button");
    item.type = "button";
    item.className = "timeline-item";
    item.setAttribute("role", "listitem");
    item.innerHTML = `
      <span class="timeline-item-date">${escapeHtml(m.date)}</span>
      <span class="timeline-item-title">${escapeHtml(m.title)}</span>
    `;
    item.addEventListener("click", () => {
      appState.moments.index = idx;
      renderMomentsSlide();
    });
    timelineWrap.appendChild(item);

    const dot = document.createElement("button");
    dot.type = "button";
    dot.className = "moment-dot";
    dot.setAttribute("aria-label", `Jump to moment ${idx + 1}`);
    dot.addEventListener("click", () => {
      appState.moments.index = idx;
      renderMomentsSlide();
    });
    dotsWrap.appendChild(dot);
  });

  document.getElementById("btn-moments-prev").addEventListener("click", () => {
    const len = CONFIG.specialMoments.length;
    appState.moments.index = (appState.moments.index - 1 + len) % len;
    renderMomentsSlide();
  });

  document.getElementById("btn-moments-next").addEventListener("click", () => {
    const len = CONFIG.specialMoments.length;
    appState.moments.index = (appState.moments.index + 1) % len;
    renderMomentsSlide();
  });

  const playPauseBtn = document.getElementById("btn-moments-playpause");
  playPauseBtn.addEventListener("click", () => {
    if (appState.moments.isPlaying) {
      appState.moments.isPlaying = false;
      stopMomentsAutoplay();
    } else {
      appState.moments.isPlaying = true;
      startMomentsAutoplay();
    }
    updateMomentsPlayUI();
  });

  document.getElementById("btn-complete-l5").addEventListener("click", () => {
    stopMomentsAutoplay();
    completeLevel(5);
    showToast("Chapter 5 Complete! Chapter 6: The Secret Message unlocked ✨");
    navigateTo("map");
  });

  renderMomentsSlide();
}

function renderMomentsSlide() {
  const idx = appState.moments.index;
  const moment = CONFIG.specialMoments[idx];
  const photoIdx = Math.min(CONFIG.photos.length - 1, Math.max(0, moment.photoIndex));
  const photo = getPhotoItem(photoIdx);

  const mediaWrap = document.getElementById("moments-media-wrap");
  mediaWrap.innerHTML = "";
  const img = document.createElement("img");
  img.src = photo.src;
  img.alt = moment.title;
  img.addEventListener("error", () => {
    img.remove();
    mediaWrap.appendChild(createStyledFallbackElement(photoIdx, moment.title));
  });
  mediaWrap.appendChild(img);

  document.getElementById("moments-date-tag").textContent = moment.date;
  document.getElementById("moments-title").textContent = moment.title;
  document.getElementById("moments-caption").textContent = moment.caption;

  document.querySelectorAll("#moments-timeline .timeline-item").forEach((el, i) => {
    el.classList.toggle("active", i === idx);
  });
  document.querySelectorAll("#moments-dots .moment-dot").forEach((el, i) => {
    el.classList.toggle("active", i === idx);
  });
}

function startMomentsAutoplay() {
  stopMomentsAutoplay();
  appState.moments.timer = setInterval(() => {
    const len = CONFIG.specialMoments.length;
    appState.moments.index = (appState.moments.index + 1) % len;
    renderMomentsSlide();
  }, 4200);
  updateMomentsPlayUI();
}

function stopMomentsAutoplay() {
  if (appState.moments.timer) {
    clearInterval(appState.moments.timer);
    appState.moments.timer = null;
  }
  updateMomentsPlayUI();
}

function updateMomentsPlayUI() {
  const btn = document.getElementById("btn-moments-playpause");
  const icon = document.getElementById("moments-play-icon");
  const label = document.getElementById("moments-play-label");
  if (!btn) return;
  btn.setAttribute("aria-pressed", String(appState.moments.isPlaying));
  icon.textContent = appState.moments.isPlaying ? "⏸" : "▶";
  label.textContent = appState.moments.isPlaying ? "Pause Slideshow" : "Play Slideshow";
}

/* ==========================================================================
   LEVEL 6: THE SECRET MESSAGE (Password Vault)
   ========================================================================== */
function initLevel6Vault() {
  const input = document.getElementById("secret-code-input");
  const toggleBtn = document.getElementById("btn-toggle-code-visibility");
  const form = document.getElementById("secret-code-form");
  const errEl = document.getElementById("secret-code-error");

  document.getElementById("secret-message-body").textContent = CONFIG.secretMessage;

  toggleBtn.addEventListener("click", () => {
    input.type = input.type === "password" ? "text" : "password";
  });

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const entered = input.value.trim().toUpperCase();
    const expected = String(CONFIG.secretCode).trim().toUpperCase();

    if (entered === expected) {
      appState.vaultUnlocked = true;
      errEl.classList.add("hidden");
      document.getElementById("vault-locked-view").classList.add("hidden");
      document.getElementById("vault-unlocked-view").classList.remove("hidden");
      launchCelebrationBurst("confetti");
    } else {
      errEl.textContent = "Oops! That isn't the magic code yet. Try LOVE30 ✨";
      errEl.classList.remove("hidden");
      input.focus();
    }
  });

  document.getElementById("btn-complete-l6").addEventListener("click", () => {
    completeLevel(6);
    showToast("Secret Vault Unlocked! Welcome to The Grand Birthday Finale! 🎆");
    navigateTo("level-7");
  });
}

function resetVaultUI() {
  const input = document.getElementById("secret-code-input");
  if (input) input.value = "";
  document.getElementById("secret-code-error").classList.add("hidden");
  document.getElementById("vault-locked-view").classList.remove("hidden");
  document.getElementById("vault-unlocked-view").classList.add("hidden");
}

/* ==========================================================================
   LEVEL 7: THE GRAND BIRTHDAY FINALE (Cake, Fireworks, Letter)
   ========================================================================== */
let finaleEventsBound = false;

function initFinaleView() {
  if (!finaleEventsBound) {
    finaleEventsBound = true;
    renderCakeCandles();
    initLetterEnvelope();

    document.getElementById("btn-launch-fireworks").addEventListener("click", () => {
      launchCelebrationBurst("fireworks");
    });

    document.getElementById("btn-blow-candles").addEventListener("click", blowAllCandles);
    document.getElementById("btn-relight-candles").addEventListener("click", () => {
      appState.cake.blownCount = 0;
      renderCakeCandles();
      document.getElementById("cake-wish-banner").classList.add("hidden");
      document.getElementById("btn-blow-candles").classList.remove("hidden");
      document.getElementById("btn-relight-candles").classList.add("hidden");
    });

    document.getElementById("btn-complete-finale").addEventListener("click", () => {
      completeLevel(7);
      launchCelebrationBurst("fireworks");
      showToast("Happy Birthday! Quest 100% Completed! 👑");
      setTimeout(() => navigateTo("map"), 700);
    });
  }

  // Trigger joyful fireworks arrival burst
  launchCelebrationBurst("fireworks");
}

function renderCakeCandles() {
  const row = document.getElementById("candles-row");
  row.innerHTML = "";
  for (let i = 0; i < appState.cake.totalCandles; i++) {
    const candle = document.createElement("button");
    candle.type = "button";
    candle.className = "candle";
    candle.setAttribute("aria-label", `Birthday candle ${i + 1}. Click to blow out.`);
    candle.innerHTML = `<span class="candle-flame"></span><span class="candle-wick"></span>`;
    candle.addEventListener("click", () => {
      if (candle.classList.contains("is-blown")) return;
      candle.classList.add("is-blown");
      appState.cake.blownCount += 1;
      if (appState.cake.blownCount >= appState.cake.totalCandles) {
        onAllCandlesBlown();
      }
    });
    row.appendChild(candle);
  }
}

function blowAllCandles() {
  const candles = document.querySelectorAll("#candles-row .candle");
  candles.forEach((c, idx) => {
    setTimeout(() => c.classList.add("is-blown"), idx * 75);
  });
  appState.cake.blownCount = appState.cake.totalCandles;
  setTimeout(onAllCandlesBlown, candles.length * 75 + 150);
}

function onAllCandlesBlown() {
  document.getElementById("cake-wish-banner").classList.remove("hidden");
  document.getElementById("btn-blow-candles").classList.add("hidden");
  document.getElementById("btn-relight-candles").classList.remove("hidden");
  launchCelebrationBurst("fireworks");
}

function initLetterEnvelope() {
  document.getElementById("birthday-letter-content").textContent = CONFIG.birthdayLetter;
  const envelope = document.getElementById("letter-envelope");
  const paper = document.getElementById("birthday-letter-paper");

  document.getElementById("btn-open-letter").addEventListener("click", () => {
    envelope.classList.add("is-opening");
    setTimeout(() => {
      envelope.classList.add("hidden");
      paper.classList.remove("hidden");
      launchCelebrationBurst("confetti");
    }, 380);
  });
}

/* ==========================================================================
   Atmospheric Starfield, Floating Hearts & Butterflies, Confetti & Fireworks
   ========================================================================== */
function initStarfield() {
  const canvas = document.getElementById("starfield-canvas");
  const ctx = canvas.getContext("2d");
  let stars = [];

  const resize = () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    const count = Math.min(110, Math.floor((canvas.width * canvas.height) / 14000));
    stars = Array.from({ length: count }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: Math.random() * 1.8 + 0.4,
      alpha: Math.random(),
      delta: (Math.random() * 0.015 + 0.005) * (Math.random() < 0.5 ? 1 : -1),
      color: Math.random() < 0.3 ? "#fbcfe8" : Math.random() < 0.5 ? "#e9d5ff" : "#ffffff"
    }));
  };

  const draw = () => {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    for (const s of stars) {
      s.alpha += s.delta;
      if (s.alpha <= 0.15 || s.alpha >= 1) s.delta *= -1;
      ctx.globalAlpha = Math.max(0.1, Math.min(1, s.alpha));
      ctx.fillStyle = s.color;
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
    requestAnimationFrame(draw);
  };

  window.addEventListener("resize", resize);
  resize();
  draw();
}

function initFloatingHeartsAndButterflies() {
  const container = document.getElementById("floating-elements");
  const total = 14;
  for (let i = 0; i < total; i++) {
    const isButterfly = i % 4 === 0;
    const el = isButterfly ? document.createElement("img") : document.createElement("span");
    el.className = `float-particle ${isButterfly ? "float-butterfly" : "float-heart"}`;

    if (isButterfly) {
      el.src = "assets/icons/butterfly.svg";
      el.alt = "";
    } else {
      el.textContent = i % 2 === 0 ? "💖" : "💗";
      el.style.fontSize = `${14 + (i % 4) * 5}px`;
    }

    el.style.left = `${(i * 7.3 + 4) % 94}%`;
    el.style.animationDuration = `${11 + (i % 6) * 2.5}s`;
    el.style.animationDelay = `${-(i * 1.9)}s`;
    container.appendChild(el);
  }
}

let celebrationParticles = [];
let celebrationAnimRunning = false;

function launchCelebrationBurst(mode = "confetti") {
  const canvas = document.getElementById("celebration-canvas");
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  const colors = ["#f472b6", "#c084fc", "#fde047", "#fb7185", "#e879f9", "#ffffff"];

  if (mode === "fireworks") {
    const bursts = 4;
    for (let b = 0; b < bursts; b++) {
      const cx = canvas.width * (0.2 + Math.random() * 0.6);
      const cy = canvas.height * (0.18 + Math.random() * 0.35);
      for (let i = 0; i < 42; i++) {
        const angle = (Math.PI * 2 * i) / 42 + Math.random() * 0.12;
        const speed = 2.5 + Math.random() * 5.2;
        celebrationParticles.push({
          x: cx,
          y: cy,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          size: 3 + Math.random() * 3.5,
          color: colors[Math.floor(Math.random() * colors.length)],
          life: 1,
          decay: 0.014 + Math.random() * 0.01,
          gravity: 0.08,
          isConfetti: false
        });
      }
    }
  } else {
    for (let i = 0; i < 110; i++) {
      celebrationParticles.push({
        x: Math.random() * canvas.width,
        y: -20 - Math.random() * 140,
        vx: (Math.random() - 0.5) * 4,
        vy: 2.5 + Math.random() * 4.5,
        size: 6 + Math.random() * 6,
        color: colors[Math.floor(Math.random() * colors.length)],
        life: 1,
        decay: 0.006 + Math.random() * 0.004,
        gravity: 0.05,
        isConfetti: true,
        rot: Math.random() * Math.PI * 2
      });
    }
  }

  if (!celebrationAnimRunning) {
    celebrationAnimRunning = true;
    tickCelebration();
  }
}

function tickCelebration() {
  const canvas = document.getElementById("celebration-canvas");
  const ctx = canvas.getContext("2d");
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  celebrationParticles = celebrationParticles.filter((p) => p.life > 0);

  for (const p of celebrationParticles) {
    p.x += p.vx;
    p.y += p.vy;
    p.vy += p.gravity;
    p.life -= p.decay;

    ctx.save();
    ctx.globalAlpha = Math.max(0, p.life);
    ctx.fillStyle = p.color;
    if (p.isConfetti) {
      p.rot += 0.1;
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.fillRect(-p.size / 2, -p.size / 4, p.size, p.size / 2);
    } else {
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  if (celebrationParticles.length > 0) {
    requestAnimationFrame(tickCelebration);
  } else {
    celebrationAnimRunning = false;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
  }
}

/* ==========================================================================
   Bootstrap Application
   ========================================================================== */
document.addEventListener("DOMContentLoaded", () => {
  applyPersonalisation();
  initStarfield();
  initFloatingHeartsAndButterflies();
  initMusicSystem();
  initMapControls();
  initLevel1Gallery();
  initLevel2Controls();
  initLevel3Quiz();
  initLevel4Events();
  initLevel5Moments();
  initLevel6Vault();
  updateHudProgress();
  renderAdventureMap();

  const initialView = resolveInitialView();
  activateViewDom(initialView);
  saveCurrentView(initialView, false);

  window.addEventListener("popstate", () => {
    const target = resolveInitialView();
    activateViewDom(target);
    try {
      localStorage.setItem(VIEW_STORAGE_KEY, target);
    } catch {
      // Ignore storage errors
    }
  });
});
