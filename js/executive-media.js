/* ==========================================================================
   EXECUTIVE THEME & MEDIA METADATA CONTROLLER
   ========================================================================== */

(function () {
  "use strict";

  const THEME_STORAGE_KEY = "kiwindut_executive_theme_v1";
  const MEDIA_STORAGE_KEY = "kiwindut_executive_media_v1";

  const DEFAULT_MEDIA = {
    coverUrl: "",
    trackTitle: "",
    artistName: "",
    albumName: "",
    genreOrYear: "",
    notes: ""
  };

  function loadTheme() {
    try {
      const saved = localStorage.getItem(THEME_STORAGE_KEY);
      if (saved === "day" || saved === "night") return saved;
    } catch (_) {}
    return "night";
  }

  function applyTheme(mode) {
    const normalized = mode === "day" ? "day" : "night";
    const root = document.documentElement;
    const body = document.body;

    root.setAttribute("data-theme", normalized);
    if (body) {
      body.setAttribute("data-theme", normalized);
      body.classList.toggle("theme-day", normalized === "day");
      body.classList.toggle("light-mode", normalized === "day");
      body.classList.toggle("mode-siang", normalized === "day");
      body.classList.toggle("theme-night", normalized === "night");
      body.classList.toggle("dark-mode", normalized === "night");
      body.classList.toggle("mode-malam", normalized === "night");
    }

    try {
      localStorage.setItem(THEME_STORAGE_KEY, normalized);
    } catch (_) {}

    updateThemeButtonUI(normalized);
    window.dispatchEvent(
      new CustomEvent("kiwindut:themechange", { detail: { theme: normalized } })
    );
  }

  function toggleTheme() {
    const current = document.documentElement.getAttribute("data-theme") || loadTheme();
    applyTheme(current === "night" ? "day" : "night");
  }

  function loadMedia() {
    try {
      const raw = localStorage.getItem(MEDIA_STORAGE_KEY);
      if (!raw) return { ...DEFAULT_MEDIA };
      return { ...DEFAULT_MEDIA, ...JSON.parse(raw) };
    } catch (_) {
      return { ...DEFAULT_MEDIA };
    }
  }

  function saveMedia(data) {
    const merged = { ...DEFAULT_MEDIA, ...data };
    try {
      localStorage.setItem(MEDIA_STORAGE_KEY, JSON.stringify(merged));
    } catch (_) {}
    applyMediaToDOM(merged);
    window.dispatchEvent(
      new CustomEvent("kiwindut:mediachange", { detail: { media: merged } })
    );
    return merged;
  }

  function setTextIfFound(selectors, value) {
    if (!value || !value.trim()) return;
    for (const sel of selectors) {
      const el = document.querySelector(sel);
      if (el && !el.closest("#exec-media-modal-backdrop") && !el.closest("#exec-control-dock")) {
        el.textContent = value.trim();
        return;
      }
    }
  }

  function setImageIfFound(selectors, src) {
    if (!src || !src.trim()) return;
    for (const sel of selectors) {
      const el = document.querySelector(sel);
      if (
        el &&
        el.tagName === "IMG" &&
        !el.closest("#exec-media-modal-backdrop") &&
        !el.closest("#exec-control-dock")
      ) {
        el.src = src.trim();
        return;
      }
    }
  }

  function applyMediaToDOM(media) {
    const m = media || loadMedia();

    setImageIfFound(
      [
        "[data-exec-cover]",
        ".exec-cover",
        ".album-cover img",
        ".track-cover img",
        ".cover-art img",
        ".now-playing img",
        ".player-cover img",
        "#album-cover",
        "#track-cover",
        "#cover-img"
      ],
      m.coverUrl
    );

    setTextIfFound(
      [
        "[data-exec-track]",
        ".exec-track",
        ".track-title",
        ".song-title",
        ".now-playing-title",
        "#track-title",
        "#song-title"
      ],
      m.trackTitle
    );

    setTextIfFound(
      [
        "[data-exec-artist]",
        ".exec-artist",
        ".artist-name",
        ".track-artist",
        ".song-artist",
        "#artist-name",
        "#track-artist"
      ],
      m.artistName
    );

    setTextIfFound(
      [
        "[data-exec-album]",
        ".exec-album",
        ".album-name",
        ".album-title",
        "#album-name",
        "#album-title"
      ],
      m.albumName
    );

    setTextIfFound(
      [
        "[data-exec-meta]",
        ".exec-meta",
        ".track-meta",
        ".album-meta",
        "#track-meta"
      ],
      m.genreOrYear
    );
  }

  function updateThemeButtonUI(mode) {
    const btn = document.getElementById("exec-theme-toggle");
    if (!btn) return;
    if (mode === "day") {
      btn.textContent = "☀ Mode Siang";
      btn.setAttribute("aria-label", "Ganti ke Mode Malam");
    } else {
      btn.textContent = "☾ Mode Malam";
      btn.setAttribute("aria-label", "Ganti ke Mode Siang");
    }
  }

  function openModal() {
    const backdrop = document.getElementById("exec-media-modal-backdrop");
    if (!backdrop) return;
    const current = loadMedia();

    const coverInput = document.getElementById("exec-input-cover");
    const trackInput = document.getElementById("exec-input-track");
    const artistInput = document.getElementById("exec-input-artist");
    const albumInput = document.getElementById("exec-input-album");
    const metaInput = document.getElementById("exec-input-meta");
    const notesInput = document.getElementById("exec-input-notes");
    const previewImg = document.getElementById("exec-modal-preview");

    if (coverInput) coverInput.value = current.coverUrl || "";
    if (trackInput) trackInput.value = current.trackTitle || "";
    if (artistInput) artistInput.value = current.artistName || "";
    if (albumInput) albumInput.value = current.albumName || "";
    if (metaInput) metaInput.value = current.genreOrYear || "";
    if (notesInput) notesInput.value = current.notes || "";
    if (previewImg) {
      previewImg.src =
        current.coverUrl ||
        "data:image/svg+xml;utf8," +
          encodeURIComponent(
            '<svg xmlns="http://www.w3.org/2000/svg" width="120" height="120" viewBox="0 0 120 120"><rect width="120" height="120" rx="18" fill="#141c2b"/><circle cx="60" cy="60" r="26" fill="none" stroke="#e2be78" stroke-width="2.5"/><circle cx="60" cy="60" r="6" fill="#5eead4"/></svg>'
          );
    }

    backdrop.classList.add("is-open");
  }

  function closeModal() {
    const backdrop = document.getElementById("exec-media-modal-backdrop");
    if (backdrop) backdrop.classList.remove("is-open");
  }

  function buildUI() {
    if (document.getElementById("exec-control-dock")) return;

    const dock = document.createElement("div");
    dock.id = "exec-control-dock";
    dock.setAttribute("role", "region");
    dock.setAttribute("aria-label", "Kontrol Tampilan dan Media");

    const themeBtn = document.createElement("button");
    themeBtn.id = "exec-theme-toggle";
    themeBtn.type = "button";
    themeBtn.className = "exec-dock-btn";
    themeBtn.addEventListener("click", toggleTheme);

    const editBtn = document.createElement("button");
    editBtn.id = "exec-media-edit-btn";
    editBtn.type = "button";
    editBtn.className = "exec-dock-btn";
    editBtn.textContent = "✎ Edit Album / Artis / Lagu";
    editBtn.addEventListener("click", openModal);

    dock.appendChild(themeBtn);
    dock.appendChild(editBtn);
    document.body.appendChild(dock);

    const backdrop = document.createElement("div");
    backdrop.id = "exec-media-modal-backdrop";
    backdrop.innerHTML = `
      <div class="exec-modal-card" role="dialog" aria-modal="true" aria-labelledby="exec-modal-title">
        <div class="exec-modal-header">
          <h3 id="exec-modal-title" class="exec-modal-title">Edit Foto & Info Album, Artis, Lagu</h3>
          <button type="button" id="exec-modal-close" aria-label="Tutup">✕</button>
        </div>
        <form id="exec-media-form" class="exec-modal-body">
          <div class="exec-cover-preview-row">
            <img id="exec-modal-preview" class="exec-cover-preview" alt="Pratinjau Foto Cover" />
            <div class="exec-field" style="flex: 1;">
              <label for="exec-input-file">Unggah Foto (JPG / PNG / WebP)</label>
              <input type="file" id="exec-input-file" accept="image/*" />
            </div>
          </div>

          <div class="exec-field">
            <label for="exec-input-cover">Atau URL Foto / Cover</label>
            <input type="url" id="exec-input-cover" placeholder="https://contoh.com/cover.jpg" />
          </div>

          <div class="exec-grid-2">
            <div class="exec-field">
              <label for="exec-input-track">Judul Lagu</label>
              <input type="text" id="exec-input-track" placeholder="Nama lagu..." />
            </div>
            <div class="exec-field">
              <label for="exec-input-artist">Nama Artis</label>
              <input type="text" id="exec-input-artist" placeholder="Nama artis..." />
            </div>
          </div>

          <div class="exec-grid-2">
            <div class="exec-field">
              <label for="exec-input-album">Nama Album</label>
              <input type="text" id="exec-input-album" placeholder="Nama album..." />
            </div>
            <div class="exec-field">
              <label for="exec-input-meta">Genre / Tahun / Label</label>
              <input type="text" id="exec-input-meta" placeholder="Contoh: Synthwave · 2026" />
            </div>
          </div>

          <div class="exec-field">
            <label for="exec-input-notes">Catatan Tambahan</label>
            <textarea id="exec-input-notes" rows="2" placeholder="Catatan lagu, playlist, atau lirik singkat..."></textarea>
          </div>

          <div class="exec-modal-footer">
            <button type="button" id="exec-media-reset">Reset</button>
            <div class="exec-footer-right">
              <button type="button" id="exec-media-cancel">Batal</button>
              <button type="submit" class="primary" id="exec-media-save">Simpan Perubahan</button>
            </div>
          </div>
        </form>
      </div>
    `;
    document.body.appendChild(backdrop);

    backdrop.addEventListener("click", (e) => {
      if (e.target === backdrop) closeModal();
    });
    document.getElementById("exec-modal-close")?.addEventListener("click", closeModal);
    document.getElementById("exec-media-cancel")?.addEventListener("click", closeModal);

    document.getElementById("exec-input-file")?.addEventListener("change", (e) => {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        const dataUrl = String(reader.result || "");
        const coverInput = document.getElementById("exec-input-cover");
        const previewImg = document.getElementById("exec-modal-preview");
        if (coverInput) coverInput.value = dataUrl;
        if (previewImg) previewImg.src = dataUrl;
      };
      reader.readAsDataURL(file);
    });

    document.getElementById("exec-input-cover")?.addEventListener("input", (e) => {
      const val = e.target.value.trim();
      const previewImg = document.getElementById("exec-modal-preview");
      if (previewImg && val) previewImg.src = val;
    });

    document.getElementById("exec-media-reset")?.addEventListener("click", () => {
      saveMedia(DEFAULT_MEDIA);
      closeModal();
    });

    document.getElementById("exec-media-form")?.addEventListener("submit", (e) => {
      e.preventDefault();
      saveMedia({
        coverUrl: document.getElementById("exec-input-cover")?.value || "",
        trackTitle: document.getElementById("exec-input-track")?.value || "",
        artistName: document.getElementById("exec-input-artist")?.value || "",
        albumName: document.getElementById("exec-input-album")?.value || "",
        genreOrYear: document.getElementById("exec-input-meta")?.value || "",
        notes: document.getElementById("exec-input-notes")?.value || ""
      });
      closeModal();
    });

    document.addEventListener("click", (e) => {
      const target = e.target.closest("button, [role='button']");
      if (!target || target.closest("#exec-control-dock") || target.closest("#exec-media-modal-backdrop")) {
        return;
      }
      const idOrClass = `${target.id} ${target.className}`.toLowerCase();
      if (idOrClass.includes("theme") || idOrClass.includes("mode") || idOrClass.includes("day-night")) {
        setTimeout(() => {
          const isLight =
            document.body.classList.contains("light") ||
            document.body.classList.contains("light-mode") ||
            document.body.classList.contains("day") ||
            document.documentElement.getAttribute("data-theme") === "light";
          applyTheme(isLight ? "day" : "night");
        }, 20);
      }
    });
  }

  function init() {
    buildUI();
    applyTheme(loadTheme());
    applyMediaToDOM(loadMedia());
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }

  window.KiwindutExecutiveMedia = {
    setTheme: applyTheme,
    toggleTheme,
    getTheme: () => document.documentElement.getAttribute("data-theme") || loadTheme(),
    getMedia: loadMedia,
    saveMedia,
    openEditor: openModal,
    closeEditor: closeModal
  };
})();
