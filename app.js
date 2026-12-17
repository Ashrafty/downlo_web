const MEDIA_PROXY_URL = "https://lhywmzeacrmnfjnhthrj.supabase.co/functions/v1/media-proxy";
const SUPABASE_KEY = "sb_publishable_DjgYvcqk1e8FhPt8U7fGxQ_65oUT9rR";

const STATUS_BAR = `
  <div class="os-status">
    <span>2:37</span>
    <div class="os-island"><div class="eq-mini"><span></span><span></span><span></span><span></span></div></div>
    <span>5G 100%</span>
  </div>
`;

const SCREENS = {
  capture: {
    badge: "01 · CAPTURE",
    desc: "Clipboard Radar auto-pastes copied TikTok, YouTube, Instagram, Facebook & X links instantly.",
    html: `${STATUS_BAR}
      <div class="app-mock">
        <div class="mock-brand"><img src="./logo.svg" alt="" /><span>downlo</span></div>
        <div class="mock-title">Save videos.<br/>Clean &amp; crisp.</div>
        <div class="mock-input"><span>youtu.be/shorts/HD1080</span><span class="mock-paste">Paste</span></div>
        <div class="mock-cta">Fetch Video &rarr;</div>
        <div class="mock-card">
          <div class="mock-card-top">
            <div class="mock-thumb-box">1080p</div>
            <div><strong>@creator_studio</strong><small>YouTube Shorts &middot; HD</small></div>
          </div>
          <div class="mock-card-btns">
            <span class="mock-btn-accent">Download MP4</span>
            <span class="mock-btn-dark">MP3</span>
          </div>
        </div>
        <div class="mock-nav"><span class="active">Capture</span><span>Downloads 18</span><span>Studio</span></div>
      </div>`,
  },
  player: {
    badge: "02 · DARKROOM VIDEO PLAYER",
    desc: "Swipe vertically through your saved 1080p clips offline with Gallery export and one-tap sharing.",
    html: `${STATUS_BAR}
      <div class="app-mock" style="justify-content:space-between;">
        <div style="display:flex;justify-content:space-between;align-items:center;">
          <div><strong style="font-size:12px;">@commentverse0</strong><div style="font-size:9px;color:#9e9eae;">TikTok &middot; 1080p HD &middot; 3.3 MB</div></div>
          <span style="padding:3px 8px;border-radius:99px;border:1px solid rgba(255,255,255,.16);font-family:'JetBrains Mono',monospace;font-size:9px;">1 / 18</span>
        </div>
        <div class="mock-card" style="flex:1;justify-content:center;align-items:center;text-align:center;background:linear-gradient(180deg,#181822,#0d0d13);">
          <div class="mock-play-circle">&#9654;</div>
          <div style="font-family:'JetBrains Mono',monospace;font-size:9.5px;color:#c8ff3d;margin-top:6px;">SWIPE UP FOR NEXT VIDEO</div>
        </div>
        <div>
          <div class="mock-progress-bar" style="margin-bottom:8px;"><div class="mock-progress-fill" style="width:45%;"></div></div>
          <div class="mock-card-btns">
            <span class="mock-btn-dark" style="flex:1;text-align:center;color:#34d399;">&#10003; Saved</span>
            <span class="mock-btn-accent">Share</span>
          </div>
        </div>
      </div>`,
  },
  audio: {
    badge: "03 · OBSIDIAN AUDIO PLAYER",
    desc: "Extract crisp MP3 audio from YouTube, Shorts, or TikTok and play tracks with seek & loop.",
    html: `${STATUS_BAR}
      <div class="app-mock" style="text-align:center;">
        <div style="font-family:'JetBrains Mono',monospace;font-size:9px;color:#c8ff3d;letter-spacing:.14em;">AUDIO PLAYER</div>
        <div style="font-size:9.5px;color:#646476;">YouTube &middot; MP3 &middot; 320 kbps</div>
        <div class="mock-audio-disc">
          <div class="eq-mini" style="height:26px;gap:4px;"><span></span><span></span><span></span><span></span></div>
          <span style="font-family:'JetBrains Mono',monospace;font-size:9px;color:#c8ff3d;">MP3</span>
        </div>
        <strong style="font-size:13px;">Midnight Synth Session</strong>
        <div style="font-size:10px;color:#9e9eae;margin-top:-6px;">@studio_audio</div>
        <div class="mock-progress-bar" style="margin-top:8px;"><div class="mock-progress-fill" style="width:62%;"></div></div>
        <div style="display:flex;justify-content:space-between;font-family:'JetBrains Mono',monospace;font-size:9px;color:#646476;"><span>01:24</span><span>02:18</span></div>
        <div style="display:flex;align-items:center;justify-content:center;gap:18px;margin-top:4px;">
          <span style="color:#9e9eae;">&#9198;</span>
          <div class="mock-play-circle">&#10074;&#10074;</div>
          <span style="color:#9e9eae;">&#9197;</span>
        </div>
      </div>`,
  },
  notif: {
    badge: "04 · BACKGROUND PLAYBACK",
    desc: "Lock your screen or switch apps — music keeps playing with full notification & Dynamic Port controls.",
    html: `${STATUS_BAR}
      <div class="app-mock">
        <div style="font-family:'Space Grotesk',sans-serif;font-size:34px;font-weight:700;line-height:1;margin-top:4px;">2:37</div>
        <div style="font-size:10px;color:#9e9eae;margin-top:-6px;">Thu, Dec 17 &middot; Lock Screen</div>
        <div class="mock-notif-card">
          <div class="mock-card-top">
            <div class="mock-thumb-box">MP3</div>
            <div><strong>Midnight Synth Session</strong><small>@studio_audio &middot; YouTube</small></div>
          </div>
          <div class="mock-progress-bar"><div class="mock-progress-fill" style="width:52%;"></div></div>
          <div style="display:flex;justify-content:space-around;font-size:13px;padding-top:2px;">
            <span>&#9198;</span><strong style="color:#c8ff3d;">&#10074;&#10074;</strong><span>&#9197;</span>
          </div>
        </div>
        <div style="margin-top:auto;text-align:center;font-family:'JetBrains Mono',monospace;font-size:9px;color:#646476;">SCREEN OFF &middot; PLAYING SMOOTHLY</div>
      </div>`,
  },
  downloads: {
    badge: "05 · OFFLINE DOWNLOADS",
    desc: "Search by creator or caption and manage all your saved videos, photos, and MP3s on-device.",
    html: `${STATUS_BAR}
      <div class="app-mock">
        <div style="display:flex;justify-content:space-between;align-items:baseline;">
          <strong style="font-family:'Space Grotesk',sans-serif;font-size:17px;">Downloads</strong>
          <span style="font-family:'JetBrains Mono',monospace;font-size:9px;color:#646476;">18 &middot; 42.6 MB</span>
        </div>
        <div class="mock-input"><span>Filter by @creator or caption…</span></div>
        <div class="mock-grid-2">
          <div class="mock-tile"><span class="mono-tag" style="font-size:8px;">MP3</span><div><strong style="font-size:10px;">@jawed</strong><div style="font-size:8.5px;color:#9e9eae;">00:19 &middot; 646 KB</div></div></div>
          <div class="mock-tile"><span class="mono-tag" style="font-size:8px;">1080p</span><div><strong style="font-size:10px;">@commentverse0</strong><div style="font-size:8.5px;color:#9e9eae;">01:00 &middot; 3.3 MB</div></div></div>
          <div class="mock-tile"><span class="mono-tag" style="font-size:8px;">REEL</span><div><strong style="font-size:10px;">@design_daily</strong><div style="font-size:8.5px;color:#9e9eae;">00:34 &middot; 4.8 MB</div></div></div>
          <div class="mock-tile"><span class="mono-tag" style="font-size:8px;">SHORT</span><div><strong style="font-size:10px;">@tech_clips</strong><div style="font-size:8.5px;color:#9e9eae;">00:45 &middot; 6.1 MB</div></div></div>
        </div>
        <div class="mock-nav"><span>Capture</span><span class="active">Downloads 18</span><span>Studio</span></div>
      </div>`,
  },
  studio: {
    badge: "06 · STUDIO PREFERENCES",
    desc: "Configure auto-fallback engines, Gallery export, Clipboard Radar, and one-tap app updates.",
    html: `${STATUS_BAR}
      <div class="app-mock">
        <strong style="font-family:'Space Grotesk',sans-serif;font-size:17px;">Studio</strong>
        <div class="mock-row-toggle"><div><strong style="display:block;font-size:10.5px;">Auto-fallback</strong><small style="font-size:8.5px;color:#9e9eae;">Switch engines if blocked</small></div><div class="mock-switch"></div></div>
        <div class="mock-row-toggle"><div><strong style="display:block;font-size:10.5px;">App &amp; Engine Updates</strong><small style="font-size:8.5px;color:#9e9eae;">Check latest updates</small></div><span class="mock-btn-dark" style="color:#c8ff3d;border-color:rgba(200,255,61,.4);">Update</span></div>
        <div class="mock-row-toggle"><div><strong style="display:block;font-size:10.5px;">Auto-save to Gallery</strong><small style="font-size:8.5px;color:#9e9eae;">Export to Photos album</small></div><div class="mock-switch"></div></div>
        <div class="mock-row-toggle"><div><strong style="display:block;font-size:10.5px;">Clipboard radar</strong><small style="font-size:8.5px;color:#9e9eae;">Auto-detect copied links</small></div><div class="mock-switch"></div></div>
        <div class="mock-nav"><span>Capture</span><span>Downloads 18</span><span class="active">Studio</span></div>
      </div>`,
  },
};

const tabs = document.querySelectorAll(".showcase-tab");
const showcaseScreen = document.getElementById("showcase-screen");
const showcaseBadge = document.getElementById("showcase-badge");
const showcaseDesc = document.getElementById("showcase-desc");

function renderScreen(key) {
  const item = SCREENS[key];
  if (!item || !showcaseScreen) return;
  showcaseScreen.innerHTML = item.html;
  showcaseBadge.textContent = item.badge;
  showcaseDesc.textContent = item.desc;
}
renderScreen("capture");

tabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    tabs.forEach((t) => t.classList.remove("active"));
    tab.classList.add("active");
    renderScreen(tab.dataset.screen);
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
        headers: {
          "Content-Type": "application/json",
          apikey: SUPABASE_KEY,
        },
        body: JSON.stringify({ url: rawUrl }),
      });
      const data = await res.json();
      if (!res.ok || data.error) {
        throw new Error(data.error || "Could not extract media from that link.");
      }

      const author = data.author?.username ? `@${data.author.username}` : "Creator";
      const title = data.description || "Ready to download";
      const thumb = data.thumbnail || "./logo.svg";
      const safeId = (data.id || Date.now()).toString().slice(-8);

      const buttons = [];
      if (data.videoUrl) {
        const href = buildProxyDownloadUrl(data.videoUrl, `downlo_${safeId}.mp4`);
        buttons.push(`<a class="btn btn-accent" href="${href}" download>Download MP4</a>`);
      }
      if (Array.isArray(data.images) && data.images.length > 0) {
        data.images.slice(0, 4).forEach((imgUrl, idx) => {
          const href = buildProxyDownloadUrl(imgUrl, `downlo_${safeId}_${idx + 1}.jpg`);
          const label = data.images.length > 1 ? `Photo ${idx + 1}` : "Download Photo";
          buttons.push(`<a class="btn btn-accent" href="${href}" download>${label}</a>`);
        });
      }
      if (data.audioUrl) {
        const href = buildProxyDownloadUrl(data.audioUrl, `downlo_${safeId}.mp3`);
        buttons.push(`<a class="btn btn-surface" href="${href}" download>Save Audio (MP3)</a>`);
      }

      resultBox.innerHTML = `
        <div class="web-result-row">
          <img class="web-thumb" src="${escapeHtml(thumb)}" alt="" />
          <div class="web-meta">
            <strong>${escapeHtml(author)}</strong>
            <p>${escapeHtml(title)}</p>
            <div class="web-dl-actions">${buttons.join("")}</div>
          </div>
        </div>
      `;
    } catch (err) {
      resultBox.innerHTML = `<p class="web-error">${escapeHtml(err.message)}</p>`;
    } finally {
      fetchBtn.disabled = false;
      fetchBtn.querySelector("span").textContent = "Fetch Media";
    }
  });
}
