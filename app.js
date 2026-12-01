/**
 * AD Music PWA — Complete Engine v7.4.1 (Clean Single-File Release)
 */

const GAS_WEBAPP_URL = "https://script.google.com/macros/s/AKfycbwSr-j8h-BR8mgzU2c-9K0yuLokz7qcTAV8uxsW3ih8XLOADPCamdIg6OxIt7sNsZqQ/exec";
const APP_VERSION = "v7.3.1";

const LANGUAGES = ["All", "Hindi", "Marathi", "Punjabi", "English", "South", "Bengali"];
const CATEGORIES = [
  "All",
  "Bollywood / Hits",
  "90s Retro",
  "Romantic",
  "Party / DJ",
  "Hip-Hop / Pop",
  "8D / Chill / Bhakti"
];

const TAG_LANG_MAP = {
  HI: "Hindi", MR: "Marathi", PB: "Punjabi", EN: "English", SO: "South", BN: "Bengali"
};

const TAG_CAT_MAP = {
  BW: "Bollywood / Hits",
  "90": "90s Retro",
  RM: "Romantic",
  DJ: "Party / DJ",
  HP: "Hip-Hop / Pop",
  "8D": "8D / Chill / Bhakti",
  BH: "8D / Chill / Bhakti"
};

const DEFAULT_RADIOS = [
  { id: "rad_1", name: "Radio City Hindi", lang: "Hindi", genre: "Bollywood • 96 Kbps", streamUrl: "https://stream.zeno.fm/9phrkb1e3v8uv", info: "", active: true },
  { id: "rad_2", name: "Radio Mirchi 98.3 FM", lang: "Hindi", genre: "98.3 FM • Bollywood Hits", streamUrl: "https://stream.zeno.fm/wgaznsmt92quv", info: "", active: true },
  { id: "rad_3", name: "Ishq FM", lang: "Hindi", genre: "104.8 FM • Romantic Bollywood", streamUrl: "https://drive.uber.radio/uber/bollywoodlove/icecast.audio", info: "", active: true },
  { id: "rad_4", name: "AIR FM Rainbow Delhi", lang: "Hindi", genre: "107.1 FM • Pop & Classics", streamUrl: "https://radioindia.net/in/fmrainbowdelhi/icecast.audio", info: "", active: true },
  { id: "rad_5", name: "AIR FM Gold Delhi", lang: "Hindi", genre: "100.1 FM • Retro & News", streamUrl: "https://new.radiosolo.ru/in/fmgolddelhi/icecast.audio", info: "", active: true },
  { id: "rad_6", name: "90s Bollywood Retro", lang: "Hindi", genre: "Web Radio • 90s Evergreen", streamUrl: "https://stream.zeno.fm/f3wvbbqmdg8uv", info: "", active: true },
  { id: "rad_7", name: "Red FM 93.5", lang: "Hindi", genre: "93.5 FM • 64 Kbps", streamUrl: "https://stream.zeno.fm/0r0xa792kwzuv", info: "", active: true },
  { id: "rad_8", name: "Bangla Live FM", lang: "Bengali", genre: "Web Radio • Bengali Hits", streamUrl: "https://stream.zeno.fm/dbstwo3dvhhtv", info: "", active: true },
  { id: "rad_9", name: "Radio City Tamil", lang: "South", genre: "Web Radio • Tamil 64 Kbps", streamUrl: "https://radios.crabdance.com:8002/5", info: "", active: true },
  { id: "rad_10", name: "Suryan FM 93.5", lang: "South", genre: "93.5 FM • Tamil & Folk", streamUrl: "https://radios.crabdance.com:8002/2", info: "", active: true },
  { id: "rad_11", name: "94.3 Club FM", lang: "South", genre: "94.3 FM • Malayalam", streamUrl: "https://strw3.openstream.co/1452", info: "", active: true },
  { id: "rad_12", name: "Mohammed Rafi Radio", lang: "Hindi", genre: "Web Radio • Retro Legend", streamUrl: "https://stream.zeno.fm/2xx62x8ztm0uv", info: "", active: true },
  { id: "rad_13", name: "Kishore Kumar Radio", lang: "Hindi", genre: "Web Radio • Retro Legend", streamUrl: "https://stream.zeno.fm/0ghtfp8ztm0uv", info: "", active: true },
  { id: "rad_14", name: "Radio Lata Mangeshkar", lang: "Hindi", genre: "Web Radio • 128 Kbps", streamUrl: "https://stream.zeno.fm/87xam8pf7tzuv", info: "", active: true },
  { id: "rad_15", name: "Hits Of Bollywood", lang: "Hindi", genre: "Web Radio • 128 Kbps", streamUrl: "https://stream.zeno.fm/a2gyqzwpwfeuv", info: "", active: true },
  { id: "rad_16", name: "New Hits of Bollywood", lang: "Hindi", genre: "Web Radio • 128 Kbps", streamUrl: "https://stream.zeno.fm/rqqps6cbe3quv", info: "", active: true },
  { id: "rad_17", name: "Radio Hungama Evergreen Bollywood", lang: "Hindi", genre: "Web Radio • 96 Kbps", streamUrl: "https://server.mixify.in:8010/radio.mp3", info: "", active: true },
  { id: "rad_18", name: "Non Stop Hindi Radio", lang: "Hindi", genre: "Web Radio • 64 Kbps", streamUrl: "https://s5.voscast.com:8217/stream", info: "", active: true },
  { id: "rad_19", name: "Radio Hungama 90s Once Again", lang: "Hindi", genre: "Web Radio • 96 Kbps", streamUrl: "https://stream.zeno.fm/rm4i9pdex3cuv", info: "", active: true },
  { id: "rad_20", name: "Radio Retro Bollywood", lang: "Hindi", genre: "Web Radio • 128 Kbps", streamUrl: "https://stream.zeno.fm/g372rxef798uv", info: "", active: true },
  { id: "rad_21", name: "Bollywood Radio and Beyond", lang: "Hindi", genre: "Web Radio • 128 Kbps", streamUrl: "https://s6.yesstreaming.net/proxy/john1237?mp=/live", info: "", active: true },
  { id: "rad_22", name: "Hindi Desi Bollywood Evergreen Hits", lang: "Hindi", genre: "Web Radio • Desi Classics", streamUrl: "https://cast2.asurahosting.com/proxy/hindides/stream", info: "", active: true },
  { id: "rad_23", name: "Hindi Desi Bollywood Evergreen Hits - Ch 2", lang: "Hindi", genre: "Web Radio • Desi Classics", streamUrl: "https://eu1.reliastream.com/proxy/hindi?mp=/stream", info: "", active: true },
  { id: "rad_24", name: "Telugu NRI Radio", lang: "South", genre: "Web Radio • Tollywood", streamUrl: "https://cast5.asurahosting.com:2199/proxy/telugunr?mp=/stream", info: "", active: true },
  { id: "rad_25", name: "Kiss FM", lang: "English", genre: "Web Radio • English & Pop", streamUrl: "https://srv02.onlineradio.voaplus.com/kissfm", info: "", active: true },
  { id: "rad_26", name: "Gold FM Live", lang: "English", genre: "93.0 FM • 96 Kbps", streamUrl: "https://radio.lotustechnologieslk.net:2020/stream/goldfmgarden", info: "", active: true },
  { id: "rad_27", name: "Radio Namkin", lang: "Hindi", genre: "Web Radio • 128 Kbps", streamUrl: "https://stream-19.zeno.fm/84h7fsbaqv5tv", info: "", active: true },
  { id: "rad_28", name: "Radio Olive Retro", lang: "Hindi", genre: "106.3 FM • Bollywood Retro", streamUrl: "https://playerservices.streamtheworld.com/api/livestream-redirect/RADIO_OLIVE_RETRO_S03AAC.aac", info: "", active: true },
  { id: "rad_29", name: "Hindvani", lang: "Hindi", genre: "91.5 FM • Hindi & Community", streamUrl: "https://edge.iono.fm/xice/129_medium.aac", info: "", active: true },
  { id: "rad_30", name: "Radio Beat Retro", lang: "South", genre: "Web Radio • Tamil Retro", streamUrl: "https://listen.openstream.co/4732/audio", info: "", active: true },
  { id: "rad_31", name: "Mirchi SA", lang: "Hindi", genre: "Web Radio • Bollywood & Pop", streamUrl: "https://vm65162.streamerr.co/listen/mirchi/radio.mp3", info: "", active: true },
  { id: "rad_32", name: "Megazone South", lang: "South", genre: "Web Radio • Bollywood & Tamil", streamUrl: "https://vm65162.streamerr.co/listen/megazone_south/radio.mp3", info: "", active: true },
  { id: "rad_33", name: "CINA Radio 1650 AM", lang: "Punjabi", genre: "88.9 FM / 1650 AM", streamUrl: "https://ice8.securenetsystems.net/CINA", info: "", active: true },
  { id: "rad_34", name: "Janvani 90.8 FM", lang: "South", genre: "90.8 FM • Community", streamUrl: "https://radiosavre.com:8060/radio.mp3", info: "", active: true },
  { id: "rad_35", name: "Humm FM", lang: "Hindi", genre: "104.2 FM / 702 AM • Bollywood", streamUrl: "https://digitalstreams.mediaworks.nz/humm_net_icy", info: "", active: true },
  { id: "rad_36", name: "Ente Radio", lang: "South", genre: "91.2 FM • Community", streamUrl: "https://cast1.my-control-panel.com/proxy/enteradio/stream", info: "", active: true }
];

const DB_NAME = "admusic_offline_db";
const DB_STORE = "audio_blobs";
const MAX_OFFLINE_SONGS = 45;
const PRO_STORAGE_KEY = "ad_music_pro_audio_v1";

let autoCacheRunToken = 0;
let chainReordered = false;
let dspWired = false;
let subBassFilter = null;
let beatMonitorStarted = false;
let beatFreqData = null;
let sleepInterval = null;
let sleepEndTime = 0;
let visCanvas, visCtx, visAnimId, visPhase = 0;
let delayNode, feedbackGain, wetGain, splitter, merger, sideDelayL, sideDelayR, stereoWetGain;
let adminUsersCache = [];

const recentAutoDjHistory = [];

function escapeHtmlText(str) {
  return String(str || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function getDeviceId() {
  let devId = localStorage.getItem("admusic_device_id");
  if (!devId) {
    devId = "DEV-" + Math.random().toString(36).slice(2, 10).toUpperCase() + "-" + Date.now().toString(36).toUpperCase();
    localStorage.setItem("admusic_device_id", devId);
  }
  return devId;
}

const savedCapRaw = localStorage.getItem("admusic_master_vol_cap");

const state = {
  user: JSON.parse(localStorage.getItem("admusic_user") || "null"),
  deviceId: getDeviceId(),
  allSongs: [],
  songs: [],
  radios: [...DEFAULT_RADIOS],
  broadcast: JSON.parse(localStorage.getItem("admusic_last_broadcast") || "null"),
  currentIndex: -1,
  lastSongIndex: 0,
  isRadioMode: false,
  radioIndex: -1,
  radioSkipCount: 0,
  hiddenRadios: new Set(JSON.parse(localStorage.getItem("admusic_hidden_radios") || "[]")),
  favoriteRadios: new Set(JSON.parse(localStorage.getItem("admusic_fav_radios") || "[]")),
  selectedLang: localStorage.getItem("admusic_lang") || "All",
  selectedCategory: localStorage.getItem("admusic_cat") || "All",
  serverReady: false,
  playToken: 0,
  isPlaying: false,
  shuffle: false,
  loop: false,
  favorites: new Set(JSON.parse(localStorage.getItem("admusic_favs") || "[]")),
  offlineIds: new Set(JSON.parse(localStorage.getItem("admusic_offline_ids") || "[]")),
  manualOfflineIds: new Set(JSON.parse(localStorage.getItem("admusic_manual_offline") || "[]")),
  subTab: "all",
  selectedAlbum: null,
  blobCache: new Map(),
  silenceCounter: 0,
  eqGains: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
  acousticGains: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
  activeAcousticMode: "pure",
  bassDb: 0,
  trebleDb: 0,
  smartBeatBass: false,
  crossfadeSec: 3,
  autoDjEnabled: localStorage.getItem("ad_music_autodj") === "1",
  masterVolumeCap: savedCapRaw !== null ? Math.max(0, Math.min(100, Number(savedCapRaw))) : 100
};

const audio = new Audio();
audio.crossOrigin = "anonymous";
audio.preload = "none";
const radioAudio = new Audio();
radioAudio.preload = "none";

let audioCtx, sourceNode, gainNode, compressorNode, analyserNode;
const eqFilters = [];
const EQ_FREQS = [31, 62, 125, 250, 500, 1000, 2000, 4000, 8000, 16000];
const EQ_LABELS = ["31", "62", "125", "250", "500", "1k", "2k", "4k", "8k", "16k"];

const EQ_PRESETS = {
  normal: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
  dance: [14, 11, 6, 1, -4, 2, 7, 11, 13, 14],
  folk: [8, 6, 2, 4, 7, 5, 2, 5, 7, 6],
  hiphop: [16, 13, 8, 3, -4, -2, 4, 7, 10, 11],
  pop: [-3, 2, 7, 10, 7, 2, -2, 6, 9, 12]
};

const ACOUSTIC_PRESETS = {
  pure: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
  solid: [15, 12, 8, 3, -2, -2, 2, 3, 3, 2],
  around: [10, 7, 2, -7, -6, 3, 9, 12, 14, 13],
  strong: [16, 14, 9, 3, 0, 4, 9, 12, 14, 13],
  steady: [6, 5, 3, 3, 2, 2, 3, 5, 5, 6],
  resonant: [12, 9, 3, -4, -5, 6, 10, 9, 8, 9],
  amiable: [5, 7, 7, 6, 4, 3, 4, 3, -1, -3],
  tall: [-5, -3, 0, 3, 6, 9, 12, 15, 16, 17],
  color: [10, 7, -3, 6, 9, 5, 8, 12, 11, 12],
  crisp: [-6, -4, -1, 3, 6, 9, 13, 16, 17, 16],
  bright: [-5, -2, 2, 5, 7, 9, 12, 15, 17, 17],
  express: [13, 10, 5, 6, 8, 6, 9, 12, 11, 10]
};

/* ==================== INITIALIZATION ==================== */
document.addEventListener("DOMContentLoaded", async () => {
  injectStyles();
  await syncOfflineIdsFromDB();
  initEQUI();
  injectSettingsInfoAndMsgCard();
  syncPlayerModeControls(false);
  bindEvents();
  injectServerReadyBar();
  setServerStatus("WAITING");
  initCircularVisualizer();
  initRotaryKnobs();
  injectBeatBassToggle();
  injectProCardInEq();
  injectAutoDjToggleInProCard();
  injectVolumeCloneInEq();
  injectRingtoneButtonInPlayer();
  mountMainVolumeBar();
  setupCircleDancer();
  setupSmoothCrossfade();
  initLockScreenHandlers();
  startBeatRingVisualizer();
  startBeatBassLoop();
  ensureVersionDisplay();
  applyDefaultVol();
  enforceNoBoostAndCap();
  restoreProAudioSettings();

  const savedAccent = localStorage.getItem("admusic_accent");
  if (savedAccent) setAccentColor(savedAccent);

  if (state.user?.role === "ADMIN") {
    injectAdminMasterVolumeBox();
  }

  if (!state.user) {
    document.getElementById("authScreen")?.classList.remove("hidden");
  } else {
    renderProfile();
    loadSongs();
  }
});

function injectStyles() {
  if (document.getElementById("adConsolidatedStyles")) return;
  const style = document.createElement("style");
  style.id = "adConsolidatedStyles";
  style.textContent = `
    html, body, #appShell, .app-shell, .main-content, .tab-view {
      max-width: 100vw !important;
      overflow-x: hidden !important;
      box-sizing: border-box !important;
    }
    .tab-view, #eqTab, #tracksTab, #radioTab, #settingsTab {
      padding-bottom: 92px !important;
    }
    .nav-tabs, .top-tabs, [class*="top-nav"] {
      display: flex !important;
      width: 100% !important;
      max-width: 100% !important;
      gap: 4px !important;
      padding: 4px 6px !important;
      box-sizing: border-box !important;
    }
    .nav-tab {
      flex: 1 1 0 !important;
      min-width: 0 !important;
      padding: 7px 4px !important;
      font-size: 11.5px !important;
      white-space: nowrap !important;
      overflow: hidden !important;
      text-overflow: ellipsis !important;
    }
    #toast {
      top: 64px !important;
      bottom: auto !important;
      pointer-events: none !important;
      z-index: 9999 !important;
    }
    .album-item {
      transition: transform 0.18s ease, box-shadow 0.25s ease, border-color 0.25s ease, background 0.25s ease;
    }
    .album-item:active { transform: scale(0.98); }
    .album-item.album-glowing {
      background: linear-gradient(135deg, rgba(0, 245, 212, 0.16), rgba(168, 85, 247, 0.16)) !important;
      border: 1.5px solid #00f5d4 !important;
      box-shadow: 0 0 18px rgba(0, 245, 212, 0.35), inset 0 0 12px rgba(168, 85, 247, 0.2) !important;
    }
    .play-alb-btn.btn-clicked {
      transform: scale(1.22);
      background: #00f5d4 !important;
      color: #041019 !important;
      box-shadow: 0 0 14px #00f5d4;
    }
    .ad-status-dot {
      display: inline-block;
      width: 9px;
      height: 9px;
      border-radius: 50%;
      margin-right: 7px;
      vertical-align: middle;
    }
    .ad-dot-live {
      background: #22c55e;
      box-shadow: 0 0 8px #22c55e, 0 0 14px #22c55e;
      animation: adPulseGreen 1.4s infinite ease-out;
    }
    .ad-dot-connecting {
      background: #facc15;
      box-shadow: 0 0 8px #facc15;
      animation: adBlinkYellow 0.75s infinite alternate ease-in-out;
    }
    .ad-dot-offline {
      background: #ef4444;
      box-shadow: 0 0 8px #ef4444, 0 0 14px #ef4444;
      animation: adPulseRed 1s infinite ease-in-out;
    }
    @keyframes adPulseGreen {
      0%   { box-shadow: 0 0 0 0 rgba(34, 197, 94, 0.75); transform: scale(1); }
      70%  { box-shadow: 0 0 0 8px rgba(34, 197, 94, 0); transform: scale(1.12); }
      100% { box-shadow: 0 0 0 0 rgba(34, 197, 94, 0); transform: scale(1); }
    }
    @keyframes adBlinkYellow {
      0%   { opacity: 0.35; transform: scale(0.85); }
      100% { opacity: 1; transform: scale(1.15); }
    }
    @keyframes adPulseRed {
      0%, 100% { opacity: 1; transform: scale(1); }
      50%      { opacity: 0.45; transform: scale(0.9); }
    }
    .ad-chip {
      padding: 5px 12px;
      border-radius: 999px;
      font-size: 11.5px;
      font-weight: 600;
      white-space: nowrap;
      cursor: pointer;
      background: rgba(255, 255, 255, 0.06);
      color: #cbd5e1;
      border: 1px solid rgba(255, 255, 255, 0.12);
      transition: all 0.2s ease;
    }
    .ad-chip.active {
      background: linear-gradient(135deg, #00f5d4, #0284c7);
      color: #041019;
      border-color: #00f5d4;
      box-shadow: 0 0 12px rgba(0, 245, 212, 0.35);
    }
    #eqTab, #eqTab * {
      max-width: 100% !important;
      box-sizing: border-box !important;
    }
    #eqTab .eq-presets {
      display: flex !important;
      flex-direction: row !important;
      flex-wrap: nowrap !important;
      align-items: center !important;
      gap: 5px !important;
      width: 100% !important;
      overflow-x: auto !important;
      overflow-y: hidden !important;
      scrollbar-width: none !important;
    }
    #eqTab .eq-presets::-webkit-scrollbar {
      display: none !important;
    }
    #eqTab .eq-presets .eq-preset-btn {
      flex: 1 1 0 !important;
      min-width: 0 !important;
      padding: 6px 4px !important;
      font-size: 10.5px !important;
      white-space: nowrap !important;
      overflow: hidden !important;
      text-overflow: ellipsis !important;
    }
    #eqTab .ac-grid, #eqTab .ad-pill-row,
    #eqTab [class*="acoustic"] {
      display: flex !important;
      flex-wrap: wrap !important;
      gap: 6px !important;
      width: 100% !important;
    }
    #eqTab .ac-btn, #eqTab .ad-mini-pill {
      flex: 1 1 calc(25% - 6px) !important;
      min-width: 64px !important;
      padding: 7px 5px !important;
      font-size: 11px !important;
      white-space: nowrap !important;
      overflow: hidden !important;
      text-overflow: ellipsis !important;
    }
    #eqBandsGrid {
      display: grid !important;
      grid-template-columns: repeat(10, minmax(0, 1fr)) !important;
      gap: 3px !important;
      width: 100% !important;
    }
    #eqTab .eq-preset-btn, #eqTab .ac-btn {
      position: relative;
      overflow: visible !important;
      transition: transform 0.12s ease, box-shadow 0.25s ease, border-color 0.25s ease;
    }
    #eqTab .eq-preset-btn:active, #eqTab .ac-btn:active { transform: scale(0.93); }
    #eqTab .eq-spark-flash { animation: eqBtnNeonFlash 0.45s ease-out; }
    @keyframes eqBtnNeonFlash {
      0% {
        box-shadow: 0 0 0 0 rgba(192, 132, 252, 0.95), inset 0 0 14px rgba(233, 213, 255, 0.9);
        border-color: #f3e8ff;
      }
      100% { box-shadow: 0 0 18px 6px rgba(168, 85, 247, 0); }
    }
    .ad-purple-spark, .ad-trail-spark, .ad-vol-spark {
      position: fixed;
      border-radius: 50%;
      pointer-events: none;
      z-index: 99999;
      background: radial-gradient(circle, #ffffff 0%, var(--sp-mid, #d8b4fe) 48%, var(--sp-outer, #9333ea) 100%);
      box-shadow: 0 0 8px var(--sp-mid, #c084fc), 0 0 14px var(--sp-outer, #9333ea);
      animation: adSparkFly 0.52s cubic-bezier(0.16, 1, 0.3, 1) forwards;
    }
    .ad-purple-spark { width: 5px; height: 5px; }
    .ad-trail-spark { width: 4.5px; height: 4.5px; }
    .ad-vol-spark { width: 7px; height: 7px; }
    @keyframes adSparkFly {
      0% { opacity: 1; transform: translate(-50%, -50%) scale(1.25); }
      100% { opacity: 0; transform: translate(calc(-50% + var(--dx)), calc(-50% + var(--dy))) scale(0.12); }
    }
    .ad-trail-smoke {
      position: fixed;
      width: 18px;
      height: 18px;
      border-radius: 50%;
      pointer-events: none;
      z-index: 99998;
      background: radial-gradient(circle, var(--sm-core, rgba(192, 132, 252, 0.55)) 0%, rgba(147, 51, 234, 0.15) 55%, transparent 75%);
      filter: blur(4px);
      animation: adTrailSmokeRise 0.75s ease-out forwards;
    }
    @keyframes adTrailSmokeRise {
      0% { opacity: 0.9; transform: translate(-50%, -50%) scale(0.6); }
      100% { opacity: 0; transform: translate(calc(-50% + var(--sx)), calc(-50% - 26px)) scale(2.3); }
    }
    .beat-ring-active {
      box-shadow: 0 0 calc(22px + var(--beat-glow, 0px)) rgba(168, 85, 247, 0.85),
                  0 0 calc(38px + var(--beat-glow, 0px)) rgba(56, 189, 248, 0.55) !important;
      transform: scale(calc(1 + var(--beat-scale, 0)));
      transition: transform 0.06s ease-out, box-shadow 0.06s ease-out !important;
    }
    .ad-pro-card {
      margin: 16px 0 24px;
      padding: 14px;
      border-radius: 16px;
      background: rgba(18, 14, 36, 0.88);
      border: 1px solid rgba(168, 85, 247, 0.35);
      box-shadow: 0 8px 24px rgba(0, 0, 0, 0.35);
    }
    .ad-pro-title {
      font-size: 14px;
      font-weight: 700;
      color: #f3e8ff;
      margin-bottom: 10px;
      display: flex;
      align-items: center;
      justify-content: space-between;
    }
    .ad-pill-row {
      display: flex;
      gap: 8px;
      flex-wrap: wrap;
      margin-top: 8px;
    }
    .ad-mini-pill {
      flex: 1;
      min-width: 58px;
      padding: 7px 10px;
      border-radius: 10px;
      border: 1px solid rgba(192, 132, 252, 0.35);
      background: rgba(147, 51, 234, 0.14);
      color: #e9d5ff;
      font-size: 12px;
      font-weight: 600;
      cursor: pointer;
      text-align: center;
      transition: all 0.2s ease;
    }
    .ad-mini-pill.active {
      background: linear-gradient(135deg, #9333ea, #06b6d4);
      color: #fff;
      border-color: #f3e8ff;
      box-shadow: 0 0 14px rgba(168, 85, 247, 0.65);
    }
    #adDancerOverlay {
      position: absolute;
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%) scale(0.7);
      width: 152px;
      height: 152px;
      border-radius: 50%;
      z-index: 5;
      display: flex;
      align-items: center;
      justify-content: center;
      background: radial-gradient(circle at 50% 35%, rgba(28, 16, 56, 0.92), rgba(6, 12, 26, 0.96));
      border: 2px solid rgba(0, 245, 212, 0.65);
      box-shadow: inset 0 0 24px rgba(168, 85, 247, 0.55), 0 0 20px rgba(0, 245, 212, 0.45);
      opacity: 0;
      pointer-events: none;
      transition: opacity 0.25s ease, transform 0.28s cubic-bezier(0.22, 1, 0.36, 1);
      overflow: hidden;
    }
    #adDancerOverlay.active {
      opacity: 1;
      transform: translate(-50%, -50%) scale(1);
    }
    .ad-dancer-floor {
      position: absolute;
      bottom: 16px;
      width: 84px;
      height: 16px;
      border-radius: 50%;
      background: radial-gradient(ellipse at center, rgba(0, 245, 212, 0.65) 0%, rgba(168, 85, 247, 0.25) 55%, transparent 75%);
      filter: blur(2px);
    }
    .ad-dancer-note {
      position: absolute;
      font-size: 13px;
      font-weight: 800;
      color: #00f5d4;
      text-shadow: 0 0 8px #a855f7;
      animation: adNoteFloat 1.8s infinite ease-in-out;
      opacity: 0.85;
    }
    @keyframes adNoteFloat {
      0%, 100% { transform: translateY(0px) rotate(-8deg); opacity: 0.5; }
      50% { transform: translateY(-9px) rotate(10deg); opacity: 1; }
    }
    #boostLine, #boostSlider, #eqCloneBoostWrap, #eqCloneBoostSlider, #driveCloneBoostWrap, #driveCloneBoostSlider {
      display: none !important;
    }
  `;
  document.head.appendChild(style);
}

/* ==================== VOLUME CAP, SYNC & MUTE TOGGLE ==================== */
window.getEffectiveMasterVolume = function getEffectiveMasterVolume(userSliderVal) {
  const rawUser = userSliderVal !== undefined
    ? Number(userSliderVal)
    : Number(document.getElementById("mainPlayerVolSlider")?.value ?? document.getElementById("volSlider")?.value ?? 25);
  const userPct = Math.max(0, Math.min(100, rawUser)) / 100;
  const capPct = Math.max(0, Math.min(100, Number(state.masterVolumeCap ?? 100))) / 100;
  return Math.max(0, Math.min(1, userPct * capPct));
};

window.applyEffectiveVolume = function applyEffectiveVolume(userSliderVal) {
  const effVol = window.getEffectiveMasterVolume(userSliderVal);
  if (radioAudio) radioAudio.volume = effVol;
  if (gainNode && audioCtx) {
    gainNode.gain.setTargetAtTime(effVol, audioCtx.currentTime, 0.015);
  } else if (audio) {
    audio.volume = effVol;
  }
};

function enforceNoBoostAndCap() {
  ["boostLine", "boostSlider", "eqCloneBoostWrap", "eqCloneBoostSlider", "driveCloneBoostWrap", "driveCloneBoostSlider"].forEach(id => {
    const el = document.getElementById(id);
    if (el) {
      el.style.setProperty("display", "none", "important");
      if (el.tagName === "INPUT") el.value = "100";
    }
  });
  window.applyEffectiveVolume();
}

function applyDefaultVol() {
  const savedPro = (() => {
    try { return JSON.parse(localStorage.getItem(PRO_STORAGE_KEY) || "null"); } catch (_) { return null; }
  })();
  const defVal = savedPro && typeof savedPro.vol === "number" ? String(savedPro.vol) : "25";

  ["volSlider", "mainPlayerVolSlider", "eqCloneVolSlider", "driveCloneVolSlider"].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.value = defVal;
  });
  ["volVal", "mainPlayerVolVal", "eqCloneVolVal", "driveCloneVolVal"].forEach(id => {
    const lbl = document.getElementById(id);
    if (lbl) lbl.textContent = `${defVal}%`;
  });
  window.applyEffectiveVolume(Number(defVal));
}

function syncAllVolumeUI(valStr, applyAudio = true) {
  const cleanVal = String(Math.max(0, Math.min(100, Number(valStr ?? 25))));

  ["volSlider", "mainPlayerVolSlider", "eqCloneVolSlider", "driveCloneVolSlider"].forEach(id => {
    const el = document.getElementById(id);
    if (el && el.value !== cleanVal) el.value = cleanVal;
  });

  ["volVal", "mainPlayerVolVal", "eqCloneVolVal", "driveCloneVolVal"].forEach(id => {
    const lbl = document.getElementById(id);
    if (lbl) lbl.textContent = `${cleanVal}%`;
  });

  const volBtn = document.getElementById("volToggleBtn");
  if (volBtn) {
    const isMuted = Number(cleanVal) === 0;
    volBtn.textContent = isMuted ? "🔇" : "🔊";
    volBtn.classList.toggle("active-state", isMuted);
  }

  if (applyAudio) {
    if (!state.isRadioMode && !audioCtx && typeof initAudioGraph === "function") {
      try { initAudioGraph(); } catch (_) {}
    }
    window.applyEffectiveVolume(Number(cleanVal));
  }
}

function mountMainVolumeBar() {
  const playerTab = document.getElementById("playerTab");
  if (!playerTab) return;

  const mainVol = document.getElementById("volSlider");
  const initialVal = mainVol ? mainVol.value : "25";

  if (!document.getElementById("mainPlayerVolCard")) {
    const bar = document.createElement("div");
    bar.id = "mainPlayerVolCard";
    bar.style.cssText = `
      width: 100%;
      max-width: 360px;
      margin: 8px auto 4px;
      padding: 8px 14px;
      border-radius: 14px;
      background: rgba(15, 23, 42, 0.72);
      border: 1px solid rgba(0, 245, 212, 0.28);
      box-sizing: border-box;
      display: flex;
      align-items: center;
      gap: 10px;
    `;
    bar.innerHTML = `
      <span style="font-size:15px; flex-shrink:0;">🔊</span>
      <input type="range" id="mainPlayerVolSlider" min="0" max="100" step="1" value="${initialVal}"
        style="flex:1; min-width:0; accent-color:#00f5d4; cursor:pointer; margin:0;">
      <span id="mainPlayerVolVal" style="font-size:12px; font-weight:700; color:#00f5d4; min-width:36px; text-align:right; flex-shrink:0;">${initialVal}%</span>
    `;

    const favBtn = document.getElementById("favBtn");
    const utilRow = favBtn ? favBtn.parentElement : null;
    if (utilRow && utilRow.parentElement) {
      utilRow.parentElement.insertBefore(bar, utilRow.nextSibling);
    } else {
      playerTab.appendChild(bar);
    }
  }

  const volDrawer = document.getElementById("volumeDrawer");
  if (volDrawer) volDrawer.classList.add("hidden");

  const pSlider = document.getElementById("mainPlayerVolSlider");
  const volBtn = document.getElementById("volToggleBtn");

  if (pSlider && !pSlider.dataset.bound) {
    pSlider.dataset.bound = "1";
    pSlider.addEventListener("input", () => {
      syncAllVolumeUI(pSlider.value, true);
      saveProAudioSettings();
    });
  }

  if (volBtn && !volBtn.dataset.muteBound) {
    volBtn.dataset.muteBound = "1";
    let lastNonZeroVol = Number(pSlider?.value || 25) > 0 ? String(pSlider.value) : "25";

    volBtn.onclick = e => {
      e.stopPropagation();
      const cur = Number(pSlider?.value ?? mainVol?.value ?? 0);
      if (cur > 0) {
        lastNonZeroVol = String(cur);
        syncAllVolumeUI("0", true);
      } else {
        syncAllVolumeUI(lastNonZeroVol || "25", true);
      }
      saveProAudioSettings();
    };

    pSlider?.addEventListener("input", () => {
      if (Number(pSlider.value) > 0) lastNonZeroVol = String(pSlider.value);
    });
  }
}

/* ==================== RADIO VS MUSIC PLAYER UI VISIBILITY ==================== */
function syncPlayerModeControls(isRadio) {
  const playerView = document.getElementById("playerTab");
  if (playerView) playerView.classList.toggle("radio-active-mode", Boolean(isRadio));

  ["loopBtn", "shuffleBtn", "offlineBtn", "rew10Btn", "fwd10Btn", "ringtoneCutBtn"].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.style.display = isRadio ? "none" : "";
  });

  const inlineStatus = document.getElementById("radioInlineStatus");
  if (inlineStatus) {
    inlineStatus.classList.toggle("hidden", !isRadio);
    if (!isRadio) inlineStatus.innerHTML = "";
  }

  ["boostLine", "boostSlider", "eqCloneBoostWrap", "eqCloneBoostSlider", "driveCloneBoostWrap", "driveCloneBoostSlider"].forEach(id => {
    const el = document.getElementById(id);
    if (el) {
      el.style.setProperty("display", "none", "important");
      if (el.tagName === "INPUT") el.value = "100";
    }
  });

  const favBtn = document.getElementById("favBtn");
  if (favBtn) {
    if (isRadio) {
      const list = getVisibleRadios();
      const rad = list[state.radioIndex];
      const radKey = rad ? (rad.id || rad.name) : "";
      favBtn.classList.toggle("active-state", Boolean(radKey && state.favoriteRadios.has(radKey)));
    } else {
      const song = state.songs[state.currentIndex];
      favBtn.classList.toggle("active-state", Boolean(song && state.favorites.has(song.id)));
    }
  }
}

function setRadioStatusBadge(status, subText = "") {
  const inlineEl = document.getElementById("radioInlineStatus");
  const artistEl = document.getElementById("playerArtist");
  let html = "";

  if (status === "LIVE") {
    html = `<span class="ad-status-dot ad-dot-live"></span><strong style="color:#4ade80;">LIVE FM</strong>`;
  } else if (status === "CONNECTING") {
    html = `<span class="ad-status-dot ad-dot-connecting"></span><strong style="color:#facc15;">CONNECTING</strong>`;
  } else if (status === "OFFLINE") {
    html = `<span class="ad-status-dot ad-dot-offline"></span><strong style="color:#f87171;">OFFLINE</strong>${subText ? " • " + escapeHtmlText(subText) : ""}`;
  }

  if (inlineEl) inlineEl.innerHTML = html;
  if (artistEl) artistEl.innerHTML = html;
}

/* ==================== INDEXEDDB SLIDING-WINDOW OFFLINE CACHE ==================== */
function openOfflineDB() {
  return new Promise((resolve, reject) => {
    const req = indexedDB.open(DB_NAME, 1);
    req.onupgradeneeded = () => {
      const db = req.result;
      if (!db.objectStoreNames.contains(DB_STORE)) db.createObjectStore(DB_STORE);
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

async function saveBlobToOfflineDB(keyId, blob) {
  if (!keyId || !blob) return;
  try {
    const db = await openOfflineDB();
    return new Promise(resolve => {
      const tx = db.transaction(DB_STORE, "readwrite");
      const store = tx.objectStore(DB_STORE);
      const keysReq = store.getAllKeys();
      keysReq.onsuccess = () => {
        const keys = keysReq.result || [];
        if (keys.length >= MAX_OFFLINE_SONGS && !keys.includes(keyId)) {
          const evictKey = keys.find(k => !state.manualOfflineIds.has(k)) || keys[0];
          if (evictKey && evictKey !== keyId) {
            store.delete(evictKey);
            state.offlineIds.delete(evictKey);
            if (state.blobCache.has(evictKey)) {
              URL.revokeObjectURL(state.blobCache.get(evictKey));
              state.blobCache.delete(evictKey);
            }
          }
        }
        store.put(blob, keyId);
      };
      tx.oncomplete = () => {
        state.offlineIds.add(keyId);
        localStorage.setItem("admusic_offline_ids", JSON.stringify([...state.offlineIds]));
        updateOfflineCount();
        resolve(true);
      };
      tx.onerror = () => resolve(false);
    });
  } catch (_) {}
}

async function getBlobFromOfflineDB(keyId) {
  if (!keyId) return null;
  try {
    const db = await openOfflineDB();
    return new Promise(resolve => {
      const tx = db.transaction(DB_STORE, "readonly");
      const req = tx.objectStore(DB_STORE).get(keyId);
      req.onsuccess = () => resolve(req.result || null);
      req.onerror = () => resolve(null);
    });
  } catch (_) {
    return null;
  }
}

async function deleteFromOfflineDB(keyId, force = false) {
  if (!keyId) return;
  if (!force && state.manualOfflineIds.has(keyId)) return;
  try {
    const db = await openOfflineDB();
    return new Promise(resolve => {
      const tx = db.transaction(DB_STORE, "readwrite");
      tx.objectStore(DB_STORE).delete(keyId);
      tx.oncomplete = () => {
        state.offlineIds.delete(keyId);
        localStorage.setItem("admusic_offline_ids", JSON.stringify([...state.offlineIds]));
        if (state.blobCache.has(keyId)) {
          URL.revokeObjectURL(state.blobCache.get(keyId));
          state.blobCache.delete(keyId);
        }
        updateOfflineCount();
        if (state.serverReady) setServerStatus("READY");
        resolve(true);
      };
      tx.onerror = () => resolve(false);
    });
  } catch (_) {}
}

async function syncOfflineIdsFromDB() {
  try {
    const db = await openOfflineDB();
    return new Promise(resolve => {
      const tx = db.transaction(DB_STORE, "readonly");
      const req = tx.objectStore(DB_STORE).getAllKeys();
      req.onsuccess = () => {
        state.offlineIds = new Set(req.result || []);
        localStorage.setItem("admusic_offline_ids", JSON.stringify([...state.offlineIds]));
        updateOfflineCount();
        resolve();
      };
      req.onerror = () => resolve();
    });
  } catch (_) {}
}

function saveManualOfflinePrefs() {
  try {
    localStorage.setItem("admusic_manual_offline", JSON.stringify([...state.manualOfflineIds]));
  } catch (_) {}
}

/* ==================== SETTINGS, BROADCAST & INFO MODAL ==================== */
function injectSettingsInfoAndMsgCard() {
  const settingsTabBtn = document.querySelector('.nav-tab[data-tab="settingsTab"]');
  if (settingsTabBtn && !document.getElementById("settingsTabRedDot")) {
    settingsTabBtn.style.position = "relative";
    const tabDot = document.createElement("span");
    tabDot.id = "settingsTabRedDot";
    tabDot.style.cssText = `
      display:none; position:absolute; top:4px; right:6px; width:8px; height:8px;
      border-radius:50%; background:#ef4444; box-shadow:0 0 6px #ef4444;
    `;
    settingsTabBtn.appendChild(tabDot);
  }

  const settingsTab = document.getElementById("settingsTab");
  if (!settingsTab || document.getElementById("settingsInfoAndMsgCard")) return;

  const card = document.createElement("div");
  card.id = "settingsInfoAndMsgCard";
  card.className = "card";
  card.innerHTML = `
    <h3>Notifications & App Info</h3>
    <div style="display:flex; align-items:center; justify-content:space-between; gap:10px; padding:6px 0; border-bottom:1px solid rgba(255,255,255,0.08);">
      <div>
        <strong style="font-size:13px;">Announcements & Messages</strong>
        <div class="muted" style="font-size:11px;">Admin updates aur zaroori notifications dekhein</div>
      </div>
      <button id="settingsMsgBtn" type="button" class="btn-chip" style="position:relative; padding:8px 14px; font-weight:700;">
        🔔 Messages
        <span id="broadcastRedDot" style="
          display:none; position:absolute; top:-4px; right:-4px; width:10px; height:10px;
          border-radius:50%; background:#ef4444; box-shadow:0 0 8px #ef4444; border:1.5px solid #0b1315;
        "></span>
      </button>
    </div>

    <div style="display:flex; align-items:center; justify-content:space-between; gap:10px; padding-top:8px;">
      <div>
        <strong style="font-size:13px;">AD Music • Maruthi Technologies</strong>
        <div class="muted" style="font-size:11px;">About, Founder, Copyright & Privacy Policy</div>
      </div>
      <button id="settingsInfoBtn" type="button" class="btn-chip" style="padding:8px 14px; font-weight:700;">
        ℹ️ Info
      </button>
    </div>
  `;

  const adminSec = document.getElementById("adminSection");
  if (adminSec) settingsTab.insertBefore(card, adminSec);
  else settingsTab.appendChild(card);

  document.getElementById("settingsMsgBtn").onclick = showBroadcastModal;
  document.getElementById("settingsInfoBtn").onclick = showAppInfoModal;
  updateBroadcastRedDot();
}

function updateBroadcastRedDot() {
  const dot = document.getElementById("broadcastRedDot");
  const tabDot = document.getElementById("settingsTabRedDot");
  const b = state.broadcast;
  const hasUnread = Boolean(b && b.id && b.message && localStorage.getItem("admusic_read_broadcast_id") !== b.id);
  if (dot) dot.style.display = hasUnread ? "block" : "none";
  if (tabDot) tabDot.style.display = hasUnread ? "block" : "none";
}

function showBroadcastModal() {
  const existing = document.getElementById("broadcastModal");
  if (existing) existing.remove();

  const b = state.broadcast;
  if (b && b.id) {
    localStorage.setItem("admusic_read_broadcast_id", b.id);
    updateBroadcastRedDot();
  }

  const timeLabel = b && b.updatedAt
    ? new Date(b.updatedAt).toLocaleString("en-IN", { dateStyle: "medium", timeStyle: "short" })
    : "";

  const modal = document.createElement("div");
  modal.id = "broadcastModal";
  modal.style.cssText = `
    position:fixed; inset:0; background:rgba(4,9,20,0.88); backdrop-filter:blur(10px);
    z-index:10000; display:flex; align-items:center; justify-content:center; padding:16px;
  `;

  modal.innerHTML = `
    <div style="background:#0c1526; border:1px solid rgba(20,184,166,0.35); border-radius:18px; max-width:410px; width:100%; padding:20px; color:#f8fafc;">
      <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:12px;">
        <h3 style="margin:0; font-size:17px; color:#14b8a6;">📢 Announcements & Messages</h3>
        <button id="closeBcastTop" type="button" style="background:rgba(255,255,255,0.08); border:none; color:#cbd5e1; width:28px; height:28px; border-radius:50%; cursor:pointer;">✕</button>
      </div>

      ${b && b.message ? `
        <div style="background:rgba(20,184,166,0.08); border:1px solid rgba(20,184,166,0.25); border-radius:12px; padding:14px; margin-bottom:16px;">
          <div style="font-size:11px; color:#14b8a6; font-weight:600; margin-bottom:6px;">From AD Music Admin ${timeLabel ? "• " + timeLabel : ""}</div>
          <div style="font-size:13.5px; color:#f1f5f9; line-height:1.6; white-space:pre-wrap;">${escapeHtmlText(b.message)}</div>
        </div>
      ` : `
        <div style="text-align:center; padding:24px 12px; color:#94a3b8; font-size:13px;">
          Abhi koi naya message nahi hai.
        </div>
      `}

      <button id="closeBcastBtn" type="button" style="
        width:100%; padding:10px; border-radius:12px; border:none;
        background:linear-gradient(135deg,#14b8a6,#0ea5e9); color:#04101e; font-weight:700; cursor:pointer;
      ">Got It</button>
    </div>
  `;

  document.body.appendChild(modal);
  document.getElementById("closeBcastTop").onclick = () => modal.remove();
  document.getElementById("closeBcastBtn").onclick = () => modal.remove();
  modal.onclick = e => { if (e.target === modal) modal.remove(); };
}

function showAppInfoModal() {
  const existing = document.getElementById("appInfoModal");
  if (existing) existing.remove();

  const modal = document.createElement("div");
  modal.id = "appInfoModal";
  modal.style.cssText = `
    position:fixed; inset:0; background:rgba(4,9,20,0.9); backdrop-filter:blur(10px);
    z-index:10000; display:flex; align-items:center; justify-content:center; padding:16px;
  `;

  modal.innerHTML = `
    <div style="
      background:#0c1526; border:1px solid rgba(20,184,166,0.35); border-radius:18px;
      max-width:440px; width:100%; max-height:86vh; overflow-y:auto; padding:22px; color:#f8fafc;
    ">
      <div style="display:flex; align-items:center; justify-content:space-between; margin-bottom:14px;">
        <div style="display:flex; align-items:center; gap:10px;">
          <img src="logo.png" onerror="this.style.display='none'" style="width:38px; height:38px; border-radius:10px;">
          <div>
            <h3 style="margin:0; font-size:18px; color:#14b8a6;">AD Music</h3>
            <div style="font-size:11px; color:#94a3b8;">Version ${APP_VERSION} • Next-Gen Cloud & Offline Audio Player</div>
          </div>
        </div>
        <button id="closeAppInfoTop" type="button" style="
          background:rgba(255,255,255,0.08); border:none; color:#cbd5e1;
          width:30px; height:30px; border-radius:50%; cursor:pointer; font-size:15px;
        ">✕</button>
      </div>

      <div style="background:rgba(255,255,255,0.04); border-radius:12px; padding:12px; margin-bottom:14px; font-size:13px; line-height:1.75;">
        <div><span style="color:#94a3b8;">Company:</span> <strong style="color:#f8fafc;">Maruthi Technologies</strong></div>
        <div><span style="color:#94a3b8;">Founder & Developer:</span> <strong style="color:#14b8a6;">Amar Singh Tomar</strong></div>
        <div><span style="color:#94a3b8;">Region:</span> India</div>
        <div><span style="color:#94a3b8;">Copyright:</span> © 2026 AD Music • Maruthi Technologies. All Rights Reserved.</div>
      </div>

      <div style="margin-bottom:14px;">
        <h4 style="margin:0 0 6px; font-size:13px; color:#a855f7; text-transform:uppercase; letter-spacing:0.5px;">App Technology & Features</h4>
        <ul style="margin:0; padding-left:18px; font-size:12px; color:#cbd5e1; line-height:1.65;">
          <li>High-speed encrypted cloud streaming with smart on-device offline caching</li>
          <li>Zero-buffer sliding-window preloader for instant track transitions</li>
          <li>10-Band Equalizer with Acoustic FX, Auto-DJ & 360° audio visualizer</li>
          <li>Multi-language smart curation & 36 live Indian FM radio stations</li>
        </ul>
      </div>

      <div style="background:rgba(168,85,247,0.08); border:1px solid rgba(168,85,247,0.25); border-radius:12px; padding:12px; margin-bottom:16px;">
        <h4 style="margin:0 0 6px; font-size:13px; color:#e9d5ff;">Privacy Policy & Terms of Use</h4>
        <p style="margin:0 0 8px; font-size:11.5px; color:#cbd5e1; line-height:1.6;">
          <strong>1. Account Security:</strong> AD Music sirf aapka Name, Email address aur ek anonymous Device ID account authentication aur single-device protection ke liye upyog karta hai.
        </p>
        <p style="margin:0 0 8px; font-size:11.5px; color:#cbd5e1; line-height:1.6;">
          <strong>2. On-Device Offline Storage:</strong> Preloaded aur offline tracks sirf aapke device ke local browser storage mein safe rehte hain aur kisi third-party ko share nahi kiye jaate.
        </p>
        <p style="margin:0; font-size:11.5px; color:#cbd5e1; line-height:1.6;">
          <strong>3. Usage Rights:</strong> Yeh application Maruthi Technologies dwara authorized personal streaming ke liye banaya gaya hai. Access code sharing ya unauthorized redistribution mana hai.
        </p>
      </div>

      <button id="closeAppInfoBtn" type="button" style="
        width:100%; padding:11px; border-radius:12px; border:none;
        background:linear-gradient(135deg,#14b8a6,#0ea5e9); color:#04101e;
        font-weight:700; font-size:13px; cursor:pointer;
      ">Close</button>
    </div>
  `;

  document.body.appendChild(modal);
  document.getElementById("closeAppInfoTop").onclick = () => modal.remove();
  document.getElementById("closeAppInfoBtn").onclick = () => modal.remove();
  modal.onclick = e => { if (e.target === modal) modal.remove(); };
}

function injectAdminBroadcastBox() {
  const adminSec = document.getElementById("adminSection");
  if (!adminSec || document.getElementById("adminBroadcastBox")) return;

  const box = document.createElement("div");
  box.id = "adminBroadcastBox";
  box.style.cssText = `
    margin:10px 0; padding:12px; border-radius:12px;
    background:rgba(20,184,166,0.08); border:1px solid rgba(20,184,166,0.28);
  `;
  box.innerHTML = `
    <div style="font-size:12px; font-weight:700; color:#14b8a6; margin-bottom:6px;">📢 Broadcast Message to All Users</div>
    <textarea id="adminBroadcastInput" rows="2" placeholder="Sabhi users ke liye message likhein (khaali chhod kar Send dabane se purana message hat jayega)..."
      style="width:100%; box-sizing:border-box; padding:8px 10px; border-radius:8px; border:1px solid rgba(255,255,255,0.15);
      background:#060d1a; color:#f8fafc; font-size:12px; margin-bottom:8px; resize:vertical;">${escapeHtmlText(state.broadcast?.message || "")}</textarea>
    <button id="sendBroadcastBtn" type="button" class="btn-primary full-w">Send Broadcast</button>
  `;

  const head = adminSec.querySelector(".admin-head");
  if (head && head.nextSibling) adminSec.insertBefore(box, head.nextSibling);
  else adminSec.prepend(box);

  document.getElementById("sendBroadcastBtn").onclick = async () => {
    const btn = document.getElementById("sendBroadcastBtn");
    const msg = (document.getElementById("adminBroadcastInput").value || "").trim();
    btn.disabled = true;
    btn.textContent = "Sending...";
    try {
      const res = await fetch(GAS_WEBAPP_URL, {
        method: "POST",
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify({
          action: "sendBroadcast",
          email: state.user.email,
          message: msg
        })
      });
      const data = await res.json();
      showToast(data.message || "Broadcast updated!");
      await loadSongs();
    } catch (_) {
      showToast("Broadcast send failed");
    } finally {
      btn.disabled = false;
      btn.textContent = "Send Broadcast";
    }
  };
}

function injectAdminMasterVolumeBox() {
  const adminSec = document.getElementById("adminSection");
  if (!adminSec || document.getElementById("adminMasterVolBox")) return;

  const curCap = Math.max(0, Math.min(100, Number(state.masterVolumeCap ?? 100)));
  const box = document.createElement("div");
  box.id = "adminMasterVolBox";
  box.style.cssText = `
    margin: 10px 0; padding: 12px; border-radius: 12px;
    background: rgba(56, 189, 248, 0.08); border: 1px solid rgba(56, 189, 248, 0.3);
  `;
  box.innerHTML = `
    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">
      <strong style="font-size:12.5px;color:#7dd3fc;">🎚️ User Master Volume Limit</strong>
      <span id="adminMasterVolLbl" style="font-size:12.5px;font-weight:700;color:#00f5d4;">${curCap}%</span>
    </div>
    <div class="muted" style="font-size:11px;margin-bottom:8px;">
      Yahan se kam karne par sabhi users ko volume utna hi kam milega (0–100%).
    </div>
    <input type="range" id="adminMasterVolSlider" min="0" max="100" step="1" value="${curCap}" style="width:100%;accent-color:#00f5d4;cursor:pointer;margin-bottom:8px;">
    <button id="saveMasterVolBtn" type="button" class="btn-primary full-w">Save Master Volume Limit</button>
  `;

  const bcastBox = document.getElementById("adminBroadcastBox");
  if (bcastBox && bcastBox.nextSibling) adminSec.insertBefore(box, bcastBox.nextSibling);
  else adminSec.prepend(box);

  const slider = document.getElementById("adminMasterVolSlider");
  const lbl = document.getElementById("adminMasterVolLbl");
  const saveBtn = document.getElementById("saveMasterVolBtn");

  slider.oninput = () => {
    const val = Number(slider.value);
    lbl.textContent = `${val}%`;
    state.masterVolumeCap = val;
    localStorage.setItem("admusic_master_vol_cap", String(val));
    window.applyEffectiveVolume();
  };

  saveBtn.onclick = async () => {
    const capVal = Number(slider.value);
    state.masterVolumeCap = capVal;
    localStorage.setItem("admusic_master_vol_cap", String(capVal));
    window.applyEffectiveVolume();

    if (state.user?.email) {
      saveBtn.disabled = true;
      saveBtn.textContent = "Saving...";
      try {
        const res = await fetch(GAS_WEBAPP_URL, {
          method: "POST",
          headers: { "Content-Type": "text/plain;charset=utf-8" },
          body: JSON.stringify({
            action: "setMasterVolumeCap",
            email: state.user.email,
            masterVolumeCap: capVal
          })
        });
        const data = await res.json();
        showToast(data.message || `Master volume set to ${capVal}%`);
      } catch (_) {
        showToast(`Saved locally: ${capVal}%`);
      } finally {
        saveBtn.disabled = false;
        saveBtn.textContent = "Save Master Volume Limit";
      }
    }
  };
}

/* ==================== SERVER READY INDICATOR & FILTERS ==================== */
function injectServerReadyBar() {
  if (document.getElementById("serverStatusBar")) return;
  const playerTab = document.getElementById("playerTab");
  if (!playerTab) return;

  const bar = document.createElement("div");
  bar.id = "serverStatusBar";
  bar.style.cssText = `
    display: flex; align-items: center; justify-content: space-between;
    margin: 4px auto 6px; padding: 6px 12px; border-radius: 999px;
    background: rgba(15, 23, 42, 0.75); border: 1px solid rgba(255, 255, 255, 0.1);
    font-size: 11.5px; max-width: 340px; backdrop-filter: blur(8px);
  `;
  bar.innerHTML = `
    <span id="serverReadyText"><span class="ad-status-dot ad-dot-connecting"></span><strong style="color:#facc15;">WAITING</strong> • Connecting Server...</span>
    <button id="openFilterModalBtn" style="background:rgba(0,245,212,0.14); color:#00f5d4; border:1px solid rgba(0,245,212,0.35); border-radius:999px; padding:2px 9px; font-size:10.5px; font-weight:600; cursor:pointer;">🌐 ${state.selectedLang} • ${state.selectedCategory}</button>
  `;
  playerTab.insertAdjacentElement("afterbegin", bar);
  document.getElementById("openFilterModalBtn").onclick = showPreferenceModal;
}

function setServerStatus(mode) {
  const el = document.getElementById("serverReadyText");
  if (!el) return;
  if (mode === "READY") {
    state.serverReady = true;
    const offlineInCat = state.songs.filter(s => state.offlineIds.has(s.id)).length;
    el.innerHTML = `<span class="ad-status-dot ad-dot-live"></span><strong style="color:#4ade80;">PLAYER READY</strong> • ${state.songs.length} (⬇${offlineInCat})`;
  } else {
    state.serverReady = false;
    el.innerHTML = `<span class="ad-status-dot ad-dot-connecting"></span><strong style="color:#facc15;">WAITING</strong> • Syncing Server...`;
  }
}

function updateFilterButtonBadge() {
  const btn = document.getElementById("openFilterModalBtn");
  if (btn) btn.textContent = `🌐 ${state.selectedLang} • ${state.selectedCategory}`;
}

function parseFolderTag(text) {
  const m = String(text || "").match(/\[([A-Za-z]{2})-([A-Za-z0-9]{2})\]/);
  if (!m) return null;
  return {
    lang: TAG_LANG_MAP[m[1].toUpperCase()] || null,
    cat: TAG_CAT_MAP[m[2].toUpperCase()] || null
  };
}

function detectLanguage(text) {
  const parsed = parseFolderTag(text);
  if (parsed && parsed.lang) return parsed.lang;

  const t = (text || "").toLowerCase();
  if (t.includes("marathi") || t.includes("lavani") || t.includes("natya")) return "Marathi";
  if (t.includes("punjabi") || t.includes("bhangra") || t.includes("cina")) return "Punjabi";
  if (t.includes("tamil") || t.includes("telugu") || t.includes("malayalam") || t.includes("kannada") || t.includes("suryan") || t.includes("club fm") || t.includes("ente")) return "South";
  if (t.includes("bangla") || t.includes("bengali") || t.includes("rabindra")) return "Bengali";
  if (t.includes("english") || t.includes("kiss fm") || t.includes("gold fm") || t.includes("pop")) return "English";
  return "Hindi";
}

function detectCategory(text) {
  const parsed = parseFolderTag(text);
  if (parsed && parsed.cat) return parsed.cat;

  const t = (text || "").toLowerCase();
  if (t.includes("90s") || t.includes("retro") || t.includes("old") || t.includes("classic") || t.includes("rafi") || t.includes("kishore") || t.includes("lata")) return "90s Retro";
  if (t.includes("romantic") || t.includes("love") || t.includes("ishq") || t.includes("sad")) return "Romantic";
  if (t.includes("party") || t.includes("dj") || t.includes("remix") || t.includes("dance") || t.includes("club")) return "Party / DJ";
  if (t.includes("hip-hop") || t.includes("hiphop") || t.includes("rap") || t.includes("i-pop")) return "Hip-Hop / Pop";
  if (t.includes("8d") || t.includes("chill") || t.includes("lofi") || t.includes("bhakti") || t.includes("devotional") || t.includes("aarti") || t.includes("mantra") || t.includes("bhajan")) return "8D / Chill / Bhakti";
  return "Bollywood / Hits";
}

function applyLanguageAndCategoryFilter(shouldPrompt = false) {
  const lang = state.selectedLang;
  const cat = state.selectedCategory;

  let filtered = state.allSongs.filter(s => {
    const meta = `${s.title} ${s.artist} ${s.album} ${s.category || ""}`;
    const sLang = s.language || detectLanguage(meta);
    const sCat = s.category || detectCategory(meta);
    const albName = cleanAlbumName(s.album);
    const langOk = lang === "All" || sLang.toLowerCase() === lang.toLowerCase();
    const catOk = cat === "All" || sCat.toLowerCase() === cat.toLowerCase() || albName.toLowerCase() === cat.toLowerCase();
    return langOk && catOk;
  });

  if (filtered.length === 0 && state.allSongs.length > 0) {
    filtered = [...state.allSongs];
  }

  const downloadedFirst = [];
  const onlineRest = [];
  filtered.forEach(s => {
    if (state.offlineIds.has(s.id)) downloadedFirst.push(s);
    else onlineRest.push(s);
  });
  state.songs = [...downloadedFirst, ...onlineRest];

  if (!state.isPlaying) {
    state.currentIndex = -1;
    state.lastSongIndex = 0;
  }

  updateFilterButtonBadge();
  renderQuickFilterChips();
  renderLibrary();
  renderRadioList();

  if (state.serverReady) {
    setServerStatus("READY");
    autoCacheCategoryAlbums(3);
  }
  if (shouldPrompt) showPreferenceModal();
}

function showPreferenceModal() {
  let modal = document.getElementById("adPrefModal");
  if (modal) modal.remove();

  const albumCats = new Set(CATEGORIES);
  state.allSongs.forEach(s => {
    const alb = cleanAlbumName(s.album);
    if (alb && alb !== "Singles") albumCats.add(alb);
  });

  modal = document.createElement("div");
  modal.id = "adPrefModal";
  modal.style.cssText = `
    position: fixed; inset: 0; z-index: 9500;
    background: rgba(2, 6, 23, 0.86); backdrop-filter: blur(12px);
    display: flex; align-items: center; justify-content: center; padding: 16px;
  `;

  const langChipsHTML = LANGUAGES.map(l => `
    <button class="ad-chip modal-lang-chip ${state.selectedLang === l ? "active" : ""}" data-val="${l}">${l}</button>
  `).join("");

  const catChipsHTML = [...albumCats].slice(0, 12).map(c => `
    <button class="ad-chip modal-cat-chip ${state.selectedCategory === c ? "active" : ""}" data-val="${c}">${c}</button>
  `).join("");

  modal.innerHTML = `
    <div style="width:100%; max-width:380px; background:linear-gradient(160deg,#0f172a,#090d16); border:1px solid rgba(0,245,212,0.35); border-radius:22px; padding:20px; box-shadow:0 20px 50px rgba(0,0,0,0.75);">
      <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:12px;">
        <h3 style="margin:0; font-size:16px; color:#f8fafc;">🎵 Choose Language & Mood</h3>
        <span style="font-size:11px; color:#4ade80;">● Ready</span>
      </div>
      <p style="margin:0 0 12px; font-size:12px; color:#94a3b8;">Apni pasand ki language aur category chunein — zero-buffer playback ke liye har album ke 3 gaane ready honge:</p>

      <div style="font-size:11px; color:#38bdf8; font-weight:700; margin-bottom:6px; text-transform:uppercase;">1. Language</div>
      <div style="display:flex; flex-wrap:wrap; gap:7px; margin-bottom:14px;">${langChipsHTML}</div>

      <div style="font-size:11px; color:#a855f7; font-weight:700; margin-bottom:6px; text-transform:uppercase;">2. Category / Folder</div>
      <div style="display:flex; flex-wrap:wrap; gap:7px; margin-bottom:18px; max-height:120px; overflow-y:auto;">${catChipsHTML}</div>

      <button id="applyPrefBtn" style="width:100%; padding:11px; border:none; border-radius:12px; font-weight:700; font-size:14px; cursor:pointer; background:linear-gradient(135deg,#00f5d4,#0284c7); color:#041019;">
        Load Selected (${state.selectedLang} • ${state.selectedCategory})
      </button>
    </div>
  `;

  document.body.appendChild(modal);

  modal.querySelectorAll(".modal-lang-chip").forEach(btn => {
    btn.onclick = () => {
      modal.querySelectorAll(".modal-lang-chip").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      state.selectedLang = btn.dataset.val;
      document.getElementById("applyPrefBtn").textContent = `Load Selected (${state.selectedLang} • ${state.selectedCategory})`;
    };
  });

  modal.querySelectorAll(".modal-cat-chip").forEach(btn => {
    btn.onclick = () => {
      modal.querySelectorAll(".modal-cat-chip").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      state.selectedCategory = btn.dataset.val;
      document.getElementById("applyPrefBtn").textContent = `Load Selected (${state.selectedLang} • ${state.selectedCategory})`;
    };
  });

  document.getElementById("applyPrefBtn").onclick = () => {
    localStorage.setItem("admusic_lang", state.selectedLang);
    localStorage.setItem("admusic_cat", state.selectedCategory);
    localStorage.setItem("admusic_pref_done", "1");
    modal.remove();
    applyLanguageAndCategoryFilter(false);
    restoreLastPlayedTrack();
  };
}

function renderQuickFilterChips() {
  const tracksContainer = document.getElementById("tracksListContainer");
  if (!tracksContainer) return;

  let chipBar = document.getElementById("tracksLangChipBar");
  if (!chipBar) {
    chipBar = document.createElement("div");
    chipBar.id = "tracksLangChipBar";
    tracksContainer.parentElement.insertBefore(chipBar, tracksContainer);
  }

  chipBar.style.cssText = `
    display: flex; flex-wrap: nowrap; align-items: center; gap: 8px;
    overflow-x: auto; overflow-y: hidden; min-height: 40px; height: auto;
    padding: 6px 4px 10px; margin-bottom: 4px; flex-shrink: 0; scrollbar-width: none;
  `;

  chipBar.innerHTML = LANGUAGES.map(l => `
    <button class="ad-chip ${state.selectedLang === l ? "active" : ""}" data-lang="${l}" style="flex-shrink:0; height:28px; line-height:16px;">${l}</button>
  `).join("") + `<button class="ad-chip" id="moreCatChipBtn" style="flex-shrink:0; height:28px; line-height:16px; border-color:#a855f7; color:#e9d5ff;">⚙ ${state.selectedCategory}</button>`;

  chipBar.querySelectorAll("[data-lang]").forEach(btn => {
    btn.onclick = () => {
      state.selectedLang = btn.dataset.lang;
      localStorage.setItem("admusic_lang", state.selectedLang);
      applyLanguageAndCategoryFilter(false);
    };
  });
  const moreBtn = document.getElementById("moreCatChipBtn");
  if (moreBtn) moreBtn.onclick = showPreferenceModal;
}

/* ==================== AUDIO GRAPH, EQ, ACOUSTIC FX & BEAT EXTRA BASS ==================== */
function hardStopMusic() {
  audio.pause();
  audio.removeAttribute("src");
  audio.load();
}

function hardStopRadio() {
  clearTimeout(window._radioLoadTimer);
  radioAudio.pause();
  radioAudio.removeAttribute("src");
  radioAudio.load();
}

function ensureHighImpactAudioChain() {
  if (chainReordered || !audioCtx || !sourceNode || !eqFilters.length || !compressorNode || !gainNode) return;
  chainReordered = true;
  try {
    sourceNode.disconnect();
    eqFilters.forEach(f => f.disconnect());
    compressorNode.disconnect();

    sourceNode.connect(compressorNode);
    let prev = compressorNode;
    eqFilters.forEach(f => {
      prev.connect(f);
      prev = f;
    });
    prev.connect(gainNode);
  } catch (_) {}
}

function ensureAcousticDspNodes() {
  if (dspWired || !audioCtx || !compressorNode || !gainNode) return;
  dspWired = true;

  delayNode = audioCtx.createDelay(1.0);
  delayNode.delayTime.value = 0.085;
  feedbackGain = audioCtx.createGain();
  feedbackGain.gain.value = 0.28;
  wetGain = audioCtx.createGain();
  wetGain.gain.value = 0;

  compressorNode.connect(delayNode);
  delayNode.connect(feedbackGain);
  feedbackGain.connect(delayNode);
  delayNode.connect(wetGain);
  wetGain.connect(gainNode);

  splitter = audioCtx.createChannelSplitter(2);
  merger = audioCtx.createChannelMerger(2);
  sideDelayL = audioCtx.createDelay(0.1);
  sideDelayR = audioCtx.createDelay(0.1);
  sideDelayL.delayTime.value = 0.001;
  sideDelayR.delayTime.value = 0.018;
  stereoWetGain = audioCtx.createGain();
  stereoWetGain.gain.value = 0;

  compressorNode.connect(splitter);
  splitter.connect(sideDelayL, 0);
  splitter.connect(sideDelayR, 1);
  sideDelayL.connect(merger, 0, 0);
  sideDelayR.connect(merger, 0, 1);
  merger.connect(stereoWetGain);
  stereoWetGain.connect(gainNode);
}

function applyAcousticSpatialFx() {
  ensureAcousticDspNodes();
  if (!dspWired || !audioCtx) return;

  const fxOn = document.getElementById("fxMasterToggle")?.checked ?? true;
  const mode = fxOn ? (state.activeAcousticMode || "pure") : "pure";

  let roomWet = 0, roomTime = 0.085, roomFb = 0.25, stereoWet = 0;
  if (mode === "around") {
    stereoWet = 0.55; roomWet = 0.18; roomTime = 0.055;
  } else if (mode === "resonant") {
    roomWet = 0.36; roomTime = 0.115; roomFb = 0.34; stereoWet = 0.22;
  } else if (mode === "express") {
    roomWet = 0.22; roomTime = 0.075; stereoWet = 0.30;
  } else if (mode === "color") {
    stereoWet = 0.35;
  }

  const now = audioCtx.currentTime;
  delayNode.delayTime.setTargetAtTime(roomTime, now, 0.02);
  feedbackGain.gain.setTargetAtTime(roomFb, now, 0.02);
  wetGain.gain.setTargetAtTime(roomWet, now, 0.02);
  stereoWetGain.gain.setTargetAtTime(stereoWet, now, 0.02);
}

function applyEffectiveEqToAudio() {
  ensureHighImpactAudioChain();
  if (!eqFilters.length) return;

  const eqOn = document.getElementById("eqMasterToggle")?.checked ?? true;
  const fxOn = document.getElementById("fxMasterToggle")?.checked ?? true;
  const bassBoost = eqOn ? (state.bassDb || 0) * 1.4 : 0;
  const trebleBoost = eqOn ? (state.trebleDb || 0) * 1.4 : 0;

  eqFilters.forEach((f, i) => {
    const baseGain = eqOn ? (state.eqGains[i] || 0) : 0;
    const acGain = fxOn ? (state.acousticGains[i] || 0) : 0;

    let knobExtra = 0;
    if (i === 0) knobExtra = bassBoost;
    else if (i === 1) knobExtra = bassBoost * 0.8;
    else if (i === 2) knobExtra = bassBoost * 0.4;
    else if (i === eqFilters.length - 3) knobExtra = trebleBoost * 0.4;
    else if (i === eqFilters.length - 2) knobExtra = trebleBoost * 0.8;
    else if (i === eqFilters.length - 1) knobExtra = trebleBoost;

    const totalGain = Math.max(-24, Math.min(24, baseGain + acGain + knobExtra));
    if (audioCtx) f.gain.setTargetAtTime(totalGain, audioCtx.currentTime, 0.015);
    else f.gain.value = totalGain;
  });

  applyAcousticSpatialFx();
  refreshAllEqSliderFills();
}

function initAudioGraph() {
  if (audioCtx) return;
  audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  sourceNode = audioCtx.createMediaElementSource(audio);
  gainNode = audioCtx.createGain();
  compressorNode = audioCtx.createDynamicsCompressor();
  compressorNode.threshold.value = -22;
  compressorNode.knee.value = 18;
  compressorNode.ratio.value = 4;
  compressorNode.attack.value = 0.005;
  compressorNode.release.value = 0.15;

  analyserNode = audioCtx.createAnalyser();
  analyserNode.fftSize = 256;

  sourceNode.connect(compressorNode);
  let prev = compressorNode;
  EQ_FREQS.forEach((freq, idx) => {
    const f = audioCtx.createBiquadFilter();
    if (idx <= 1) f.type = "lowshelf";
    else if (idx >= EQ_FREQS.length - 2) f.type = "highshelf";
    else {
      f.type = "peaking";
      f.Q.value = 1.2;
    }
    f.frequency.value = freq;
    f.gain.value = 0;
    prev.connect(f);
    prev = f;
    eqFilters.push(f);
  });

  prev.connect(gainNode);
  gainNode.connect(analyserNode);
  analyserNode.connect(audioCtx.destination);

  window.applyEffectiveVolume();
  applyEffectiveEqToAudio();
}

function ensureSubBassNode() {
  if (subBassFilter || !audioCtx || !gainNode || !analyserNode) return;
  try {
    subBassFilter = audioCtx.createBiquadFilter();
    subBassFilter.type = "lowshelf";
    subBassFilter.frequency.value = 62;
    subBassFilter.gain.value = 0;

    gainNode.disconnect();
    gainNode.connect(subBassFilter);
    subBassFilter.connect(analyserNode);
  } catch (_) {}
}

function startBeatBassLoop() {
  if (beatMonitorStarted) return;
  beatMonitorStarted = true;

  function tick() {
    requestAnimationFrame(tick);
    if (!state.smartBeatBass || state.isRadioMode || !audioCtx || !analyserNode || audio.paused) {
      if (subBassFilter && audioCtx) {
        subBassFilter.gain.setTargetAtTime(0, audioCtx.currentTime, 0.05);
      }
      return;
    }

    ensureSubBassNode();
    if (!subBassFilter) return;

    if (!beatFreqData || beatFreqData.length !== analyserNode.frequencyBinCount) {
      beatFreqData = new Uint8Array(analyserNode.frequencyBinCount);
    }
    analyserNode.getByteFrequencyData(beatFreqData);

    let bassSum = 0;
    const bins = Math.min(8, beatFreqData.length);
    for (let i = 1; i < bins; i++) bassSum += beatFreqData[i];
    const bassAvg = bassSum / (bins - 1);

    const extraDb = bassAvg > 145 ? Math.min(13, ((bassAvg - 145) / 95) * 13) : 0;
    subBassFilter.gain.setTargetAtTime(extraDb, audioCtx.currentTime, 0.012);

    const meter = document.getElementById("beatBassMeterText");
    if (meter) {
      meter.textContent = extraDb > 1.5
        ? `⚡ Bass Hit: +${extraDb.toFixed(1)} dB`
        : "Listening for bass beats...";
    }
  }
  tick();
}

function injectBeatBassToggle() {
  const compSlider = document.getElementById("compSlider");
  if (!compSlider || document.getElementById("beatBassRow")) return;
  const compRow = compSlider.closest("div");
  if (!compRow || !compRow.parentElement) return;

  const row = document.createElement("div");
  row.id = "beatBassRow";
  row.style.cssText = "display:flex;align-items:center;justify-content:space-between;margin:10px 0 12px;padding:8px 12px;border-radius:12px;background:rgba(168,85,247,0.12);border:1px solid rgba(192,132,252,0.28);";
  row.innerHTML = `
    <div style="display:flex;align-items:center;gap:8px;">
      <span style="font-size:15px;">🔥</span>
      <div>
        <div style="font-size:13px;font-weight:600;color:#f3e8ff;">Beat Extra Bass</div>
        <div id="beatBassMeterText" style="font-size:10.5px;color:#c084fc;">Auto-boosts sub-bass on beats</div>
      </div>
    </div>
    <label class="switch" style="transform:scale(0.9);">
      <input type="checkbox" id="beatBassToggle">
      <span class="slider round"></span>
    </label>
  `;
  compRow.parentElement.insertBefore(row, compRow.nextSibling);

  document.getElementById("beatBassToggle").onchange = e => {
    initAudioGraph();
    if (audioCtx && audioCtx.state === "suspended") audioCtx.resume();
    state.smartBeatBass = e.target.checked;
    ensureSubBassNode();
    if (!state.smartBeatBass && subBassFilter && audioCtx) {
      subBassFilter.gain.setTargetAtTime(0, audioCtx.currentTime, 0.03);
      const meter = document.getElementById("beatBassMeterText");
      if (meter) meter.textContent = "Auto-boosts sub-bass on beats";
    }
    saveProAudioSettings();
  };
}

function updateRangeFill(inp) {
  if (!inp) return;
  const min = Number(inp.min || 0);
  const max = Number(inp.max || 100);
  const val = Number(inp.value || 0);
  const pct = ((val - min) / (max - min)) * 100;
  inp.style.setProperty("--fill", `${pct}%`);
}

function refreshAllEqSliderFills() {
  document.querySelectorAll("#eqBandsGrid input[type='range'], #tempoSlider, #compSlider").forEach(updateRangeFill);
}

function polarToCartesian(cx, cy, r, angleDeg) {
  const rad = ((angleDeg - 90) * Math.PI) / 180;
  return { x: cx + r * Math.cos(rad), y: cy + r * Math.sin(rad) };
}

function describeArc(cx, cy, r, startAngle, endAngle) {
  if (Math.abs(endAngle - startAngle) < 0.5) return "";
  const start = polarToCartesian(cx, cy, r, startAngle);
  const end = polarToCartesian(cx, cy, r, endAngle);
  const largeArc = Math.abs(endAngle - startAngle) > 180 ? 1 : 0;
  const sweep = endAngle > startAngle ? 1 : 0;
  return `M ${start.x} ${start.y} A ${r} ${r} 0 ${largeArc} ${sweep} ${end.x} ${end.y}`;
}

function setupRotaryKnob(unitId, dotId, arcId, valId, onChangeDb) {
  const unit = document.getElementById(unitId);
  const dot = document.getElementById(dotId);
  const arc = document.getElementById(arcId);
  const valEl = document.getElementById(valId);
  if (!unit || !dot || !arc || unit.dataset.knobBound) return;
  unit.dataset.knobBound = "1";

  function renderKnob(db) {
    const cleanDb = Math.max(-10, Math.min(10, Math.round(db)));
    const deg = (cleanDb / 10) * 135;
    dot.style.transform = `translateX(-50%) rotate(${deg}deg)`;
    arc.setAttribute("d", describeArc(70, 70, 56, -135, deg));
    if (valEl) valEl.textContent = `${cleanDb > 0 ? "+" : ""}${cleanDb} dB`;
    onChangeDb(cleanDb);
  }

  renderKnob(0);

  let dragging = false;
  function handlePointer(clientX, clientY) {
    const rect = unit.querySelector(".eq-knob-ring-wrap").getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    let angle = (Math.atan2(clientY - cy, clientX - cx) * 180) / Math.PI + 90;
    if (angle > 180) angle -= 360;
    angle = Math.max(-135, Math.min(135, angle));
    renderKnob((angle / 135) * 10);
  }

  unit.addEventListener("pointerdown", e => {
    dragging = true;
    unit.setPointerCapture(e.pointerId);
    handlePointer(e.clientX, e.clientY);
  });
  unit.addEventListener("pointermove", e => {
    if (dragging) handlePointer(e.clientX, e.clientY);
  });
  unit.addEventListener("pointerup", () => {
    if (dragging) {
      dragging = false;
      saveProAudioSettings();
    }
  });
  unit.addEventListener("pointercancel", () => { dragging = false; });
}

function initRotaryKnobs() {
  refreshAllEqSliderFills();
  setupRotaryKnob("bassKnobUnit", "bassDot", "bassArcPath", "bassDbVal", db => {
    initAudioGraph();
    if (audioCtx && audioCtx.state === "suspended") audioCtx.resume();
    state.bassDb = db;
    applyEffectiveEqToAudio();
  });
  setupRotaryKnob("trebleKnobUnit", "trebleDot", "trebleArcPath", "trebleDbVal", db => {
    initAudioGraph();
    if (audioCtx && audioCtx.state === "suspended") audioCtx.resume();
    state.trebleDb = db;
    applyEffectiveEqToAudio();
  });
}

/* ==================== PRO AUDIO SETTINGS, CROSSFADE, SLEEP & AUTO-DJ ==================== */
function saveProAudioSettings() {
  try {
    const volNow = Number(document.getElementById("mainPlayerVolSlider")?.value ?? document.getElementById("volSlider")?.value ?? 25);
    const payload = {
      vol: volNow,
      eqGains: state.eqGains || [0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
      bassDb: state.bassDb || 0,
      trebleDb: state.trebleDb || 0,
      activeAcousticMode: state.activeAcousticMode || "pure",
      smartBeatBass: Boolean(state.smartBeatBass),
      eqOn: document.getElementById("eqMasterToggle")?.checked ?? true,
      fxOn: document.getElementById("fxMasterToggle")?.checked ?? true,
      tempo: document.getElementById("tempoSlider")?.value || "1",
      comp: document.getElementById("compSlider")?.value || "4",
      crossfadeSec: Number(state.crossfadeSec ?? 3)
    };
    localStorage.setItem(PRO_STORAGE_KEY, JSON.stringify(payload));
  } catch (_) {}
}

function restoreProAudioSettings() {
  try {
    const raw = localStorage.getItem(PRO_STORAGE_KEY);
    if (!raw) return;
    const saved = JSON.parse(raw);

    if (typeof saved.vol === "number") {
      syncAllVolumeUI(saved.vol, true);
    }
    if (Array.isArray(saved.eqGains) && saved.eqGains.length === 10) {
      state.eqGains = [...saved.eqGains];
      document.querySelectorAll("#eqBandsGrid input[type='range']").forEach((inp, i) => {
        inp.value = state.eqGains[i];
        updateRangeFill(inp);
      });
    }
    if (typeof saved.bassDb === "number") {
      state.bassDb = saved.bassDb;
      const deg = (state.bassDb / 10) * 135;
      const dot = document.getElementById("bassDot");
      const arc = document.getElementById("bassArcPath");
      const valEl = document.getElementById("bassDbVal");
      if (dot) dot.style.transform = `translateX(-50%) rotate(${deg}deg)`;
      if (arc) arc.setAttribute("d", describeArc(70, 70, 56, -135, deg));
      if (valEl) valEl.textContent = `${state.bassDb > 0 ? "+" : ""}${state.bassDb} dB`;
    }
    if (typeof saved.trebleDb === "number") {
      state.trebleDb = saved.trebleDb;
      const deg = (state.trebleDb / 10) * 135;
      const dot = document.getElementById("trebleDot");
      const arc = document.getElementById("trebleArcPath");
      const valEl = document.getElementById("trebleDbVal");
      if (dot) dot.style.transform = `translateX(-50%) rotate(${deg}deg)`;
      if (arc) arc.setAttribute("d", describeArc(70, 70, 56, -135, deg));
      if (valEl) valEl.textContent = `${state.trebleDb > 0 ? "+" : ""}${state.trebleDb} dB`;
    }
    if (typeof saved.crossfadeSec === "number") {
      state.crossfadeSec = saved.crossfadeSec;
      document.querySelectorAll(".cf-pill").forEach(b => {
        b.classList.toggle("active", Number(b.dataset.cf) === Number(state.crossfadeSec));
      });
      const cfLbl = document.getElementById("adCfLabel");
      if (cfLbl) cfLbl.textContent = Number(state.crossfadeSec) === 0 ? "Off" : `${state.crossfadeSec} sec`;
    }

    const eqToggle = document.getElementById("eqMasterToggle");
    if (eqToggle && typeof saved.eqOn === "boolean") eqToggle.checked = saved.eqOn;
    const fxToggle = document.getElementById("fxMasterToggle");
    if (fxToggle && typeof saved.fxOn === "boolean") fxToggle.checked = saved.fxOn;

    const tempoSlider = document.getElementById("tempoSlider");
    if (tempoSlider && saved.tempo) {
      tempoSlider.value = saved.tempo;
      updateRangeFill(tempoSlider);
      const tv = document.getElementById("tempoVal");
      if (tv) tv.textContent = Number(saved.tempo).toFixed(1) + "x";
      audio.playbackRate = Number(saved.tempo);
    }

    const compSlider = document.getElementById("compSlider");
    if (compSlider && saved.comp) {
      compSlider.value = saved.comp;
      updateRangeFill(compSlider);
      const cv = document.getElementById("compVal");
      if (cv) cv.textContent = saved.comp;
    }

    if (saved.activeAcousticMode) {
      state.activeAcousticMode = saved.activeAcousticMode;
      if (ACOUSTIC_PRESETS[saved.activeAcousticMode]) {
        state.acousticGains = [...ACOUSTIC_PRESETS[saved.activeAcousticMode]];
      }
      document.querySelectorAll(".ac-btn").forEach(b => {
        b.classList.toggle("active", b.dataset.ac === saved.activeAcousticMode);
      });
    }

    if (typeof saved.smartBeatBass === "boolean") {
      state.smartBeatBass = saved.smartBeatBass;
      const beatTgl = document.getElementById("beatBassToggle");
      if (beatTgl) beatTgl.checked = saved.smartBeatBass;
    }

    applyEffectiveEqToAudio();
  } catch (_) {}
}

function setupSmoothCrossfade() {
  audio.addEventListener("timeupdate", () => {
    const cf = Number(state.crossfadeSec || 0);
    if (cf <= 0 || state.isRadioMode || !audio.duration || audio.paused) return;
    const remaining = audio.duration - audio.currentTime;
    if (remaining <= cf && remaining > 0.25 && gainNode && audioCtx) {
      const ratio = Math.max(0.12, remaining / cf);
      const effVol = window.getEffectiveMasterVolume();
      gainNode.gain.setTargetAtTime(effVol * ratio, audioCtx.currentTime, 0.08);
    }
  });

  audio.addEventListener("play", () => {
    const cf = Number(state.crossfadeSec || 0);
    if (cf <= 0 || state.isRadioMode || audio.currentTime > 1.5 || !gainNode || !audioCtx) return;
    const targetGain = window.getEffectiveMasterVolume();
    gainNode.gain.cancelScheduledValues(audioCtx.currentTime);
    gainNode.gain.setValueAtTime(Math.min(0.05, targetGain * 0.2), audioCtx.currentTime);
    gainNode.gain.linearRampToValueAtTime(targetGain, audioCtx.currentTime + Math.min(2.2, cf * 0.7));
  });
}

function startSleepTimer(minutes) {
  clearInterval(sleepInterval);
  const statusEl = document.getElementById("adSleepStatus");
  if (!minutes || minutes <= 0) {
    sleepEndTime = 0;
    if (statusEl) statusEl.textContent = "Off";
    return;
  }
  sleepEndTime = Date.now() + minutes * 60 * 1000;
  sleepInterval = setInterval(() => {
    const leftMs = sleepEndTime - Date.now();
    if (leftMs <= 0) {
      clearInterval(sleepInterval);
      sleepEndTime = 0;
      if (!audio.paused) audio.pause();
      if (!radioAudio.paused) radioAudio.pause();
      setPlayingState(false);
      if (statusEl) statusEl.textContent = "Stopped";
      document.querySelectorAll(".sleep-pill").forEach(p => p.classList.remove("active"));
      return;
    }
    if (leftMs < 15000 && gainNode && audioCtx) {
      const fadeRatio = Math.max(0.05, leftMs / 15000);
      gainNode.gain.setTargetAtTime(window.getEffectiveMasterVolume() * fadeRatio, audioCtx.currentTime, 0.1);
    }
    const mins = Math.floor(leftMs / 60000);
    const secs = Math.floor((leftMs % 60000) / 1000);
    if (statusEl) statusEl.textContent = `${mins}:${secs < 10 ? "0" : ""}${secs} left`;
  }, 1000);
}

function injectProCardInEq() {
  const oldCard = document.getElementById("adProToolsCard");
  if (oldCard) oldCard.remove();

  const eqTab = document.getElementById("eqTab");
  if (!eqTab) return;

  const card = document.createElement("div");
  card.id = "adProToolsCard";
  card.className = "ad-pro-card";
  card.innerHTML = `
    <div class="ad-pro-title">
      <span>🌙 Sleep Timer</span>
      <span id="adSleepStatus" style="font-size:12px;color:#38bdf8;">Off</span>
    </div>
    <div class="ad-pill-row">
      <button class="ad-mini-pill sleep-pill active" data-min="0">Off</button>
      <button class="ad-mini-pill sleep-pill" data-min="15">15m</button>
      <button class="ad-mini-pill sleep-pill" data-min="30">30m</button>
      <button class="ad-mini-pill sleep-pill" data-min="60">60m</button>
    </div>

    <div class="ad-pro-title" style="margin-top:16px;">
      <span>🎚️ Smooth Crossfade</span>
      <span id="adCfLabel" style="font-size:12px;color:#c084fc;">${state.crossfadeSec === 0 ? "Off" : `${state.crossfadeSec} sec`}</span>
    </div>
    <div class="ad-pill-row">
      <button class="ad-mini-pill cf-pill ${state.crossfadeSec === 0 ? "active" : ""}" data-cf="0">Off</button>
      <button class="ad-mini-pill cf-pill ${state.crossfadeSec === 3 ? "active" : ""}" data-cf="3">3s</button>
      <button class="ad-mini-pill cf-pill ${state.crossfadeSec === 5 ? "active" : ""}" data-cf="5">5s</button>
    </div>

    <button id="launchDriveModeBtn" style="width:100%;margin-top:16px;padding:12px;border-radius:12px;border:1px solid rgba(56,189,248,0.55);background:linear-gradient(135deg,rgba(147,51,234,0.35),rgba(6,182,212,0.35));color:#fff;font-size:14px;font-weight:700;cursor:pointer;">
      🚗 Open Car / Drive Mode
    </button>
  `;

  eqTab.appendChild(card);

  card.querySelectorAll(".sleep-pill").forEach(btn => {
    btn.onclick = () => {
      card.querySelectorAll(".sleep-pill").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      startSleepTimer(Number(btn.dataset.min));
    };
  });

  card.querySelectorAll(".cf-pill").forEach(btn => {
    btn.onclick = () => {
      card.querySelectorAll(".cf-pill").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      state.crossfadeSec = Number(btn.dataset.cf);
      document.getElementById("adCfLabel").textContent = state.crossfadeSec === 0 ? "Off" : `${state.crossfadeSec} sec`;
      saveProAudioSettings();
    };
  });

  document.getElementById("launchDriveModeBtn").onclick = () => {
    if (typeof buildDriveModeOverlay === "function") buildDriveModeOverlay();
    if (typeof syncDriveModeInfo === "function") syncDriveModeInfo();
    document.getElementById("adDriveModeOverlay")?.classList.add("open");
  };
}

function pickSmartNextSong() {
  if (!Array.isArray(state.songs) || state.songs.length <= 1) return -1;
  const current = state.songs[state.currentIndex];
  if (!current) return (state.currentIndex + 1) % state.songs.length;

  if (current.id) {
    recentAutoDjHistory.push(current.id);
    if (recentAutoDjHistory.length > 6) recentAutoDjHistory.shift();
  }

  const curLang = (current.language || "").toLowerCase();
  const curCat = (current.category || "").toLowerCase();
  const curAlb = cleanAlbumName(current.album).toLowerCase();

  let bestScore = -999;
  let candidates = [];

  state.songs.forEach((s, idx) => {
    if (idx === state.currentIndex) return;
    let score = 0;
    const sLang = (s.language || "").toLowerCase();
    const sCat = (s.category || "").toLowerCase();
    const sAlb = cleanAlbumName(s.album).toLowerCase();

    if (curLang && sLang === curLang) score += 5;
    if (curCat && sCat === curCat) score += 4;
    if (curAlb && sAlb === curAlb) score += 1;
    if (state.offlineIds && state.offlineIds.has(s.id)) score += 3;
    if (recentAutoDjHistory.includes(s.id)) score -= 12;

    score += Math.random() * 2.5;

    if (score > bestScore) {
      bestScore = score;
      candidates = [idx];
    } else if (Math.abs(score - bestScore) < 0.5) {
      candidates.push(idx);
    }
  });

  return candidates.length
    ? candidates[Math.floor(Math.random() * candidates.length)]
    : (state.currentIndex + 1) % state.songs.length;
}

function injectAutoDjToggleInProCard() {
  const proCard = document.getElementById("adProToolsCard") || document.getElementById("eqTab");
  if (!proCard || document.getElementById("adAutoDjRow")) return;

  const row = document.createElement("div");
  row.id = "adAutoDjRow";
  row.style.cssText = "display:flex;align-items:center;justify-content:space-between;margin-top:16px;padding:10px 12px;border-radius:12px;background:rgba(6,182,212,0.12);border:1px solid rgba(56,189,248,0.35);";
  row.innerHTML = `
    <div style="display:flex;align-items:center;gap:8px;">
      <span style="font-size:16px;">🎧</span>
      <div>
        <div style="font-size:13px;font-weight:700;color:#f3e8ff;">Auto-DJ Smart Queue</div>
        <div style="font-size:10.5px;color:#7dd3fc;">Plays mood & language matched next track</div>
      </div>
    </div>
    <label class="switch" style="transform:scale(0.9);">
      <input type="checkbox" id="autoDjToggle" ${state.autoDjEnabled ? "checked" : ""}>
      <span class="slider round"></span>
    </label>
  `;
  proCard.appendChild(row);

  document.getElementById("autoDjToggle").onchange = e => {
    state.autoDjEnabled = e.target.checked;
    localStorage.setItem("ad_music_autodj", state.autoDjEnabled ? "1" : "0");
    showToast(state.autoDjEnabled ? "🎧 Auto-DJ Smart Queue ON" : "Auto-DJ OFF");
  };
}

function injectVolumeCloneInEq() {
  const eqTab = document.getElementById("eqTab");
  const mainVol = document.getElementById("volSlider");
  if (!eqTab || !mainVol || document.getElementById("eqVolCloneCard")) return;

  const card = document.createElement("div");
  card.id = "eqVolCloneCard";
  card.className = "ad-pro-card";
  card.style.marginTop = "12px";
  card.innerHTML = `
    <div class="ad-pro-title">
      <span>🔊 Master Volume</span>
      <span id="eqCloneVolVal" style="font-size:12px;color:#00f5d4;">${mainVol.value}%</span>
    </div>
    <input type="range" id="eqCloneVolSlider" min="0" max="100" step="1" value="${mainVol.value}" style="width:100%;accent-color:#00f5d4;cursor:pointer;">
  `;

  const proCard = document.getElementById("adProToolsCard");
  if (proCard) eqTab.insertBefore(card, proCard);
  else eqTab.appendChild(card);

  const cloneVol = document.getElementById("eqCloneVolSlider");
  cloneVol.oninput = () => {
    syncAllVolumeUI(cloneVol.value, true);
    saveProAudioSettings();
    const rect = cloneVol.getBoundingClientRect();
    const ratio = Number(cloneVol.value || 0) / 100;
    const x = rect.left + 8 + ratio * (rect.width - 16);
    const y = Math.max(28, rect.top + rect.height / 2 - 42);
    for (let i = 0; i < 6; i++) {
      const sp = document.createElement("span");
      sp.className = "ad-vol-spark";
      const angle = -Math.PI + Math.random() * Math.PI;
      const dist = 16 + Math.random() * 28;
      sp.style.left = `${x}px`;
      sp.style.top = `${y}px`;
      sp.style.setProperty("--dx", `${Math.cos(angle) * dist}px`);
      sp.style.setProperty("--dy", `${Math.sin(angle) * dist - 8}px`);
      document.body.appendChild(sp);
      setTimeout(() => sp.remove(), 550);
    }
  };
}

function audioBufferToWavBlob(audioBuffer) {
  const numChannels = audioBuffer.numberOfChannels;
  const sampleRate = audioBuffer.sampleRate;
  const length = audioBuffer.length * numChannels * 2;
  const buffer = new ArrayBuffer(44 + length);
  const view = new DataView(buffer);

  function writeStr(offset, str) {
    for (let i = 0; i < str.length; i++) view.setUint8(offset + i, str.charCodeAt(i));
  }

  writeStr(0, "RIFF");
  view.setUint32(4, 36 + length, true);
  writeStr(8, "WAVE");
  writeStr(12, "fmt ");
  view.setUint32(16, 16, true);
  view.setUint16(20, 1, true);
  view.setUint16(22, numChannels, true);
  view.setUint32(24, sampleRate, true);
  view.setUint32(28, sampleRate * numChannels * 2, true);
  view.setUint16(32, numChannels * 2, true);
  view.setUint16(34, 16, true);
  writeStr(36, "data");
  view.setUint32(40, length, true);

  let offset = 44;
  const channels = [];
  for (let c = 0; c < numChannels; c++) channels.push(audioBuffer.getChannelData(c));

  for (let i = 0; i < audioBuffer.length; i++) {
    for (let c = 0; c < numChannels; c++) {
      const sample = Math.max(-1, Math.min(1, channels[c][i]));
      view.setInt16(offset, sample < 0 ? sample * 0x8000 : sample * 0x7FFF, true);
      offset += 2;
    }
  }
  return new Blob([buffer], { type: "audio/wav" });
}

function openRingtoneCutterModal() {
  if (state.isRadioMode) {
    showToast("Switch to Music mode to cut ringtone");
    return;
  }
  const song = state.songs?.[state.currentIndex];
  if (!song || !audio.src || !audio.duration || isNaN(audio.duration)) {
    showToast("Play a song first to cut ringtone");
    return;
  }

  document.getElementById("adRingtoneModal")?.remove();

  const maxDur = Math.floor(audio.duration);
  const initialStart = Math.min(Math.floor(audio.currentTime || 0), Math.max(0, maxDur - 15));
  let clipLen = 20;
  let previewTimer = null;

  const modal = document.createElement("div");
  modal.id = "adRingtoneModal";
  modal.style.cssText = `
    position:fixed; inset:0; z-index:99996; background:rgba(4,7,18,0.88);
    backdrop-filter:blur(10px); display:flex; align-items:center; justify-content:center; padding:16px;
  `;
  modal.innerHTML = `
    <div style="width:100%;max-width:390px;background:#100c24;border:1px solid rgba(168,85,247,0.45);border-radius:20px;padding:18px;color:#f8fafc;box-shadow:0 20px 50px rgba(0,0,0,0.8);">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">
        <h3 style="margin:0;font-size:16px;color:#e9d5ff;">✂️ Ringtone / Clip Cutter</h3>
        <button id="closeRtModal" style="background:rgba(255,255,255,0.1);border:none;color:#fff;width:28px;height:28px;border-radius:50%;cursor:pointer;">✕</button>
      </div>
      <div style="font-size:12.5px;color:#38bdf8;font-weight:600;margin-bottom:14px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">
        🎵 ${escapeHtmlText(song.title)}
      </div>

      <div style="margin-bottom:12px;">
        <div style="display:flex;justify-content:space-between;font-size:12px;color:#cbd5e1;margin-bottom:6px;">
          <span>Start Position</span>
          <strong id="rtStartLabel" style="color:#00f5d4;">${formatTime(initialStart)}</strong>
        </div>
        <input type="range" id="rtStartSlider" min="0" max="${Math.max(1, maxDur - 5)}" value="${initialStart}" style="width:100%;accent-color:#a855f7;">
      </div>

      <div style="margin-bottom:14px;">
        <div style="font-size:12px;color:#cbd5e1;margin-bottom:6px;">Clip Duration</div>
        <div style="display:flex;gap:8px;">
          <button class="ad-mini-pill rt-len-btn" data-len="15">15 sec</button>
          <button class="ad-mini-pill rt-len-btn active" data-len="20">20 sec</button>
          <button class="ad-mini-pill rt-len-btn" data-len="30">30 sec</button>
        </div>
      </div>

      <div id="rtStatusText" style="font-size:11.5px;color:#c084fc;text-align:center;min-height:18px;margin-bottom:10px;">
        Ready to trim & download
      </div>

      <div style="display:grid;grid-template-columns:1fr 1.4fr;gap:10px;">
        <button id="rtPreviewBtn" style="padding:10px;border-radius:12px;border:1px solid rgba(56,189,248,0.5);background:rgba(56,189,248,0.16);color:#7dd3fc;font-weight:700;font-size:13px;cursor:pointer;">
          ▶ Preview
        </button>
        <button id="rtDownloadBtn" style="padding:10px;border-radius:12px;border:none;background:linear-gradient(135deg,#9333ea,#06b6d4);color:#fff;font-weight:700;font-size:13px;cursor:pointer;">
          ⬇ Save Ringtone
        </button>
      </div>
    </div>
  `;
  document.body.appendChild(modal);

  const startSlider = document.getElementById("rtStartSlider");
  const startLabel = document.getElementById("rtStartLabel");
  const statusText = document.getElementById("rtStatusText");

  startSlider.oninput = () => {
    startLabel.textContent = formatTime(Number(startSlider.value));
  };

  modal.querySelectorAll(".rt-len-btn").forEach(btn => {
    btn.onclick = () => {
      modal.querySelectorAll(".rt-len-btn").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      clipLen = Number(btn.dataset.len);
    };
  });

  document.getElementById("rtPreviewBtn").onclick = () => {
    clearTimeout(previewTimer);
    const startSec = Number(startSlider.value);
    audio.currentTime = startSec;
    audio.play();
    setPlayingState(true);
    statusText.textContent = `Playing ${clipLen}s preview from ${formatTime(startSec)}...`;
    previewTimer = setTimeout(() => {
      audio.pause();
      setPlayingState(false);
      statusText.textContent = "Preview finished";
    }, clipLen * 1000);
  };

  document.getElementById("rtDownloadBtn").onclick = async () => {
    const btn = document.getElementById("rtDownloadBtn");
    btn.disabled = true;
    btn.textContent = "Cutting...";
    statusText.textContent = "Decoding & trimming audio clip...";

    try {
      const startSec = Number(startSlider.value);
      const res = await fetch(audio.src);
      const arrayBuf = await res.arrayBuffer();
      const decodeCtx = new (window.AudioContext || window.webkitAudioContext)();
      const decoded = await decodeCtx.decodeAudioData(arrayBuf);

      const sr = decoded.sampleRate;
      const startSample = Math.floor(startSec * sr);
      const endSample = Math.min(decoded.length, Math.floor((startSec + clipLen) * sr));
      const frameCount = Math.max(1, endSample - startSample);

      const trimmed = decodeCtx.createBuffer(decoded.numberOfChannels, frameCount, sr);
      for (let ch = 0; ch < decoded.numberOfChannels; ch++) {
        const srcData = decoded.getChannelData(ch);
        const dstData = trimmed.getChannelData(ch);
        for (let i = 0; i < frameCount; i++) {
          let gain = 1;
          const fadeSamples = Math.floor(sr * 0.15);
          if (i < fadeSamples) gain = i / fadeSamples;
          else if (i > frameCount - fadeSamples) gain = (frameCount - i) / fadeSamples;
          dstData[i] = srcData[startSample + i] * gain;
        }
      }

      const wavBlob = audioBufferToWavBlob(trimmed);
      const dlUrl = URL.createObjectURL(wavBlob);
      const a = document.createElement("a");
      const safeName = (song.title || "AD_Ringtone").replace(/[^a-zA-Z0-9_-]/g, "_").slice(0, 28);
      a.href = dlUrl;
      a.download = `${safeName}_Ringtone_${clipLen}s.wav`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(dlUrl), 3000);

      statusText.textContent = "✅ Ringtone saved to Downloads!";
      showToast("✂️ Ringtone saved!");
    } catch (_) {
      statusText.textContent = "⚠️ Could not cut cloud stream (download track offline first)";
    } finally {
      btn.disabled = false;
      btn.textContent = "⬇ Save Ringtone";
    }
  };

  const closeModal = () => {
    clearTimeout(previewTimer);
    modal.remove();
  };
  document.getElementById("closeRtModal").onclick = closeModal;
  modal.onclick = e => { if (e.target === modal) closeModal(); };
}

function injectRingtoneButtonInPlayer() {
  const offlineBtn = document.getElementById("offlineBtn");
  if (!offlineBtn || document.getElementById("ringtoneCutBtn")) return;

  const btn = offlineBtn.cloneNode(false);
  btn.id = "ringtoneCutBtn";
  btn.title = "Cut Ringtone (15s-30s)";
  btn.innerHTML = "✂️";
  btn.style.fontSize = "15px";
  offlineBtn.parentElement.insertBefore(btn, offlineBtn.nextSibling);
  btn.onclick = openRingtoneCutterModal;
  syncPlayerModeControls(state.isRadioMode);
}

/* ==================== VISUALIZER, DANCER & MEDIA SESSION ==================== */
function initCircularVisualizer() {
  const coverImg = document.getElementById("playerCoverImg");
  const coverFb = document.getElementById("playerCoverFallback");
  if (!coverImg || !coverFb || document.getElementById("visualizerRingCanvas")) return;

  const parent = coverImg.parentElement;
  parent.style.cssText = `
    position: relative; width: 260px; height: 260px; margin: 4px auto;
    background: transparent !important; border: none !important; box-shadow: none !important; overflow: visible !important;
  `;

  [coverImg, coverFb].forEach(el => {
    el.style.position = "absolute";
    el.style.top = "50%";
    el.style.left = "50%";
    el.style.transform = "translate(-50%, -50%)";
    el.style.width = "152px";
    el.style.height = "152px";
    el.style.borderRadius = "50%";
    el.style.objectFit = "cover";
    el.style.zIndex = "2";
    el.style.margin = "0";
    el.style.boxShadow = "0 0 24px rgba(0, 245, 212, 0.35), 0 0 36px rgba(168, 85, 247, 0.35)";
    el.style.border = "2.5px solid rgba(255, 255, 255, 0.22)";
  });

  coverImg.style.display = "none";
  coverFb.style.display = "flex";
  coverFb.style.alignItems = "center";
  coverFb.style.justifyContent = "center";

  visCanvas = document.createElement("canvas");
  visCanvas.id = "visualizerRingCanvas";
  visCanvas.width = 290;
  visCanvas.height = 290;
  visCanvas.style.cssText = `
    position: absolute; width: 270px; height: 270px; top: 50%; left: 50%;
    transform: translate(-50%, -50%); z-index: 1; pointer-events: none;
  `;
  parent.insertBefore(visCanvas, coverImg);
  visCtx = visCanvas.getContext("2d");
  drawStaticRing();
}

function drawStaticRing() {
  if (!visCtx) return;
  const cx = 145, cy = 145, radius = 85;
  visCtx.clearRect(0, 0, 290, 290);
  const grad = visCtx.createLinearGradient(30, 145, 260, 145);
  grad.addColorStop(0, "#00f5d4");
  grad.addColorStop(0.5, "#38bdf8");
  grad.addColorStop(1, "#a855f7");
  visCtx.beginPath();
  visCtx.arc(cx, cy, radius, 0, Math.PI * 2);
  visCtx.strokeStyle = grad;
  visCtx.lineWidth = 2.5;
  visCtx.stroke();
}

function startVisualizerLoop() {
  if (visAnimId) cancelAnimationFrame(visAnimId);
  const bars = 80;
  const freqData = analyserNode ? new Uint8Array(analyserNode.frequencyBinCount) : null;

  function renderFrame() {
    if (!state.isPlaying) {
      drawStaticRing();
      visAnimId = null;
      return;
    }
    visCtx.clearRect(0, 0, 290, 290);
    const cx = 145, cy = 145, baseRadius = 85;
    visPhase += 0.085;

    if (!state.isRadioMode && analyserNode && freqData) {
      analyserNode.getByteFrequencyData(freqData);
    }

    const grad = visCtx.createLinearGradient(30, 145, 260, 145);
    grad.addColorStop(0, "#00f5d4");
    grad.addColorStop(0.45, "#22d3ee");
    grad.addColorStop(0.55, "#818cf8");
    grad.addColorStop(1, "#a855f7");

    visCtx.beginPath();
    visCtx.arc(cx, cy, baseRadius - 2, 0, Math.PI * 2);
    visCtx.strokeStyle = grad;
    visCtx.lineWidth = 2.5;
    visCtx.stroke();

    visCtx.lineCap = "round";
    visCtx.lineWidth = 2.6;
    visCtx.strokeStyle = grad;

    for (let i = 0; i < bars; i++) {
      const angle = (i / bars) * Math.PI * 2 - Math.PI / 2;
      const mirrorIdx = i < bars / 2 ? i : bars - i;
      let barHeight = 5;

      if (!state.isRadioMode && freqData) {
        const bin = Math.floor((mirrorIdx / (bars / 2)) * (freqData.length * 0.65));
        const val = freqData[bin] || 0;
        barHeight = 5 + (val / 255) * 40;
      } else {
        const beat = Math.pow(Math.sin(visPhase * 1.4) * 0.5 + 0.5, 2);
        const harmonic = Math.abs(Math.sin(mirrorIdx * 0.42 + visPhase)) * Math.abs(Math.cos(mirrorIdx * 0.25 - visPhase * 1.3));
        barHeight = 5 + (harmonic * 32) + (beat * 11);
      }

      const x1 = cx + Math.cos(angle) * (baseRadius + 2);
      const y1 = cy + Math.sin(angle) * (baseRadius + 2);
      const x2 = cx + Math.cos(angle) * (baseRadius + 2 + barHeight);
      const y2 = cy + Math.sin(angle) * (baseRadius + 2 + barHeight);

      visCtx.beginPath();
      visCtx.moveTo(x1, y1);
      visCtx.lineTo(x2, y2);
      visCtx.stroke();
    }

    visAnimId = requestAnimationFrame(renderFrame);
  }
  renderFrame();
}

function setupCircleDancer() {
  const coverImg = document.getElementById("playerCoverImg");
  const coverFb = document.getElementById("playerCoverFallback");
  if (!coverImg || !coverFb || document.getElementById("adDancerOverlay")) return;

  const parent = coverImg.parentElement;
  let dancerActive = false;
  let dancerAnimId = null;
  let dancerFreqData = null;
  let dancePhase = 0;

  const overlay = document.createElement("div");
  overlay.id = "adDancerOverlay";
  overlay.innerHTML = `
    <div class="ad-dancer-floor" id="adDancerFloor"></div>
    <span class="ad-dancer-note" style="top:24px;left:26px;">♪</span>
    <span class="ad-dancer-note" style="top:28px;right:24px;animation-delay:0.6s;color:#e879f9;">♫</span>
    <svg id="adDancerSvg" viewBox="0 0 120 120" width="118" height="118" style="z-index:2;overflow:visible;">
      <defs>
        <linearGradient id="neonManGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#00f5d4"/>
          <stop offset="50%" stop-color="#38bdf8"/>
          <stop offset="100%" stop-color="#c084fc"/>
        </linearGradient>
      </defs>
      <g id="dancerBodyGroup" stroke="url(#neonManGrad)" stroke-width="5.2" stroke-linecap="round" stroke-linejoin="round" fill="none">
        <g id="dancerHead">
          <circle cx="60" cy="26" r="10.5" fill="rgba(0,245,212,0.18)"/>
          <path d="M 48 25 A 12 12 0 0 1 72 25" stroke="#f0abfc" stroke-width="3.2"/>
          <circle cx="48" cy="26" r="3" fill="#00f5d4" stroke="none"/>
          <circle cx="72" cy="26" r="3" fill="#00f5d4" stroke="none"/>
        </g>
        <path id="dancerTorso" d="M 60 38 L 60 66" stroke-width="6"/>
        <polyline id="dancerLeftArm" points="60,44 43,36 33,22"/>
        <polyline id="dancerRightArm" points="60,44 77,52 89,40"/>
        <polyline id="dancerLeftLeg" points="60,66 47,84 41,102"/>
        <polyline id="dancerRightLeg" points="60,66 74,83 81,101"/>
      </g>
    </svg>
  `;
  parent.appendChild(overlay);

  function startDancerLoop() {
    if (dancerAnimId) cancelAnimationFrame(dancerAnimId);
    const bodyG = document.getElementById("dancerBodyGroup");
    const headG = document.getElementById("dancerHead");
    const leftArm = document.getElementById("dancerLeftArm");
    const rightArm = document.getElementById("dancerRightArm");
    const leftLeg = document.getElementById("dancerLeftLeg");
    const rightLeg = document.getElementById("dancerRightLeg");
    const floor = document.getElementById("adDancerFloor");

    function animateDance() {
      if (!dancerActive) return;
      dancerAnimId = requestAnimationFrame(animateDance);

      const isPlayingNow = Boolean(state.isPlaying);
      let beatPower = 0;

      if (isPlayingNow && !state.isRadioMode && analyserNode) {
        if (!dancerFreqData || dancerFreqData.length !== analyserNode.frequencyBinCount) {
          dancerFreqData = new Uint8Array(analyserNode.frequencyBinCount);
        }
        analyserNode.getByteFrequencyData(dancerFreqData);
        let low = 0;
        for (let i = 1; i < 7; i++) low += dancerFreqData[i] || 0;
        beatPower = Math.max(0, (low / 6 - 95) / 145);
      } else if (isPlayingNow) {
        beatPower = 0.45 + Math.sin(dancePhase * 1.6) * 0.35;
      }

      dancePhase += isPlayingNow ? (0.11 + beatPower * 0.09) : 0.025;
      const bounceY = isPlayingNow ? Math.abs(Math.sin(dancePhase)) * (5 + beatPower * 7) : Math.sin(dancePhase) * 1.5;
      const swayX = Math.sin(dancePhase * 0.5) * (isPlayingNow ? 4.5 : 1);
      const groove = Math.sin(dancePhase);
      const oppGroove = Math.cos(dancePhase);

      bodyG?.setAttribute("transform", `translate(${swayX.toFixed(1)}, ${(-bounceY).toFixed(1)})`);
      headG?.setAttribute("transform", `rotate(${(groove * (isPlayingNow ? 10 : 2)).toFixed(1)} 60 36)`);

      leftArm?.setAttribute("points", `60,44 ${(42 + groove * 4).toFixed(1)},${(38 - oppGroove * 8 - beatPower * 6).toFixed(1)} ${(30 + oppGroove * 9).toFixed(1)},${(20 + groove * 12 - beatPower * 10).toFixed(1)}`);
      rightArm?.setAttribute("points", `60,44 ${(78 + groove * 4).toFixed(1)},${(38 + oppGroove * 8 - beatPower * 6).toFixed(1)} ${(90 + oppGroove * 9).toFixed(1)},${(22 - groove * 12 - beatPower * 10).toFixed(1)}`);
      leftLeg?.setAttribute("points", `60,66 ${(46 - Math.abs(groove) * 5).toFixed(1)},${(83 + bounceY * 0.35).toFixed(1)} ${(39 - groove * 6).toFixed(1)},${(102 - Math.max(0, groove) * (5 + beatPower * 6)).toFixed(1)}`);
      rightLeg?.setAttribute("points", `60,66 ${(74 + Math.abs(oppGroove) * 5).toFixed(1)},${(83 + bounceY * 0.35).toFixed(1)} ${(81 - groove * 6).toFixed(1)},${(102 - Math.max(0, -groove) * (5 + beatPower * 6)).toFixed(1)}`);
      if (floor) floor.style.transform = `scaleX(${(0.85 + beatPower * 0.35).toFixed(2)})`;
    }
    animateDance();
  }

  function handleCircleTap(e) {
    e.stopPropagation();
    dancerActive = !dancerActive;
    overlay.classList.toggle("active", dancerActive);
    if (dancerActive) startDancerLoop();
    else if (dancerAnimId) {
      cancelAnimationFrame(dancerAnimId);
      dancerAnimId = null;
    }
  }

  coverImg.style.cursor = "pointer";
  coverFb.style.cursor = "pointer";
  coverImg.addEventListener("click", handleCircleTap);
  coverFb.addEventListener("click", handleCircleTap);
}

function startBeatRingVisualizer() {
  let ringData = null;
  function animateRing() {
    requestAnimationFrame(animateRing);
    const disc = document.getElementById("playerCoverImg")?.parentElement;
    if (!disc) return;
    if (!analyserNode || (audio.paused && !state.isRadioMode)) {
      disc.classList.remove("beat-ring-active");
      return;
    }
    if (!ringData || ringData.length !== analyserNode.frequencyBinCount) {
      ringData = new Uint8Array(analyserNode.frequencyBinCount);
    }
    analyserNode.getByteFrequencyData(ringData);
    let lowSum = 0;
    for (let i = 1; i < 7; i++) lowSum += ringData[i] || 0;
    const avg = lowSum / 6;
    if (avg > 125) {
      const intensity = (avg - 125) / 130;
      disc.classList.add("beat-ring-active");
      disc.style.setProperty("--beat-glow", `${(intensity * 26).toFixed(1)}px`);
      disc.style.setProperty("--beat-scale", `${(intensity * 0.045).toFixed(3)}`);
    } else {
      disc.style.setProperty("--beat-glow", "0px");
      disc.style.setProperty("--beat-scale", "0");
    }
  }
  animateRing();
}

function updateLockScreenMetadata() {
  if (!("mediaSession" in navigator)) return;
  try {
    if (state.isRadioMode) {
      const list = getVisibleRadios();
      const rad = list[state.radioIndex];
      navigator.mediaSession.metadata = new MediaMetadata({
        title: rad ? rad.name : "Live FM Radio",
        artist: "AD Music • Live Radio",
        album: "FM Stream",
        artwork: [{ src: rad?.logoUrl || "logo.png", sizes: "512x512", type: "image/png" }]
      });
    } else {
      const song = state.songs?.[state.currentIndex];
      if (!song) return;
      navigator.mediaSession.metadata = new MediaMetadata({
        title: song.title || "AD Music Track",
        artist: song.artist || song.language || "AD Music",
        album: song.album || "AD Music Library",
        artwork: [{ src: song.coverUrl || "logo.png", sizes: "512x512", type: "image/png" }]
      });
    }
  } catch (_) {}
}

function initLockScreenHandlers() {
  if (!("mediaSession" in navigator)) return;
  try {
    navigator.mediaSession.setActionHandler("play", () => document.getElementById("playPauseBtn")?.click());
    navigator.mediaSession.setActionHandler("pause", () => document.getElementById("playPauseBtn")?.click());
    navigator.mediaSession.setActionHandler("previoustrack", () => document.getElementById("prevBtn")?.click());
    navigator.mediaSession.setActionHandler("nexttrack", () => document.getElementById("nextBtn")?.click());
  } catch (_) {}

  audio.addEventListener("play", () => {
    updateLockScreenMetadata();
    if (typeof syncDriveModeInfo === "function") syncDriveModeInfo();
  });
  radioAudio.addEventListener("play", () => {
    updateLockScreenMetadata();
    if (typeof syncDriveModeInfo === "function") syncDriveModeInfo();
  });
}

/* ==================== LIBRARY, RADIO & PLAYBACK ==================== */
function jsonpRequest(url) {
  return new Promise((resolve, reject) => {
    const cbName = "ad_cb_" + Date.now() + "_" + Math.floor(Math.random() * 10000);
    const script = document.createElement("script");
    window[cbName] = data => {
      delete window[cbName];
      script.remove();
      resolve(data);
    };
    script.onerror = () => {
      delete window[cbName];
      script.remove();
      reject(new Error("JSONP request failed"));
    };
    script.src = `${url}&callback=${cbName}`;
    document.body.appendChild(script);
  });
}

async function handleAuth() {
  const email = document.getElementById("authEmail").value.trim();
  const name = document.getElementById("authName").value.trim();
  const accessCode = document.getElementById("authCode").value.trim();
  const errEl = document.getElementById("authError");
  errEl.textContent = "";

  try {
    const res = await fetch(GAS_WEBAPP_URL, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify({ action: "auth", email, name, accessCode, deviceId: state.deviceId })
    });
    const data = await res.json();
    if (!data.ok) {
      errEl.textContent = data.error || "Sign in failed";
      return;
    }
    state.user = data.user;
    localStorage.setItem("admusic_user", JSON.stringify(data.user));
    document.getElementById("authScreen").classList.add("hidden");
    renderProfile();
    loadSongs();
  } catch (_) {
    errEl.textContent = "Network error. Check Apps Script URL.";
  }
}

async function loadSongs() {
  setServerStatus("WAITING");
  const cached = localStorage.getItem("admusic_songs_meta");
  if (cached) {
    try {
      state.allSongs = JSON.parse(cached);
      applyLanguageAndCategoryFilter(false);
    } catch (_) {}
  }

  try {
    const url = `${GAS_WEBAPP_URL}?action=getLibrary&email=${encodeURIComponent(state.user.email)}&deviceId=${encodeURIComponent(state.deviceId)}`;
    const data = await jsonpRequest(url);
    if (!data.ok) {
      if (data.error === "DEVICE_MISMATCH") {
        alert("Yeh account kisi aur device par login ho gaya hai.");
        signOut();
      } else if (data.error && data.error.includes("Unauthorized")) {
        signOut();
      }
      return;
    }

    if (data.broadcast) {
      state.broadcast = data.broadcast;
      localStorage.setItem("admusic_last_broadcast", JSON.stringify(data.broadcast));
      updateBroadcastRedDot();
    }
    if (typeof data.masterVolumeCap === "number") {
      state.masterVolumeCap = Math.max(0, Math.min(100, Number(data.masterVolumeCap)));
      localStorage.setItem("admusic_master_vol_cap", String(state.masterVolumeCap));
      window.applyEffectiveVolume();
    }

    state.allSongs = (data.songs || []).map(s => {
      const meta = `${s.album || ""} ${s.category || ""} ${s.title || ""}`;
      return { ...s, language: detectLanguage(meta), category: detectCategory(meta) };
    });

    if (Array.isArray(data.radios) && data.radios.length > 0) {
      const sheetRadios = data.radios.filter(r => r.active !== false);
      const sheetUrls = new Set(sheetRadios.map(r => (r.streamUrl || r.url || "").trim()));
      const extraDefaults = DEFAULT_RADIOS.filter(d => !sheetUrls.has(d.streamUrl.trim()));
      state.radios = [...sheetRadios, ...extraDefaults];
    }

    saveSongsCacheSafely(state.allSongs);
    setServerStatus("READY");
    const isFirstTime = !localStorage.getItem("admusic_pref_done");
    applyLanguageAndCategoryFilter(isFirstTime);
    if (!isFirstTime) restoreLastPlayedTrack();
    if (state.user.role === "ADMIN") loadAdminData();
  } catch (_) {
    if (state.allSongs.length) {
      setServerStatus("READY");
      const isFirstTime = !localStorage.getItem("admusic_pref_done");
      applyLanguageAndCategoryFilter(isFirstTime);
    }
  }
}

function saveSongsCacheSafely(songs) {
  Object.keys(localStorage).forEach(k => {
    if (k.startsWith("admusic_cached_songs_")) localStorage.removeItem(k);
  });
  const compact = songs.map(s => ({
    id: s.id,
    title: s.title,
    artist: s.artist,
    album: cleanAlbumName(s.album),
    category: s.category,
    language: s.language,
    sourceType: s.sourceType,
    fileId: s.fileId,
    audioUrl: s.sourceType === "CLOUD" ? s.audioUrl : "",
    coverUrl: s.coverUrl
  }));
  try {
    localStorage.setItem("admusic_songs_meta", JSON.stringify(compact));
  } catch (_) {}
}

async function resolveAudioSrc(song) {
  if (!song) return "";

  const savedBlob = await getBlobFromOfflineDB(song.id);
  if (savedBlob) {
    state.offlineIds.add(song.id);
    if (state.blobCache.has(song.id)) return state.blobCache.get(song.id);
    const localUrl = URL.createObjectURL(savedBlob);
    state.blobCache.set(song.id, localUrl);
    return localUrl;
  }

  if (state.offlineIds.has(song.id) && "caches" in window) {
    const cache = await caches.open("admusic-offline-v1");
    const match = await cache.match(`/offline-track/${song.id}`);
    if (match) {
      const blob = await match.blob();
      await saveBlobToOfflineDB(song.id, blob);
      return URL.createObjectURL(blob);
    }
  }

  if (state.blobCache.has(song.id)) return state.blobCache.get(song.id);
  if (song.sourceType === "CLOUD" && song.audioUrl) return song.audioUrl;

  const url = `${GAS_WEBAPP_URL}?action=streamAudio&email=${encodeURIComponent(state.user.email)}&deviceId=${encodeURIComponent(state.deviceId)}&fileId=${encodeURIComponent(song.fileId)}`;
  const data = await jsonpRequest(url);
  if (!data.ok) throw new Error(data.error || "Stream failed");

  const mime = data.mimeType || "audio/webm";
  const res = await fetch(`data:${mime};base64,${data.base64}`);
  const blob = await res.blob();
  await saveBlobToOfflineDB(song.id, blob);

  const blobUrl = URL.createObjectURL(blob);
  state.blobCache.set(song.id, blobUrl);
  return blobUrl;
}

async function autoCacheCategoryAlbums(tracksPerAlbum = 3) {
  const toggle = document.getElementById("preloadToggle");
  if (toggle && !toggle.checked) return;

  const token = ++autoCacheRunToken;
  const albumGroups = {};
  state.songs.forEach(s => {
    const alb = cleanAlbumName(s.album);
    if (!albumGroups[alb]) albumGroups[alb] = [];
    if (albumGroups[alb].length < tracksPerAlbum) albumGroups[alb].push(s);
  });

  for (const song of Object.values(albumGroups).flat()) {
    if (token !== autoCacheRunToken) return;
    if (state.offlineIds.has(song.id)) continue;
    try {
      await resolveAudioSrc(song);
      if (state.serverReady) setServerStatus("READY");
      renderLibrary();
    } catch (_) {}
  }
}

function preloadUpcomingTracks(currentIdx) {
  const toggle = document.getElementById("preloadToggle");
  if (!toggle || !toggle.checked || !state.songs.length) return;
  clearTimeout(window._preloadTimer);
  window._preloadTimer = setTimeout(() => {
    [1, 2, 3].forEach(offset => {
      const nextIdx = (currentIdx + offset) % state.songs.length;
      const nextSong = state.songs[nextIdx];
      if (nextSong && !state.offlineIds.has(nextSong.id)) {
        resolveAudioSrc(nextSong)
          .then(() => {
            if (state.serverReady) setServerStatus("READY");
            renderLibrary();
          })
          .catch(() => {});
      }
    });
  }, 1500);
}

function savePlaybackState() {
  if (state.isRadioMode || state.currentIndex < 0 || !state.songs[state.currentIndex]) return;
  const song = state.songs[state.currentIndex];
  try {
    localStorage.setItem("admusic_last_played", JSON.stringify({
      songId: song.id,
      time: Math.floor(audio.currentTime || 0)
    }));
  } catch (_) {}
}

async function restoreLastPlayedTrack() {
  if (state.isPlaying || state.isRadioMode || !state.songs.length) return;
  const raw = localStorage.getItem("admusic_last_played");
  if (!raw) return;

  try {
    const saved = JSON.parse(raw);
    const idx = state.songs.findIndex(s => s.id === saved.songId);
    if (idx === -1) return;

    const song = state.songs[idx];
    state.currentIndex = idx;
    state.lastSongIndex = idx;
    state.isRadioMode = false;
    syncModeSwitchUI(false);
    syncPlayerModeControls(false);

    document.getElementById("playerTitle").textContent = song.title;
    document.getElementById("playerArtist").textContent = `${song.artist} • ${cleanAlbumName(song.album)}`;
    updateCoverDisplay(song);
    updateUtilityStates(song);
    renderLibrary();

    const src = await resolveAudioSrc(song);
    if (state.isPlaying || state.isRadioMode) return;
    audio.src = src;
    audio.addEventListener("loadedmetadata", () => {
      if (saved.time > 0 && saved.time < audio.duration) {
        audio.currentTime = saved.time;
        const seekSlider = document.getElementById("seekSlider");
        if (seekSlider) seekSlider.value = (saved.time / audio.duration) * 100;
        document.getElementById("currentTime").textContent = formatTime(saved.time);
        document.getElementById("totalTime").textContent = formatTime(audio.duration);
      }
    }, { once: true });
  } catch (_) {}
}

async function playSongAtIndex(idx) {
  if (idx < 0 || idx >= state.songs.length) return;
  const token = ++state.playToken;
  initAudioGraph();
  if (audioCtx.state === "suspended") await audioCtx.resume();
  window.applyEffectiveVolume();
  applyEffectiveEqToAudio();

  if (!state.isRadioMode && state.currentIndex >= 0 && state.currentIndex !== idx) {
    const prevSong = state.songs[state.currentIndex];
    if (prevSong && prevSong.id) deleteFromOfflineDB(prevSong.id, false);
  }

  hardStopRadio();
  state.currentIndex = idx;
  state.lastSongIndex = idx;
  state.isRadioMode = false;
  state.radioIndex = -1;
  syncModeSwitchUI(false);
  syncPlayerModeControls(false);
  audio.crossOrigin = "anonymous";
  state.silenceCounter = 0;
  const song = state.songs[idx];

  document.getElementById("playerTitle").textContent = song.title;
  document.getElementById("playerArtist").innerHTML = `<span class="ad-status-dot ad-dot-connecting"></span><strong style="color:#facc15;">CONNECTING</strong> • ${escapeHtmlText(cleanAlbumName(song.album))}`;

  const infoBanner = document.getElementById("radioInfoBanner");
  if (infoBanner) {
    infoBanner.textContent = "";
    infoBanner.style.display = "none";
  }

  updateCoverDisplay(song);
  updateUtilityStates(song);
  renderLibrary();
  renderRadioList();

  try {
    const src = await resolveAudioSrc(song);
    if (token !== state.playToken || state.isRadioMode) return;
    audio.src = src;
    await audio.play();
    if (token !== state.playToken || state.isRadioMode) {
      hardStopMusic();
      return;
    }
    document.getElementById("playerArtist").innerHTML = `<span class="ad-status-dot ad-dot-live"></span><strong style="color:#4ade80;">PLAYER READY</strong> • ${escapeHtmlText(song.artist)} • ${escapeHtmlText(cleanAlbumName(song.album))}`;
    setPlayingState(true);
    savePlaybackState();
    preloadUpcomingTracks(idx);
  } catch (_) {
    if (token === state.playToken) {
      document.getElementById("playerArtist").textContent = `${song.artist} • Tap Play to Retry`;
      setPlayingState(false);
    }
  }
}

function updateCoverDisplay(song) {
  const img = document.getElementById("playerCoverImg");
  const fb = document.getElementById("playerCoverFallback");
  fb.textContent = (song.title || "AD").slice(0, 2).toUpperCase();

  if (song.coverUrl) {
    const fallbacks = [...(song.fallbackList || [])];
    img.style.display = "none";
    fb.style.display = "flex";
    img.onload = () => {
      img.style.display = "block";
      fb.style.display = "none";
    };
    img.onerror = () => {
      if (fallbacks.length > 0) {
        img.src = fallbacks.shift();
        return;
      }
      img.style.display = "none";
      fb.style.display = "flex";
    };
    img.src = song.coverUrl;
  } else {
    img.style.display = "none";
    fb.style.display = "flex";
  }
}

function setPlayingState(playing) {
  state.isPlaying = playing;
  const btn = document.getElementById("playPauseBtn");
  if (btn) btn.classList.toggle("playing", playing);
  renderRadioList();
  renderLibrary();
  if (playing) startVisualizerLoop();
}

function setRadioStatusBadge(status, subText = "") {
  const artistEl = document.getElementById("playerArtist");
  if (!artistEl) return;

  if (status === "LIVE") {
    artistEl.innerHTML = `<span class="ad-status-dot ad-dot-live"></span><strong style="color:#4ade80;">LIVE FM</strong>`;
  } else if (status === "CONNECTING") {
    artistEl.innerHTML = `<span class="ad-status-dot ad-dot-connecting"></span><strong style="color:#facc15;">CONNECTING</strong>`;
  } else if (status === "OFFLINE") {
    artistEl.innerHTML = `<span class="ad-status-dot ad-dot-offline"></span><strong style="color:#f87171;">OFFLINE</strong>${subText ? " • " + escapeHtmlText(subText) : ""}`;
  }
}

function syncModeSwitchUI(isRadio) {
  const toggle = document.getElementById("modeReactorToggle");
  const lblMusic = document.getElementById("modeLblMusic");
  const lblRadio = document.getElementById("modeLblRadio");
  if (toggle) toggle.checked = !!isRadio;
  if (lblMusic) lblMusic.classList.toggle("active", !isRadio);
  if (lblRadio) {
    lblRadio.classList.toggle("active", !!isRadio);
    lblRadio.classList.toggle("radio-on", !!isRadio);
  }
}

function getVisibleRadios() {
  const base = state.radios.length ? state.radios : DEFAULT_RADIOS;
  const visible = base.filter(r => !state.hiddenRadios.has(r.id || r.name));
  const favFirst = [];
  const rest = [];
  visible.forEach(r => {
    const key = r.id || r.name;
    if (state.favoriteRadios.has(key)) favFirst.push(r);
    else rest.push(r);
  });
  return [...favFirst, ...rest];
}

function toggleFavoriteRadio(radKey) {
  if (!radKey) return;
  const currentList = getVisibleRadios();
  const activeRad = state.isRadioMode && state.radioIndex >= 0 ? currentList[state.radioIndex] : null;
  const activeKey = activeRad ? (activeRad.id || activeRad.name) : "";

  if (state.favoriteRadios.has(radKey)) state.favoriteRadios.delete(radKey);
  else state.favoriteRadios.add(radKey);
  localStorage.setItem("admusic_fav_radios", JSON.stringify([...state.favoriteRadios]));

  if (activeKey) {
    const updatedList = getVisibleRadios();
    const newIdx = updatedList.findIndex(r => (r.id || r.name) === activeKey);
    if (newIdx !== -1) state.radioIndex = newIdx;
  }

  syncPlayerModeControls(state.isRadioMode);
  renderRadioList();
}

function hideRadioStation(e, radId) {
  e.stopPropagation();
  state.hiddenRadios.add(radId);
  localStorage.setItem("admusic_hidden_radios", JSON.stringify([...state.hiddenRadios]));

  const activeList = getVisibleRadios();
  if (state.isRadioMode) {
    const currentRad = activeList[state.radioIndex];
    if (!currentRad || currentRad.id === radId) {
      if (activeList.length > 0) playRadioAtIndex(0);
      else {
        hardStopRadio();
        state.isRadioMode = false;
        syncPlayerModeControls(false);
        setPlayingState(false);
      }
    }
  }
  renderRadioList();
}

function restoreHiddenRadios() {
  state.hiddenRadios.clear();
  localStorage.removeItem("admusic_hidden_radios");
  renderRadioList();
}

function renderRadioList() {
  const box = document.getElementById("radioListContainer");
  if (!box) return;
  const q = (document.getElementById("radioSearchInput")?.value || "").toLowerCase().trim();
  const list = getVisibleRadios();

  const countBadge = document.getElementById("radioCountBadge");
  if (countBadge) countBadge.textContent = `${list.length} Stations`;

  box.innerHTML = "";
  let shownCount = 0;

  list.forEach((rad, idx) => {
    const stream = (rad.streamUrl || rad.url || "").trim();
    if (!stream) return;
    if (q && !rad.name.toLowerCase().includes(q) && !(rad.genre || "").toLowerCase().includes(q)) return;

    shownCount++;
    const isActive = state.isRadioMode && state.radioIndex === idx;
    const radKey = rad.id || rad.name;
    const isLiked = state.favoriteRadios.has(radKey);
    const baseId = rad.id === "rad_23" ? "rad_22" : rad.id;
    const thumb = (rad.logoUrl || `radio-thumbs/${baseId}.webp`).trim();

    const row = document.createElement("div");
    row.className = "track-item" + (isActive ? " now-active" : "");
    row.style.cssText = `
      display:flex; justify-content:space-between; align-items:center; gap:12px;
      padding:10px 14px; border-radius:14px; cursor:pointer;
      background:${isActive ? "rgba(168,85,247,0.18)" : isLiked ? "rgba(244,63,94,0.08)" : "rgba(255,255,255,0.04)"};
      border:1px solid ${isActive ? "#a855f7" : isLiked ? "rgba(244,63,94,0.35)" : "rgba(255,255,255,0.08)"};
    `;

    const thumbHTML = `<img src="${thumb}" alt="" style="width:44px; height:44px; border-radius:10px; object-fit:cover; flex-shrink:0; background:#1e293b;" onerror="if(!this.dataset.step){this.dataset.step='1';this.src='radio-thumbs/${baseId}.png';}else if(this.dataset.step==='1'){this.dataset.step='2';this.src='radio-thumbs/${baseId}.jpg';}else{this.outerHTML='<div style=\\'width:44px;height:44px;border-radius:10px;background:linear-gradient(135deg,#7c3aed,#0d9488);display:flex;align-items:center;justify-content:center;font-size:20px;flex-shrink:0;\\'>📻</div>';}" />`;

    row.innerHTML = `
      ${thumbHTML}
      <div class="item-info" style="flex:1; min-width:0;">
        <div class="item-title" style="white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">${escapeHtmlText(rad.name)}</div>
        <div class="item-sub">${escapeHtmlText(rad.genre || "Live FM")}</div>
      </div>
      <div class="item-actions" style="display:flex; align-items:center; gap:6px;">
        <button class="mini-btn fav-rad-btn" title="Like Station" style="color:${isLiked ? "#f43f5e" : "#94a3b8"};">${isLiked ? "♥" : "♡"}</button>
        <button class="mini-btn play-rad-btn" title="Play">${isActive && !radioAudio.paused ? "❚❚" : "▶"}</button>
        <button class="mini-btn hide-rad-btn" title="Hide Station" style="color:#f87171;">✕</button>
      </div>
    `;
    row.onclick = () => playRadioAtIndex(idx);
    row.querySelector(".fav-rad-btn").onclick = e => {
      e.stopPropagation();
      toggleFavoriteRadio(radKey);
    };
    row.querySelector(".hide-rad-btn").onclick = e => hideRadioStation(e, radKey);
    box.appendChild(row);
  });

  if (shownCount === 0) {
    const emptyMsg = document.createElement("div");
    emptyMsg.className = "muted";
    emptyMsg.style.cssText = "text-align:center; padding:16px;";
    emptyMsg.textContent = q ? "No matching station found." : "No radio stations available.";
    box.appendChild(emptyMsg);
  }

  if (state.hiddenRadios.size > 0) {
    const restoreBtn = document.createElement("button");
    restoreBtn.className = "mini-btn";
    restoreBtn.style.cssText = "width:100%; margin-top:10px; padding:10px; border-radius:12px; color:#38bdf8; border:1px dashed rgba(56,189,248,0.4);";
    restoreBtn.textContent = `↺ Restore ${state.hiddenRadios.size} Hidden Station(s)`;
    restoreBtn.onclick = restoreHiddenRadios;
    box.appendChild(restoreBtn);
  }
}

async function playRadioAtIndex(idx, isAutoSkip = false) {
  const list = getVisibleRadios();
  if (!list.length) return;

  const token = ++state.playToken;
  if (!isAutoSkip) state.radioSkipCount = 0;

  const safeIdx = ((idx % list.length) + list.length) % list.length;
  const rad = list[safeIdx];
  const stream = rad.streamUrl || rad.url;

  hardStopMusic();
  clearTimeout(window._radioLoadTimer);

  state.isRadioMode = true;
  state.radioIndex = safeIdx;
  state.currentIndex = -1;
  state.silenceCounter = 0;
  syncModeSwitchUI(true);
  syncPlayerModeControls(true);

  document.getElementById("playerTitle").textContent = rad.name;
  setRadioStatusBadge("CONNECTING");

  const infoBanner = document.getElementById("radioInfoBanner");
  if (infoBanner) {
    infoBanner.textContent = "";
    infoBanner.style.display = "none";
  }

  const baseId = rad.id === "rad_23" ? "rad_22" : rad.id;
  updateCoverDisplay({
    title: rad.name,
    coverUrl: rad.logoUrl || `radio-thumbs/${baseId}.webp`,
    fallbackList: [`radio-thumbs/${baseId}.png`, `radio-thumbs/${baseId}.jpg`, "logo.png"]
  });

  window.applyEffectiveVolume();
  radioAudio.src = stream;
  renderLibrary();
  renderRadioList();
  switchTab("playerTab");

  window._radioLoadTimer = setTimeout(() => {
    if (token === state.playToken && state.isRadioMode && state.radioIndex === safeIdx && radioAudio.paused) {
      triggerNextRadioAutoSkip(rad.name, safeIdx);
    }
  }, 6000);

  try {
    await radioAudio.play();
    if (token !== state.playToken || !state.isRadioMode) {
      hardStopRadio();
      return;
    }
    clearTimeout(window._radioLoadTimer);
    state.radioSkipCount = 0;
    setRadioStatusBadge("LIVE");
    setPlayingState(true);
  } catch (_) {
    if (token === state.playToken && state.isRadioMode) {
      clearTimeout(window._radioLoadTimer);
      setPlayingState(false);
      triggerNextRadioAutoSkip(rad.name, safeIdx);
    }
  }
}

function triggerNextRadioAutoSkip(failedName, failedIdx) {
  if (!state.isRadioMode) return;
  const list = getVisibleRadios();
  state.radioSkipCount = (state.radioSkipCount || 0) + 1;

  if (state.radioSkipCount >= list.length) {
    state.radioSkipCount = 0;
    setPlayingState(false);
    setRadioStatusBadge("OFFLINE", "Check Internet Connection");
    return;
  }

  setRadioStatusBadge("OFFLINE", `${failedName} • Skipping next...`);
  playRadioAtIndex(failedIdx + 1, true);
}

function cleanAlbumName(raw) {
  if (!raw) return "Singles";
  const parts = String(raw).split(/[\\/]/).map(p => p.trim()).filter(Boolean);
  const unique = [...new Set(parts)];
  let shortName = unique[unique.length - 1] || "Singles";
  shortName = shortName.replace(/\[[A-Za-z]{2}-[A-Za-z0-9]{2}\]\s*/g, "").trim() || "Singles";
  return shortName.length > 24 ? shortName.slice(0, 22) + "…" : shortName;
}

function renderLibrary() {
  const container = document.getElementById("tracksListContainer");
  const query = document.getElementById("searchInput").value.trim().toLowerCase();
  const backBar = document.getElementById("albumBackBar");
  container.innerHTML = "";

  const currentSong = !state.isRadioMode && state.currentIndex >= 0 ? state.songs[state.currentIndex] : null;
  const activeAlbumName = currentSong ? cleanAlbumName(currentSong.album) : null;

  if (state.subTab === "albums" && !state.selectedAlbum && !query) {
    backBar.classList.add("hidden");
    const albumMap = new Map();
    state.songs.forEach(s => {
      const name = cleanAlbumName(s.album);
      if (!albumMap.has(name)) albumMap.set(name, []);
      albumMap.get(name).push(s);
    });

    albumMap.forEach((tracks, albumName) => {
      const cover = tracks.find(t => t.coverUrl)?.coverUrl || "";
      const isAlbumPlaying = activeAlbumName === albumName;
      const offlineCnt = tracks.filter(t => state.offlineIds.has(t.id)).length;
      const row = document.createElement("div");
      row.className = "album-item" + (isAlbumPlaying ? " album-glowing" : "");
      row.innerHTML = `
        <img class="item-thumb" src="${cover}" onerror="this.style.visibility='hidden'" />
        <div class="item-info">
          <div class="item-title">📁 ${escapeHtmlText(albumName)}</div>
          <div class="item-sub">${tracks.length} tracks • ⬇${offlineCnt} ${isAlbumPlaying ? "• Playing" : ""}</div>
        </div>
        <div class="item-actions">
          <button class="mini-btn play-alb-btn" title="Play Album">${isAlbumPlaying && state.isPlaying ? "❚❚" : "▶"}</button>
          <button class="mini-btn dl-alb-btn" title="Download Album Offline">⬇</button>
        </div>
      `;
      row.querySelector(".item-info").onclick = () => {
        state.selectedAlbum = albumName;
        renderLibrary();
      };
      const playBtn = row.querySelector(".play-alb-btn");
      playBtn.onclick = e => {
        e.stopPropagation();
        playBtn.classList.add("btn-clicked");
        row.classList.add("album-glowing");
        const firstIdx = state.songs.findIndex(s => cleanAlbumName(s.album) === albumName);
        if (firstIdx !== -1) {
          playSongAtIndex(firstIdx);
          switchTab("playerTab");
        }
      };
      row.querySelector(".dl-alb-btn").onclick = e => {
        e.stopPropagation();
        downloadAlbumOffline(albumName, tracks);
      };
      container.appendChild(row);
    });
    return;
  }

  if (state.subTab === "albums" && state.selectedAlbum) {
    backBar.classList.remove("hidden");
    document.getElementById("activeAlbumTitle").textContent = state.selectedAlbum;
  } else {
    backBar.classList.add("hidden");
  }

  let list = state.songs;
  if (state.subTab === "favorites") list = list.filter(s => state.favorites.has(s.id));
  if (state.subTab === "offline") list = list.filter(s => state.offlineIds.has(s.id));
  if (state.subTab === "albums" && state.selectedAlbum) {
    list = list.filter(s => cleanAlbumName(s.album) === state.selectedAlbum);
  }
  if (query) {
    list = list.filter(s =>
      s.title.toLowerCase().includes(query) ||
      s.artist.toLowerCase().includes(query) ||
      cleanAlbumName(s.album).toLowerCase().includes(query)
    );
  }

  list.forEach(song => {
    const globalIdx = state.songs.findIndex(x => x.id === song.id);
    const isCurrent = !state.isRadioMode && globalIdx === state.currentIndex;
    const isOffline = state.offlineIds.has(song.id);
    const row = document.createElement("div");
    row.className = "track-item" + (isCurrent ? " now-active" : "");
    row.innerHTML = `
      <img class="item-thumb" src="${song.coverUrl || ""}" onerror="this.style.visibility='hidden'" />
      <div class="item-info">
        <div class="item-title">${escapeHtmlText(song.title)}</div>
        <div class="item-sub">${escapeHtmlText(cleanAlbumName(song.album))} ${isOffline ? "• Ready" : ""}</div>
      </div>
      <div class="item-actions">
        ${isOffline ? `<button class="mini-btn del-off-btn" title="Remove Offline">🗑</button>` : ""}
        <button class="mini-btn fav-row-btn">${state.favorites.has(song.id) ? "♥" : "♡"}</button>
      </div>
    `;
    row.querySelector(".item-info").onclick = () => {
      playSongAtIndex(globalIdx);
      switchTab("playerTab");
    };
    row.querySelector(".fav-row-btn").onclick = () => toggleFavorite(song.id);
    const delBtn = row.querySelector(".del-off-btn");
    if (delBtn) delBtn.onclick = () => removeOfflineSong(song.id);
    container.appendChild(row);
  });
}

async function saveCurrentOffline() {
  if (state.isRadioMode) return;
  const song = state.songs[state.currentIndex];
  if (!song) return;

  if (state.manualOfflineIds.has(song.id)) {
    state.manualOfflineIds.delete(song.id);
    saveManualOfflinePrefs();
    await removeOfflineSong(song.id);
    updateUtilityStates(song);
    return;
  }

  try {
    state.manualOfflineIds.add(song.id);
    saveManualOfflinePrefs();
    await resolveAudioSrc(song);
    updateUtilityStates(song);
    updateOfflineCount();
    renderLibrary();
  } catch (_) {}
}

async function downloadAlbumOffline(albumName, tracks) {
  showToast(`Downloading ${tracks.length} tracks from ${albumName}...`);
  for (const song of tracks) {
    state.manualOfflineIds.add(song.id);
    saveManualOfflinePrefs();
    if (state.offlineIds.has(song.id)) continue;
    try { await resolveAudioSrc(song); } catch (_) {}
  }
  updateOfflineCount();
  renderLibrary();
  showToast(`${albumName} saved offline!`);
}

async function removeOfflineSong(songId) {
  state.manualOfflineIds.delete(songId);
  saveManualOfflinePrefs();
  await deleteFromOfflineDB(songId, true);
  if ("caches" in window) {
    const cache = await caches.open("admusic-offline-v1");
    await cache.delete(`/offline-track/${songId}`);
  }
  updateOfflineCount();
  renderLibrary();
}

function toggleFavorite(songId) {
  if (!songId) return;
  if (state.favorites.has(songId)) state.favorites.delete(songId);
  else state.favorites.add(songId);
  localStorage.setItem("admusic_favs", JSON.stringify([...state.favorites]));
  if (state.songs[state.currentIndex]) updateUtilityStates(state.songs[state.currentIndex]);
  renderLibrary();
}

function updateUtilityStates(song) {
  document.getElementById("favBtn")?.classList.toggle("active-state", state.favorites.has(song.id));
  document.getElementById("offlineBtn")?.classList.toggle("active-state", state.manualOfflineIds.has(song.id) || state.offlineIds.has(song.id));
}

function initEQUI() {
  const grid = document.getElementById("eqBandsGrid");
  if (!grid || grid.children.length > 0) return;
  EQ_LABELS.forEach((lbl, idx) => {
    const col = document.createElement("div");
    col.className = "eq-band-col";
    col.innerHTML = `
      <input type="range" min="-12" max="12" step="1" value="0" data-band="${idx}" />
      <span>${lbl}</span>
    `;
    const inp = col.querySelector("input");
    inp.oninput = e => {
      initAudioGraph();
      if (audioCtx && audioCtx.state === "suspended") audioCtx.resume();
      state.eqGains[idx] = Number(e.target.value);
      applyEffectiveEqToAudio();
      saveProAudioSettings();
    };
    grid.appendChild(col);
  });
}

/* ==================== ADMIN, USER CARDS & UPLOAD ==================== */
async function uploadNewSong() {
  const title = document.getElementById("upTitle").value.trim();
  const artist = document.getElementById("upArtist").value.trim();
  const album = document.getElementById("upAlbum").value.trim();
  const file = document.getElementById("upFile").files[0];
  const statusEl = document.getElementById("uploadStatus");

  if (!title || !file) {
    statusEl.textContent = "Please enter Title and select an audio file.";
    return;
  }
  statusEl.textContent = "Encoding & uploading...";

  const reader = new FileReader();
  reader.onload = async () => {
    const base64 = reader.result.split(",")[1];
    try {
      const res = await fetch(GAS_WEBAPP_URL, {
        method: "POST",
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify({
          action: "uploadSong",
          email: state.user.email,
          title, artist, album,
          sourceType: "DRIVE",
          fileName: file.name,
          mimeType: file.type || "audio/webm",
          base64
        })
      });
      const data = await res.json();
      statusEl.textContent = data.message || data.error;
      if (data.ok) loadSongs();
    } catch (_) {
      statusEl.textContent = "Upload failed.";
    }
  };
  reader.readAsDataURL(file);
}

function renderAdminUsersCards(users) {
  const container = document.getElementById("adminUsersList");
  if (!container) return;

  adminUsersCache = Array.isArray(users) ? users : [];
  if (!adminUsersCache.length) {
    container.innerHTML = `<div class="muted">No registered users</div>`;
    return;
  }

  container.innerHTML = adminUsersCache.map((u, idx) => {
    const isBlocked = String(u.status || "").toUpperCase() === "BLOCKED";
    const badgeColor = isBlocked ? "#f87171" : "#4ade80";
    const safeName = escapeHtmlText(u.name || "User");
    const safeRole = escapeHtmlText(u.role || "USER");
    const safeStatus = escapeHtmlText(u.status || "ACTIVE");

    return `
      <div class="admin-row" data-user-idx="${idx}" style="
        cursor:pointer;
        display:flex;
        justify-content:space-between;
        align-items:center;
        gap:8px;
        width:100%;
        min-width:0;
        box-sizing:border-box;
        padding:10px 12px;
        border-radius:12px;
        background:rgba(255,255,255,0.05);
        border:1px solid ${isBlocked ? "rgba(248,113,113,0.35)" : "rgba(255,255,255,0.09)"};
      ">
        <div style="min-width:0; flex:1; overflow:hidden;">
          <strong style="display:block; font-size:13px; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">${safeName}</strong>
          <span class="muted" style="font-size:11px;">${safeRole}</span>
        </div>
        <span style="
          font-size:11px;
          font-weight:700;
          color:${badgeColor};
          flex-shrink:0;
          white-space:nowrap;
        ">${safeStatus}</span>
      </div>
    `;
  }).join("");

  container.querySelectorAll("[data-user-idx]").forEach(card => {
    card.onclick = () => {
      const idx = Number(card.dataset.userIdx);
      const u = adminUsersCache[idx];
      if (u) openUserActionModal(u);
    };
  });
}

function openUserActionModal(u) {
  document.getElementById("adUserDetailModal")?.remove();

  const isBlocked = String(u.status || "").toUpperCase() === "BLOCKED";
  const nextStatus = isBlocked ? "ACTIVE" : "BLOCKED";
  const safeName = escapeHtmlText(u.name || "User");
  const safeEmail = escapeHtmlText(u.email || "-");
  const safeCode = escapeHtmlText(u.accessCode || "No code linked");
  const safeRole = escapeHtmlText(u.role || "USER");
  const safeStatus = escapeHtmlText(u.status || "ACTIVE");

  const modal = document.createElement("div");
  modal.id = "adUserDetailModal";
  modal.style.cssText = `
    position:fixed;
    inset:0;
    z-index:10005;
    background:rgba(3, 8, 18, 0.86);
    backdrop-filter:blur(8px);
    display:flex;
    align-items:center;
    justify-content:center;
    padding:14px;
    box-sizing:border-box;
  `;

  modal.innerHTML = `
    <div style="
      width:100%;
      max-width:360px;
      min-width:0;
      box-sizing:border-box;
      background:#0e192b;
      border:1px solid rgba(20,184,166,0.38);
      border-radius:18px;
      padding:16px;
      color:#f8fafc;
      box-shadow:0 18px 42px rgba(0,0,0,0.7);
      overflow-wrap:anywhere;
    ">
      <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; margin-bottom:10px;">
        <strong style="font-size:15px; color:#14b8a6; min-width:0;">User Details</strong>
        <span style="font-size:11px; font-weight:700; color:${isBlocked ? "#f87171" : "#4ade80"}; flex-shrink:0;">${safeStatus} (${safeRole})</span>
      </div>

      <div style="
        background:rgba(255,255,255,0.04);
        border:1px solid rgba(255,255,255,0.08);
        border-radius:12px;
        padding:10px 12px;
        font-size:12.5px;
        line-height:1.65;
        margin-bottom:14px;
      ">
        <div><span style="color:#94a3b8;">Name:</span> <strong>${safeName}</strong></div>
        <div><span style="color:#94a3b8;">Email:</span> <span>${safeEmail}</span></div>
        <div><span style="color:#94a3b8;">Code:</span> <strong style="color:#38bdf8;">${safeCode}</strong></div>
      </div>

      <div style="display:flex; flex-wrap:wrap; gap:8px;">
        <button id="modalRevokeBtn" type="button" class="btn-danger" style="flex:1 1 calc(50% - 4px); min-width:0;">Revoke</button>
        <button id="modalResetBtn" type="button" class="btn-chip" style="flex:1 1 calc(50% - 4px); min-width:0;">Reset</button>
        <button id="modalBlockBtn" type="button" class="btn-chip" style="flex:1 1 calc(50% - 4px); min-width:0; color:${isBlocked ? "#4ade80" : "#fca5a5"};">${isBlocked ? "Unblock" : "Block"}</button>
        <button id="modalCloseBtn" type="button" class="btn-primary" style="flex:1 1 calc(50% - 4px); min-width:0;">Close</button>
      </div>
    </div>
  `;

  document.body.appendChild(modal);

  const closeModal = () => modal.remove();
  document.getElementById("modalCloseBtn").onclick = closeModal;
  modal.onclick = e => { if (e.target === modal) closeModal(); };

  document.getElementById("modalRevokeBtn").onclick = async () => {
    closeModal();
    await window.revokeUserCode(u.email, u.accessCode);
  };

  document.getElementById("modalResetBtn").onclick = async () => {
    closeModal();
    await window.resetUserDevice(u.email);
  };

  document.getElementById("modalBlockBtn").onclick = async () => {
    closeModal();
    await window.toggleBlockUser(u.email, nextStatus);
  };
}

async function loadAdminData() {
  injectAdminBroadcastBox();
  injectAdminMasterVolumeBox();
  try {
    const url = `${GAS_WEBAPP_URL}?action=getAdminData&email=${encodeURIComponent(state.user.email)}&deviceId=${encodeURIComponent(state.deviceId)}`;
    const data = await jsonpRequest(url);
    if (!data.ok) return;

    document.getElementById("pendingCount").textContent = data.pendingSongs.length;
    document.getElementById("adminPendingList").innerHTML = data.pendingSongs.map(s => `
      <div class="admin-row" style="min-width:0; flex-wrap:wrap;">
        <span style="min-width:0; flex:1; overflow-wrap:anywhere;">${escapeHtmlText(s.title)} (${escapeHtmlText(s.uploadedBy)})</span>
        <div style="display:flex; gap:6px; flex-shrink:0;">
          <button class="mini-btn" onclick="reviewSong('${s.id}','APPROVE')">✓</button>
          <button class="mini-btn" onclick="reviewSong('${s.id}','REJECT')">✕</button>
        </div>
      </div>
    `).join("") || `<div class="muted">No pending songs</div>`;

    const activeCodes = (data.codes || []).filter(c => {
      const isActive = String(c.status || "").toUpperCase() === "ACTIVE";
      const used = Number(c.usedCount || 0);
      const maxU = Number(c.maxUses || 1);
      return isActive && used < maxU;
    });
    document.getElementById("adminCodesList").innerHTML = activeCodes.map(c => `
      <div class="admin-row" style="min-width:0; flex-wrap:wrap;">
        <span style="min-width:0; flex:1; overflow-wrap:anywhere;"><strong>${escapeHtmlText(c.code)}</strong> (${escapeHtmlText(c.role)}) • ${Number(c.usedCount || 0)}/${Number(c.maxUses || 1)}</span>
        <button class="mini-btn" style="flex-shrink:0;" onclick="revokeCode('${escapeHtmlText(c.code)}')">Revoke</button>
      </div>
    `).join("") || `<div class="muted">No unused active codes</div>`;

    renderAdminUsersCards(data.users || []);
  } catch (_) {}
}

window.reviewSong = async (songId, decision) => {
  await fetch(GAS_WEBAPP_URL, {
    method: "POST",
    headers: { "Content-Type": "text/plain;charset=utf-8" },
    body: JSON.stringify({ action: "reviewSong", email: state.user.email, songId, decision })
  });
  loadAdminData();
  loadSongs();
};

window.revokeCode = async (code) => {
  await fetch(GAS_WEBAPP_URL, {
    method: "POST",
    headers: { "Content-Type": "text/plain;charset=utf-8" },
    body: JSON.stringify({ action: "manageCode", email: state.user.email, subAction: "REVOKE", code })
  });
  showToast(`Code ${code} deleted`);
  loadAdminData();
};

window.revokeUserCode = async (targetEmail, codeVal) => {
  await fetch(GAS_WEBAPP_URL, {
    method: "POST",
    headers: { "Content-Type": "text/plain;charset=utf-8" },
    body: JSON.stringify({ action: "manageUser", subAction: "REVOKE_USER_CODE", email: state.user.email, targetEmail })
  });
  if (codeVal) {
    await fetch(GAS_WEBAPP_URL, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify({ action: "manageCode", email: state.user.email, subAction: "REVOKE", code: codeVal })
    });
  }
  showToast(`Revoked code for ${targetEmail}`);
  loadAdminData();
};

window.resetUserDevice = async (targetEmail) => {
  await fetch(GAS_WEBAPP_URL, {
    method: "POST",
    headers: { "Content-Type": "text/plain;charset=utf-8" },
    body: JSON.stringify({ action: "manageUser", subAction: "RESET_DEVICE", email: state.user.email, targetEmail })
  });
  showToast(`Device reset for ${targetEmail}`);
  loadAdminData();
};

window.toggleBlockUser = async (targetEmail, status) => {
  await fetch(GAS_WEBAPP_URL, {
    method: "POST",
    headers: { "Content-Type": "text/plain;charset=utf-8" },
    body: JSON.stringify({ action: "manageUser", email: state.user.email, targetEmail, status })
  });
  showToast(`User ${targetEmail} set to ${status}`);
  loadAdminData();
};

/* ==================== EVENT BINDINGS & SPARK / SMOKE EFFECTS ==================== */
function spawnTrailFx(x, y, theme = "purple", burst = false) {
  const isCyan = theme === "cyan";
  const spMid = isCyan ? "#7dd3fc" : "#d8b4fe";
  const spOuter = isCyan ? "#0284c7" : "#9333ea";
  const smCore = isCyan ? "rgba(56, 189, 248, 0.55)" : "rgba(192, 132, 252, 0.55)";

  const smoke = document.createElement("span");
  smoke.className = "ad-trail-smoke";
  smoke.style.left = `${x}px`;
  smoke.style.top = `${y}px`;
  smoke.style.setProperty("--sm-core", smCore);
  smoke.style.setProperty("--sx", `${(Math.random() - 0.5) * 24}px`);
  document.body.appendChild(smoke);
  setTimeout(() => smoke.remove(), 760);

  const count = burst ? 10 : 4;
  for (let i = 0; i < count; i++) {
    const spark = document.createElement("span");
    spark.className = "ad-trail-spark";
    const angle = Math.random() * Math.PI * 2;
    const dist = (burst ? 20 : 12) + Math.random() * 22;
    spark.style.left = `${x}px`;
    spark.style.top = `${y}px`;
    spark.style.setProperty("--sp-mid", spMid);
    spark.style.setProperty("--sp-outer", spOuter);
    spark.style.setProperty("--dx", `${Math.cos(angle) * dist}px`);
    spark.style.setProperty("--dy", `${Math.sin(angle) * dist}px`);
    document.body.appendChild(spark);
    setTimeout(() => spark.remove(), 520);
  }
}

function bindEvents() {
  document.getElementById("authSubmitBtn").onclick = handleAuth;

  document.querySelectorAll(".nav-tab").forEach(btn => {
    btn.onclick = () => switchTab(btn.dataset.tab);
  });

  document.querySelectorAll(".sub-tab").forEach(btn => {
    btn.onclick = () => {
      document.querySelectorAll(".sub-tab").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      state.subTab = btn.dataset.sub;
      state.selectedAlbum = null;
      renderLibrary();
    };
  });

  document.getElementById("backToAlbumsBtn").onclick = () => {
    state.selectedAlbum = null;
    renderLibrary();
  };

  document.getElementById("searchInput").oninput = renderLibrary;
  document.getElementById("resyncQuickBtn").onclick = loadSongs;

  const radioSearch = document.getElementById("radioSearchInput");
  if (radioSearch) radioSearch.oninput = renderRadioList;

  radioAudio.onerror = () => {
    if (state.isRadioMode && state.radioIndex >= 0) {
      clearTimeout(window._radioLoadTimer);
      const list = getVisibleRadios();
      const rad = list[state.radioIndex];
      triggerNextRadioAutoSkip(rad ? rad.name : "Station", state.radioIndex);
    }
  };

  radioAudio.onplaying = () => {
    clearTimeout(window._radioLoadTimer);
    state.radioSkipCount = 0;
    if (state.isRadioMode && state.radioIndex >= 0) {
      setRadioStatusBadge("LIVE");
      setPlayingState(true);
    }
  };

  const reactorToggle = document.getElementById("modeReactorToggle");
  if (reactorToggle) {
    reactorToggle.onchange = () => {
      if (reactorToggle.checked) {
        hardStopMusic();
        playRadioAtIndex(state.radioIndex >= 0 ? state.radioIndex : 0);
      } else {
        hardStopRadio();
        state.isRadioMode = false;
        syncPlayerModeControls(false);
        const infoBanner = document.getElementById("radioInfoBanner");
        if (infoBanner) {
          infoBanner.textContent = "";
          infoBanner.style.display = "none";
        }
        if (state.songs.length) {
          playSongAtIndex(state.lastSongIndex >= 0 ? state.lastSongIndex : 0);
        } else {
          syncModeSwitchUI(false);
          document.getElementById("playerTitle").textContent = "Select a Track";
          document.getElementById("playerArtist").textContent = "AD Music Library";
          setPlayingState(false);
        }
      }
    };
  }

  document.getElementById("playPauseBtn").onclick = () => {
    if (state.isRadioMode) {
      hardStopMusic();
      if (radioAudio.paused) {
        radioAudio.play().then(() => setPlayingState(true));
      } else {
        clearTimeout(window._radioLoadTimer);
        radioAudio.pause();
        setPlayingState(false);
      }
      return;
    }

    hardStopRadio();
    if (state.currentIndex === -1 && state.songs.length) {
      playSongAtIndex(0);
      return;
    }
    if (!audio.src && state.songs[state.currentIndex]) {
      playSongAtIndex(state.currentIndex);
      return;
    }
    if (audio.paused) {
      audio.play().then(() => setPlayingState(true));
    } else {
      audio.pause();
      savePlaybackState();
      setPlayingState(false);
    }
  };

  document.getElementById("prevBtn").onclick = () => {
    if (state.isRadioMode) {
      playRadioAtIndex(state.radioIndex - 1);
      return;
    }
    if (!state.songs.length) return;
    const prev = (state.currentIndex - 1 + state.songs.length) % state.songs.length;
    playSongAtIndex(prev);
  };

  document.getElementById("nextBtn").onclick = playNextTrack;
  document.getElementById("rew10Btn").onclick = () => { if (!state.isRadioMode) audio.currentTime = Math.max(0, audio.currentTime - 10); };
  document.getElementById("fwd10Btn").onclick = () => { if (!state.isRadioMode) audio.currentTime = Math.min(audio.duration || 0, audio.currentTime + 10); };

  document.getElementById("shuffleBtn").onclick = () => {
    if (state.isRadioMode) return;
    state.shuffle = !state.shuffle;
    document.getElementById("shuffleBtn").classList.toggle("active-state", state.shuffle);
  };

  document.getElementById("loopBtn").onclick = () => {
    if (state.isRadioMode) return;
    state.loop = !state.loop;
    audio.loop = state.loop;
    document.getElementById("loopBtn").classList.toggle("active-state", state.loop);
  };

  document.getElementById("favBtn")?.addEventListener("click", () => {
    if (state.isRadioMode) {
      const list = getVisibleRadios();
      const rad = list[state.radioIndex];
      if (rad) toggleFavoriteRadio(rad.id || rad.name);
      return;
    }
    const s = state.songs[state.currentIndex];
    if (s) toggleFavorite(s.id);
  });

  document.getElementById("offlineBtn")?.addEventListener("click", saveCurrentOffline);

  document.getElementById("volSlider").oninput = e => {
    syncAllVolumeUI(e.target.value, true);
    saveProAudioSettings();
  };

  const seekSlider = document.getElementById("seekSlider");
  seekSlider.oninput = () => {
    if (!state.isRadioMode && audio.duration) audio.currentTime = (seekSlider.value / 100) * audio.duration;
  };

  audio.ontimeupdate = () => {
    if (state.isRadioMode) {
      seekSlider.value = 100;
      document.getElementById("currentTime").textContent = "LIVE";
      document.getElementById("totalTime").textContent = "FM";
      return;
    }
    if (!audio.duration) return;
    seekSlider.value = (audio.currentTime / audio.duration) * 100;
    document.getElementById("currentTime").textContent = formatTime(audio.currentTime);
    document.getElementById("totalTime").textContent = formatTime(audio.duration);
    if (Math.floor(audio.currentTime) % 3 === 0) savePlaybackState();

    if (document.getElementById("silenceSkipToggle")?.checked && analyserNode && audio.duration - audio.currentTime <= 10) {
      const data = new Uint8Array(analyserNode.frequencyBinCount);
      analyserNode.getByteFrequencyData(data);
      const avg = data.reduce((a, b) => a + b, 0) / data.length;
      if (avg < 2) {
        state.silenceCounter += 0.25;
        if (state.silenceCounter >= 2) {
          state.silenceCounter = 0;
          playNextTrack();
        }
      } else {
        state.silenceCounter = 0;
      }
    }
  };

  audio.onpause = savePlaybackState;
  audio.onended = () => { if (!state.loop && !state.isRadioMode) playNextTrack(); };

  const eqMaster = document.getElementById("eqMasterToggle");
  if (eqMaster) {
    eqMaster.onchange = () => {
      initAudioGraph();
      applyEffectiveEqToAudio();
      saveProAudioSettings();
    };
  }

  const fxMaster = document.getElementById("fxMasterToggle");
  if (fxMaster) {
    fxMaster.onchange = () => {
      initAudioGraph();
      const fxOn = fxMaster.checked;
      const compVal = Number(document.getElementById("compSlider")?.value || 4);
      if (compressorNode) compressorNode.ratio.value = fxOn ? Math.max(1, compVal * 1.5) : 1;
      applyEffectiveEqToAudio();
      saveProAudioSettings();
    };
  }

  document.querySelectorAll(".eq-preset-btn").forEach(btn => {
    btn.onclick = () => {
      initAudioGraph();
      if (audioCtx && audioCtx.state === "suspended") audioCtx.resume();
      document.querySelectorAll(".eq-preset-btn").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      const gains = EQ_PRESETS[btn.dataset.preset] || EQ_PRESETS.normal;
      state.eqGains = [...gains];
      document.querySelectorAll("#eqBandsGrid input").forEach((inp, i) => {
        inp.value = gains[i];
        updateRangeFill(inp);
      });
      applyEffectiveEqToAudio();
      saveProAudioSettings();
    };
  });

  const tempoSlider = document.getElementById("tempoSlider");
  if (tempoSlider) {
    tempoSlider.oninput = e => {
      audio.playbackRate = Number(e.target.value);
      updateRangeFill(e.target);
      document.getElementById("tempoVal").textContent = Number(e.target.value).toFixed(1) + "x";
      saveProAudioSettings();
    };
  }

  const compSlider = document.getElementById("compSlider");
  if (compSlider) {
    compSlider.oninput = e => {
      initAudioGraph();
      const v = Number(e.target.value);
      updateRangeFill(e.target);
      document.getElementById("compVal").textContent = v;
      if (compressorNode) compressorNode.ratio.value = Math.max(1, v * 1.5);
      saveProAudioSettings();
    };
  }

  document.querySelectorAll(".ac-btn").forEach(btn => {
    btn.onclick = () => {
      initAudioGraph();
      if (audioCtx && audioCtx.state === "suspended") audioCtx.resume();
      document.querySelectorAll(".ac-btn").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      const mode = btn.dataset.ac || "pure";
      state.activeAcousticMode = mode;
      state.acousticGains = [...(ACOUSTIC_PRESETS[mode] || ACOUSTIC_PRESETS.pure)];
      applyEffectiveEqToAudio();
      saveProAudioSettings();
    };
  });

  document.querySelectorAll(".dot").forEach(d => {
    d.onclick = () => setAccentColor(d.dataset.color);
  });

  document.getElementById("uploadSongBtn").onclick = uploadNewSong;
  document.getElementById("signOutBtn").onclick = signOut;

  document.getElementById("clearOfflineBtn").onclick = async () => {
    try {
      const db = await openOfflineDB();
      const tx = db.transaction(DB_STORE, "readwrite");
      tx.objectStore(DB_STORE).clear();
    } catch (_) {}
    await caches.delete("admusic-offline-v1");
    state.offlineIds.clear();
    state.manualOfflineIds.clear();
    saveManualOfflinePrefs();
    localStorage.setItem("admusic_offline_ids", "[]");
    updateOfflineCount();
    renderLibrary();
    showToast("Offline cache cleared");
  };

  document.getElementById("syncDriveBtn").onclick = async () => {
    const msg = document.getElementById("syncStatusMsg");
    msg.textContent = "Syncing .webm & .webp from Drive...";
    const res = await fetch(GAS_WEBAPP_URL, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify({ action: "syncDriveFolder", email: state.user.email })
    });
    const data = await res.json();
    msg.textContent = data.message || data.error;
    if (data.ok) loadSongs();
  };

  document.getElementById("genCodeBtn").onclick = async () => {
    const btn = document.getElementById("genCodeBtn");
    const input = document.getElementById("newCodeInput");
    const emailInput = document.getElementById("newCodeEmail");
    const role = document.getElementById("newCodeRole").value;
    const finalCode = (input.value.trim() || ("AD-" + Math.random().toString(36).substring(2, 8).toUpperCase())).toUpperCase();
    const recipientEmail = (emailInput?.value || "").trim().toLowerCase();

    btn.disabled = true;
    btn.textContent = "Saving...";
    input.value = "";
    if (emailInput) emailInput.value = "";

    try {
      const res = await fetch(GAS_WEBAPP_URL, {
        method: "POST",
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify({
          action: "manageCode",
          email: state.user.email,
          subAction: "CREATE",
          code: finalCode,
          role,
          maxUses: 1,
          recipientEmail
        })
      });
      const data = await res.json();
      if (data.mailSent && recipientEmail) {
        showToast(`Code ${finalCode} emailed to ${recipientEmail}`);
      } else {
        showToast(`Generated: ${finalCode} (1 User Limit)`);
      }
      await loadAdminData();
    } catch (_) {
      showToast("Code creation failed");
    } finally {
      btn.disabled = false;
      btn.textContent = "Generate";
    }
  };

  let lastSparkTime = 0;
  document.addEventListener("pointerdown", e => {
    const presetBtn = e.target.closest("#eqTab .eq-preset-btn, #eqTab .ac-btn");
    if (presetBtn) {
      presetBtn.classList.remove("eq-spark-flash");
      void presetBtn.offsetWidth;
      presetBtn.classList.add("eq-spark-flash");
    }
    const ctrl = e.target.closest("#eqBandsGrid input[type='range'], #tempoSlider, #compSlider, #bassKnobUnit, #trebleKnobUnit");
    if (ctrl) {
      const theme = ctrl.id === "trebleKnobUnit" ? "cyan" : "purple";
      spawnTrailFx(e.clientX, e.clientY, theme, true);
    }
  });

  document.addEventListener("pointermove", e => {
    if (e.buttons === 0 && e.pointerType === "mouse") return;
    const ctrl = e.target.closest("#eqBandsGrid input[type='range'], #tempoSlider, #compSlider, #bassKnobUnit, #trebleKnobUnit");
    if (!ctrl) return;
    const now = performance.now();
    if (now - lastSparkTime < 38) return;
    lastSparkTime = now;
    const theme = ctrl.id === "trebleKnobUnit" ? "cyan" : "purple";
    spawnTrailFx(e.clientX, e.clientY, theme, false);
  });
}

function playNextTrack() {
  if (state.isRadioMode) {
    playRadioAtIndex(state.radioIndex + 1);
    return;
  }
  if (!state.songs.length) return;

  if (state.autoDjEnabled && !state.shuffle && state.songs.length > 1) {
    const smartIdx = pickSmartNextSong();
    if (smartIdx !== -1) {
      playSongAtIndex(smartIdx);
      return;
    }
  }

  if (state.shuffle) {
    const offlineIndices = [];
    state.songs.forEach((s, i) => {
      if (i !== state.currentIndex && state.offlineIds && state.offlineIds.has(s.id)) {
        offlineIndices.push(i);
      }
    });
    if (offlineIndices.length > 0) {
      playSongAtIndex(offlineIndices[Math.floor(Math.random() * offlineIndices.length)]);
      return;
    }
    playSongAtIndex(Math.floor(Math.random() * state.songs.length));
    return;
  }

  const len = state.songs.length;
  const startIdx = state.currentIndex >= 0 ? state.currentIndex : -1;
  for (let step = 1; step <= len; step++) {
    const candIdx = (startIdx + step) % len;
    const candSong = state.songs[candIdx];
    if (candSong && state.offlineIds && state.offlineIds.has(candSong.id)) {
      playSongAtIndex(candIdx);
      return;
    }
  }

  playSongAtIndex((state.currentIndex + 1) % len);
}

function switchTab(tabId) {
  document.querySelectorAll(".nav-tab").forEach(b => b.classList.toggle("active", b.dataset.tab === tabId));
  document.querySelectorAll(".tab-view").forEach(v => v.classList.toggle("active", v.id === tabId));
  if (tabId === "radioTab") renderRadioList();
  if (tabId === "tracksTab") renderLibrary();
}

function renderProfile() {
  if (!state.user) return;
  document.getElementById("profName").textContent = state.user.name;
  document.getElementById("profEmail").textContent = state.user.email;
  document.getElementById("profRoleBadge").textContent = state.user.role;
  document.getElementById("adminSection").classList.toggle("hidden", state.user.role !== "ADMIN");
  if (state.user.role === "ADMIN") injectAdminMasterVolumeBox();
  updateOfflineCount();
  ensureVersionDisplay();
}

function ensureVersionDisplay() {
  let verEl = document.getElementById("appVersionBadge");
  if (!verEl) {
    const signOutBtn = document.getElementById("signOutBtn");
    if (signOutBtn && signOutBtn.parentElement) {
      const row = document.createElement("div");
      row.style.cssText = "margin-top:12px; padding-top:10px; border-top:1px solid rgba(255,255,255,0.08); display:flex; justify-content:space-between; align-items:center; font-size:12px; color:#94a3b8;";
      row.innerHTML = `<span>App Version</span><strong id="appVersionBadge" style="color:var(--accent, #14b8a6); letter-spacing:0.5px;">${APP_VERSION}</strong>`;
      signOutBtn.parentElement.insertAdjacentElement("afterend", row);
      return;
    }
  }
  if (verEl) verEl.textContent = APP_VERSION;
}

function updateOfflineCount() {
  const el = document.getElementById("offlineCountStat");
  if (el) el.textContent = state.offlineIds.size;
}

function setAccentColor(hex) {
  document.documentElement.style.setProperty("--accent", hex);
  localStorage.setItem("admusic_accent", hex);
}

async function signOut() {
  if (state.user) {
    try {
      await fetch(GAS_WEBAPP_URL, {
        method: "POST",
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify({
          action: "manageUser",
          subAction: "SELF_SIGNOUT",
          email: state.user.email,
          deviceId: state.deviceId
        })
      });
    } catch (_) {}
  }
  localStorage.removeItem("admusic_user");
  location.reload();
}

function formatTime(sec) {
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${m}:${s < 10 ? "0" : ""}${s}`;
}

function showToast(text) {
  const t = document.getElementById("toast");
  if (!t) return;
  t.textContent = text;
  t.classList.remove("hidden");
  clearTimeout(window._toastTimer);
  window._toastTimer = setTimeout(() => t.classList.add("hidden"), 2200);
}
/* ==================== FINAL RADIO BADGE & LIST FIX (END OF APP.JS) ==================== */
(function () {
  if (typeof window.escapeHtmlText !== "function") {
    window.escapeHtmlText = function (str) {
      return String(str || "")
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;");
    };
  }

  window.setRadioStatusBadge = function (status, subText) {
    const inlineEl = document.getElementById("radioInlineStatus");
    const artistEl = document.getElementById("playerArtist");
    let html = "";

    if (status === "LIVE") {
      html = `<span class="ad-status-dot ad-dot-live"></span><strong style="color:#4ade80;">LIVE FM</strong>`;
    } else if (status === "CONNECTING") {
      html = `<span class="ad-status-dot ad-dot-connecting"></span><strong style="color:#facc15;">CONNECTING</strong>`;
    } else if (status === "OFFLINE") {
      html = `<span class="ad-status-dot ad-dot-offline"></span><strong style="color:#f87171;">OFFLINE</strong>${subText ? " • " + window.escapeHtmlText(subText) : ""}`;
    }

    if (inlineEl) {
      inlineEl.classList.remove("hidden");
      inlineEl.style.display = "inline-block";
      inlineEl.innerHTML = html;
    }
    if (artistEl) {
      artistEl.innerHTML = html;
    }
  };

  const origSyncMode = typeof window.syncPlayerModeControls === "function" ? window.syncPlayerModeControls : null;
  window.syncPlayerModeControls = function (isRadio) {
    if (origSyncMode) {
      try { origSyncMode(isRadio); } catch (_) {}
    }
    const playerView = document.getElementById("playerTab");
    if (playerView) playerView.classList.toggle("radio-active-mode", Boolean(isRadio));

    const inlineEl = document.getElementById("radioInlineStatus");
    if (inlineEl) {
      inlineEl.classList.toggle("hidden", !isRadio);
      inlineEl.style.display = isRadio ? "inline-block" : "none";
      if (!isRadio) inlineEl.innerHTML = "";
    }
  };

  window.renderRadioList = function () {
    const radioSection = document.getElementById("radioTab");
    if (radioSection) {
      radioSection.style.minHeight = "0";
      radioSection.style.flex = "1 1 auto";
    }

    const box = document.getElementById("radioListContainer");
    if (!box) return;

    const searchEl = document.getElementById("radioSearchInput");
    const q = (searchEl && searchEl.value ? searchEl.value : "").toLowerCase().trim();

    const baseList = (typeof state !== "undefined" && Array.isArray(state.radios) && state.radios.length)
      ? state.radios
      : (typeof DEFAULT_RADIOS !== "undefined" ? DEFAULT_RADIOS : []);

    const hiddenSet = (typeof state !== "undefined" && state.hiddenRadios) ? state.hiddenRadios : new Set();
    const favSet = (typeof state !== "undefined" && state.favoriteRadios) ? state.favoriteRadios : new Set();

    const visible = baseList.filter(r => !hiddenSet.has(r.id || r.name));
    const favFirst = [];
    const rest = [];
    visible.forEach(r => {
      const key = r.id || r.name;
      if (favSet.has(key)) favFirst.push(r);
      else rest.push(r);
    });
    const list = [...favFirst, ...rest];

    const countBadge = document.getElementById("radioCountBadge");
    if (countBadge) countBadge.textContent = `${list.length} Stations`;

    box.innerHTML = "";
    let shown = 0;

    list.forEach((rad, idx) => {
      const stream = String(rad.streamUrl || rad.url || "").trim();
      if (!stream) return;
      if (q && !String(rad.name || "").toLowerCase().includes(q) && !String(rad.genre || "").toLowerCase().includes(q)) return;

      shown++;
      const isActive = Boolean(typeof state !== "undefined" && state.isRadioMode && state.radioIndex === idx);
      const radKey = rad.id || rad.name;
      const isLiked = favSet.has(radKey);
      const baseId = rad.id === "rad_23" ? "rad_22" : rad.id;
      const thumb = String(rad.logoUrl || `radio-thumbs/${baseId}.webp`).trim();

      const row = document.createElement("div");
      row.className = "track-item" + (isActive ? " now-active" : "");
      row.style.cssText = `
        display:flex; justify-content:space-between; align-items:center; gap:12px;
        padding:10px 14px; border-radius:14px; cursor:pointer;
        background:${isActive ? "rgba(168,85,247,0.18)" : isLiked ? "rgba(244,63,94,0.08)" : "rgba(255,255,255,0.04)"};
        border:1px solid ${isActive ? "#a855f7" : isLiked ? "rgba(244,63,94,0.35)" : "rgba(255,255,255,0.08)"};
      `;

      const fallbackDiv = `<div style="width:44px;height:44px;border-radius:10px;background:linear-gradient(135deg,#7c3aed,#0d9488);display:flex;align-items:center;justify-content:center;font-size:20px;flex-shrink:0;">📻</div>`;
      const thumbHTML = `<img src="${window.escapeHtmlText(thumb)}" alt="" style="width:44px; height:44px; border-radius:10px; object-fit:cover; flex-shrink:0; background:#1e293b;" onerror="if(!this.dataset.step){this.dataset.step='1';this.src='radio-thumbs/${window.escapeHtmlText(baseId)}.png';}else if(this.dataset.step==='1'){this.dataset.step='2';this.src='radio-thumbs/${window.escapeHtmlText(baseId)}.jpg';}else{this.outerHTML=${JSON.stringify(fallbackDiv)};}" />`;

      row.innerHTML = `
        ${thumbHTML}
        <div class="item-info" style="flex:1; min-width:0;">
          <div class="item-title" style="white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">${window.escapeHtmlText(rad.name)}</div>
          <div class="item-sub">${window.escapeHtmlText(rad.genre || "Live FM")}</div>
        </div>
        <div class="item-actions" style="display:flex; align-items:center; gap:6px;">
          <button type="button" class="mini-btn fav-rad-btn" title="Like Station" style="color:${isLiked ? "#f43f5e" : "#94a3b8"};">${isLiked ? "♥" : "♡"}</button>
          <button type="button" class="mini-btn play-rad-btn" title="Play">${isActive && typeof radioAudio !== "undefined" && !radioAudio.paused ? "❚❚" : "▶"}</button>
          <button type="button" class="mini-btn hide-rad-btn" title="Hide Station" style="color:#f87171;">✕</button>
        </div>
      `;

      row.onclick = () => {
        if (typeof playRadioAtIndex === "function") playRadioAtIndex(idx);
      };
      row.querySelector(".fav-rad-btn").onclick = e => {
        e.stopPropagation();
        if (typeof toggleFavoriteRadio === "function") toggleFavoriteRadio(radKey);
      };
      row.querySelector(".hide-rad-btn").onclick = e => {
        e.stopPropagation();
        if (typeof hideRadioStation === "function") hideRadioStation(e, radKey);
      };

      box.appendChild(row);
    });

    if (shown === 0) {
      const emptyEl = document.createElement("div");
      emptyEl.className = "muted";
      emptyEl.style.cssText = "text-align:center; padding:18px;";
      emptyEl.textContent = q ? "No matching station found." : "No radio stations found.";
      box.appendChild(emptyEl);
    }

    if (hiddenSet.size > 0) {
      const restoreBtn = document.createElement("button");
      restoreBtn.type = "button";
      restoreBtn.className = "mini-btn";
      restoreBtn.style.cssText = "width:100%; margin-top:10px; padding:10px; border-radius:12px; color:#38bdf8; border:1px dashed rgba(56,189,248,0.4);";
      restoreBtn.textContent = `↺ Restore ${hiddenSet.size} Hidden Station(s)`;
      restoreBtn.onclick = () => {
        if (typeof restoreHiddenRadios === "function") restoreHiddenRadios();
      };
      box.appendChild(restoreBtn);
    }
  };

  window.switchTab = function (tabId) {
    document.querySelectorAll(".nav-tab").forEach(b => b.classList.toggle("active", b.dataset.tab === tabId));
    document.querySelectorAll(".tab-view").forEach(v => {
      const isMatch = v.id === tabId;
      v.classList.toggle("active", isMatch);
      v.style.display = isMatch ? "flex" : "none";
      if (isMatch) v.style.flexDirection = "column";
    });
    if (tabId === "radioTab") window.renderRadioList();
    if (tabId === "tracksTab" && typeof renderLibrary === "function") renderLibrary();
  };

  if (typeof radioAudio !== "undefined") {
    radioAudio.addEventListener("playing", () => {
      if (typeof state !== "undefined" && state.isRadioMode) {
        window.setRadioStatusBadge("LIVE");
      }
    });
    radioAudio.addEventListener("waiting", () => {
      if (typeof state !== "undefined" && state.isRadioMode) {
        window.setRadioStatusBadge("CONNECTING");
      }
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    setTimeout(() => {
      window.renderRadioList();
      if (typeof state !== "undefined" && state.isRadioMode) {
        window.syncPlayerModeControls(true);
        window.setRadioStatusBadge(typeof radioAudio !== "undefined" && !radioAudio.paused ? "LIVE" : "CONNECTING");
      }
    }, 150);
  });
})();
window.renderRadioList = function () {
  const box = document.getElementById("radioListContainer");
  if (!box) return;

  const q = (document.getElementById("radioSearchInput")?.value || "").toLowerCase().trim();
  const base = (typeof state !== "undefined" && Array.isArray(state.radios) && state.radios.length)
    ? state.radios
    : (typeof DEFAULT_RADIOS !== "undefined" ? DEFAULT_RADIOS : []);

  const badge = document.getElementById("radioCountBadge");
  if (badge) badge.textContent = `${base.length} Stations`;

  const filtered = base.filter(r => {
    if (!r || !(r.streamUrl || r.url)) return false;
    if (!q) return true;
    return String(r.name || "").toLowerCase().includes(q) || String(r.genre || "").toLowerCase().includes(q);
  });

  box.innerHTML = filtered.map((r, i) => `
    <div class="track-item" onclick="if(typeof playRadioAtIndex==='function') playRadioAtIndex(${i})" style="display:flex;justify-content:space-between;align-items:center;gap:10px;padding:10px 12px;border-radius:12px;background:rgba(255,255,255,0.05);border:1px solid rgba(255,255,255,0.08);cursor:pointer;">
      <div class="item-info" style="flex:1;min-width:0;">
        <div class="item-title" style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${String(r.name || "FM Station")}</div>
        <div class="item-sub">${String(r.genre || "Live FM")}</div>
      </div>
      <button type="button" class="mini-btn">▶</button>
    </div>
  `).join("") || `<div class="muted" style="text-align:center;padding:16px;">No stations found</div>`;
};

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", () => setTimeout(window.renderRadioList, 100));
} else {
  setTimeout(window.renderRadioList, 100);
}
