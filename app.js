/**
 * AD Music v5.8.0 — Complete Frontend Controller (Matched to index.html)
 * Features: 36 Indian FM Stations with Green/Yellow/Red Status Lights & 6s Auto-Skip,
 * Exact index.html Tab/Control Mapping, Settings Bell Icon + Broadcast Red Dot,
 * Clean About & Privacy Policy Modal, Sliding Window Auto-Cache (Load Next 3 + Erase Played),
 * Downloaded-First Queue Priority, [LANG-CAT] Tag Parser, 7 Master Categories,
 * 10-Band EQ + Acoustic FX + 200% Boost, Direct Upload & Full Admin Console.
 */

const APP_VERSION = "5.8.0";
const GAS_WEBAPP_URL = "https://script.google.com/macros/s/AKfycbwSr-j8h-BR8mgzU2c-9K0yuLokz7qcTAV8uxsW3ih8XLOADPCamdIg6OxIt7sNsZqQ/exec";

const LANGUAGES = ["All", "Hindi", "Marathi", "Punjabi", "South", "Bengali", "English"];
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

const RADIO_STATIONS = [
  // Hindi Hits & Bollywood (12)
  { id: "rad_rc_hi", name: "Radio City Hindi", lang: "Hindi", cat: "Bollywood / Hits", url: "https://prclive1.listenon.in/Hindi" },
  { id: "rad_mirchi_hi", name: "Radio Mirchi 98.3", lang: "Hindi", cat: "Bollywood / Hits", url: "https://eu8.fastcast4u.com/proxy/clyedupq?mp=/1" },
  { id: "rad_big_fm", name: "Big FM 92.7", lang: "Hindi", cat: "Bollywood / Hits", url: "https://stream.zeno.fm/dbbfa268908uv" },
  { id: "rad_red_fm", name: "Red FM 93.5", lang: "Hindi", cat: "Bollywood / Hits", url: "https://stream.zeno.fm/9phrkb1e3v8uv" },
  { id: "rad_hungama_bolly", name: "Hungama Bollywood Hits", lang: "Hindi", cat: "Bollywood / Hits", url: "https://stream.zeno.fm/rm4i9gf472quv" },
  { id: "rad_fever_fm", name: "Fever FM 104", lang: "Hindi", cat: "Bollywood / Hits", url: "https://stream.zeno.fm/2y2678908uv" },
  { id: "rad_ishq_fm", name: "Ishq FM 104.8", lang: "Hindi", cat: "Bollywood / Hits", url: "https://stream.zeno.fm/4m78908uv" },
  { id: "rad_air_vb", name: "AIR Vividh Bharati", lang: "Hindi", cat: "Bollywood / Hits", url: "https://air.pc.cdn.bitgravity.com/air/live/pbaudio001/playlist.m3u8" },
  { id: "rad_air_rainbow", name: "AIR FM Rainbow", lang: "Hindi", cat: "Bollywood / Hits", url: "https://air.pc.cdn.bitgravity.com/air/live/pbaudio004/playlist.m3u8" },
  { id: "rad_rc_freedom", name: "Radio City Freedom", lang: "Hindi", cat: "Bollywood / Hits", url: "https://prclive1.listenon.in/Freedom" },
  { id: "rad_bolly_mix", name: "Bollywood Tadka FM", lang: "Hindi", cat: "Bollywood / Hits", url: "https://stream.zeno.fm/0r0xa792kwzuv" },
  { id: "rad_desi_beats", name: "Desi Bollywood Radio", lang: "Hindi", cat: "Bollywood / Hits", url: "https://stream.zeno.fm/f3wvbbqmdg8uv" },

  // 90s Retro & Classics (6)
  { id: "rad_rc_90", name: "Radio City 90s", lang: "Hindi", cat: "90s Retro", url: "https://prclive1.listenon.in/90s" },
  { id: "rad_air_gold", name: "AIR FM Gold", lang: "Hindi", cat: "90s Retro", url: "https://air.pc.cdn.bitgravity.com/air/live/pbaudio005/playlist.m3u8" },
  { id: "rad_hungama_90", name: "Hungama 90s Once Again", lang: "Hindi", cat: "90s Retro", url: "https://stream.zeno.fm/u7908uv" },
  { id: "rad_kishore", name: "Kishore Kumar Hits", lang: "Hindi", cat: "90s Retro", url: "https://stream.zeno.fm/08908uv" },
  { id: "rad_rafi", name: "Mohammed Rafi Classics", lang: "Hindi", cat: "90s Retro", url: "https://stream.zeno.fm/18908uv" },
  { id: "rad_sada_bahar", name: "Sada Bahar Old Hits", lang: "Hindi", cat: "90s Retro", url: "https://stream.zeno.fm/68908uv" },

  // Romantic & Ghazals (4)
  { id: "rad_rc_love", name: "Radio City Love Guru", lang: "Hindi", cat: "Romantic", url: "https://prclive1.listenon.in/Love" },
  { id: "rad_rc_ishq", name: "Radio City Ishq", lang: "Hindi", cat: "Romantic", url: "https://prclive1.listenon.in/Ishq" },
  { id: "rad_rc_ghazal", name: "Radio City Ghazal", lang: "Hindi", cat: "Romantic", url: "https://prclive1.listenon.in/Ghazal" },
  { id: "rad_hungama_love", name: "Hungama Romantic Hits", lang: "Hindi", cat: "Romantic", url: "https://stream.zeno.fm/58908uv" },

  // Party / DJ & Hip-Hop (3)
  { id: "rad_rc_dance", name: "Radio City Dance", lang: "Hindi", cat: "Party / DJ", url: "https://prclive1.listenon.in/Dance" },
  { id: "rad_rc_remix", name: "Radio City Remix", lang: "Hindi", cat: "Party / DJ", url: "https://prclive1.listenon.in/Remix" },
  { id: "rad_rc_hiphop", name: "Radio City Hip-Hop", lang: "Hindi", cat: "Hip-Hop / Pop", url: "https://prclive1.listenon.in/HipHop" },

  // 8D / Chill / Bhakti (3)
  { id: "rad_rc_bhakti", name: "Radio City Bhakti", lang: "Hindi", cat: "8D / Chill / Bhakti", url: "https://prclive1.listenon.in/Bhakti" },
  { id: "rad_rc_sufi", name: "Radio City Sufi", lang: "Hindi", cat: "8D / Chill / Bhakti", url: "https://prclive1.listenon.in/Sufi" },
  { id: "rad_bhajan_amrit", name: "Bhajan Amritvani FM", lang: "Hindi", cat: "8D / Chill / Bhakti", url: "https://stream.zeno.fm/78908uv" },

  // Marathi, Punjabi, South & Bengali (8)
  { id: "rad_marathi", name: "Radio City Marathi", lang: "Marathi", cat: "Bollywood / Hits", url: "https://prclive1.listenon.in/Marathi" },
  { id: "rad_air_pune", name: "AIR Pune Marathi", lang: "Marathi", cat: "Bollywood / Hits", url: "https://air.pc.cdn.bitgravity.com/air/live/pbaudio011/playlist.m3u8" },
  { id: "rad_punjabi", name: "Radio City Punjabi", lang: "Punjabi", cat: "Party / DJ", url: "https://prclive1.listenon.in/Punjabi" },
  { id: "rad_dhol_radio", name: "Dhol Radio Punjabi", lang: "Punjabi", cat: "Party / DJ", url: "https://stream.zeno.fm/88908uv" },
  { id: "rad_sooriyan", name: "Sooriyan FM Tamil", lang: "South", cat: "Bollywood / Hits", url: "https://radio.lotustechnologieslk.net:2020/stream/sooriyanfmgstream" },
  { id: "rad_rc_tamil", name: "Radio City Tamil", lang: "South", cat: "Bollywood / Hits", url: "https://prclive1.listenon.in/Tamil" },
  { id: "rad_telugu", name: "Radio City Telugu", lang: "South", cat: "Bollywood / Hits", url: "https://prclive1.listenon.in/Telugu" },
  { id: "rad_bangla", name: "Radio City Bangla", lang: "Bengali", cat: "Bollywood / Hits", url: "https://prclive1.listenon.in/Bangla" }
];

const EQ_FREQS = [31, 62, 125, 250, 500, 1000, 2000, 4000, 8000, 16000];
const EQ_PRESETS = {
  normal: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
  dance: [7, 6, 3, 0, -1, 1, 3, 5, 6, 6],
  folk: [3, 2, 1, 0, 2, 3, 2, 1, 0, -1],
  hiphop: [8, 7, 5, 2, -1, 0, 2, 4, 5, 5],
  pop: [-1, 1, 3, 4, 3, 0, -1, 1, 3, 4]
};

const ACOUSTIC_MODES = {
  pure: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
  solid: [5, 4, 2, 1, 0, 0, 1, 2, 2, 1],
  around: [3, 2, 0, -2, -1, 1, 3, 4, 5, 4],
  strong: [6, 5, 3, 1, 0, 1, 3, 4, 5, 4],
  steady: [2, 2, 1, 1, 0, 0, 1, 1, 2, 2],
  resonant: [4, 3, 2, 0, -2, 2, 4, 3, 2, 3],
  amiable: [1, 2, 2, 1, 1, 1, 1, 2, 1, 0],
  tall: [-1, 0, 1, 2, 3, 3, 4, 4, 5, 5],
  color: [3, 2, 0, 2, 3, 1, 2, 4, 3, 4],
  crisp: [-2, -1, 0, 1, 2, 3, 5, 6, 6, 5],
  bright: [-1, 0, 1, 1, 2, 3, 4, 5, 6, 6],
  express: [4, 3, 1, 2, 3, 2, 3, 4, 4, 3]
};

const DB_NAME = "admusic_offline_db";
const DB_STORE = "audio_blobs";
const MAX_OFFLINE_SONGS = 45;
let autoCacheRunToken = 0;
let radioConnectTimer = null;
let radioSkipTimer = null;

const state = {
  user: null,
  deviceId: "",
  allSongs: [],
  songs: [],
  favorites: new Set(),
  offlineIds: new Set(),
  manualOfflineIds: new Set(),
  blobCache: new Map(),
  broadcast: null,
  currentIndex: -1,
  lastSongIndex: 0,
  isPlaying: false,
  isRadioMode: false,
  currentRadio: null,
  radioStatus: "idle", // "connecting" | "online" | "offline"
  shuffle: false,
  repeat: false,
  selectedLang: localStorage.getItem("admusic_lang") || "All",
  selectedCategory: localStorage.getItem("admusic_cat") || "All",
  activeTab: "playerTab",
  librarySubTab: "all",
  activeAlbumFilter: "",
  searchQuery: "",
  serverReady: false,
  eqEnabled: true,
  fxEnabled: true,
  preloadEnabled: true,
  silenceSkipEnabled: true,
  silenceCounter: 0,
  audioCtx: null,
  sourceNode: null,
  analyserNode: null,
  gainNode: null,
  compNode: null,
  eqFilters: []
};

const audio = new Audio();
audio.crossOrigin = "anonymous";
audio.preload = "auto";

/* ==================== INITIALIZATION ==================== */
document.addEventListener("DOMContentLoaded", async () => {
  initDeviceId();
  loadSavedUserPrefs();
  applySavedThemeColor();
  await loadOfflineIdsFromDB();

  const verBadge = document.getElementById("appVersionBadge");
  if (verBadge) verBadge.textContent = `v${APP_VERSION}`;

  injectFilterBarInTracksTab();
  injectSettingsCards();
  bindUIEvents();
  registerServiceWorker();

  const savedUser = localStorage.getItem("admusic_user");
  if (savedUser) {
    try {
      state.user = JSON.parse(savedUser);
      hideAuthModal();
      updateUserUI();
      loadSongs();
      return;
    } catch (_) {
      localStorage.removeItem("admusic_user");
    }
  }
  showAuthModal();
});

function initDeviceId() {
  let devId = localStorage.getItem("admusic_device_id");
  if (!devId) {
    devId = "DEV-" + Math.random().toString(36).slice(2, 10).toUpperCase() + "-" + Date.now().toString(36).toUpperCase();
    localStorage.setItem("admusic_device_id", devId);
  }
  state.deviceId = devId;
}

function loadSavedUserPrefs() {
  try {
    state.favorites = new Set(JSON.parse(localStorage.getItem("admusic_favorites") || "[]"));
  } catch (_) {}
  try {
    state.manualOfflineIds = new Set(JSON.parse(localStorage.getItem("admusic_manual_offline") || "[]"));
  } catch (_) {}
  try {
    const savedBcast = localStorage.getItem("admusic_last_broadcast");
    if (savedBcast) state.broadcast = JSON.parse(savedBcast);
  } catch (_) {}
}

function saveManualOfflinePrefs() {
  try {
    localStorage.setItem("admusic_manual_offline", JSON.stringify([...state.manualOfflineIds]));
  } catch (_) {}
}

function applySavedThemeColor() {
  const color = localStorage.getItem("admusic_accent");
  if (color) document.documentElement.style.setProperty("--accent", color);
}

function registerServiceWorker() {
  if ("serviceWorker" in navigator) {
    navigator.serviceWorker.register("./sw.js").catch(() => {});
  }
}

/* ==================== SETTINGS CARDS: MESSAGES (BELL + RED DOT) & INFO MODAL ==================== */
function injectSettingsCards() {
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
    <div style="display:flex; align-items:center; justify-content:space-between; gap:10px; padding:8px 0; border-bottom:1px solid rgba(255,255,255,0.08);">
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

    <div style="display:flex; align-items:center; justify-content:space-between; gap:10px; padding-top:10px;">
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
  if (adminSec) {
    settingsTab.insertBefore(card, adminSec);
  } else {
    settingsTab.appendChild(card);
  }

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
          <div style="font-size:13.5px; color:#f1f5f9; line-height:1.6; white-space:pre-wrap;">${b.message}</div>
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
          <li>10-Band Equalizer with 200% preamp boost & acoustic sound modes</li>
          <li>Multi-language smart curation & live Indian FM radio integration</li>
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

/* ==================== TRACKS TAB: LANGUAGE & CATEGORY FILTER BAR ==================== */
function injectFilterBarInTracksTab() {
  const tracksTab = document.getElementById("tracksTab");
  const subTabs = tracksTab?.querySelector(".sub-tabs");
  if (!tracksTab || !subTabs || document.getElementById("vibeFilterStrip")) return;

  const strip = document.createElement("div");
  strip.id = "vibeFilterStrip";
  strip.style.cssText = `
    display:flex; align-items:center; justify-content:space-between; gap:8px;
    margin-bottom:10px; padding:6px 10px; border-radius:12px;
    background:rgba(255,255,255,0.04); border:1px solid rgba(255,255,255,0.08);
  `;
  strip.innerHTML = `
    <span id="activeFilterLabel" style="font-size:12px; color:#94a3b8; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">
      🌐 ${state.selectedLang} • ${state.selectedCategory}
    </span>
    <button id="openPrefModalBtn" type="button" class="btn-chip" style="padding:5px 10px; font-size:11px; flex-shrink:0;">
      Filter Vibe
    </button>
  `;
  tracksTab.insertBefore(strip, subTabs);
  document.getElementById("openPrefModalBtn").onclick = showPreferenceModal;
}

/* ==================== INDEXEDDB SLIDING-WINDOW OFFLINE STORAGE ==================== */
function openOfflineDB() {
  return new Promise((resolve, reject) => {
    const req = indexedDB.open(DB_NAME, 1);
    req.onupgradeneeded = () => {
      const db = req.result;
      if (!db.objectStoreNames.contains(DB_STORE)) {
        db.createObjectStore(DB_STORE);
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

async function saveBlobToOfflineDB(fileId, blob) {
  try {
    const db = await openOfflineDB();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(DB_STORE, "readwrite");
      const store = tx.objectStore(DB_STORE);

      const keysReq = store.getAllKeys();
      keysReq.onsuccess = () => {
        const keys = keysReq.result || [];
        if (keys.length >= MAX_OFFLINE_SONGS && !keys.includes(fileId)) {
          const evictKey = keys.find(k => !state.manualOfflineIds.has(k)) || keys[0];
          if (evictKey && evictKey !== fileId) {
            store.delete(evictKey);
            state.offlineIds.delete(evictKey);
            if (state.blobCache.has(evictKey)) {
              URL.revokeObjectURL(state.blobCache.get(evictKey));
              state.blobCache.delete(evictKey);
            }
          }
        }
        store.put(blob, fileId);
      };

      tx.oncomplete = () => {
        state.offlineIds.add(fileId);
        updateOfflineCountStat();
        resolve(true);
      };
      tx.onerror = () => reject(tx.error);
    });
  } catch (_) {}
}

async function deleteFromOfflineDB(fileId, force = false) {
  if (!fileId) return;
  if (!force && state.manualOfflineIds.has(fileId)) return;
  try {
    const db = await openOfflineDB();
    return new Promise(resolve => {
      const tx = db.transaction(DB_STORE, "readwrite");
      tx.objectStore(DB_STORE).delete(fileId);
      tx.oncomplete = () => {
        state.offlineIds.delete(fileId);
        if (state.blobCache.has(fileId)) {
          URL.revokeObjectURL(state.blobCache.get(fileId));
          state.blobCache.delete(fileId);
        }
        updateOfflineCountStat();
        resolve(true);
      };
      tx.onerror = () => resolve(false);
    });
  } catch (_) {}
}

async function clearAllOfflineDB() {
  try {
    const db = await openOfflineDB();
    const tx = db.transaction(DB_STORE, "readwrite");
    tx.objectStore(DB_STORE).clear();
    tx.oncomplete = () => {
      state.offlineIds.clear();
      state.manualOfflineIds.clear();
      saveManualOfflinePrefs();
      state.blobCache.forEach(url => URL.revokeObjectURL(url));
      state.blobCache.clear();
      updateOfflineCountStat();
      renderLibrary();
      showToast("Offline cache cleared");
    };
  } catch (_) {}
}

async function getBlobFromOfflineDB(fileId) {
  try {
    const db = await openOfflineDB();
    return new Promise(resolve => {
      const tx = db.transaction(DB_STORE, "readonly");
      const req = tx.objectStore(DB_STORE).get(fileId);
      req.onsuccess = () => resolve(req.result || null);
      req.onerror = () => resolve(null);
    });
  } catch (_) {
    return null;
  }
}

async function loadOfflineIdsFromDB() {
  try {
    const db = await openOfflineDB();
    return new Promise(resolve => {
      const tx = db.transaction(DB_STORE, "readonly");
      const req = tx.objectStore(DB_STORE).getAllKeys();
      req.onsuccess = () => {
        state.offlineIds = new Set(req.result || []);
        updateOfflineCountStat();
        resolve();
      };
      req.onerror = () => resolve();
    });
  } catch (_) {}
}

function updateOfflineCountStat() {
  const el = document.getElementById("offlineCountStat");
  if (el) el.textContent = String(state.offlineIds.size);
}

/* ==================== TAG PARSER & METADATA DETECTORS ==================== */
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

  const t = String(text || "").toLowerCase();
  if (t.includes("marathi") || t.includes("lavani") || t.includes("natya")) return "Marathi";
  if (t.includes("punjabi") || t.includes("bhangra")) return "Punjabi";
  if (
    t.includes("tollywood") || t.includes("kollywood") || t.includes("tamil") ||
    t.includes("telugu") || t.includes("malayalam") || t.includes("kannada") ||
    t.includes("sooriyan") || t.includes("suryan")
  ) return "South";
  if (t.includes("bangla") || t.includes("bengali") || t.includes("rabindra")) return "Bengali";
  if (t.includes("english") || t.includes("pop") || t.includes("international")) return "English";
  return "Hindi";
}

function detectCategory(text) {
  const parsed = parseFolderTag(text);
  if (parsed && parsed.cat) return parsed.cat;

  const t = String(text || "").toLowerCase();
  if (t.includes("90s") || t.includes("90 ") || t.includes("retro") || t.includes("old") || t.includes("classic") || t.includes("kishore") || t.includes("rafi") || t.includes("lata")) return "90s Retro";
  if (t.includes("romantic") || t.includes("love") || t.includes("ishq") || t.includes("sad")) return "Romantic";
  if (t.includes("party") || t.includes("dj") || t.includes("remix") || t.includes("dance") || t.includes("sangeet") || t.includes("club")) return "Party / DJ";
  if (t.includes("hip-hop") || t.includes("hiphop") || t.includes("rap") || t.includes("i-pop") || t.includes("ipop")) return "Hip-Hop / Pop";
  if (t.includes("8d") || t.includes("chill") || t.includes("lofi") || t.includes("bhakti") || t.includes("aarti") || t.includes("bhajan")) return "8D / Chill / Bhakti";
  return "Bollywood / Hits";
}

function cleanAlbumName(raw) {
  if (!raw) return "Singles";
  const parts = String(raw).split(/[\\/]/).map(p => p.trim()).filter(Boolean);
  const unique = [...new Set(parts)];
  let shortName = unique[unique.length - 1] || "Singles";
  shortName = shortName.replace(/\[[A-Za-z]{2}-[A-Za-z0-9]{2}\]\s*/g, "").trim() || "Singles";
  return shortName.length > 26 ? shortName.slice(0, 24) + "…" : shortName;
}

/* ==================== AUTHENTICATION ==================== */
function showAuthModal() {
  const m = document.getElementById("authScreen");
  if (m) m.classList.remove("hidden");
}

function hideAuthModal() {
  const m = document.getElementById("authScreen");
  if (m) m.classList.add("hidden");
}

async function handleSignIn() {
  const emailEl = document.getElementById("authEmail");
  const nameEl = document.getElementById("authName");
  const codeEl = document.getElementById("authCode");
  const errEl = document.getElementById("authError");
  const btn = document.getElementById("authSubmitBtn");

  const email = (emailEl?.value || "").trim().toLowerCase();
  const name = (nameEl?.value || "").trim();
  const accessCode = (codeEl?.value || "").trim().toUpperCase();

  if (!email) {
    if (errEl) errEl.textContent = "Email address zaroori hai.";
    return;
  }

  if (errEl) errEl.textContent = "";
  if (btn) {
    btn.disabled = true;
    btn.textContent = "Verifying...";
  }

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
      if (errEl) errEl.textContent = data.error || "Sign in failed.";
    } else {
      state.user = data.user;
      localStorage.setItem("admusic_user", JSON.stringify(data.user));
      hideAuthModal();
      updateUserUI();
      loadSongs();
    }
  } catch (_) {
    if (errEl) errEl.textContent = "Network error: Connection check karein.";
  } finally {
    if (btn) {
      btn.disabled = false;
      btn.textContent = "Continue";
    }
  }
}

async function handleSignOut() {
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
  clearRadioTimers();
  audio.pause();
  state.isPlaying = false;
  state.user = null;
  localStorage.removeItem("admusic_user");
  showAuthModal();
}

function updateUserUI() {
  if (!state.user) return;
  const nameEl = document.getElementById("profName");
  const emailEl = document.getElementById("profEmail");
  const badgeEl = document.getElementById("profRoleBadge");
  const adminSec = document.getElementById("adminSection");

  if (nameEl) nameEl.textContent = state.user.name || "User";
  if (emailEl) emailEl.textContent = state.user.email || "";
  if (badgeEl) badgeEl.textContent = state.user.role || "USER";

  if (adminSec) {
    if (state.user.role === "ADMIN") {
      adminSec.classList.remove("hidden");
      injectAdminBroadcastBox();
    } else {
      adminSec.classList.add("hidden");
    }
  }
}

/* ==================== JSONP HELPER & TOAST ==================== */
function showToast(msg) {
  const t = document.getElementById("toast");
  if (!t) return;
  t.textContent = msg;
  t.classList.remove("hidden");
  clearTimeout(t._timer);
  t._timer = setTimeout(() => t.classList.add("hidden"), 2600);
}

function callJsonp(params) {
  return new Promise((resolve, reject) => {
    const cbName = "admusic_cb_" + Date.now() + "_" + Math.floor(Math.random() * 10000);
    const url = new URL(GAS_WEBAPP_URL);
    Object.keys(params).forEach(k => {
      if (params[k] !== undefined && params[k] !== null) {
        url.searchParams.set(k, params[k]);
      }
    });
    url.searchParams.set("callback", cbName);

    const script = document.createElement("script");
    const timer = setTimeout(() => {
      cleanup();
      reject(new Error("Request timeout"));
    }, 25000);

    function cleanup() {
      clearTimeout(timer);
      delete window[cbName];
      if (script.parentNode) script.parentNode.removeChild(script);
    }

    window[cbName] = data => {
      cleanup();
      resolve(data);
    };

    script.onerror = () => {
      cleanup();
      reject(new Error("JSONP script load error"));
    };

    script.src = url.toString();
    document.body.appendChild(script);
  });
}

/* ==================== LIBRARY LOADING & CACHING ==================== */
function saveSongsCacheSafely(songs) {
  try {
    Object.keys(localStorage).forEach(k => {
      if (k.startsWith("admusic_cached_songs_") && k !== "admusic_cached_songs_v58") {
        localStorage.removeItem(k);
      }
    });
    const compact = songs.map(s => ({
      id: s.id,
      title: s.title,
      artist: s.artist,
      album: s.album,
      category: s.category,
      language: s.language,
      sourceType: s.sourceType,
      fileId: s.fileId,
      audioUrl: s.sourceType === "DRIVE" ? "" : s.audioUrl,
      coverUrl: s.coverUrl
    }));
    localStorage.setItem("admusic_cached_songs_v58", JSON.stringify(compact));
  } catch (_) {}
}

async function loadSongs() {
  if (!state.user) return;

  try {
    const cached = localStorage.getItem("admusic_cached_songs_v58");
    if (cached) {
      const parsed = JSON.parse(cached);
      if (Array.isArray(parsed) && parsed.length > 0) {
        state.allSongs = parsed;
        applyLanguageAndCategoryFilter(false);
      }
    }
  } catch (_) {}

  try {
    const res = await callJsonp({
      action: "getLibrary",
      email: state.user.email,
      deviceId: state.deviceId
    });

    if (!res.ok) {
      if (res.error === "DEVICE_MISMATCH") {
        alert("Yeh account kisi aur device par login ho gaya hai.");
        handleSignOut();
      }
      return;
    }

    if (res.broadcast) {
      state.broadcast = res.broadcast;
      localStorage.setItem("admusic_last_broadcast", JSON.stringify(res.broadcast));
      updateBroadcastRedDot();
    }

    state.allSongs = (res.songs || []).map(s => {
      const meta = `${s.album || ""} ${s.category || ""} ${s.title || ""}`;
      return {
        ...s,
        language: detectLanguage(meta),
        category: detectCategory(meta)
      };
    });

    saveSongsCacheSafely(state.allSongs);
    state.serverReady = true;

    const isFirstTime = !localStorage.getItem("admusic_pref_done");
    applyLanguageAndCategoryFilter(isFirstTime);

    if (!isFirstTime) {
      await restoreLastPlayedTrack();
      if (state.currentIndex === -1 && state.songs.length > 0) {
        loadFirstTrackPreview();
      }
    }
    if (state.user.role === "ADMIN") {
      loadAdminData();
    }
  } catch (_) {
    if (state.allSongs.length > 0) {
      state.serverReady = true;
      const isFirstTime = !localStorage.getItem("admusic_pref_done");
      applyLanguageAndCategoryFilter(isFirstTime);
      if (!isFirstTime) {
        await restoreLastPlayedTrack();
        if (state.currentIndex === -1 && state.songs.length > 0) {
          loadFirstTrackPreview();
        }
      }
    }
  }
}

/* ==================== FILTERING, DOWNLOADED-FIRST PRIORITY & STARTUP MODAL ==================== */
function applyLanguageAndCategoryFilter(shouldPrompt = false) {
  const lang = state.selectedLang;
  const cat = state.selectedCategory;

  let filtered = state.allSongs.filter(s => {
    const meta = `${s.title} ${s.artist} ${s.album} ${s.category || ""}`;
    const sLang = s.language || detectLanguage(meta);
    const sCat = s.category || detectCategory(meta);
    const albName = cleanAlbumName(s.album);

    const langOk = lang === "All" || sLang.toLowerCase() === lang.toLowerCase();
    const catOk =
      cat === "All" ||
      sCat.toLowerCase() === cat.toLowerCase() ||
      albName.toLowerCase() === cat.toLowerCase() ||
      meta.toLowerCase().includes(cat.toLowerCase());

    return langOk && catOk;
  });

  if (filtered.length === 0 && state.allSongs.length > 0) {
    filtered = [...state.allSongs];
  }

  // Downloaded gaano ko queue me sabse upar rakhein
  const downloadedFirst = [];
  const onlineRest = [];
  filtered.forEach(s => {
    if (s.fileId && state.offlineIds.has(s.fileId)) {
      downloadedFirst.push(s);
    } else {
      onlineRest.push(s);
    }
  });
  state.songs = [...downloadedFirst, ...onlineRest];

  if (!state.isPlaying) {
    state.currentIndex = -1;
    state.lastSongIndex = 0;
  }

  const lbl = document.getElementById("activeFilterLabel");
  if (lbl) lbl.textContent = `🌐 ${state.selectedLang} • ${state.selectedCategory} (${state.songs.length})`;

  renderLibrary();
  renderRadioList();

  if (state.serverReady && state.preloadEnabled) {
    autoCacheCategoryAlbums(3);
  }
  if (shouldPrompt) showPreferenceModal();
}

function showPreferenceModal() {
  const existing = document.getElementById("prefModal");
  if (existing) existing.remove();

  const modal = document.createElement("div");
  modal.id = "prefModal";
  modal.style.cssText = `
    position:fixed; inset:0; background:rgba(4,9,20,0.88); backdrop-filter:blur(10px);
    z-index:9999; display:flex; align-items:center; justify-content:center; padding:16px;
  `;

  const langChips = LANGUAGES.map(l => {
    const sel = state.selectedLang === l;
    return `<button type="button" class="pref-lang-btn" data-val="${l}" style="
      padding:8px 14px; border-radius:20px; border:1px solid ${sel ? "#14b8a6" : "rgba(255,255,255,0.15)"};
      background:${sel ? "rgba(20,184,166,0.22)" : "rgba(255,255,255,0.05)"};
      color:${sel ? "#14b8a6" : "#e2e8f0"}; font-size:13px; cursor:pointer;
    ">${l}</button>`;
  }).join("");

  const catChips = CATEGORIES.map(c => {
    const sel = state.selectedCategory === c;
    return `<button type="button" class="pref-cat-btn" data-val="${c}" style="
      padding:8px 14px; border-radius:20px; border:1px solid ${sel ? "#a855f7" : "rgba(255,255,255,0.15)"};
      background:${sel ? "rgba(168,85,247,0.22)" : "rgba(255,255,255,0.05)"};
      color:${sel ? "#e9d5ff" : "#e2e8f0"}; font-size:13px; cursor:pointer;
    ">${c}</button>`;
  }).join("");

  modal.innerHTML = `
    <div style="background:#0c1526; border:1px solid rgba(20,184,166,0.3); border-radius:18px; max-width:420px; width:100%; padding:20px; color:#f8fafc;">
      <h3 style="margin:0 0 6px; font-size:18px; color:#14b8a6;">Choose Your Vibe</h3>
      <p style="margin:0 0 14px; font-size:12px; color:#94a3b8;">Apni pasand ki language aur category chunein — zero-buffer playback ke liye har album ke 3 gaane ready honge</p>
      
      <div style="font-size:12px; font-weight:600; color:#cbd5e1; margin-bottom:8px;">LANGUAGE</div>
      <div style="display:flex; flex-wrap:wrap; gap:8px; margin-bottom:16px;">${langChips}</div>

      <div style="font-size:12px; font-weight:600; color:#cbd5e1; margin-bottom:8px;">CATEGORY</div>
      <div style="display:flex; flex-wrap:wrap; gap:8px; margin-bottom:20px;">${catChips}</div>

      <div style="display:flex; gap:10px;">
        <button id="resetPrefBtn" type="button" style="flex:1; padding:11px; border-radius:12px; border:1px solid rgba(255,255,255,0.15); background:transparent; color:#94a3b8; cursor:pointer;">All Songs</button>
        <button id="applyPrefBtn" type="button" style="flex:2; padding:11px; border-radius:12px; border:none; background:linear-gradient(135deg,#14b8a6,#0ea5e9); color:#04101e; font-weight:700; cursor:pointer;">Load Selected</button>
      </div>
    </div>
  `;

  document.body.appendChild(modal);

  modal.querySelectorAll(".pref-lang-btn").forEach(btn => {
    btn.onclick = () => {
      state.selectedLang = btn.dataset.val;
      showPreferenceModal();
    };
  });

  modal.querySelectorAll(".pref-cat-btn").forEach(btn => {
    btn.onclick = () => {
      state.selectedCategory = btn.dataset.val;
      showPreferenceModal();
    };
  });

  document.getElementById("resetPrefBtn").onclick = () => {
    state.selectedLang = "All";
    state.selectedCategory = "All";
    localStorage.setItem("admusic_lang", "All");
    localStorage.setItem("admusic_cat", "All");
    localStorage.setItem("admusic_pref_done", "1");
    modal.remove();
    applyLanguageAndCategoryFilter(false);
    loadFirstTrackPreview();
  };

  document.getElementById("applyPrefBtn").onclick = () => {
    localStorage.setItem("admusic_lang", state.selectedLang);
    localStorage.setItem("admusic_cat", state.selectedCategory);
    localStorage.setItem("admusic_pref_done", "1");
    modal.remove();
    applyLanguageAndCategoryFilter(false);

    restoreLastPlayedTrack().then(() => {
      if (state.currentIndex === -1 && state.songs.length > 0) {
        loadFirstTrackPreview();
      }
    });
  };
}

function loadFirstTrackPreview() {
  if (!state.songs.length) return;
  const firstSong = state.songs[0];
  state.currentIndex = 0;
  state.lastSongIndex = 0;
  const titleEl = document.getElementById("playerTitle");
  const artistEl = document.getElementById("playerArtist");
  if (titleEl) titleEl.textContent = firstSong.title;
  if (artistEl) artistEl.textContent = `${firstSong.artist} • ${cleanAlbumName(firstSong.album)}`;
  updateCoverDisplay(firstSong);
  updateUtilityStates(firstSong);
  renderLibrary();
}

async function restoreLastPlayedTrack() {
  const lastId = localStorage.getItem("admusic_last_song_id");
  if (!lastId || !state.songs.length) return;
  const idx = state.songs.findIndex(s => s.id === lastId);
  if (idx !== -1) {
    state.currentIndex = idx;
    state.lastSongIndex = idx;
    const s = state.songs[idx];
    const titleEl = document.getElementById("playerTitle");
    const artistEl = document.getElementById("playerArtist");
    if (titleEl) titleEl.textContent = s.title;
    if (artistEl) artistEl.textContent = `${s.artist} • ${cleanAlbumName(s.album)}`;
    updateCoverDisplay(s);
    updateUtilityStates(s);
    renderLibrary();
  }
}

/* ==================== AUDIO STREAMING, SLIDING-WINDOW AUTO-CACHE & PLAYBACK ==================== */
async function fetchDriveAudioBlobUrl(song) {
  if (!song || !song.fileId) return song?.audioUrl || "";
  if (state.blobCache.has(song.fileId)) {
    return state.blobCache.get(song.fileId);
  }

  const savedBlob = await getBlobFromOfflineDB(song.fileId);
  if (savedBlob) {
    state.offlineIds.add(song.fileId);
    const localUrl = URL.createObjectURL(savedBlob);
    state.blobCache.set(song.fileId, localUrl);
    return localUrl;
  }

  const res = await callJsonp({
    action: "streamAudio",
    email: state.user.email,
    deviceId: state.deviceId,
    fileId: song.fileId
  });

  if (!res.ok || !res.base64) {
    throw new Error(res.error || "Audio stream failed");
  }

  const bin = atob(res.base64);
  const len = bin.length;
  const bytes = new Uint8Array(len);
  for (let i = 0; i < len; i++) bytes[i] = bin.charCodeAt(i);

  const blob = new Blob([bytes], { type: res.mimeType || "audio/webm" });
  await saveBlobToOfflineDB(song.fileId, blob);

  const blobUrl = URL.createObjectURL(blob);
  state.blobCache.set(song.fileId, blobUrl);
  return blobUrl;
}

async function autoCacheCategoryAlbums(tracksPerAlbum = 3) {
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
    if (!song.fileId || state.offlineIds.has(song.fileId)) continue;
    try {
      await fetchDriveAudioBlobUrl(song);
      renderLibrary();
    } catch (_) {}
  }
}

function preloadUpcomingTracks(currentIdx) {
  if (!state.preloadEnabled) return;
  [currentIdx + 1, currentIdx + 2, currentIdx + 3].forEach(nextIdx => {
    if (nextIdx >= 0 && nextIdx < state.songs.length) {
      const nextSong = state.songs[nextIdx];
      if (nextSong && nextSong.fileId && !state.offlineIds.has(nextSong.fileId)) {
        fetchDriveAudioBlobUrl(nextSong)
          .then(() => renderLibrary())
          .catch(() => {});
      }
    }
  });
}

async function playSongAtIndex(idx) {
  if (idx < 0 || idx >= state.songs.length) return;
  clearRadioTimers();
  audio.onplaying = null;
  audio.onerror = null;

  // Pichhla suna hua auto-preloaded gaana erase karein (manual downloads safe rahenge)
  if (state.currentIndex >= 0 && state.currentIndex !== idx) {
    const prevSong = state.songs[state.currentIndex];
    if (prevSong && prevSong.fileId) {
      deleteFromOfflineDB(prevSong.fileId, false);
    }
  }

  const song = state.songs[idx];
  state.isRadioMode = false;
  state.currentRadio = null;
  state.radioStatus = "idle";
  state.currentIndex = idx;
  state.lastSongIndex = idx;
  state.silenceCounter = 0;
  syncModeToggleUI(false);
  localStorage.setItem("admusic_last_song_id", song.id);

  const titleEl = document.getElementById("playerTitle");
  const artistEl = document.getElementById("playerArtist");
  if (titleEl) titleEl.textContent = song.title;
  if (artistEl) artistEl.textContent = `${song.artist} • ${cleanAlbumName(song.album)}`;

  updateCoverDisplay(song);
  updateUtilityStates(song);
  renderLibrary();
  renderRadioList();
  setPlayButtonState(true);

  try {
    initWebAudioPipeline();
    if (state.audioCtx && state.audioCtx.state === "suspended") {
      await state.audioCtx.resume();
    }

    let playableUrl = song.audioUrl;
    if (song.sourceType === "DRIVE" && song.fileId) {
      playableUrl = await fetchDriveAudioBlobUrl(song);
    }

    audio.src = playableUrl;
    const tempoEl = document.getElementById("tempoSlider");
    audio.playbackRate = tempoEl ? Number(tempoEl.value) : 1.0;

    await audio.play();
    state.isPlaying = true;
    setPlayButtonState(true);
    preloadUpcomingTracks(idx);
  } catch (_) {
    state.isPlaying = false;
    setPlayButtonState(false);
    if (artistEl) artistEl.textContent = "Playback error — dubara tap karein";
  }
}

async function togglePlayPause() {
  initWebAudioPipeline();
  if (state.audioCtx && state.audioCtx.state === "suspended") {
    await state.audioCtx.resume();
  }

  if (state.isPlaying) {
    clearRadioTimers();
    audio.pause();
    state.isPlaying = false;
    setPlayButtonState(false);
    return;
  }

  if (!audio.src || audio.src === window.location.href) {
    if (state.isRadioMode && RADIO_STATIONS.length > 0) {
      await playRadioStation(state.currentRadio || RADIO_STATIONS[0]);
      return;
    }
    const targetIdx = state.currentIndex >= 0 ? state.currentIndex : 0;
    if (state.songs.length > 0) {
      await playSongAtIndex(targetIdx);
    }
    return;
  }

  try {
    if (state.isRadioMode && state.currentRadio) {
      await playRadioStation(state.currentRadio);
      return;
    }
    await audio.play();
    state.isPlaying = true;
    setPlayButtonState(true);
  } catch (_) {
    if (state.songs.length > 0) {
      await playSongAtIndex(state.currentIndex >= 0 ? state.currentIndex : 0);
    }
  }
}

function playNextTrack() {
  if (state.isRadioMode) {
    const idx = RADIO_STATIONS.findIndex(x => x.id === state.currentRadio?.id);
    const next = RADIO_STATIONS[(idx + 1) % RADIO_STATIONS.length];
    if (next) playRadioStation(next);
    return;
  }
  if (!state.songs.length) return;
  let nextIdx = state.currentIndex + 1;
  if (state.shuffle) {
    nextIdx = Math.floor(Math.random() * state.songs.length);
  } else if (nextIdx >= state.songs.length) {
    nextIdx = 0;
  }
  playSongAtIndex(nextIdx);
}

function playPrevTrack() {
  if (state.isRadioMode) {
    const idx = RADIO_STATIONS.findIndex(x => x.id === state.currentRadio?.id);
    const prev = RADIO_STATIONS[(idx - 1 + RADIO_STATIONS.length) % RADIO_STATIONS.length];
    if (prev) playRadioStation(prev);
    return;
  }
  if (!state.songs.length) return;
  if (audio.currentTime > 4) {
    audio.currentTime = 0;
    return;
  }
  let prevIdx = state.currentIndex - 1;
  if (prevIdx < 0) prevIdx = state.songs.length - 1;
  playSongAtIndex(prevIdx);
}

audio.addEventListener("ended", () => {
  if (state.isRadioMode) return;
  if (state.repeat) {
    audio.currentTime = 0;
    audio.play().catch(() => {});
  } else {
    playNextTrack();
  }
});

audio.addEventListener("timeupdate", () => {
  const seek = document.getElementById("seekSlider");
  const curEl = document.getElementById("currentTime");
  const durEl = document.getElementById("totalTime");

  if (!state.isRadioMode && audio.duration && !isNaN(audio.duration)) {
    const pct = (audio.currentTime / audio.duration) * 100;
    if (seek) seek.value = pct;
    if (curEl) curEl.textContent = formatTime(audio.currentTime);
    if (durEl) durEl.textContent = formatTime(audio.duration);

    // Smart Auto-Skip End Silence (last 10s me 2s silence hone par next)
    if (state.silenceSkipEnabled && state.analyserNode && audio.duration - audio.currentTime <= 10) {
      const arr = new Uint8Array(state.analyserNode.frequencyBinCount);
      state.analyserNode.getByteFrequencyData(arr);
      const avg = arr.reduce((a, b) => a + b, 0) / arr.length;
      if (avg < 2) {
        state.silenceCounter += 0.25;
        if (state.silenceCounter >= 2.0) {
          state.silenceCounter = 0;
          playNextTrack();
        }
      } else {
        state.silenceCounter = 0;
      }
    }
  }
});

function formatTime(sec) {
  if (!sec || isNaN(sec)) return "0:00";
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${m}:${s < 10 ? "0" : ""}${s}`;
}

/* ==================== LIVE FM RADIO (GREEN / YELLOW / RED LIGHT + 6s AUTO-SKIP) ==================== */
function clearRadioTimers() {
  if (radioConnectTimer) { clearTimeout(radioConnectTimer); radioConnectTimer = null; }
  if (radioSkipTimer) { clearTimeout(radioSkipTimer); radioSkipTimer = null; }
}

function syncModeToggleUI(isRadio) {
  const toggle = document.getElementById("modeReactorToggle");
  const lblM = document.getElementById("modeLblMusic");
  const lblR = document.getElementById("modeLblRadio");
  if (toggle) toggle.checked = isRadio;
  if (lblM) lblM.classList.toggle("active", !isRadio);
  if (lblR) lblR.classList.toggle("active", isRadio);
}

function setRadioLightStatus(status) {
  state.radioStatus = status;
  const artistEl = document.getElementById("playerArtist");

  const labels = {
    connecting: "🟡 Connecting...",
    online: "🟢 LIVE • Online",
    offline: "🔴 Offline • Skipping in 6s..."
  };

  if (artistEl && state.isRadioMode) {
    artistEl.textContent = `${labels[status] || labels.connecting} • ${state.currentRadio?.lang || "FM"}`;
  }
  renderRadioList();
}

async function playRadioStation(station) {
  clearRadioTimers();
  state.isRadioMode = true;
  state.currentRadio = station;
  syncModeToggleUI(true);

  const titleEl = document.getElementById("playerTitle");
  if (titleEl) titleEl.textContent = station.name;

  updateCoverDisplay({ coverUrl: "" });
  setPlayButtonState(true);
  setRadioLightStatus("connecting");

  const handleOfflineAndAutoSkip = () => {
    if (!state.isRadioMode || state.currentRadio?.id !== station.id) return;
    clearRadioTimers();
    state.isPlaying = false;
    setPlayButtonState(false);
    setRadioLightStatus("offline");

    // 6 second baad apne aap agle station par skip karein
    radioSkipTimer = setTimeout(() => {
      if (state.isRadioMode && state.currentRadio?.id === station.id) {
        playNextTrack();
      }
    }, 6000);
  };

  // Agar 6 second tak stream online nahi hui to offline maan kar auto-skip trigger karein
  radioConnectTimer = setTimeout(() => {
    if (state.radioStatus === "connecting") {
      handleOfflineAndAutoSkip();
    }
  }, 6000);

  audio.onplaying = () => {
    if (!state.isRadioMode || state.currentRadio?.id !== station.id) return;
    clearRadioTimers();
    state.isPlaying = true;
    setPlayButtonState(true);
    setRadioLightStatus("online");
  };

  audio.onerror = () => {
    if (state.isRadioMode && state.currentRadio?.id === station.id) {
      handleOfflineAndAutoSkip();
    }
  };

  try {
    audio.src = station.url;
    await audio.play();
  } catch (_) {
    handleOfflineAndAutoSkip();
  }
}

/* ==================== COVER ART & WEB AUDIO EQ/COMPRESSOR PIPELINE ==================== */
function updateCoverDisplay(song) {
  const coverImg = document.getElementById("playerCoverImg");
  const fallback = document.getElementById("playerCoverFallback");
  if (!coverImg) return;

  if (song && song.coverUrl) {
    coverImg.src = song.coverUrl;
    coverImg.style.display = "block";
    if (fallback) fallback.style.display = "none";
    coverImg.onerror = () => {
      coverImg.style.display = "none";
      if (fallback) fallback.style.display = "flex";
    };
  } else {
    coverImg.style.display = "none";
    if (fallback) fallback.style.display = "flex";
  }
}

function setPlayButtonState(playing) {
  const btn = document.getElementById("playPauseBtn");
  if (btn) btn.classList.toggle("playing", playing);
}

function initWebAudioPipeline() {
  if (state.audioCtx) return;
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    state.audioCtx = new AudioCtx();
    state.sourceNode = state.audioCtx.createMediaElementSource(audio);
    state.analyserNode = state.audioCtx.createAnalyser();
    state.analyserNode.fftSize = 128;

    state.compNode = state.audioCtx.createDynamicsCompressor();
    state.compNode.threshold.value = -24;
    state.compNode.ratio.value = 4;

    state.gainNode = state.audioCtx.createGain();
    state.gainNode.gain.value = 1.0;

    state.eqFilters = EQ_FREQS.map((freq, idx) => {
      const filter = state.audioCtx.createBiquadFilter();
      filter.type = idx === 0 ? "lowshelf" : idx === EQ_FREQS.length - 1 ? "highshelf" : "peaking";
      filter.frequency.value = freq;
      filter.Q.value = 1.4;
      filter.gain.value = 0;
      return filter;
    });

    let chain = state.sourceNode;
    state.eqFilters.forEach(f => {
      chain.connect(f);
      chain = f;
    });
    chain.connect(state.compNode);
    state.compNode.connect(state.gainNode);
    state.gainNode.connect(state.analyserNode);
    state.analyserNode.connect(state.audioCtx.destination);
  } catch (_) {}
}

/* ==================== LIBRARY, ALBUMS & RADIO RENDERING ==================== */
function renderLibrary() {
  const listEl = document.getElementById("tracksListContainer");
  if (!listEl) return;

  const backBar = document.getElementById("albumBackBar");
  const backTitle = document.getElementById("activeAlbumTitle");
  if (backBar) {
    if (state.activeAlbumFilter) {
      backBar.classList.remove("hidden");
      if (backTitle) backTitle.textContent = state.activeAlbumFilter;
    } else {
      backBar.classList.add("hidden");
    }
  }

  const q = state.searchQuery.toLowerCase();
  let filtered = state.songs.filter(s => {
    if (state.librarySubTab === "favorites" && !state.favorites.has(s.id)) return false;
    if (state.librarySubTab === "offline" && !state.offlineIds.has(s.fileId)) return false;
    if (state.activeAlbumFilter && cleanAlbumName(s.album) !== state.activeAlbumFilter) return false;
    if (q) {
      return (
        String(s.title || "").toLowerCase().includes(q) ||
        String(s.artist || "").toLowerCase().includes(q) ||
        cleanAlbumName(s.album).toLowerCase().includes(q)
      );
    }
    return true;
  });

  if (state.librarySubTab === "albums" && !state.activeAlbumFilter) {
    renderAlbumsGrid(listEl, filtered);
    return;
  }

  if (!filtered.length) {
    listEl.innerHTML = `<div style="text-align:center; padding:32px; color:#94a3b8;">Koi track nahi mila.</div>`;
    return;
  }

  listEl.innerHTML = filtered.map(song => {
    const realIdx = state.songs.findIndex(x => x.id === song.id);
    const active = realIdx === state.currentIndex && !state.isRadioMode;
    const isFav = state.favorites.has(song.id);
    const isCached = song.fileId && state.offlineIds.has(song.fileId);
    const isManual = song.fileId && state.manualOfflineIds.has(song.fileId);

    return `
      <div class="track-item ${active ? "active" : ""}" data-idx="${realIdx}" style="
        display:flex; align-items:center; justify-content:space-between; padding:10px 12px;
        border-radius:12px; margin-bottom:8px; cursor:pointer;
        background:${active ? "rgba(20,184,166,0.16)" : "rgba(255,255,255,0.04)"};
        border:1px solid ${active ? "rgba(20,184,166,0.45)" : "transparent"};
      ">
        <div style="display:flex; align-items:center; gap:12px; overflow:hidden; flex:1;">
          <img src="${song.coverUrl || "logo.png"}" onerror="this.src='logo.png'" style="width:44px; height:44px; border-radius:8px; object-fit:cover; flex-shrink:0;">
          <div style="overflow:hidden;">
            <div style="font-size:14px; font-weight:600; color:${active ? "#14b8a6" : "#f1f5f9"}; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">
              ${song.title}
            </div>
            <div style="font-size:11px; color:#94a3b8; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">
              ${cleanAlbumName(song.album)} • ${song.language} ${isCached ? "• Ready" : ""}
            </div>
          </div>
        </div>
        <div style="display:flex; align-items:center; gap:8px; flex-shrink:0;">
          <button class="fav-btn" data-id="${song.id}" style="background:none; border:none; font-size:16px; cursor:pointer; color:${isFav ? "#f43f5e" : "#64748b"};">♥</button>
          <button class="dl-btn" data-idx="${realIdx}" title="${isManual ? "Saved Offline (Tap to Remove)" : "Save Offline"}" style="background:none; border:none; font-size:14px; cursor:pointer; color:${isManual ? "#14b8a6" : isCached ? "#38bdf8" : "#64748b"};">⬇</button>
        </div>
      </div>
    `;
  }).join("");

  listEl.querySelectorAll(".track-item").forEach(row => {
    row.onclick = e => {
      if (e.target.closest(".fav-btn") || e.target.closest(".dl-btn")) return;
      playSongAtIndex(Number(row.dataset.idx));
    };
  });

  listEl.querySelectorAll(".fav-btn").forEach(btn => {
    btn.onclick = e => {
      e.stopPropagation();
      toggleFavorite(btn.dataset.id);
    };
  });

  listEl.querySelectorAll(".dl-btn").forEach(btn => {
    btn.onclick = async e => {
      e.stopPropagation();
      const s = state.songs[Number(btn.dataset.idx)];
      if (!s || !s.fileId) return;

      if (state.manualOfflineIds.has(s.fileId)) {
        state.manualOfflineIds.delete(s.fileId);
        saveManualOfflinePrefs();
        await deleteFromOfflineDB(s.fileId, true);
        renderLibrary();
        return;
      }

      btn.textContent = "⏳";
      state.manualOfflineIds.add(s.fileId);
      saveManualOfflinePrefs();
      await fetchDriveAudioBlobUrl(s).catch(() => {});
      renderLibrary();
      showToast("Saved for offline playback");
    };
  });
}

function renderAlbumsGrid(container, songsList) {
  const groups = {};
  songsList.forEach(s => {
    const alb = cleanAlbumName(s.album);
    if (!groups[alb]) groups[alb] = [];
    groups[alb].push(s);
  });

  const names = Object.keys(groups);
  if (!names.length) {
    container.innerHTML = `<div style="text-align:center; padding:32px; color:#94a3b8;">Koi album nahi mila.</div>`;
    return;
  }

  container.innerHTML = `<div style="display:grid; grid-template-columns:repeat(auto-fill,minmax(145px,1fr)); gap:12px;">` +
    names.map(alb => {
      const items = groups[alb];
      const cover = items.find(x => x.coverUrl)?.coverUrl || "logo.png";
      const offlineCount = items.filter(x => x.fileId && state.offlineIds.has(x.fileId)).length;
      return `
        <div class="album-card" data-album="${alb}" style="
          background:rgba(255,255,255,0.05); border:1px solid rgba(255,255,255,0.08);
          border-radius:14px; padding:10px; cursor:pointer; text-align:center;
        ">
          <img src="${cover}" onerror="this.src='logo.png'" style="width:100%; aspect-ratio:1; border-radius:10px; object-fit:cover; margin-bottom:8px;">
          <div style="font-size:13px; font-weight:600; color:#f8fafc; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">${alb}</div>
          <div style="font-size:11px; color:#94a3b8;">${items.length} Tracks • ⬇${offlineCount}</div>
        </div>
      `;
    }).join("") + `</div>`;

  container.querySelectorAll(".album-card").forEach(card => {
    card.onclick = () => {
      state.activeAlbumFilter = card.dataset.album;
      renderLibrary();
    };
  });
}

function renderRadioList() {
  const radioEl = document.getElementById("radioListContainer");
  const badgeEl = document.getElementById("radioCountBadge");
  const q = (document.getElementById("radioSearchInput")?.value || "").toLowerCase().trim();
  if (!radioEl) return;

  const list = RADIO_STATIONS.filter(st => {
    const langOk = state.selectedLang === "All" || st.lang === state.selectedLang;
    const qOk = !q || st.name.toLowerCase().includes(q) || st.lang.toLowerCase().includes(q) || st.cat.toLowerCase().includes(q);
    return langOk && qOk;
  });

  if (badgeEl) badgeEl.textContent = `${list.length} Stations`;

  radioEl.innerHTML = list.map(st => {
    const active = state.isRadioMode && state.currentRadio?.id === st.id;
    let dotColor = "#64748b";
    let statusBadge = "PLAY";

    if (active) {
      if (state.radioStatus === "online") {
        dotColor = "#22c55e";
        statusBadge = "ONLINE";
      } else if (state.radioStatus === "offline") {
        dotColor = "#ef4444";
        statusBadge = "OFFLINE (6s)";
      } else {
        dotColor = "#facc15";
        statusBadge = "CONNECTING";
      }
    }

    return `
      <div class="radio-item" data-id="${st.id}" style="
        display:flex; align-items:center; justify-content:space-between; padding:12px;
        border-radius:12px; margin-bottom:8px; cursor:pointer;
        background:${active ? "rgba(168,85,247,0.18)" : "rgba(255,255,255,0.04)"};
        border:1px solid ${active ? dotColor : "transparent"};
      ">
        <div style="display:flex; align-items:center; gap:10px;">
          <span style="width:10px; height:10px; border-radius:50%; background:${dotColor}; box-shadow:${active ? "0 0 8px " + dotColor : "none"}; flex-shrink:0;"></span>
          <div>
            <div style="font-size:14px; font-weight:600; color:#f8fafc;">${st.name}</div>
            <div style="font-size:11px; color:#94a3b8;">${st.lang} • ${st.cat}</div>
          </div>
        </div>
        <span style="font-size:11px; color:${active ? dotColor : "#a855f7"}; font-weight:700;">${statusBadge}</span>
      </div>
    `;
  }).join("");

  radioEl.querySelectorAll(".radio-item").forEach(row => {
    row.onclick = () => {
      const st = RADIO_STATIONS.find(x => x.id === row.dataset.id);
      if (st) playRadioStation(st);
    };
  });
}

function toggleFavorite(songId) {
  if (!songId) return;
  if (state.favorites.has(songId)) {
    state.favorites.delete(songId);
  } else {
    state.favorites.add(songId);
  }
  localStorage.setItem("admusic_favorites", JSON.stringify([...state.favorites]));
  updateUtilityStates(state.songs[state.currentIndex]);
  renderLibrary();
}

function updateUtilityStates(song) {
  const favBtn = document.getElementById("favBtn");
  const offBtn = document.getElementById("offlineBtn");
  if (favBtn && song) {
    favBtn.classList.toggle("active", state.favorites.has(song.id));
    favBtn.style.color = state.favorites.has(song.id) ? "#f43f5e" : "";
  }
  if (offBtn && song) {
    const saved = song.fileId && state.manualOfflineIds.has(song.fileId);
    offBtn.classList.toggle("active", Boolean(saved));
    offBtn.style.color = saved ? "#14b8a6" : "";
  }
}

/* ==================== EQUALIZER & SOUND FX ==================== */
function renderEqualizerUI() {
  const eqBox = document.getElementById("eqBandsGrid");
  if (!eqBox) return;

  eqBox.innerHTML = EQ_FREQS.map((freq, idx) => `
    <div class="eq-band-col" style="display:flex; flex-direction:column; align-items:center; gap:6px;">
      <input type="range" class="eq-band" data-idx="${idx}" min="-12" max="12" step="1" value="0"
        style="writing-mode:bt-lr; -webkit-appearance:slider-vertical; width:20px; height:110px;">
      <span style="font-size:10px; color:#94a3b8;">${freq >= 1000 ? freq / 1000 + "k" : freq}</span>
    </div>
  `).join("");

  eqBox.querySelectorAll(".eq-band").forEach(slider => {
    slider.oninput = () => {
      initWebAudioPipeline();
      const idx = Number(slider.dataset.idx);
      if (state.eqFilters[idx]) {
        state.eqFilters[idx].gain.value = state.eqEnabled ? Number(slider.value) : 0;
      }
    };
  });
}

function applyEqGains(vals) {
  initWebAudioPipeline();
  const sliders = document.querySelectorAll(".eq-band");
  vals.forEach((v, i) => {
    if (state.eqFilters[i]) state.eqFilters[i].gain.value = state.eqEnabled ? v : 0;
    if (sliders[i]) sliders[i].value = v;
  });
}

/* ==================== UPLOAD SONG ==================== */
async function handleSongUpload() {
  if (!state.user) return;
  const titleEl = document.getElementById("upTitle");
  const artistEl = document.getElementById("upArtist");
  const albumEl = document.getElementById("upAlbum");
  const fileEl = document.getElementById("upFile");
  const statusEl = document.getElementById("uploadStatus");
  const btn = document.getElementById("uploadSongBtn");

  const title = (titleEl?.value || "").trim();
  const artist = (artistEl?.value || "").trim() || "AD Music";
  const album = (albumEl?.value || "").trim() || "[HI-BW] New Music Hindi";
  const file = fileEl?.files?.[0];

  if (!title || !file) {
    if (statusEl) statusEl.textContent = "Title aur audio file select karein.";
    return;
  }

  btn.disabled = true;
  if (statusEl) statusEl.textContent = "Uploading...";

  try {
    const base64 = await new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(String(reader.result).split(",")[1]);
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });

    const res = await fetch(GAS_WEBAPP_URL, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify({
        action: "uploadSong",
        email: state.user.email,
        title,
        artist,
        album,
        mimeType: file.type || "audio/webm",
        fileName: file.name,
        base64
      })
    });
    const data = await res.json();
    if (statusEl) statusEl.textContent = data.message || data.error || "Done";
    if (data.ok) {
      titleEl.value = "";
      fileEl.value = "";
      localStorage.removeItem("admusic_cached_songs_v58");
      await loadSongs();
    }
  } catch (_) {
    if (statusEl) statusEl.textContent = "Upload failed.";
  } finally {
    btn.disabled = false;
  }
}

/* ==================== ADMIN PANEL, BROADCAST & LIBRARY SYNC ==================== */
function injectAdminBroadcastBox() {
  const adminSec = document.getElementById("adminSection");
  if (!adminSec || document.getElementById("adminBroadcastBox")) return;

  const box = document.createElement("div");
  box.id = "adminBroadcastBox";
  box.style.cssText = `
    margin:12px 0; padding:12px; border-radius:12px;
    background:rgba(20,184,166,0.08); border:1px solid rgba(20,184,166,0.28);
  `;
  box.innerHTML = `
    <div style="font-size:12px; font-weight:700; color:#14b8a6; margin-bottom:6px;">📢 Broadcast Message to All Users</div>
    <textarea id="adminBroadcastInput" rows="2" placeholder="Sabhi users ke liye message likhein (khaali chhod kar Send dabane se purana message hat jayega)..."
      style="width:100%; box-sizing:border-box; padding:8px 10px; border-radius:8px; border:1px solid rgba(255,255,255,0.15);
      background:#060d1a; color:#f8fafc; font-size:12px; margin-bottom:8px; resize:vertical;">${state.broadcast?.message || ""}</textarea>
    <button id="sendBroadcastBtn" type="button" class="btn-primary full-w">Send Broadcast</button>
  `;

  const head = adminSec.querySelector(".admin-head");
  if (head && head.nextSibling) {
    adminSec.insertBefore(box, head.nextSibling);
  } else {
    adminSec.prepend(box);
  }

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

async function loadAdminData() {
  if (!state.user || state.user.role !== "ADMIN") return;
  injectAdminBroadcastBox();
  try {
    const res = await callJsonp({
      action: "getAdminData",
      email: state.user.email,
      deviceId: state.deviceId
    });
    if (!res.ok) return;

    // Pending Approvals
    const pendCount = document.getElementById("pendingCount");
    const pendBox = document.getElementById("adminPendingList");
    const pending = res.pendingSongs || [];
    if (pendCount) pendCount.textContent = String(pending.length);
    if (pendBox) {
      pendBox.innerHTML = pending.length
        ? pending.map(s => `
            <div style="display:flex; justify-content:space-between; align-items:center; padding:8px; border-bottom:1px solid rgba(255,255,255,0.08); font-size:12px;">
              <div><strong>${s.title}</strong><div class="muted">${s.uploadedBy}</div></div>
              <div style="display:flex; gap:6px;">
                <button class="adm-rev-btn" data-id="${s.id}" data-dec="APPROVE" style="padding:4px 8px; border-radius:6px; border:none; background:#10b981; color:#fff; cursor:pointer;">Approve</button>
                <button class="adm-rev-btn" data-id="${s.id}" data-dec="REJECT" style="padding:4px 8px; border-radius:6px; border:none; background:#ef4444; color:#fff; cursor:pointer;">Reject</button>
              </div>
            </div>
          `).join("")
        : `<div class="muted" style="font-size:12px; padding:6px 0;">No pending uploads.</div>`;

      pendBox.querySelectorAll(".adm-rev-btn").forEach(btn => {
        btn.onclick = async () => {
          await fetch(GAS_WEBAPP_URL, {
            method: "POST",
            headers: { "Content-Type": "text/plain;charset=utf-8" },
            body: JSON.stringify({
              action: "reviewSong",
              email: state.user.email,
              songId: btn.dataset.id,
              decision: btn.dataset.dec
            })
          });
          loadAdminData();
          loadSongs();
        };
      });
    }

    // Access Codes
    const codesBox = document.getElementById("adminCodesList");
    if (codesBox) {
      codesBox.innerHTML = (res.codes || []).map(c => `
        <div style="display:flex; justify-content:space-between; align-items:center; padding:6px 8px; border-bottom:1px solid rgba(255,255,255,0.08); font-size:12px;">
          <div><strong>${c.code}</strong> (${c.role}) • ${c.usedCount}/${c.maxUses} • ${c.status}</div>
          ${c.status === "ACTIVE" ? `<button class="adm-rev-code" data-code="${c.code}" style="padding:3px 8px; border-radius:6px; border:none; background:#ef4444; color:#fff; cursor:pointer;">Revoke</button>` : ""}
        </div>
      `).join("");

      codesBox.querySelectorAll(".adm-rev-code").forEach(btn => {
        btn.onclick = async () => {
          await fetch(GAS_WEBAPP_URL, {
            method: "POST",
            headers: { "Content-Type": "text/plain;charset=utf-8" },
            body: JSON.stringify({
              action: "manageCode",
              subAction: "REVOKE",
              email: state.user.email,
              code: btn.dataset.code
            })
          });
          loadAdminData();
        };
      });
    }

    // Registered Users
    const usersBox = document.getElementById("adminUsersList");
    if (usersBox) {
      usersBox.innerHTML = (res.users || []).map(u => `
        <div style="display:flex; justify-content:space-between; align-items:center; padding:8px; border-bottom:1px solid rgba(255,255,255,0.08); font-size:12px;">
          <div>
            <div style="font-weight:600; color:#f1f5f9;">${u.name} (${u.role})</div>
            <div style="color:#94a3b8;">${u.email} • ${u.status}</div>
          </div>
          <div style="display:flex; gap:6px;">
            <button class="adm-reset-dev" data-email="${u.email}" style="padding:4px 8px; border-radius:6px; border:none; background:#0ea5e9; color:#fff; cursor:pointer;">Reset Dev</button>
            <button class="adm-toggle-blk" data-email="${u.email}" data-status="${u.status}" style="padding:4px 8px; border-radius:6px; border:none; background:${u.status === "BLOCKED" ? "#10b981" : "#ef4444"}; color:#fff; cursor:pointer;">
              ${u.status === "BLOCKED" ? "Unblock" : "Block"}
            </button>
          </div>
        </div>
      `).join("");

      usersBox.querySelectorAll(".adm-reset-dev").forEach(btn => {
        btn.onclick = async () => {
          await fetch(GAS_WEBAPP_URL, {
            method: "POST",
            headers: { "Content-Type": "text/plain;charset=utf-8" },
            body: JSON.stringify({
              action: "manageUser",
              subAction: "RESET_DEVICE",
              email: state.user.email,
              targetEmail: btn.dataset.email
            })
          });
          showToast("Device reset ho gaya!");
          loadAdminData();
        };
      });

      usersBox.querySelectorAll(".adm-toggle-blk").forEach(btn => {
        btn.onclick = async () => {
          const nextStatus = btn.dataset.status === "BLOCKED" ? "ACTIVE" : "BLOCKED";
          await fetch(GAS_WEBAPP_URL, {
            method: "POST",
            headers: { "Content-Type": "text/plain;charset=utf-8" },
            body: JSON.stringify({
              action: "manageUser",
              email: state.user.email,
              targetEmail: btn.dataset.email,
              status: nextStatus
            })
          });
          loadAdminData();
        };
      });
    }
  } catch (_) {}
}

async function triggerDriveSync() {
  if (!state.user || state.user.role !== "ADMIN") return;
  const btn = document.getElementById("syncDriveBtn");
  const msgEl = document.getElementById("syncStatusMsg");
  if (btn) btn.disabled = true;
  if (msgEl) msgEl.textContent = "Syncing library...";

  try {
    const res = await fetch(GAS_WEBAPP_URL, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify({ action: "syncDriveFolder", email: state.user.email })
    });
    const data = await res.json();
    if (msgEl) msgEl.textContent = data.message || "Sync complete!";
    localStorage.removeItem("admusic_cached_songs_v58");
    await loadSongs();
  } catch (_) {
    if (msgEl) msgEl.textContent = "Sync failed.";
  } finally {
    if (btn) btn.disabled = false;
  }
}

/* ==================== UI EVENT BINDINGS ==================== */
function bindUIEvents() {
  document.querySelectorAll(".nav-tab[data-tab]").forEach(btn => {
    btn.onclick = () => {
      const targetId = btn.dataset.tab;
      state.activeTab = targetId;
      document.querySelectorAll(".nav-tab").forEach(b => b.classList.toggle("active", b === btn));
      document.querySelectorAll(".tab-view").forEach(view => {
        view.classList.toggle("active", view.id === targetId);
      });
    };
  });

  document.querySelectorAll(".sub-tab[data-sub]").forEach(btn => {
    btn.onclick = () => {
      state.librarySubTab = btn.dataset.sub;
      state.activeAlbumFilter = "";
      document.querySelectorAll(".sub-tab").forEach(b => b.classList.toggle("active", b === btn));
      renderLibrary();
    };
  });

  const backAlbumsBtn = document.getElementById("backToAlbumsBtn");
  if (backAlbumsBtn) {
    backAlbumsBtn.onclick = () => {
      state.activeAlbumFilter = "";
      renderLibrary();
    };
  }

  const authBtn = document.getElementById("authSubmitBtn");
  if (authBtn) authBtn.onclick = handleSignIn;

  const signOutBtn = document.getElementById("signOutBtn");
  if (signOutBtn) signOutBtn.onclick = handleSignOut;

  const modeToggle = document.getElementById("modeReactorToggle");
  if (modeToggle) {
    modeToggle.onchange = () => {
      if (modeToggle.checked) {
        playRadioStation(state.currentRadio || RADIO_STATIONS[0]);
      } else {
        clearRadioTimers();
        state.isRadioMode = false;
        state.radioStatus = "idle";
        syncModeToggleUI(false);
        const idx = state.currentIndex >= 0 ? state.currentIndex : 0;
        if (state.songs.length > 0) playSongAtIndex(idx);
      }
    };
  }

  const playBtn = document.getElementById("playPauseBtn");
  if (playBtn) playBtn.onclick = togglePlayPause;

  const nextBtn = document.getElementById("nextBtn");
  if (nextBtn) nextBtn.onclick = playNextTrack;

  const prevBtn = document.getElementById("prevBtn");
  if (prevBtn) prevBtn.onclick = playPrevTrack;

  const rew10 = document.getElementById("rew10Btn");
  if (rew10) rew10.onclick = () => { if (!state.isRadioMode) audio.currentTime = Math.max(0, audio.currentTime - 10); };

  const fwd10 = document.getElementById("fwd10Btn");
  if (fwd10) fwd10.onclick = () => { if (!state.isRadioMode && audio.duration) audio.currentTime = Math.min(audio.duration, audio.currentTime + 10); };

  const seekSlider = document.getElementById("seekSlider");
  if (seekSlider) {
    seekSlider.oninput = () => {
      if (!state.isRadioMode && audio.duration && !isNaN(audio.duration)) {
        audio.currentTime = (Number(seekSlider.value) / 100) * audio.duration;
      }
    };
  }

  const volToggle = document.getElementById("volToggleBtn");
  const volDrawer = document.getElementById("volumeDrawer");
  if (volToggle && volDrawer) {
    volToggle.onclick = () => volDrawer.classList.toggle("hidden");
  }

  const volSlider = document.getElementById("volSlider");
  const volVal = document.getElementById("volVal");
  if (volSlider) {
    volSlider.oninput = () => {
      const v = Number(volSlider.value);
      audio.volume = v / 100;
      if (volVal) volVal.textContent = `${v}%`;
    };
  }

  const boostSlider = document.getElementById("boostSlider");
  const boostVal = document.getElementById("boostVal");
  if (boostSlider) {
    boostSlider.oninput = () => {
      initWebAudioPipeline();
      const v = Number(boostSlider.value);
      if (state.gainNode) state.gainNode.gain.value = v / 100;
      if (boostVal) boostVal.textContent = `${v}%`;
    };
  }

  const loopBtn = document.getElementById("loopBtn");
  if (loopBtn) {
    loopBtn.onclick = () => {
      state.repeat = !state.repeat;
      loopBtn.classList.toggle("active", state.repeat);
      showToast(state.repeat ? "Repeat ON" : "Repeat OFF");
    };
  }

  const shuffleBtn = document.getElementById("shuffleBtn");
  if (shuffleBtn) {
    shuffleBtn.onclick = () => {
      state.shuffle = !state.shuffle;
      shuffleBtn.classList.toggle("active", state.shuffle);
      showToast(state.shuffle ? "Shuffle ON" : "Shuffle OFF");
    };
  }

  const favBtn = document.getElementById("favBtn");
  if (favBtn) {
    favBtn.onclick = () => {
      const cur = state.songs[state.currentIndex];
      if (cur) toggleFavorite(cur.id);
    };
  }

  const offlineBtn = document.getElementById("offlineBtn");
  if (offlineBtn) {
    offlineBtn.onclick = async () => {
      const cur = state.songs[state.currentIndex];
      if (!cur || !cur.fileId) return;
      if (state.manualOfflineIds.has(cur.fileId)) {
        state.manualOfflineIds.delete(cur.fileId);
        saveManualOfflinePrefs();
        await deleteFromOfflineDB(cur.fileId, true);
        updateUtilityStates(cur);
        renderLibrary();
        showToast("Removed from offline");
      } else {
        state.manualOfflineIds.add(cur.fileId);
        saveManualOfflinePrefs();
        await fetchDriveAudioBlobUrl(cur).catch(() => {});
        updateUtilityStates(cur);
        renderLibrary();
        showToast("Saved for offline playback");
      }
    };
  }

  const searchInput = document.getElementById("searchInput");
  if (searchInput) {
    searchInput.oninput = () => {
      state.searchQuery = searchInput.value.trim();
      renderLibrary();
    };
  }

  const resyncBtn = document.getElementById("resyncQuickBtn");
  if (resyncBtn) {
    resyncBtn.onclick = () => {
      localStorage.removeItem("admusic_cached_songs_v58");
      loadSongs();
      showToast("Refreshing library...");
    };
  }

  renderEqualizerUI();

  const eqToggle = document.getElementById("eqMasterToggle");
  if (eqToggle) {
    eqToggle.onchange = () => {
      state.eqEnabled = eqToggle.checked;
      document.querySelectorAll(".eq-band").forEach((s, i) => {
        if (state.eqFilters[i]) state.eqFilters[i].gain.value = state.eqEnabled ? Number(s.value) : 0;
      });
    };
  }

  document.querySelectorAll(".eq-preset-btn").forEach(btn => {
    btn.onclick = () => {
      document.querySelectorAll(".eq-preset-btn").forEach(b => b.classList.toggle("active", b === btn));
      applyEqGains(EQ_PRESETS[btn.dataset.preset] || EQ_PRESETS.normal);
    };
  });

  document.querySelectorAll(".ac-btn").forEach(btn => {
    btn.onclick = () => {
      document.querySelectorAll(".ac-btn").forEach(b => b.classList.toggle("active", b === btn));
      applyEqGains(ACOUSTIC_MODES[btn.dataset.ac] || ACOUSTIC_MODES.pure);
    };
  });

  const tempoSlider = document.getElementById("tempoSlider");
  const tempoVal = document.getElementById("tempoVal");
  if (tempoSlider) {
    tempoSlider.oninput = () => {
      const v = Number(tempoSlider.value);
      audio.playbackRate = v;
      if (tempoVal) tempoVal.textContent = `${v.toFixed(2)}x`;
    };
  }

  const compSlider = document.getElementById("compSlider");
  const compVal = document.getElementById("compVal");
  if (compSlider) {
    compSlider.oninput = () => {
      initWebAudioPipeline();
      const v = Number(compSlider.value);
      if (state.compNode) state.compNode.ratio.value = Math.max(1, v * 1.5);
      if (compVal) compVal.textContent = String(v);
    };
  }

  const clearOffBtn = document.getElementById("clearOfflineBtn");
  if (clearOffBtn) clearOffBtn.onclick = clearAllOfflineDB;

  const preloadTog = document.getElementById("preloadToggle");
  if (preloadTog) preloadTog.onchange = () => { state.preloadEnabled = preloadTog.checked; };

  const silenceTog = document.getElementById("silenceSkipToggle");
  if (silenceTog) silenceTog.onchange = () => { state.silenceSkipEnabled = silenceTog.checked; };

  document.querySelectorAll(".theme-dots .dot").forEach(dot => {
    dot.onclick = () => {
      const c = dot.dataset.color;
      document.documentElement.style.setProperty("--accent", c);
      localStorage.setItem("admusic_accent", c);
    };
  });

  const uploadBtn = document.getElementById("uploadSongBtn");
  if (uploadBtn) uploadBtn.onclick = handleSongUpload;

  const syncBtn = document.getElementById("syncDriveBtn");
  if (syncBtn) syncBtn.onclick = triggerDriveSync;

  const genCodeBtn = document.getElementById("genCodeBtn");
  if (genCodeBtn) {
    genCodeBtn.onclick = async () => {
      const customCode = (document.getElementById("newCodeInput")?.value || "").trim().toUpperCase();
      const role = document.getElementById("newCodeRole")?.value || "USER";
      const code = customCode || ("AD-" + Math.random().toString(36).slice(2, 8).toUpperCase());
      await fetch(GAS_WEBAPP_URL, {
        method: "POST",
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify({
          action: "manageCode",
          subAction: "CREATE",
          email: state.user.email,
          code,
          role,
          maxUses: 1
        })
      });
      document.getElementById("newCodeInput").value = "";
      showToast(`Code generated: ${code}`);
      loadAdminData();
    };
  }
}
