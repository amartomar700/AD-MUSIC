window.addEventListener("error", function (e) {
  const box = document.createElement("div");
  box.style.cssText = "position:fixed;left:8px;right:8px;bottom:8px;z-index:100000;background:#7f1d1d;color:#fff;padding:10px 12px;border-radius:10px;font-size:12px;font-family:monospace;border:1px solid #fca5a5;";
  box.textContent = "JS ERROR: " + (e.message || "Unknown") + " @ line " + (e.lineno || "?");
  document.body.appendChild(box);
});

/**
 * AD Music PWA — Complete Engine v7.2.1 (Clean Modular Release)
 * Updates included:
 * 1. Always shows all 36 Radio Stations in Radio Tab (independent of Music language filter) + Liked Radio stations pinned to top.
 * 2. Radio Mode Clean Controls: Hides Boost (100-200%), Repeat, Shuffle, Download & -10s/+10s in Radio mode; keeps only single 0-100% Volume & Favorite (♥).
 * 3. True Music-Only 10-Band Equalizer & Acoustic FX: Lowshelf/Highshelf + Peaking filters, Acoustic mode EQ curves, and Master EQ toggle with real audible impact (Music only).
 * 4. Preserves sliding-window offline cache, album Play/Download, Settings Bell + Red Dot, Info Modal, 360° Visualizer & Single-Device Auth.
 */

const GAS_WEBAPP_URL = "https://script.google.com/macros/s/AKfycbwSr-j8h-BR8mgzU2c-9K0yuLokz7qcTAV8uxsW3ih8XLOADPCamdIg6OxIt7sNsZqQ/exec";
const APP_VERSION = "v7.2.1";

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
  { id: "rad_1", name: "Radio City Hindi", lang: "Hindi", genre: "Bollywood • 96 Kbps", streamUrl: "https://stream.zeno.fm/9phrkb1e3v8uv", info: "Rag Rag Mein Daude City • Mumbai • Non-stop Bollywood & RJ shows.", active: true },
  { id: "rad_2", name: "Radio Mirchi 98.3 FM", lang: "Hindi", genre: "98.3 FM • Bollywood Hits", streamUrl: "https://stream.zeno.fm/wgaznsmt92quv", info: "Mirchi It's Hot! • Mumbai • Mirchi Top 20 & Bollywood chartbusters.", active: true },
  { id: "rad_3", name: "Ishq FM", lang: "Hindi", genre: "104.8 FM • Romantic Bollywood", streamUrl: "https://drive.uber.radio/uber/bollywoodlove/icecast.audio", info: "Mumbai • Pure Bollywood romantic & love songs 24/7.", active: true },
  { id: "rad_4", name: "AIR FM Rainbow Delhi", lang: "Hindi", genre: "107.1 FM • Pop & Classics", streamUrl: "https://radioindia.net/in/fmrainbowdelhi/icecast.audio", info: "Musically Yours • New Delhi • Akashvani Hindi, English & regional hits.", active: true },
  { id: "rad_5", name: "AIR FM Gold Delhi", lang: "Hindi", genre: "100.1 FM • Retro & News", streamUrl: "https://new.radiosolo.ru/in/fmgolddelhi/icecast.audio", info: "Khara Sona • New Delhi • Old Bollywood classics & hourly news.", active: true },
  { id: "rad_6", name: "90s Bollywood Retro", lang: "Hindi", genre: "Web Radio • 90s Evergreen", streamUrl: "https://stream.zeno.fm/f3wvbbqmdg8uv", info: "Golden Era 90s • Handpicked melodic Bollywood tracks from the 1990s.", active: true },
  { id: "rad_7", name: "Red FM 93.5", lang: "Hindi", genre: "93.5 FM • 64 Kbps", streamUrl: "https://stream.zeno.fm/0r0xa792kwzuv", info: "Bajaate Raho! • New Delhi • Superhits Bollywood, rock & dance.", active: true },
  { id: "rad_8", name: "Bangla Live FM", lang: "Bengali", genre: "Web Radio • Bengali Hits", streamUrl: "https://stream.zeno.fm/dbstwo3dvhhtv", info: "Kolkata & Global • Non-stop Bengali modern hits & evergreen melodies.", active: true },
  { id: "rad_9", name: "Radio City Tamil", lang: "South", genre: "Web Radio • Tamil 64 Kbps", streamUrl: "https://radios.crabdance.com:8002/5", info: "Planet Radio City • Chennai • Kollywood chartbusters & Tamil hits.", active: true },
  { id: "rad_10", name: "Suryan FM 93.5", lang: "South", genre: "93.5 FM • Tamil & Folk", streamUrl: "https://radios.crabdance.com:8002/2", info: "Sun Group's top Tamil & pop hits from Chennai.", active: true },
  { id: "rad_11", name: "94.3 Club FM", lang: "South", genre: "94.3 FM • Malayalam", streamUrl: "https://strw3.openstream.co/1452", info: "Kerala's No.1 FM • Award-winning Malayalam pop & club hits.", active: true },
  { id: "rad_12", name: "Mohammed Rafi Radio", lang: "Hindi", genre: "Web Radio • Retro Legend", streamUrl: "https://stream.zeno.fm/2xx62x8ztm0uv", info: "Golden Voice Tribute • 24/7 timeless classics of Mohammed Rafi.", active: true },
  { id: "rad_13", name: "Kishore Kumar Radio", lang: "Hindi", genre: "Web Radio • Retro Legend", streamUrl: "https://stream.zeno.fm/0ghtfp8ztm0uv", info: "Evergreen Maestro • Non-stop romantic & soulful hits of Kishore Da.", active: true },
  { id: "rad_14", name: "Radio Lata Mangeshkar", lang: "Hindi", genre: "Web Radio • 128 Kbps", streamUrl: "https://stream.zeno.fm/87xam8pf7tzuv", info: "Nightingale of India • Hindi & Marathi classics of Lata Didi.", active: true },
  { id: "rad_15", name: "Hits Of Bollywood", lang: "Hindi", genre: "Web Radio • 128 Kbps", streamUrl: "https://stream.zeno.fm/a2gyqzwpwfeuv", info: "India • 24/7 curated mix of popular Hindi cinema songs.", active: true },
  { id: "rad_16", name: "New Hits of Bollywood", lang: "Hindi", genre: "Web Radio • 128 Kbps", streamUrl: "https://stream.zeno.fm/rqqps6cbe3quv", info: "Fresh Bollywood releases & latest chart-toppers.", active: true },
  { id: "rad_17", name: "Radio Hungama Evergreen Bollywood", lang: "Hindi", genre: "Web Radio • 96 Kbps", streamUrl: "https://server.mixify.in:8010/radio.mp3", info: "Hungama Mumbai • Soulful evergreen Hindi hits.", active: true },
  { id: "rad_18", name: "Non Stop Hindi Radio", lang: "Hindi", genre: "Web Radio • 64 Kbps", streamUrl: "https://s5.voscast.com:8217/stream", info: "India • Back-to-back Bollywood hits.", active: true },
  { id: "rad_19", name: "Radio Hungama 90s Once Again", lang: "Hindi", genre: "Web Radio • 96 Kbps", streamUrl: "https://stream.zeno.fm/rm4i9pdex3cuv", info: "Hungama Mumbai • Relive 90s Bollywood romance & beats.", active: true },
  { id: "rad_20", name: "Radio Retro Bollywood", lang: "Hindi", genre: "Web Radio • 128 Kbps", streamUrl: "https://stream.zeno.fm/g372rxef798uv", info: "Heart-touching 80s, 90s & 2000s Bollywood hits.", active: true },
  { id: "rad_21", name: "Bollywood Radio and Beyond", lang: "Hindi", genre: "Web Radio • 128 Kbps", streamUrl: "https://s6.yesstreaming.net/proxy/john1237?mp=/live", info: "Classic Indian Hindi hits blended with English favorites.", active: true },
  { id: "rad_22", name: "Hindi Desi Bollywood Evergreen Hits", lang: "Hindi", genre: "Web Radio • Desi Classics", streamUrl: "https://cast2.asurahosting.com/proxy/hindides/stream", info: "Channel 1 • Non-stop desi Bollywood oldies.", active: true },
  { id: "rad_23", name: "Hindi Desi Bollywood Evergreen Hits - Ch 2", lang: "Hindi", genre: "Web Radio • Desi Classics", streamUrl: "https://eu1.reliastream.com/proxy/hindi?mp=/stream", info: "Channel 2 • Alternate stream of timeless Hindi cinema.", active: true },
  { id: "rad_24", name: "Telugu NRI Radio", lang: "South", genre: "Web Radio • Tollywood", streamUrl: "https://cast5.asurahosting.com:2199/proxy/telugunr?mp=/stream", info: "Global Telugu • Tollywood superhits & melodies.", active: true },
  { id: "rad_25", name: "Kiss FM", lang: "English", genre: "Web Radio • English & Pop", streamUrl: "https://srv02.onlineradio.voaplus.com/kissfm", info: "International Pop • Top English chart hits & dance.", active: true },
  { id: "rad_26", name: "Gold FM Live", lang: "English", genre: "93.0 FM • 96 Kbps", streamUrl: "https://radio.lotustechnologieslk.net:2020/stream/goldfmgarden", info: "Colombo • Classic English retro & disco hits.", active: true },
  { id: "rad_27", name: "Radio Namkin", lang: "Hindi", genre: "Web Radio • 128 Kbps", streamUrl: "https://stream-19.zeno.fm/84h7fsbaqv5tv", info: "Mumbai • Crisp collection of classic Bollywood melodies.", active: true },
  { id: "rad_28", name: "Radio Olive Retro", lang: "Hindi", genre: "106.3 FM • Bollywood Retro", streamUrl: "https://playerservices.streamtheworld.com/api/livestream-redirect/RADIO_OLIVE_RETRO_S03AAC.aac", info: "Doha, Qatar • 24/7 evergreen retro Hindi tracks.", active: true },
  { id: "rad_29", name: "Hindvani", lang: "Hindi", genre: "91.5 FM • Hindi & Community", streamUrl: "https://edge.iono.fm/xice/129_medium.aac", info: "South Africa • Bollywood music & Indian community radio.", active: true },
  { id: "rad_30", name: "Radio Beat Retro", lang: "South", genre: "Web Radio • Tamil Retro", streamUrl: "https://listen.openstream.co/4732/audio", info: "Tamil Classics • Golden era Tamil cinema melodies.", active: true },
  { id: "rad_31", name: "Mirchi SA", lang: "Hindi", genre: "Web Radio • Bollywood & Pop", streamUrl: "https://vm65162.streamerr.co/listen/mirchi/radio.mp3", info: "South Africa • Trending Bollywood hits & global beats.", active: true },
  { id: "rad_32", name: "Megazone South", lang: "South", genre: "Web Radio • Bollywood & Tamil", streamUrl: "https://vm65162.streamerr.co/listen/megazone_south/radio.mp3", info: "High-energy Indian music, Tamil & Bollywood pop.", active: true },
  { id: "rad_33", name: "CINA Radio 1650 AM", lang: "Punjabi", genre: "88.9 FM / 1650 AM • Punjabi & Hindi", streamUrl: "https://ice8.securenetsystems.net/CINA", info: "Mississauga, Canada • Punjabi, Hindi & Bengali hits.", active: true },
  { id: "rad_34", name: "Janvani 90.8 FM", lang: "South", genre: "90.8 FM • Malayalam Community", streamUrl: "https://radiosavre.com:8060/radio.mp3", info: "Kerala • Malayalam community programs & Indian music.", active: true },
  { id: "rad_35", name: "Humm FM", lang: "Hindi", genre: "104.2 FM / 702 AM • Bollywood", streamUrl: "https://digitalstreams.mediaworks.nz/humm_net_icy", info: "Auckland, NZ • Non-stop Bollywood hits.", active: true },
  { id: "rad_36", name: "Ente Radio", lang: "South", genre: "91.2 FM • Malayalam Community", streamUrl: "https://cast1.my-control-panel.com/proxy/enteradio/stream", info: "Kerala • Local Malayalam music & community broadcasts.", active: true }
];

const DB_NAME = "admusic_offline_db";
const DB_STORE = "audio_blobs";
const MAX_OFFLINE_SONGS = 45;
let autoCacheRunToken = 0;

function getDeviceId() {
  let devId = localStorage.getItem("admusic_device_id");
  if (!devId) {
    devId = "DEV-" + Math.random().toString(36).slice(2, 10).toUpperCase() + "-" + Date.now().toString(36).toUpperCase();
    localStorage.setItem("admusic_device_id", devId);
  }
  return devId;
}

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
  acousticGains: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0]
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
  dance: [8, 6, 3, 0, -2, 1, 4, 6, 7, 8],
  folk: [4, 3, 1, 2, 4, 3, 1, 3, 4, 3],
  hiphop: [10, 8, 5, 2, -2, -1, 2, 4, 6, 6],
  pop: [-2, 1, 4, 6, 4, 1, -1, 3, 5, 7]
};

const ACOUSTIC_PRESETS = {
  pure: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
  solid: [6, 5, 3, 1, 0, 0, 1, 2, 2, 1],
  around: [4, 3, 0, -3, -2, 1, 4, 5, 6, 5],
  strong: [8, 6, 4, 2, 0, 2, 4, 5, 6, 5],
  steady: [3, 2, 1, 1, 0, 0, 1, 2, 2, 3],
  resonant: [5, 4, 2, 0, -3, 3, 5, 4, 3, 4],
  amiable: [2, 3, 3, 2, 1, 1, 2, 3, 2, 1],
  tall: [-2, 0, 2, 3, 4, 4, 5, 6, 7, 7],
  color: [4, 3, 0, 3, 4, 2, 3, 5, 4, 5],
  crisp: [-3, -1, 0, 2, 3, 4, 6, 8, 8, 7],
  bright: [-2, 0, 1, 2, 3, 4, 5, 7, 8, 8],
  express: [5, 4, 2, 3, 4, 3, 4, 5, 5, 4]
};

/* ==================== INITIALIZATION ==================== */
document.addEventListener("DOMContentLoaded", async () => {
  injectGlobalFixesCSS();
  await syncOfflineIdsFromDB();
  initEQUI();
  injectSettingsInfoAndMsgCard();
  syncPlayerModeControls(false);
  bindEvents();
  injectServerReadyBar();
  setServerStatus("WAITING");
  initCircularVisualizer();
  ensureVersionDisplay();

  const savedAccent = localStorage.getItem("admusic_accent");
  if (savedAccent) setAccentColor(savedAccent);

  if (!state.user) {
    document.getElementById("authScreen")?.classList.remove("hidden");
  } else {
    renderProfile();
    loadSongs();
  }
});

function injectGlobalFixesCSS() {
  if (document.getElementById("adGlobalFixesCSS")) return;
  const style = document.createElement("style");
  style.id = "adGlobalFixesCSS";
  style.textContent = `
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
    .ad-chip-bar {
      display: flex;
      gap: 7px;
      overflow-x: auto;
      padding: 6px 2px 10px;
      scrollbar-width: none;
    }
    .ad-chip-bar::-webkit-scrollbar { display: none; }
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
  `;
  document.head.appendChild(style);
}

/* ==================== RADIO VS MUSIC PLAYER UI VISIBILITY ==================== */
function syncPlayerModeControls(isRadio) {
  ["loopBtn", "shuffleBtn", "offlineBtn", "rew10Btn", "fwd10Btn"].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.style.display = isRadio ? "none" : "";
  });

  const boostLine = document.getElementById("boostLine");
  const boostSlider = document.getElementById("boostSlider");
  if (boostLine) {
    if (isRadio) {
      boostLine.classList.remove("unlocked");
      boostLine.style.display = "none";
    } else {
      boostLine.classList.add("unlocked");
      boostLine.style.display = "flex";
    }
  }
  if (boostSlider && !isRadio) {
    boostSlider.disabled = false;
    boostSlider.min = "100";
    boostSlider.max = "200";
  }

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

/* ==================== SETTINGS: BELL ICON + RED DOT & CLEAN INFO MODAL ==================== */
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

function attachBackButtonClose(modalEl, onClose) {
  const stateKey = "__adModalOpen_" + Math.random().toString(36).slice(2, 7);
  let closedByPop = false;

  try {
    history.pushState({ [stateKey]: true }, "");
  } catch (_) {}

  function handlePopState() {
    if (!document.body.contains(modalEl)) {
      window.removeEventListener("popstate", handlePopState);
      return;
    }
    closedByPop = true;
    window.removeEventListener("popstate", handlePopState);
    onClose(true);
  }

  window.addEventListener("popstate", handlePopState);

  return function cleanup(fromPop = false) {
    window.removeEventListener("popstate", handlePopState);
    if (!fromPop && !closedByPop && history.state && history.state[stateKey]) {
      try {
        history.back();
      } catch (_) {}
    }
  };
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
    position:fixed; inset:0; background:rgba(4,9,20,0.9); backdrop-filter:blur(10px);
    z-index:10000; display:flex; align-items:center; justify-content:center; padding:14px;
    overflow-y:auto; -webkit-overflow-scrolling:touch;
  `;

  modal.innerHTML = `
    <div id="broadcastModalCard" style="
      background:#0c1526; border:1px solid rgba(20,184,166,0.4); border-radius:18px;
      max-width:420px; width:100%; max-height:84vh; overflow-y:auto; -webkit-overflow-scrolling:touch;
      padding:16px 18px 18px; color:#f8fafc; box-shadow:0 20px 50px rgba(0,0,0,0.75);
      display:flex; flex-direction:column; gap:12px;
    ">
      <div style="
        position:sticky; top:-16px; z-index:2; background:#0c1526;
        padding:6px 0 10px; border-bottom:1px solid rgba(255,255,255,0.08);
        display:flex; justify-content:space-between; align-items:center; gap:10px;
      ">
        <h3 style="margin:0; font-size:16px; color:#14b8a6;">📢 Announcements & Messages</h3>
        <button id="closeBcastTop" type="button" style="
          background:rgba(244,63,94,0.2); border:1px solid rgba(244,63,94,0.5);
          color:#fecdd3; min-width:34px; height:34px; border-radius:10px;
          cursor:pointer; font-size:15px; font-weight:700; flex-shrink:0;
        ">✕</button>
      </div>

      ${b && b.message ? `
        <div style="
          background:rgba(20,184,166,0.08); border:1px solid rgba(20,184,166,0.25);
          border-radius:12px; padding:12px 14px; overflow-wrap:anywhere; word-break:break-word;
        ">
          <div style="font-size:11px; color:#14b8a6; font-weight:600; margin-bottom:6px;">
            From AD Music Admin ${timeLabel ? "• " + timeLabel : ""}
          </div>
          <div style="font-size:13px; color:#f1f5f9; line-height:1.6; white-space:pre-wrap;">${b.message}</div>
        </div>
      ` : `
        <div style="text-align:center; padding:24px 12px; color:#94a3b8; font-size:13px;">
          Abhi koi naya message nahi hai.
        </div>
      `}

      <button id="closeBcastBtn" type="button" style="
        width:100%; padding:11px; border-radius:12px; border:none; flex-shrink:0;
        background:linear-gradient(135deg,#14b8a6,#0ea5e9); color:#04101e;
        font-weight:700; font-size:13.5px; cursor:pointer;
      ">Close</button>
    </div>
  `;

  let cleanupBack = () => {};

  function closeBroadcastModal(fromPop = false) {
    window.removeEventListener("keydown", onKeyDown);
    cleanupBack(fromPop);
    modal.remove();
  }

  function onKeyDown(e) {
    if (e.key === "Escape") closeBroadcastModal(false);
  }

  document.body.appendChild(modal);
  cleanupBack = attachBackButtonClose(modal, closeBroadcastModal);
  window.addEventListener("keydown", onKeyDown);
  document.getElementById("closeBcastTop").onclick = () => closeBroadcastModal(false);
  document.getElementById("closeBcastBtn").onclick = () => closeBroadcastModal(false);
  modal.onclick = e => {
    if (e.target === modal) closeBroadcastModal(false);
  };
}

function showAppInfoModal() {
  const existing = document.getElementById("appInfoModal");
  if (existing) existing.remove();

  const modal = document.createElement("div");
  modal.id = "appInfoModal";
  modal.style.cssText = `
    position:fixed; inset:0; background:rgba(4,9,20,0.9); backdrop-filter:blur(10px);
    z-index:10000; display:flex; align-items:center; justify-content:center; padding:16px;
    overflow-y:auto; -webkit-overflow-scrolling:touch;
  `;

  modal.innerHTML = `
    <div style="
      background:#0c1526; border:1px solid rgba(20,184,166,0.35); border-radius:18px;
      max-width:440px; width:100%; max-height:86vh; overflow-y:auto; -webkit-overflow-scrolling:touch;
      padding:22px; color:#f8fafc;
    ">
      <div style="display:flex; align-items:center; justify-content:space-between; margin-bottom:14px;">
        <div style="display:flex; align-items:center; gap:10px;">
          <img src="logo.png" onerror="this.style.display='none'" style="width:38px; height:38px; border-radius:10px;">
          <div>
            <h3 style="margin:0; font-size:18px; color:#14b8a6;">AD Music</h3>
            <div style="font-size:11px; color:#94a3b8;">Version ${APP_VERSION} • Cloud & Offline Audio Player</div>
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

      <button id="closeAppInfoBtn" type="button" style="
        width:100%; padding:11px; border-radius:12px; border:none;
        background:linear-gradient(135deg,#14b8a6,#0ea5e9); color:#04101e;
        font-weight:700; font-size:13px; cursor:pointer;
      ">Close</button>
    </div>
  `;

  let cleanupBack = () => {};

  function closeInfo(fromPop = false) {
    cleanupBack(fromPop);
    modal.remove();
  }

  document.body.appendChild(modal);
  cleanupBack = attachBackButtonClose(modal, closeInfo);
  document.getElementById("closeAppInfoTop").onclick = () => closeInfo(false);
  document.getElementById("closeAppInfoBtn").onclick = () => closeInfo(false);
  modal.onclick = e => { if (e.target === modal) closeInfo(false); };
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
    <textarea id="adminBroadcastInput" rows="2" placeholder="Sabhi users ke liye message likhein..."
      style="width:100%; box-sizing:border-box; padding:8px 10px; border-radius:8px; border:1px solid rgba(255,255,255,0.15);
      background:#060d1a; color:#f8fafc; font-size:12px; margin-bottom:8px; resize:vertical;">${state.broadcast?.message || ""}</textarea>
    <button id="sendBroadcastBtn" type="button" class="btn-primary full-w">Send Broadcast</button>
  `;

  const head = adminSec.querySelector(".admin-head");
  if (head && head.nextSibling) adminSec.insertBefore(box, head.nextSibling);
  else adminSec.prepend(box);

  const sendBtn = document.getElementById("sendBroadcastBtn");
  if (sendBtn) {
    sendBtn.onclick = async () => {
      const msg = (document.getElementById("adminBroadcastInput")?.value || "").trim();
      sendBtn.disabled = true;
      sendBtn.textContent = "Sending...";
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
        sendBtn.disabled = false;
        sendBtn.textContent = "Send Broadcast";
      }
    };
  }
}

/* ==================== SERVER READY INDICATOR ==================== */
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
    <button id="openFilterModalBtn" type="button" style="background:rgba(0,245,212,0.14); color:#00f5d4; border:1px solid rgba(0,245,212,0.35); border-radius:999px; padding:2px 9px; font-size:10.5px; font-weight:600; cursor:pointer;">🌐 ${state.selectedLang} • ${state.selectedCategory}</button>
  `;
  playerTab.insertAdjacentElement("afterbegin", bar);
  const filterBtn = document.getElementById("openFilterModalBtn");
  if (filterBtn) filterBtn.onclick = showPreferenceModal;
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

/* ==================== LANGUAGE + CATEGORY STARTUP PICKER & FILTER ENGINE ==================== */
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
    <button type="button" class="ad-chip modal-lang-chip ${state.selectedLang === l ? "active" : ""}" data-val="${l}">${l}</button>
  `).join("");

  const catChipsHTML = [...albumCats].slice(0, 12).map(c => `
    <button type="button" class="ad-chip modal-cat-chip ${state.selectedCategory === c ? "active" : ""}" data-val="${c}">${c}</button>
  `).join("");

  modal.innerHTML = `
    <div style="width:100%; max-width:380px; background:linear-gradient(160deg,#0f172a,#090d16); border:1px solid rgba(0,245,212,0.35); border-radius:22px; padding:20px; box-shadow:0 20px 50px rgba(0,0,0,0.75);">
      <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:12px;">
        <h3 style="margin:0; font-size:16px; color:#f8fafc;">🎵 Choose Language & Mood</h3>
        <span style="font-size:11px; color:#4ade80;">● Ready</span>
      </div>
      <p style="margin:0 0 12px; font-size:12px; color:#94a3b8;">Apni pasand ki language aur category chunein:</p>

      <div style="font-size:11px; color:#38bdf8; font-weight:700; margin-bottom:6px; text-transform:uppercase;">1. Language</div>
      <div style="display:flex; flex-wrap:wrap; gap:7px; margin-bottom:14px;">${langChipsHTML}</div>

      <div style="font-size:11px; color:#a855f7; font-weight:700; margin-bottom:6px; text-transform:uppercase;">2. Category / Folder</div>
      <div style="display:flex; flex-wrap:wrap; gap:7px; margin-bottom:18px; max-height:120px; overflow-y:auto;">${catChipsHTML}</div>

      <button id="applyPrefBtn" type="button" style="width:100%; padding:11px; border:none; border-radius:12px; font-weight:700; font-size:14px; cursor:pointer; background:linear-gradient(135deg,#00f5d4,#0284c7); color:#041019;">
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
      const apBtn = document.getElementById("applyPrefBtn");
      if (apBtn) apBtn.textContent = `Load Selected (${state.selectedLang} • ${state.selectedCategory})`;
    };
  });

  modal.querySelectorAll(".modal-cat-chip").forEach(btn => {
    btn.onclick = () => {
      modal.querySelectorAll(".modal-cat-chip").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      state.selectedCategory = btn.dataset.val;
      const apBtn = document.getElementById("applyPrefBtn");
      if (apBtn) apBtn.textContent = `Load Selected (${state.selectedLang} • ${state.selectedCategory})`;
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
  if (!tracksContainer || !tracksContainer.parentElement) return;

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
    <button type="button" class="ad-chip ${state.selectedLang === l ? "active" : ""}" data-lang="${l}" style="flex-shrink:0; height:28px; line-height:16px;">${l}</button>
  `).join("") + `<button type="button" class="ad-chip" id="moreCatChipBtn" style="flex-shrink:0; height:28px; line-height:16px; border-color:#a855f7; color:#e9d5ff;">⚙ ${state.selectedCategory}</button>`;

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

/* ==================== HARD AUDIO MUTEX ==================== */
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

/* ==================== RESUME LAST PLAYED ==================== */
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

    const titleEl = document.getElementById("playerTitle");
    const artistEl = document.getElementById("playerArtist");
    if (titleEl) titleEl.textContent = song.title;
    if (artistEl) artistEl.textContent = `${song.artist} • ${cleanAlbumName(song.album)}`;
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
        const curEl = document.getElementById("currentTime");
        const totEl = document.getElementById("totalTime");
        if (curEl) curEl.textContent = formatTime(saved.time);
        if (totEl) totEl.textContent = formatTime(audio.duration);
      }
    }, { once: true });
  } catch (_) {}
}

/* ==================== CORE AUDIO, REAL MUSIC EQUALIZER & LIBRARY ==================== */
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

function applyEffectiveEqToAudio() {
  if (!eqFilters.length) return;
  const eqOn = document.getElementById("eqMasterToggle")?.checked ?? true;
  const fxOn = document.getElementById("fxMasterToggle")?.checked ?? true;

  eqFilters.forEach((f, i) => {
    const baseGain = eqOn ? (state.eqGains[i] || 0) : 0;
    const acGain = fxOn ? (state.acousticGains[i] || 0) * 0.65 : 0;
    const totalGain = Math.max(-15, Math.min(15, baseGain + acGain));
    if (audioCtx) {
      f.gain.setTargetAtTime(totalGain, audioCtx.currentTime, 0.015);
    } else {
      f.gain.value = totalGain;
    }
  });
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

  let prev = sourceNode;
  EQ_FREQS.forEach((freq, idx) => {
    const f = audioCtx.createBiquadFilter();
    if (idx <= 1) {
      f.type = "lowshelf";
    } else if (idx >= EQ_FREQS.length - 2) {
      f.type = "highshelf";
    } else {
      f.type = "peaking";
      f.Q.value = 1.2;
    }
    f.frequency.value = freq;
    f.gain.value = 0;
    prev.connect(f);
    prev = f;
    eqFilters.push(f);
  });

  prev.connect(compressorNode);
  compressorNode.connect(gainNode);
  gainNode.connect(analyserNode);
  analyserNode.connect(audioCtx.destination);

  applyEffectiveEqToAudio();
}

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
  const email = (document.getElementById("authEmail")?.value || "").trim();
  const name = (document.getElementById("authName")?.value || "").trim();
  const accessCode = (document.getElementById("authCode")?.value || "").trim();
  const errEl = document.getElementById("authError");
  if (errEl) errEl.textContent = "";

  try {
    const res = await fetch(GAS_WEBAPP_URL, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify({
        action: "auth",
        email,
        name,
        accessCode,
        deviceId: state.deviceId
      })
    });
    const data = await res.json();
    if (!data.ok) {
      if (errEl) errEl.textContent = data.error || "Sign in failed";
      return;
    }
    state.user = data.user;
    localStorage.setItem("admusic_user", JSON.stringify(data.user));
    document.getElementById("authScreen")?.classList.add("hidden");
    renderProfile();
    loadSongs();
  } catch (e) {
    if (errEl) errEl.textContent = "Network error. Check Apps Script URL.";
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

    state.allSongs = (data.songs || []).map(s => {
      const meta = `${s.album || ""} ${s.category || ""} ${s.title || ""}`;
      return {
        ...s,
        language: detectLanguage(meta),
        category: detectCategory(meta)
      };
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
  } catch (e) {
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

/* ==================== PLAYBACK, SLIDING-WINDOW CACHE & DECODING ==================== */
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

  if (state.blobCache.has(song.id)) {
    return state.blobCache.get(song.id);
  }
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
    if (albumGroups[alb].length < tracksPerAlbum) {
      albumGroups[alb].push(s);
    }
  });

  const queue = Object.values(albumGroups).flat();
  for (const song of queue) {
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

async function playSongAtIndex(idx) {
  if (idx < 0 || idx >= state.songs.length) return;
  const token = ++state.playToken;
  initAudioGraph();
  if (audioCtx.state === "suspended") await audioCtx.resume();
  applyEffectiveEqToAudio();

  if (!state.isRadioMode && state.currentIndex >= 0 && state.currentIndex !== idx) {
    const prevSong = state.songs[state.currentIndex];
    if (prevSong && prevSong.id) {
      deleteFromOfflineDB(prevSong.id, false);
    }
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

  const titleEl = document.getElementById("playerTitle");
  const artistEl = document.getElementById("playerArtist");
  if (titleEl) titleEl.textContent = song.title;
  if (artistEl) artistEl.innerHTML = `<span class="ad-status-dot ad-dot-connecting"></span><strong style="color:#facc15;">CONNECTING</strong> • ${cleanAlbumName(song.album)}`;

  const infoBanner = document.getElementById("radioInfoBanner");
  if (infoBanner) infoBanner.style.display = "none";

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
    if (artistEl) artistEl.innerHTML = `<span class="ad-status-dot ad-dot-live"></span><strong style="color:#4ade80;">PLAYER READY</strong> • ${song.artist} • ${cleanAlbumName(song.album)}`;
    setPlayingState(true);
    savePlaybackState();
    preloadUpcomingTracks(idx);
  } catch (err) {
    if (token === state.playToken) {
      if (artistEl) artistEl.textContent = `${song.artist} • Tap Play to Retry`;
      setPlayingState(false);
    }
  }
}

function updateCoverDisplay(song) {
  const img = document.getElementById("playerCoverImg");
  const fb = document.getElementById("playerCoverFallback");
  if (!img || !fb) return;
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

/* ==================== LIVE FM RADIO ENGINE ==================== */
function setRadioStatusBadge(status, subText = "") {
  const artistEl = document.getElementById("playerArtist");
  if (!artistEl) return;

  if (status === "LIVE") {
    artistEl.innerHTML = `<span class="ad-status-dot ad-dot-live"></span><strong style="color:#4ade80;">LIVE FM</strong> • ${subText}`;
  } else if (status === "CONNECTING") {
    artistEl.innerHTML = `<span class="ad-status-dot ad-dot-connecting"></span><strong style="color:#facc15;">CONNECTING</strong> • ${subText}`;
  } else if (status === "OFFLINE") {
    artistEl.innerHTML = `<span class="ad-status-dot ad-dot-offline"></span><strong style="color:#f87171;">OFFLINE</strong> • ${subText}`;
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

  if (state.favoriteRadios.has(radKey)) {
    state.favoriteRadios.delete(radKey);
  } else {
    state.favoriteRadios.add(radKey);
  }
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
  list.forEach((rad, idx) => {
    if (q && !rad.name.toLowerCase().includes(q) && !(rad.genre || "").toLowerCase().includes(q) && !(rad.info || "").toLowerCase().includes(q)) return;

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
        <div class="item-title" style="white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">${rad.name}</div>
        <div class="item-sub">${rad.genre || "Live FM"}</div>
      </div>
      <div class="item-actions" style="display:flex; align-items:center; gap:6px;">
        <button type="button" class="mini-btn fav-rad-btn" title="Like Station" style="color:${isLiked ? "#f43f5e" : "#94a3b8"};">${isLiked ? "♥" : "♡"}</button>
        <button type="button" class="mini-btn play-rad-btn" title="Play">${isActive && !radioAudio.paused ? "❚❚" : "▶"}</button>
        <button type="button" class="mini-btn hide-rad-btn" title="Hide Station" style="color:#f87171;">✕</button>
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

  if (state.hiddenRadios.size > 0) {
    const restoreBtn = document.createElement("button");
    restoreBtn.type = "button";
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

  const titleEl = document.getElementById("playerTitle");
  if (titleEl) titleEl.textContent = rad.name;
  setRadioStatusBadge("CONNECTING", rad.genre || "Radio");

  let infoBanner = document.getElementById("radioInfoBanner");
  const artistEl = document.getElementById("playerArtist");
  if (!infoBanner && artistEl) {
    infoBanner = document.createElement("div");
    infoBanner.id = "radioInfoBanner";
    infoBanner.style.cssText = `
      margin: 8px auto 2px; max-width: 92%; padding: 6px 12px;
      border-radius: 10px; font-size: 11.5px; line-height: 1.4;
      color: #cbd5e1; background: rgba(168, 85, 247, 0.12);
      border: 1px solid rgba(168, 85, 247, 0.28); text-align: center;
    `;
    artistEl.insertAdjacentElement("afterend", infoBanner);
  }
  if (infoBanner) {
    infoBanner.textContent = rad.info || `${rad.genre || "Live FM"} • Streaming Live`;
    infoBanner.style.display = "block";
  }

  const baseId = rad.id === "rad_23" ? "rad_22" : rad.id;
  updateCoverDisplay({
    title: rad.name,
    coverUrl: rad.logoUrl || `radio-thumbs/${baseId}.webp`,
    fallbackList: [`radio-thumbs/${baseId}.png`, `radio-thumbs/${baseId}.jpg`, "logo.png"]
  });

  const volSlider = document.getElementById("volSlider");
  radioAudio.volume = volSlider ? Number(volSlider.value) / 100 : 1;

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
    setRadioStatusBadge("LIVE", rad.genre || "Radio");
    setPlayingState(true);
  } catch (e) {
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

/* ==================== ALBUMS & LIBRARY RENDER ==================== */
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
  if (!container) return;
  const query = (document.getElementById("searchInput")?.value || "").trim().toLowerCase();
  const backBar = document.getElementById("albumBackBar");
  container.innerHTML = "";

  const currentSong = !state.isRadioMode && state.currentIndex >= 0 ? state.songs[state.currentIndex] : null;
  const activeAlbumName = currentSong ? cleanAlbumName(currentSong.album) : null;

  if (state.subTab === "albums" && !state.selectedAlbum && !query) {
    backBar?.classList.add("hidden");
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
          <div class="item-title">📁 ${albumName}</div>
          <div class="item-sub">${tracks.length} tracks • ⬇${offlineCnt} ${isAlbumPlaying ? "• Playing" : ""}</div>
        </div>
        <div class="item-actions">
          <button type="button" class="mini-btn play-alb-btn" title="Play Album">${isAlbumPlaying && state.isPlaying ? "❚❚" : "▶"}</button>
          <button type="button" class="mini-btn dl-alb-btn" title="Download Album Offline">⬇</button>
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
    backBar?.classList.remove("hidden");
    const albTitle = document.getElementById("activeAlbumTitle");
    if (albTitle) albTitle.textContent = state.selectedAlbum;
  } else {
    backBar?.classList.add("hidden");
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
        <div class="item-title">${song.title}</div>
        <div class="item-sub">${cleanAlbumName(song.album)} ${isOffline ? "• Ready" : ""}</div>
      </div>
      <div class="item-actions">
        ${isOffline ? `<button type="button" class="mini-btn del-off-btn" title="Remove Offline">🗑</button>` : ""}
        <button type="button" class="mini-btn fav-row-btn">${state.favorites.has(song.id) ? "♥" : "♡"}</button>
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

/* ==================== OFFLINE DOWNLOAD & FAVORITES ==================== */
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
    try {
      await resolveAudioSrc(song);
    } catch (_) {}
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

/* ==================== 10-BAND EQUALIZER UI ==================== */
function initEQUI() {
  const grid = document.getElementById("eqBandsGrid");
  if (!grid) return;
  grid.innerHTML = "";
  EQ_LABELS.forEach((lbl, idx) => {
    const col = document.createElement("div");
    col.className = "eq-band-col";
    col.innerHTML = `
      <input type="range" min="-12" max="12" step="1" value="0" data-band="${idx}" />
      <span>${lbl}</span>
    `;
    col.querySelector("input").oninput = e => {
      initAudioGraph();
      if (audioCtx && audioCtx.state === "suspended") audioCtx.resume();
      state.eqGains[idx] = Number(e.target.value);
      applyEffectiveEqToAudio();
    };
    grid.appendChild(col);
  });
}

/* ==================== ADMIN & UPLOAD ==================== */
async function uploadNewSong() {
  const title = (document.getElementById("upTitle")?.value || "").trim();
  const artist = (document.getElementById("upArtist")?.value || "").trim();
  const album = (document.getElementById("upAlbum")?.value || "").trim();
  const file = document.getElementById("upFile")?.files?.[0];
  const statusEl = document.getElementById("uploadStatus");

  if (!title || !file) {
    if (statusEl) statusEl.textContent = "Please enter Title and select an audio file.";
    return;
  }
  if (statusEl) statusEl.textContent = "Encoding & uploading...";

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
          title,
          artist,
          album,
          sourceType: "DRIVE",
          fileName: file.name,
          mimeType: file.type || "audio/webm",
          base64
        })
      });
      const data = await res.json();
      if (statusEl) statusEl.textContent = data.message || data.error;
      if (data.ok) loadSongs();
    } catch (_) {
      if (statusEl) statusEl.textContent = "Upload failed.";
    }
  };
  reader.readAsDataURL(file);
}

async function loadAdminData() {
  injectAdminBroadcastBox();
  try {
    const url = `${GAS_WEBAPP_URL}?action=getAdminData&email=${encodeURIComponent(state.user.email)}&deviceId=${encodeURIComponent(state.deviceId)}`;
    const data = await jsonpRequest(url);
    if (!data.ok) return;

    const pCount = document.getElementById("pendingCount");
    if (pCount) pCount.textContent = data.pendingSongs.length;

    const pList = document.getElementById("adminPendingList");
    if (pList) {
      pList.innerHTML = data.pendingSongs.map(s => `
        <div class="admin-row">
          <span>${s.title} (${s.uploadedBy})</span>
          <div>
            <button type="button" class="mini-btn" onclick="reviewSong('${s.id}','APPROVE')">✓</button>
            <button type="button" class="mini-btn" onclick="reviewSong('${s.id}','REJECT')">✕</button>
          </div>
        </div>
      `).join("") || `<div class="muted">No pending songs</div>`;
    }

    const cList = document.getElementById("adminCodesList");
    if (cList) {
      cList.innerHTML = data.codes.map(c => `
        <div class="admin-row">
          <span><strong>${c.code}</strong> (${c.role}) • ${c.usedCount}/${c.maxUses} • ${c.status}</span>
          ${c.status === "ACTIVE" ? `<button type="button" class="mini-btn" onclick="revokeCode('${c.code}')">Revoke</button>` : ""}
        </div>
      `).join("");
    }

    const uList = document.getElementById("adminUsersList");
    if (uList) {
      uList.innerHTML = data.users.map(u => `
        <div class="admin-row">
          <div>
            <strong>${u.name}</strong> (${u.role})<br/>
            <span class="muted">${u.email} • ${u.status}</span>
          </div>
          <div class="item-actions">
            <button type="button" class="mini-btn" onclick="resetUserDevice('${u.email}')">Reset Dev</button>
            <button type="button" class="mini-btn" onclick="toggleBlockUser('${u.email}','${u.status === "BLOCKED" ? "ACTIVE" : "BLOCKED"}')">
              ${u.status === "BLOCKED" ? "Unblock" : "Block"}
            </button>
          </div>
        </div>
      `).join("");
    }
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

/* ==================== SAFE EVENT BINDINGS ==================== */
function onClickSafe(id, fn) {
  const el = document.getElementById(id);
  if (el) el.onclick = fn;
}

function onInputSafe(id, fn) {
  const el = document.getElementById(id);
  if (el) el.oninput = fn;
}

function bindEvents() {
  onClickSafe("authSubmitBtn", handleAuth);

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

  onClickSafe("backToAlbumsBtn", () => {
    state.selectedAlbum = null;
    renderLibrary();
  });

  onInputSafe("searchInput", renderLibrary);
  onClickSafe("resyncQuickBtn", loadSongs);
  onInputSafe("radioSearchInput", renderRadioList);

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
      const list = getVisibleRadios();
      const rad = list[state.radioIndex];
      if (rad) setRadioStatusBadge("LIVE", rad.genre || "Radio");
      setPlayingState(true);
    }
  };

  const reactorToggle = document.getElementById("modeReactorToggle");
  if (reactorToggle) {
    reactorToggle.onchange = () => {
      if (reactorToggle.checked) {
        hardStopMusic();
        const targetRad = state.radioIndex >= 0 ? state.radioIndex : 0;
        playRadioAtIndex(targetRad);
      } else {
        hardStopRadio();
        state.isRadioMode = false;
        syncPlayerModeControls(false);
        const infoBanner = document.getElementById("radioInfoBanner");
        if (infoBanner) infoBanner.style.display = "none";
        if (state.songs.length) {
          playSongAtIndex(state.lastSongIndex >= 0 ? state.lastSongIndex : 0);
        } else {
          syncModeSwitchUI(false);
          const tEl = document.getElementById("playerTitle");
          const aEl = document.getElementById("playerArtist");
          if (tEl) tEl.textContent = "Select a Track";
          if (aEl) aEl.textContent = "AD Music Library";
          setPlayingState(false);
        }
      }
    };
  }

  onClickSafe("playPauseBtn", () => {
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
  });

  onClickSafe("prevBtn", () => {
    if (state.isRadioMode) {
      playRadioAtIndex(state.radioIndex - 1);
      return;
    }
    if (!state.songs.length) return;
    const prev = (state.currentIndex - 1 + state.songs.length) % state.songs.length;
    playSongAtIndex(prev);
  });

  onClickSafe("nextBtn", playNextTrack);
  onClickSafe("rew10Btn", () => { if (!state.isRadioMode) audio.currentTime = Math.max(0, audio.currentTime - 10); });
  onClickSafe("fwd10Btn", () => { if (!state.isRadioMode) audio.currentTime = Math.min(audio.duration || 0, audio.currentTime + 10); });

  onClickSafe("shuffleBtn", () => {
    if (state.isRadioMode) return;
    state.shuffle = !state.shuffle;
    document.getElementById("shuffleBtn")?.classList.toggle("active-state", state.shuffle);
  });

  onClickSafe("loopBtn", () => {
    if (state.isRadioMode) return;
    state.loop = !state.loop;
    audio.loop = state.loop;
    document.getElementById("loopBtn")?.classList.toggle("active-state", state.loop);
  });

  onClickSafe("favBtn", () => {
    if (state.isRadioMode) {
      const list = getVisibleRadios();
      const rad = list[state.radioIndex];
      if (rad) toggleFavoriteRadio(rad.id || rad.name);
      return;
    }
    const s = state.songs[state.currentIndex];
    if (s) toggleFavorite(s.id);
  });

  onClickSafe("offlineBtn", saveCurrentOffline);

  onClickSafe("volToggleBtn", () => {
    syncPlayerModeControls(state.isRadioMode);
    document.getElementById("volumeDrawer")?.classList.toggle("hidden");
  });

  onInputSafe("volSlider", e => {
    const val = Number(e.target.value);
    const vLbl = document.getElementById("volVal");
    if (vLbl) vLbl.textContent = val + "%";
    if (state.isRadioMode) {
      radioAudio.volume = val / 100;
      return;
    }
    initAudioGraph();
    const boost = Number(document.getElementById("boostSlider")?.value || 100);
    gainNode.gain.value = (val / 100) * (boost / 100);
  });

  onInputSafe("boostSlider", e => {
    if (state.isRadioMode) return;
    initAudioGraph();
    const boost = Number(e.target.value);
    const vol = Number(document.getElementById("volSlider")?.value || 25);
    const bLbl = document.getElementById("boostVal");
    if (bLbl) bLbl.textContent = boost + "%";
    gainNode.gain.value = (vol / 100) * (boost / 100);
  });

  const seekSlider = document.getElementById("seekSlider");
  if (seekSlider) {
    seekSlider.oninput = () => {
      if (!state.isRadioMode && audio.duration) audio.currentTime = (seekSlider.value / 100) * audio.duration;
    };
  }

  audio.ontimeupdate = () => {
    const curEl = document.getElementById("currentTime");
    const totEl = document.getElementById("totalTime");
    if (state.isRadioMode) {
      if (seekSlider) seekSlider.value = 100;
      if (curEl) curEl.textContent = "LIVE";
      if (totEl) totEl.textContent = "FM";
      return;
    }
    if (!audio.duration) return;
    if (seekSlider) seekSlider.value = (audio.currentTime / audio.duration) * 100;
    if (curEl) curEl.textContent = formatTime(audio.currentTime);
    if (totEl) totEl.textContent = formatTime(audio.duration);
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
    };
  }

  const fxMaster = document.getElementById("fxMasterToggle");
  if (fxMaster) {
    fxMaster.onchange = () => {
      initAudioGraph();
      applyEffectiveEqToAudio();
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
      });
      applyEffectiveEqToAudio();
    };
  });

  onInputSafe("tempoSlider", e => {
    audio.playbackRate = Number(e.target.value);
    const tLbl = document.getElementById("tempoVal");
    if (tLbl) tLbl.textContent = e.target.value + "x";
  });

  onInputSafe("compSlider", e => {
    initAudioGraph();
    const v = Number(e.target.value);
    const cLbl = document.getElementById("compVal");
    if (cLbl) cLbl.textContent = v;
    compressorNode.ratio.value = Math.max(1, v * 1.5);
  });

  document.querySelectorAll(".ac-btn").forEach(btn => {
    btn.onclick = () => {
      initAudioGraph();
      if (audioCtx && audioCtx.state === "suspended") audioCtx.resume();
      document.querySelectorAll(".ac-btn").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      state.acousticGains = [...(ACOUSTIC_PRESETS[btn.dataset.ac] || ACOUSTIC_PRESETS.pure)];
      applyEffectiveEqToAudio();
    };
  });

  document.querySelectorAll(".dot").forEach(d => {
    d.onclick = () => setAccentColor(d.dataset.color);
  });

  onClickSafe("uploadSongBtn", uploadNewSong);
  onClickSafe("signOutBtn", signOut);

  onClickSafe("clearOfflineBtn", async () => {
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
  });

  onClickSafe("syncDriveBtn", async () => {
    const msg = document.getElementById("syncStatusMsg");
    if (msg) msg.textContent = "Syncing .webm & .webp from Drive...";
    const res = await fetch(GAS_WEBAPP_URL, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify({ action: "syncDriveFolder", email: state.user.email })
    });
    const data = await res.json();
    if (msg) msg.textContent = data.message || data.error;
    if (data.ok) loadSongs();
  });

  onClickSafe("genCodeBtn", async () => {
    const btn = document.getElementById("genCodeBtn");
    const input = document.getElementById("newCodeInput");
    const role = document.getElementById("newCodeRole")?.value || "USER";
    const finalCode = ((input?.value || "").trim() || ("AD-" + Math.random().toString(36).substring(2, 8).toUpperCase())).toUpperCase();

    if (btn) {
      btn.disabled = true;
      btn.textContent = "Saving...";
    }
    showToast(`Generated: ${finalCode} (1 User Limit)`);

    const cList = document.getElementById("adminCodesList");
    cList?.insertAdjacentHTML("afterbegin", `
      <div class="admin-row">
        <span><strong>${finalCode}</strong> (${role}) • 0/1 • ACTIVE</span>
        <button type="button" class="mini-btn" onclick="revokeCode('${finalCode}')">Revoke</button>
      </div>
    `);
    if (input) input.value = "";

    try {
      await fetch(GAS_WEBAPP_URL, {
        method: "POST",
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify({
          action: "manageCode",
          email: state.user.email,
          subAction: "CREATE",
          code: finalCode,
          role,
          maxUses: 1
        })
      });
    } finally {
      if (btn) {
        btn.disabled = false;
        btn.textContent = "Generate";
      }
    }
  });
}

function playNextTrack() {
  if (state.isRadioMode) {
    playRadioAtIndex(state.radioIndex + 1);
    return;
  }
  if (!state.songs.length) return;
  const next = state.shuffle
    ? Math.floor(Math.random() * state.songs.length)
    : (state.currentIndex + 1) % state.songs.length;
  playSongAtIndex(next);
}

function switchTab(tabId) {
  document.querySelectorAll(".nav-tab").forEach(b => b.classList.toggle("active", b.dataset.tab === tabId));
  document.querySelectorAll(".tab-view").forEach(v => v.classList.toggle("active", v.id === tabId));
}

function renderProfile() {
  if (!state.user) return;
  const nEl = document.getElementById("profName");
  const eEl = document.getElementById("profEmail");
  const rEl = document.getElementById("profRoleBadge");
  if (nEl) nEl.textContent = state.user.name;
  if (eEl) eEl.textContent = state.user.email;
  if (rEl) rEl.textContent = state.user.role;
  document.getElementById("adminSection")?.classList.toggle("hidden", state.user.role !== "ADMIN");
  updateOfflineCount();
  ensureVersionDisplay();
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

/* ==================== CENTERED 360° CYAN-PURPLE CIRCULAR VISUALIZER ==================== */
let visCanvas, visCtx, visAnimId, visPhase = 0;

function initCircularVisualizer() {
  const coverImg = document.getElementById("playerCoverImg");
  const coverFb = document.getElementById("playerCoverFallback");
  if (!coverImg || !coverFb || document.getElementById("visualizerRingCanvas")) return;

  const parent = coverImg.parentElement;
  if (!parent) return;
  parent.style.cssText = `
    position: relative;
    width: 260px;
    height: 260px;
    margin: 4px auto;
    background: transparent !important;
    border: none !important;
    box-shadow: none !important;
    overflow: visible !important;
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
    position: absolute;
    width: 270px;
    height: 270px;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    z-index: 1;
    pointer-events: none;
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

/* ==================== AD MUSIC PRO CARD IN EQ TAB (BRIDGES TO drive-pro.js) ==================== */
(function initAdMusicEqExtras() {
  const PRO_STORAGE_KEY = "ad_music_pro_audio_v1";

  if (!document.getElementById("adProSuiteStyles")) {
    const st = document.createElement("style");
    st.id = "adProSuiteStyles";
    st.textContent = `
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
    `;
    document.head.appendChild(st);
  }

  state.crossfadeSec = 3;

  function saveProAudioSettings() {
    try {
      localStorage.setItem(PRO_STORAGE_KEY, JSON.stringify({
        eqGains: state.eqGains || [0,0,0,0,0,0,0,0,0,0],
        crossfadeSec: Number(state.crossfadeSec || 0)
      }));
    } catch (_) {}
  }

  let sleepInterval = null;
  let sleepEndTime = 0;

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
        <button type="button" class="ad-mini-pill sleep-pill active" data-min="0">Off</button>
        <button type="button" class="ad-mini-pill sleep-pill" data-min="15">15m</button>
        <button type="button" class="ad-mini-pill sleep-pill" data-min="30">30m</button>
        <button type="button" class="ad-mini-pill sleep-pill" data-min="60">60m</button>
      </div>

      <div class="ad-pro-title" style="margin-top:16px;">
        <span>🎚️ Smooth Crossfade</span>
        <span id="adCfLabel" style="font-size:12px;color:#c084fc;">3 sec</span>
      </div>
      <div class="ad-pill-row">
        <button type="button" class="ad-mini-pill cf-pill" data-cf="0">Off</button>
        <button type="button" class="ad-mini-pill cf-pill active" data-cf="3">3s</button>
        <button type="button" class="ad-mini-pill cf-pill" data-cf="5">5s</button>
      </div>

      <button id="launchDriveModeBtn" type="button" style="width:100%;margin-top:16px;padding:12px;border-radius:12px;border:1px solid rgba(56,189,248,0.55);background:linear-gradient(135deg,rgba(147,51,234,0.35),rgba(6,182,212,0.35));color:#fff;font-size:14px;font-weight:700;cursor:pointer;">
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
        const cfLbl = document.getElementById("adCfLabel");
        if (cfLbl) cfLbl.textContent = state.crossfadeSec === 0 ? "Off" : `${state.crossfadeSec} sec`;
        saveProAudioSettings();
      };
    });

    const driveBtn = document.getElementById("launchDriveModeBtn");
    if (driveBtn) {
      driveBtn.onclick = () => {
        if (typeof window.buildDriveModeOverlay === "function") window.buildDriveModeOverlay();
        if (typeof window.syncDriveModeInfo === "function") window.syncDriveModeInfo();
        document.getElementById("adDriveModeOverlay")?.classList.add("open");
      };
    }
  }

  document.addEventListener("DOMContentLoaded", injectProCardInEq);
  if (document.readyState !== "loading") injectProCardInEq();
})();