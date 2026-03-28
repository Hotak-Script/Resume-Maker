const themes = [
  { id: "executive-edge", name: "Executive Edge", layout: "classic", font: "Georgia, serif", accent: "#0f766e", bg: "#f6fbfa", panel: "#fff", text: "#0f172a", muted: "#475569" },
  { id: "urban-slate", name: "Urban Slate", layout: "split", font: "Segoe UI, sans-serif", accent: "#334155", bg: "#f8fafc", panel: "#fff", text: "#0b1220", muted: "#526075" },
  { id: "creative-bloom", name: "Creative Bloom", layout: "banner", font: "Trebuchet MS, sans-serif", accent: "#db2777", bg: "#fff7fb", panel: "#fff", text: "#3f0b2d", muted: "#7d355f" },
  { id: "tech-grid", name: "Tech Grid", layout: "modern", font: "Consolas, monospace", accent: "#2563eb", bg: "#f5f9ff", panel: "#fff", text: "#0f172a", muted: "#334155" },
  { id: "minimal-ivory", name: "Minimal Ivory", layout: "minimal", font: "Cambria, serif", accent: "#6b7280", bg: "#fffef8", panel: "#fff", text: "#1f2937", muted: "#4b5563" },
  { id: "royal-navy", name: "Royal Navy", layout: "classic", font: "Verdana, sans-serif", accent: "#1d4ed8", bg: "#f4f7ff", panel: "#fff", text: "#111827", muted: "#334155" },
  { id: "forest-pro", name: "Forest Pro", layout: "timeline", font: "Palatino Linotype, serif", accent: "#166534", bg: "#f5fcf6", panel: "#fff", text: "#082f1f", muted: "#365344" },
  { id: "sunset-pop", name: "Sunset Pop", layout: "banner", font: "Lucida Sans, sans-serif", accent: "#ea580c", bg: "#fff8f3", panel: "#fff", text: "#431407", muted: "#7c2d12" },
  { id: "charcoal-pro", name: "Charcoal Pro", layout: "split", font: "Arial, sans-serif", accent: "#111827", bg: "#f3f4f6", panel: "#fff", text: "#0f172a", muted: "#4b5563" },
  { id: "aqua-fresh", name: "Aqua Fresh", layout: "modern", font: "Tahoma, sans-serif", accent: "#0e7490", bg: "#f3fcff", panel: "#fff", text: "#083344", muted: "#155e75" },
  { id: "plum-editorial", name: "Plum Editorial", layout: "timeline", font: "Garamond, serif", accent: "#7e22ce", bg: "#fcf8ff", panel: "#fff", text: "#2e1065", muted: "#6b21a8" },
  { id: "mono-compact", name: "Mono Compact", layout: "compact", font: "Courier New, monospace", accent: "#374151", bg: "#f9fafb", panel: "#fff", text: "#111827", muted: "#4b5563" }
];

const ids = [
  "fullName", "title", "email", "phone", "location", "website", "summary", "skills",
  "expCompany", "expRole", "expPeriod", "expPoints", "eduSchool", "eduDegree", "eduPeriod", "projName", "projDesc"
];

const SOCIAL_PLATFORMS = [
  { key: "youtube", label: "YouTube", domains: ["youtube.com", "youtu.be"], iconUrl: "https://cdn.simpleicons.org/youtube/FF0000" },
  { key: "tiktok", label: "TikTok", domains: ["tiktok.com"], iconUrl: "https://cdn.simpleicons.org/tiktok/000000" },
  { key: "whatsapp", label: "WhatsApp", domains: ["whatsapp.com", "wa.me"], iconUrl: "https://cdn.simpleicons.org/whatsapp/25D366" },
  { key: "github", label: "GitHub", domains: ["github.com"], iconUrl: "https://cdn.simpleicons.org/github/181717" },
  { key: "facebook", label: "Facebook", domains: ["facebook.com", "fb.com"], iconUrl: "https://cdn.simpleicons.org/facebook/1877F2" },
  { key: "instagram", label: "Instagram", domains: ["instagram.com"], iconUrl: "https://cdn.simpleicons.org/instagram/E4405F" },
  { key: "linkedin", label: "LinkedIn", domains: ["linkedin.com"], iconUrl: "https://cdn.simpleicons.org/linkedin/0A66C2" },
  { key: "x", label: "X", domains: ["x.com", "twitter.com"], iconUrl: "https://cdn.simpleicons.org/x/000000" }
];

const DEFAULT_PLATFORM = {
  key: "link",
  label: "Link",
  domains: [],
  iconSvg: `<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M10.59 13.41a1 1 0 0 1 0-1.41l2.82-2.82a3 3 0 0 1 4.24 4.24l-1.41 1.41a3 3 0 0 1-4.24 0 1 1 0 1 0-1.41 1.41 5 5 0 0 0 7.07 0l1.41-1.41a5 5 0 0 0-7.07-7.07L9.17 10.6a1 1 0 0 0 1.42 1.41z"/><path fill="currentColor" d="M13.41 10.59a1 1 0 0 1 0 1.41l-2.82 2.82a3 3 0 0 1-4.24-4.24l1.41-1.41a3 3 0 0 1 4.24 0 1 1 0 1 0 1.41-1.41 5 5 0 0 0-7.07 0L4.93 9.17A5 5 0 1 0 12 16.24l2.83-2.83a1 1 0 0 0-1.42-1.41z"/></svg>`
};

const state = {
  theme: themes[0].id,
  socials: [{ id: "social-1", url: "https://github.com/" }],
  customSections: [],
  nextSocialId: 2,
  nextSectionId: 1,
  darkMode: false
};

function esc(str) {
  return String(str || "").replace(/[&<>'\"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", "\"": "&quot;", "'": "&#39;" }[c] || c));
}

function getVal(id) {
  return document.getElementById(id).value.trim();
}

function applyMode() {
  document.body.classList.toggle("dark-mode", state.darkMode);
  const modeBtn = document.getElementById("modeToggleBtn");
  modeBtn.textContent = state.darkMode ? "Light Mode" : "Dark Mode";
}

function sanitizeFileName(value) {
  return String(value || "resume")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "") || "resume";
}

async function downloadResumePdf() {
  const btn = document.getElementById("downloadBtn");
  const resumeEl = document.getElementById("resume");
  const originalText = btn.textContent;

  if (!window.html2canvas || !window.jspdf || !resumeEl) {
    alert("PDF library failed to load. Please check internet connection and retry.");
    return;
  }

  btn.disabled = true;
  btn.classList.add("is-loading");
  btn.textContent = "Downloading...";

  try {
    const width = Math.max(1, resumeEl.scrollWidth);
    const height = Math.max(1, resumeEl.scrollHeight);
    const preferredScale = Math.max(1.6, window.devicePixelRatio || 1.8);
    const maxPixels = 16000000;
    const safeScale = Math.min(preferredScale, Math.sqrt(maxPixels / (width * height)));
    const primaryScale = Math.max(1.2, safeScale);

    const captureResume = async (scale, safeMode) => window.html2canvas(resumeEl, {
      scale,
      useCORS: true,
      allowTaint: false,
      logging: false,
      foreignObjectRendering: false,
      backgroundColor: "#ffffff",
      imageTimeout: 20000,
      onclone: (doc) => {
        const clonedResume = doc.getElementById("resume");
        if (!clonedResume) return;

        clonedResume.querySelectorAll(".icon-badge").forEach((badge) => {
          if (badge.querySelector("img")) badge.innerHTML = DEFAULT_PLATFORM.iconSvg;
        });

        if (!safeMode) return;

        // Fallback mode: simplify heavy styles for maximum html2canvas compatibility.
        clonedResume.style.boxShadow = "none";
        clonedResume.style.border = "1px solid #cbd5e1";
        clonedResume.querySelectorAll(".entry").forEach((el) => {
          el.style.boxShadow = "none";
          el.style.border = "1px solid #cbd5e1";
        });
        clonedResume.querySelectorAll(".chips li").forEach((el) => {
          el.style.border = "1px solid #cbd5e1";
          el.style.background = "#f1f5f9";
        });
        clonedResume.querySelectorAll("*").forEach((el) => {
          el.style.filter = "none";
          el.style.backdropFilter = "none";
        });
      }
    });

    let canvas;
    try {
      canvas = await captureResume(primaryScale, false);
    } catch (primaryError) {
      console.warn("Primary PDF capture failed, retrying safe mode:", primaryError);
      const fallbackScale = Math.max(1.1, Math.min(1.6, primaryScale));
      canvas = await captureResume(fallbackScale, true);
    }

    const { jsPDF } = window.jspdf;
    const pdf = new jsPDF({ orientation: "p", unit: "pt", format: "a4", compress: true });

    const pageWidth = pdf.internal.pageSize.getWidth();
    const pageHeight = pdf.internal.pageSize.getHeight();
    const margin = 18;
    const printableWidth = pageWidth - margin * 2;
    const printableHeight = pageHeight - margin * 2;
    const pixelsPerPt = canvas.width / printableWidth;
    const pageHeightPx = Math.floor(printableHeight * pixelsPerPt);
    let renderedPx = 0;
    let pageIndex = 0;

    while (renderedPx < canvas.height) {
      const sliceHeightPx = Math.min(pageHeightPx, canvas.height - renderedPx);
      const pageCanvas = document.createElement("canvas");
      pageCanvas.width = canvas.width;
      pageCanvas.height = sliceHeightPx;

      const ctx = pageCanvas.getContext("2d");
      if (!ctx) throw new Error("Failed to get 2D canvas context");
      ctx.drawImage(
        canvas,
        0,
        renderedPx,
        canvas.width,
        sliceHeightPx,
        0,
        0,
        canvas.width,
        sliceHeightPx
      );

      const imgData = pageCanvas.toDataURL("image/png", 1.0);
      const imgHeightPt = sliceHeightPx / pixelsPerPt;

      if (pageIndex > 0) pdf.addPage();
      pdf.addImage(imgData, "PNG", margin, margin, printableWidth, imgHeightPt, undefined, "FAST");

      renderedPx += sliceHeightPx;
      pageIndex += 1;
    }

    const fileName = `${sanitizeFileName(getVal("fullName"))}-resume.pdf`;
    pdf.save(fileName);
  } catch (error) {
    console.error("PDF generation failed:", error);
    alert("Unable to generate a PDF. Please try again.");
  } finally {
    btn.disabled = false;
    btn.classList.remove("is-loading");
    btn.textContent = originalText;
  }
}

function platformForUrl(urlValue) {
  const value = String(urlValue || "").toLowerCase();
  return SOCIAL_PLATFORMS.find((platform) => platform.domains.some((domain) => value.includes(domain))) || DEFAULT_PLATFORM;
}

function platformIconMarkup(platform) {
  if (platform.iconUrl) {
    return `<img src="${platform.iconUrl}" alt="${platform.label} logo" loading="eager" crossorigin="anonymous" referrerpolicy="no-referrer" />`;
  }
  return platform.iconSvg;
}

function renderThemeButtons() {
  const wrap = document.getElementById("themeList");
  wrap.innerHTML = "";

  themes.forEach((t) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "theme" + (state.theme === t.id ? " active" : "");
    button.style.setProperty("--accent", t.accent);
    button.innerHTML = `<strong>${t.name}</strong><small>${t.layout}</small>`;
    button.onclick = () => {
      state.theme = t.id;
      renderThemeButtons();
      render();
    };
    wrap.appendChild(button);
  });
}

function renderSocialInputs() {
  const wrap = document.getElementById("socialList");
  wrap.innerHTML = "";

  state.socials.forEach((item) => {
    const platform = platformForUrl(item.url);
    const row = document.createElement("div");
    row.className = "card dynamic-row";
    row.dataset.socialRow = item.id;
    row.innerHTML = `
      <label>
        Social Link
        <div class="grid2" style="grid-template-columns: 34px 1fr;">
          <span class="icon-badge" data-social-icon="${item.id}" title="${platform.label}">${platformIconMarkup(platform)}</span>
          <input data-social-input="${item.id}" value="${esc(item.url)}" placeholder="https://..." />
        </div>
      </label>
      <button class="btn btn-light" type="button" data-social-delete="${item.id}">Delete</button>
    `;
    wrap.appendChild(row);
  });
}

function updateSocialRowIcon(id, value) {
  const iconEl = document.querySelector(`[data-social-icon="${id}"]`);
  if (!iconEl) return;
  const platform = platformForUrl(value);
  iconEl.title = platform.label;
  iconEl.innerHTML = platformIconMarkup(platform);
}

function renderSocialPreview() {
  const validSocials = state.socials.filter((item) => item.url.trim());
  const socialSection = document.getElementById("socialPreviewSection");
  socialSection.style.display = validSocials.length ? "block" : "none";

  document.getElementById("pvSocial").innerHTML = validSocials
    .map((item) => {
      const platform = platformForUrl(item.url);
      return `<li class="social-preview-item"><span class="icon-badge" title="${platform.label}">${platformIconMarkup(platform)}</span><span>${esc(item.url)}</span></li>`;
    })
    .join("");
}

function renderCustomSectionInputs() {
  const wrap = document.getElementById("customSectionList");
  wrap.innerHTML = "";

  state.customSections.forEach((section) => {
    const row = document.createElement("div");
    row.className = "card dynamic-row";
    row.innerHTML = `
      <div>
        <label>
          Section Title
          <input class="custom-title-input" data-section-title="${section.id}" value="${esc(section.title)}" placeholder="Awards" />
        </label>
        <label>
          Section Content
          <textarea rows="3" data-section-content="${section.id}" placeholder="Write your details...">${esc(section.content)}</textarea>
        </label>
      </div>
      <button class="btn btn-light" type="button" data-section-delete="${section.id}">Delete</button>
    `;
    wrap.appendChild(row);
  });
}

function renderCustomSectionsPreview() {
  const customWrap = document.getElementById("pvCustomSections");
  customWrap.innerHTML = state.customSections
    .filter((item) => item.title.trim() || item.content.trim())
    .map((item) => `
      <section>
        <h3>${esc(item.title || "Custom Section")}</h3>
        <div class="entry">${esc(item.content).replace(/\n/g, "<br>")}</div>
      </section>
    `)
    .join("");
}

function removeRowWithAnimation(container, selector, onDone) {
  const row = container.closest(selector);
  if (!row) {
    onDone();
    return;
  }

  let done = false;
  const finish = () => {
    if (done) return;
    done = true;
    onDone();
  };

  row.classList.add("removing");
  row.addEventListener("animationend", finish, { once: true });
  setTimeout(finish, 320);
}

function render() {
  const theme = themes.find((item) => item.id === state.theme) || themes[0];
  const resume = document.getElementById("resume");

  resume.style.setProperty("--accent", theme.accent);
  resume.style.setProperty("--bg", theme.bg);
  resume.style.setProperty("--panel", theme.panel);
  resume.style.setProperty("--text", theme.text);
  resume.style.setProperty("--muted", theme.muted);
  resume.style.setProperty("--font", theme.font);
  resume.className = "layout-" + theme.layout;

  document.getElementById("pvName").textContent = getVal("fullName");
  document.getElementById("pvTitle").textContent = getVal("title");
  document.getElementById("pvMeta").textContent = [
    getVal("email"),
    getVal("phone"),
    getVal("location"),
    getVal("website")
  ].filter(Boolean).join(" | ");
  document.getElementById("pvSummary").textContent = getVal("summary");

  const skills = getVal("skills").split(",").map((item) => item.trim()).filter(Boolean);
  document.getElementById("pvSkills").innerHTML = skills.map((item) => `<li>${esc(item)}</li>`).join("");

  const points = getVal("expPoints").split("\n").map((item) => item.trim()).filter(Boolean);
  document.getElementById("pvExperience").innerHTML = `
    <article class="entry">
      <div class="head"><strong>${esc(getVal("expRole"))}</strong><span class="muted">${esc(getVal("expPeriod"))}</span></div>
      <p class="muted">${esc(getVal("expCompany"))}</p>
      <ul>${points.map((item) => `<li>${esc(item)}</li>`).join("")}</ul>
    </article>`;

  document.getElementById("pvEducation").innerHTML = `
    <article class="entry">
      <div class="head"><strong>${esc(getVal("eduDegree"))}</strong><span class="muted">${esc(getVal("eduPeriod"))}</span></div>
      <p class="muted">${esc(getVal("eduSchool"))}</p>
    </article>`;

  document.getElementById("pvProjects").innerHTML = `
    <article class="entry">
      <strong>${esc(getVal("projName"))}</strong>
      <p>${esc(getVal("projDesc"))}</p>
    </article>`;

  renderSocialPreview();
  renderCustomSectionsPreview();
}

function attachBaseListeners() {
  ids.forEach((id) => {
    document.getElementById(id).addEventListener("input", render);
  });

  document.getElementById("addSocialBtn").addEventListener("click", () => {
    state.socials.push({ id: `social-${state.nextSocialId++}`, url: "" });
    renderSocialInputs();
    renderSocialPreview();
  });

  document.getElementById("socialList").addEventListener("input", (event) => {
    const id = event.target.dataset.socialInput;
    if (!id) return;

    const current = state.socials.find((item) => item.id === id);
    if (!current) return;

    current.url = event.target.value;
    updateSocialRowIcon(id, current.url);
    renderSocialPreview();
  });

  document.getElementById("socialList").addEventListener("click", (event) => {
    const id = event.target.dataset.socialDelete;
    if (!id) return;

    removeRowWithAnimation(event.target, ".dynamic-row", () => {
      state.socials = state.socials.filter((item) => item.id !== id);
      renderSocialInputs();
      renderSocialPreview();
    });
  });

  document.getElementById("addSectionBtn").addEventListener("click", () => {
    state.customSections.push({ id: `section-${state.nextSectionId++}`, title: "New Section", content: "" });
    renderCustomSectionInputs();
    renderCustomSectionsPreview();
  });

  document.getElementById("customSectionList").addEventListener("input", (event) => {
    const titleId = event.target.dataset.sectionTitle;
    const contentId = event.target.dataset.sectionContent;

    if (titleId) {
      const section = state.customSections.find((item) => item.id === titleId);
      if (!section) return;
      section.title = event.target.value;
      renderCustomSectionsPreview();
      return;
    }

    if (contentId) {
      const section = state.customSections.find((item) => item.id === contentId);
      if (!section) return;
      section.content = event.target.value;
      renderCustomSectionsPreview();
    }
  });

  document.getElementById("customSectionList").addEventListener("click", (event) => {
    const id = event.target.dataset.sectionDelete;
    if (!id) return;

    removeRowWithAnimation(event.target, ".dynamic-row", () => {
      state.customSections = state.customSections.filter((item) => item.id !== id);
      renderCustomSectionInputs();
      renderCustomSectionsPreview();
    });
  });

  document.getElementById("downloadBtn").addEventListener("click", downloadResumePdf);

  document.getElementById("modeToggleBtn").addEventListener("click", () => {
    state.darkMode = !state.darkMode;
    localStorage.setItem("resume-builder-mode", state.darkMode ? "dark" : "light");
    applyMode();
  });

  document.getElementById("resetBtn").addEventListener("click", () => {
    document.getElementById("fullName").value = "Your Name";
    document.getElementById("title").value = "Frontend Developer";
    document.getElementById("email").value = "you@example.com";
    document.getElementById("phone").value = "+92 300 0000000";
    document.getElementById("location").value = "Karachi, Pakistan";
    document.getElementById("website").value = "portfolio.com";
    document.getElementById("summary").value = "Result-driven developer with modern web app experience and strong responsive UI skills.";
    document.getElementById("skills").value = "HTML, CSS, JavaScript, React, Git, Responsive Design";
    document.getElementById("expCompany").value = "ABC Software House";
    document.getElementById("expRole").value = "Frontend Developer";
    document.getElementById("expPeriod").value = "2023 - Present";
    document.getElementById("expPoints").value = "Built reusable UI components.\nImproved mobile responsiveness.\nCollaborated with backend for API integration.";
    document.getElementById("eduSchool").value = "University Name";
    document.getElementById("eduDegree").value = "BS Computer Science";
    document.getElementById("eduPeriod").value = "2019 - 2023";
    document.getElementById("projName").value = "Resume Builder";
    document.getElementById("projDesc").value = "A multi-theme resume maker that works in browser and supports print-to-PDF.";

    state.theme = themes[0].id;
    state.socials = [{ id: "social-1", url: "https://github.com/" }];
    state.customSections = [];
    state.nextSocialId = 2;
    state.nextSectionId = 1;

    renderThemeButtons();
    renderSocialInputs();
    renderCustomSectionInputs();
    render();
  });
}

state.darkMode = localStorage.getItem("resume-builder-mode") === "dark";
attachBaseListeners();
applyMode();
renderThemeButtons();
renderSocialInputs();
renderCustomSectionInputs();
render();
requestAnimationFrame(() => {
  document.body.classList.add("app-ready");
});
