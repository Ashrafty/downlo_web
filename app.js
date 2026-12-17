const SUPABASE_URL = "https://lhywmzeacrmnfjnhthrj.supabase.co";
const MEDIA_PROXY_URL = `${SUPABASE_URL}/functions/v1/media-proxy`;
const WEB_TRAFFIC_URL = `${SUPABASE_URL}/rest/v1/web_traffic_events`;
const SUPABASE_KEY = "sb_publishable_DjgYvcqk1e8FhPt8U7fGxQ_65oUT9rR";
const RELEASES_API = "https://api.github.com/repos/Ashrafty/downlo-releases/releases/latest";
const RELEASES_FALLBACK = "https://github.com/Ashrafty/downlo-releases/releases/latest";
const RAW_MEDIA = "https://raw.githubusercontent.com/Ashrafty/downlo-releases/main/media/screenshots";

// --- Lightweight Privacy-Friendly Web Traffic Analytics ---
function getWebSessionId() {
  const key = "downlo_web_sid_v1";
  try {
    let sid = localStorage.getItem(key);
    if (!sid || sid.length < 8) {
      sid = (crypto.randomUUID ? crypto.randomUUID() : `web_${Date.now()}_${Math.random().toString(36).slice(2, 10)}`);
      localStorage.setItem(key, sid);
    }
    return sid;
  } catch {
    return `web_${Date.now()}_${Math.random().toString(36).slice(2, 10)}`;
  }
}

function detectClientInfo() {
  const ua = navigator.userAgent || "";
  const deviceType = /ipad|tablet/i.test(ua)
    ? "tablet"
    : /mobi|android|iphone/i.test(ua)
    ? "mobile"
    : "desktop";
  const browser = /edg\//i.test(ua)
    ? "Edge"
    : /firefox|fxios/i.test(ua)
    ? "Firefox"
    : /chrome|crios/i.test(ua)
    ? "Chrome"
    : /safari/i.test(ua)
    ? "Safari"
    : "Other";
  const osName = /android/i.test(ua)
    ? "Android"
    : /iphone|ipad|ipod/i.test(ua)
    ? "iOS"
    : /windows/i.test(ua)
    ? "Windows"
    : /mac os x/i.test(ua)
    ? "macOS"
    : /linux/i.test(ua)
    ? "Linux"
    : "Other";
  let referrerHost = "";
  try {
    if (document.referrer) {
      const r = new URL(document.referrer);
      if (r.hostname && r.hostname !== location.hostname) {
        referrerHost = r.hostname.replace(/^www\./, "");
      }
    }
  } catch {}
  return {
    device_type: deviceType,
    browser,
    os_name: osName,
    screen_size: `${window.screen?.width || 0}x${window.screen?.height || 0}`,
    referrer: referrerHost || "direct",
    page_path: location.pathname || "/",
  };
}

let cachedGeoPromise = null;
function getVisitorGeo() {
  if (cachedGeoPromise) return cachedGeoPromise;
  cachedGeoPromise = (async () => {
    try {
      const cached = sessionStorage.getItem("downlo_geo_v1");
      if (cached) return JSON.parse(cached);
    } catch {}
    try {
      const res = await fetch("https://ipwho.is/", { signal: AbortSignal.timeout(4500) });
      const data = await res.json();
      if (data && data.success) {
        const geo = {
          country: String(data.country || "").slice(0, 64),
          country_code: String(data.country_code || "").slice(0, 8),
          city: String(data.city || "").slice(0, 80),
          isp: String(data.connection?.isp || data.connection?.org || "").slice(0, 120),
        };
        try { sessionStorage.setItem("downlo_geo_v1", JSON.stringify(geo)); } catch {}
        return geo;
      }
    } catch {}
    return {};
  })();
  return cachedGeoPromise;
}

async function trackWebEvent(eventType, metaLabel = "") {
  try {
    const [geo] = await Promise.all([getVisitorGeo()]);
    const info = detectClientInfo();
    await fetch(WEB_TRAFFIC_URL, {
      method: "POST",
      keepalive: true,
      headers: {
        apikey: SUPABASE_KEY,
        Authorization: `Bearer ${SUPABASE_KEY}`,
        "Content-Type": "application/json",
        Prefer: "return=minimal",
      },
      body: JSON.stringify({
        session_id: getWebSessionId(),
        event_type: eventType,
        page_path: info.page_path,
        referrer: info.referrer,
        device_type: info.device_type,
        browser: info.browser,
        os_name: info.os_name,
        screen_size: info.screen_size,
        country: geo.country || null,
        country_code: geo.country_code || null,
        city: geo.city || null,
        isp: geo.isp || null,
        meta_label: metaLabel ? String(metaLabel).slice(0, 120) : null,
      }),
    });
  } catch {}
}

// Log page view on load
trackWebEvent("page_view");

// Track launch video play once per load
const launchVideo = document.getElementById("launch-video");
let videoTracked = false;
if (launchVideo) {
  launchVideo.addEventListener("play", () => {
    if (!videoTracked) {
      videoTracked = true;
      trackWebEvent("video_play", "launch_film");
    }
  });
}

// --- Auto-Sync Latest Android APK Release from GitHub ---
let activeReleaseTag = "latest";
async function syncLatestRelease() {
  try {
    const res = await fetch(RELEASES_API, {
      headers: { Accept: "application/vnd.github+json" },
    });
    if (!res.ok) return;
    const rel = await res.json();
    const tag = rel.tag_name || "Latest";
    activeReleaseTag = tag;
    const assets = Array.isArray(rel.assets) ? rel.assets : [];
    const apk = assets.find((a) => String(a.name || "").toLowerCase().endsWith(".apk"));
    const downloadUrl = apk?.browser_download_url || rel.html_url || RELEASES_FALLBACK;
    const sizeMb = apk?.size ? `${(apk.size / (1024 * 1024)).toFixed(1)} MB` : "";
    const published = rel.published_at
      ? new Date(rel.published_at).toLocaleDateString("en-US", {
          month: "short",
          day: "numeric",
          year: "numeric",
        })
      : "";

    document.querySelectorAll("[data-apk-download]").forEach((el) => {
      el.setAttribute("href", downloadUrl);
      if (apk?.browser_download_url) {
        el.setAttribute("download", apk.name || `downlo-${tag}.apk`);
      }
    });

    document.querySelectorAll("[data-release-tag]").forEach((el) => {
      el.textContent = `${tag} AVAILABLE`;
    });

    document.querySelectorAll("[data-apk-label]").forEach((el) => {
      el.textContent = sizeMb ? `Download ${tag} APK (${sizeMb})` : `Download ${tag} APK`;
    });

    const metaParts = [tag, sizeMb, published ? `Released ${published}` : "", "Android 7.0+"].filter(Boolean);
    document.querySelectorAll("[data-release-meta]").forEach((el) => {
      el.textContent = metaParts.join(" · ");
    });
  } catch (_) {}
}
syncLatestRelease();

// Track APK download button clicks
document.querySelectorAll("[data-apk-download]").forEach((el) => {
  el.addEventListener("click", () => {
    trackWebEvent("apk_download_click", activeReleaseTag);
  });
});

// --- Interactive Real Screenshot Showcase ---
const SCREENS = {
  capture: {
    src: `${RAW_MEDIA}/capture.png`,
    badge: "01 · CAPTURE",
    desc: "Clipboard Radar auto-pastes copied TikTok, YouTube, Instagram, Facebook & X links instantly.",
  },
  player: {
    src: `${RAW_MEDIA}/darkroom_player.png`,
    badge: "02 · DARKROOM VIDEO PLAYER",
    desc: "Swipe vertically through your saved 1080p clips offline with Gallery export and one-tap sharing.",
  },
  audio: {
    src: `${RAW_MEDIA}/audio_player.png`,
    badge: "03 · OBSIDIAN AUDIO PLAYER",
    desc: "Extract crisp MP3 audio from YouTube, Shorts, or TikTok and play tracks with seek & loop.",
  },
  notif: {
    src: `${RAW_MEDIA}/background_controls.png`,
    badge: "04 · BACKGROUND PLAYBACK",
    desc: "Lock your screen or switch apps — music keeps playing with full notification & Dynamic Port controls.",
  },
  playlists: {
    src: `${RAW_MEDIA}/playlist_detail.png`,
    badge: "05 · YOUTUBE PLAYLISTS",
    desc: "Download entire YouTube playlists as MP4 or MP3 and play all tracks seamlessly in the background.",
  },
  studio: {
    src: `${RAW_MEDIA}/studio.png`,
    badge: "06 · STUDIO PREFERENCES",
    desc: "Configure auto-fallback engines, Gallery export, Clipboard Radar, and one-tap app updates.",
  },
};

const tabs = document.querySelectorAll(".showcase-tab");
const showcaseImg = document.getElementById("showcase-img");
const showcaseBadge = document.getElementById("showcase-badge");
const showcaseDesc = document.getElementById("showcase-desc");

tabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    const item = SCREENS[tab.dataset.screen];
    if (!item || !showcaseImg) return;
    tabs.forEach((t) => t.classList.remove("active"));
    tab.classList.add("active");
    showcaseImg.style.opacity = "0.25";
    setTimeout(() => {
      showcaseImg.src = item.src;
      showcaseBadge.textContent = item.badge;
      showcaseDesc.textContent = item.desc;
      showcaseImg.style.opacity = "1";
    }, 120);
  });
});

// Subtle 3D tilt on Hero Phone
const heroPhone = document.getElementById("hero-phone");
if (heroPhone && window.matchMedia("(pointer: fine)").matches) {
  document.addEventListener("mousemove", (e) => {
    const rect = heroPhone.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const dx = Math.max(-1, Math.min(1, (e.clientX - cx) / 500));
    const dy = Math.max(-1, Math.min(1, (e.clientY - cy) / 500));
    heroPhone.style.transform = `perspective(900px) rotateY(${dx * 7}deg) rotateX(${-dy * 5}deg)`;
  });
}

// Scroll Reveal
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.1 }
);
document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));

// Live Web Extractor powered by Supabase media-proxy
const form = document.getElementById("web-extract-form");
const urlInput = document.getElementById("web-url-input");
const fetchBtn = document.getElementById("web-fetch-btn");
const resultBox = document.getElementById("web-result");

function buildProxyDownloadUrl(remoteUrl, filename) {
  const u = new URL(MEDIA_PROXY_URL);
  u.searchParams.set("download", remoteUrl);
  u.searchParams.set("filename", filename);
  return u.toString();
}

function escapeHtml(str) {
  return String(str ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

if (form) {
  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const rawUrl = urlInput.value.trim();
    if (!rawUrl) return;
    fetchBtn.disabled = true;
    fetchBtn.querySelector("span").textContent = "Extracting…";
    resultBox.classList.remove("hidden");
    resultBox.innerHTML = `<p class="mono-muted" style="margin:0;">Inspecting clean stream…</p>`;
    try {
      const res = await fetch(MEDIA_PROXY_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json", apikey: SUPABASE_KEY },
        body: JSON.stringify({ url: rawUrl }),
      });
      const data = await res.json();
      if (!res.ok || data.error) throw new Error(data.error || "Could not extract media from that link.");
      trackWebEvent("web_extract_success", data.platform || "web");
      const author = data.author?.username ? `@${data.author.username}` : "Creator";
      const title = data.description || "Ready to download";
      const thumb = data.thumbnail || "./logo.svg";
      const safeId = (data.id || Date.now()).toString().slice(-8);
      const buttons = [];
      if (data.videoUrl) {
        buttons.push(`<a class="btn btn-accent" href="${buildProxyDownloadUrl(data.videoUrl, `downlo_${safeId}.mp4`)}" download>Download MP4</a>`);
      }
      if (Array.isArray(data.images) && data.images.length > 0) {
        data.images.slice(0, 4).forEach((imgUrl, idx) => {
          const label = data.images.length > 1 ? `Photo ${idx + 1}` : "Download Photo";
          buttons.push(`<a class="btn btn-accent" href="${buildProxyDownloadUrl(imgUrl, `downlo_${safeId}_${idx + 1}.jpg`)}" download>${label}</a>`);
        });
      }
      if (data.audioUrl) {
        buttons.push(`<a class="btn btn-surface" href="${buildProxyDownloadUrl(data.audioUrl, `downlo_${safeId}.mp3`)}" download>Save Audio (MP3)</a>`);
      }
      resultBox.innerHTML = `<div class="web-result-row"><img class="web-thumb" src="${escapeHtml(thumb)}" alt="" /><div class="web-meta"><strong>${escapeHtml(author)}</strong><p>${escapeHtml(title)}</p><div class="web-dl-actions">${buttons.join("")}</div></div></div>`;
    } catch (err) {
      trackWebEvent("web_extract_failed", err.message);
      resultBox.innerHTML = `<p class="web-error">${escapeHtml(err.message)}</p>`;
    } finally {
      fetchBtn.disabled = false;
      fetchBtn.querySelector("span").textContent = "Fetch Media";
    }
  });
}
