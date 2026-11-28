(function () {
  const SUPABASE_URL = "https://sunygyjszqfxcwkatqdn.supabase.co";
  const SUPABASE_KEY = "sb_publishable_fPDEu2gae27T40AvFBtRxw_XvGQe...";
  const TABLE = "gelombang_users";
  const SESSION_KEY = "gelombang.sb_user.v1";
  const CLOUD_STATE_KEY = "gelombang.sb_state.v1";

  function headers(extra = {}) {
    return {
      "apikey": SUPABASE_KEY,
      "Authorization": "Bearer " + SUPABASE_KEY,
      "Content-Type": "application/json",
      ...extra
    };
  }

  async function hashPassword(password) {
    const data = new TextEncoder().encode(password);
    const buf = await crypto.subtle.digest("SHA-256", data);
    return Array.from(new Uint8Array(buf))
      .map((b) => b.toString(16).padStart(2, "0"))
      .join("");
  }

  function loadSessionUser() {
    try {
      const u = JSON.parse(localStorage.getItem(SESSION_KEY) || "null");
      return u && u.id && u.username ? u : null;
    } catch (e) {
      return null;
    }
  }

  function saveSessionUser(u) {
    try {
      if (u) localStorage.setItem(SESSION_KEY, JSON.stringify(u));
      else localStorage.removeItem(SESSION_KEY);
    } catch (e) {}
  }

  function readCloudCache() {
    try {
      return JSON.parse(localStorage.getItem(CLOUD_STATE_KEY) || "null");
    } catch (e) {
      return null;
    }
  }

  function writeCloudCache(d) {
    try {
      if (d) localStorage.setItem(CLOUD_STATE_KEY, JSON.stringify(d));
      else localStorage.removeItem(CLOUD_STATE_KEY);
    } catch (e) {}
  }

  async function sbRequest(path, opts = {}) {
    const res = await fetch(`${SUPABASE_URL}/rest/v1/${path}`, {
      ...opts,
      headers: headers(opts.headers || {})
    });
    let json = null;
    try {
      json = await res.json();
    } catch (e) {}
    if (!res.ok) {
      const msg = (json && (json.message || json.error)) || `HTTP ${res.status}`;
      throw new Error(msg);
    }
    return json;
  }

  window.addEventListener("DOMContentLoaded", () => {
    if (typeof window.api !== "function" || typeof window.applyState !== "function") return;

    let cloudUser = loadSessionUser();
    const origApi = window.api;
    const origApplyState = window.applyState;
    const origSave = window.save;
    const origRenderAuthBtn = window.renderAuthBtn;

    window.applyState = function (d) {
      const cached = readCloudCache();
      origApplyState(d || cached);
    };

    window.save = function () {
      if (typeof origSave === "function") origSave();
      if (!cloudUser || typeof S === "undefined") return;
      const keep = (i) => !String(i).startsWith("u");
      const payload = {
        likes: [...S.likes].filter(keep),
        playlists: S.playlists.map((p) => ({ ...p, tracks: p.tracks.filter(keep) })),
        recent: S.recent.filter(keep),
        volume: S.volume,
        muted: S.muted,
        shuffle: S.shuffle,
        repeat: S.repeat,
        panel: S.panel,
        vizMode: S.vizMode,
        eq: S.eq,
        theme: S.theme
      };
      writeCloudCache(payload);
      clearTimeout(window.__sbSaveTimer);
      window.__sbSaveTimer = setTimeout(() => {
        sbRequest(`${TABLE}?id=eq.${encodeURIComponent(cloudUser.id)}`, {
          method: "PATCH",
          headers: { "Prefer": "return=minimal" },
          body: JSON.stringify({
            state: payload,
            updated_at: new Date().toISOString()
          })
        }).catch((err) => {
          if (typeof toast === "function") toast("Gagal simpan progres ke cloud: " + err.message);
        });
      }, 450);
    };

    window.api = async function (action, opts = {}) {
      let phpOk = false;
      try {
        const pingRes = await fetch("api/api.php?action=ping", { cache: "no-store" });
        if (pingRes.ok) {
          const pj = await pingRes.json();
          phpOk = !!(pj && pj.ok);
        }
      } catch (e) {
        phpOk = false;
      }

      if (phpOk) {
        return origApi(action, opts);
      }

      const body = opts && opts.body ? JSON.parse(opts.body) : {};

      if (action === "ping") {
        return { ok: true, cloud: "supabase", user: cloudUser };
      }

      if (action === "register") {
        const username = String(body.username || "").trim();
        const password = String(body.password || "");
        if (!/^[a-zA-Z0-9_]{3,24}$/.test(username)) {
          throw new Error("Username 3–24 karakter (huruf, angka, atau _).");
        }
        if (password.length < 4) {
          throw new Error("Password minimal 4 karakter.");
        }
        const existing = await sbRequest(
          `${TABLE}?select=id,username&username=ilike.${encodeURIComponent(username)}`
        );
        if (Array.isArray(existing) && existing.length > 0) {
          throw new Error("Username sudah digunakan.");
        }
        const password_hash = await hashPassword(password);
        const created = await sbRequest(TABLE, {
          method: "POST",
          headers: { "Prefer": "return=representation" },
          body: JSON.stringify({ username, password_hash, state: {} })
        });
        const row = Array.isArray(created) ? created[0] : created;
        cloudUser = { id: row.id, username: row.username };
        saveSessionUser(cloudUser);
        writeCloudCache(null);
        return { ok: true, user: cloudUser };
      }

      if (action === "login") {
        const username = String(body.username || "").trim();
        const password = String(body.password || "");
        const rows = await sbRequest(
          `${TABLE}?select=id,username,password_hash,state&username=ilike.${encodeURIComponent(username)}`
        );
        const passHash = await hashPassword(password);
        const match = (rows || []).find((r) => r.password_hash === passHash);
        if (!match) {
          throw new Error("Username atau password salah.");
        }
        cloudUser = { id: match.id, username: match.username };
        saveSessionUser(cloudUser);
        if (match.state && Object.keys(match.state).length > 0) {
          writeCloudCache(match.state);
        } else {
          writeCloudCache(null);
        }
        return { ok: true, user: cloudUser };
      }

      if (action === "logout") {
        cloudUser = null;
        saveSessionUser(null);
        writeCloudCache(null);
        return { ok: true };
      }

      if (action === "state") {
        if (!cloudUser) return { ok: true, state: null };
        const rows = await sbRequest(
          `${TABLE}?select=state&id=eq.${encodeURIComponent(cloudUser.id)}`
        );
        const st = rows && rows[0] ? rows[0].state : null;
        if (st && Object.keys(st).length > 0) {
          writeCloudCache(st);
          return { ok: true, state: st };
        }
        return { ok: true, state: readCloudCache() };
      }

      if (action === "save") {
        if (!cloudUser) return { ok: true };
        writeCloudCache(body);
        await sbRequest(`${TABLE}?id=eq.${encodeURIComponent(cloudUser.id)}`, {
          method: "PATCH",
          headers: { "Prefer": "return=minimal" },
          body: JSON.stringify({ state: body, updated_at: new Date().toISOString() })
        });
        return { ok: true };
      }

      if (action === "users") {
        const rows = await sbRequest(`${TABLE}?select=id,username&limit=100`);
        return { ok: true, users: rows || [] };
      }

      if (action === "songs") {
        return [];
      }

      if (action === "messages" || action === "send_msg") {
        throw new Error("Fitur pesan & unggah audio server butuh backend terpisah.");
      }

      return { ok: true };
    };

    const observer = new MutationObserver(() => {
      const st = document.getElementById("srv-status");
      if (st && st.textContent.includes("Mode offline")) {
        st.textContent = cloudUser
          ? `● Cloud aktif (@${cloudUser.username})`
          : "● Cloud aktif (Supabase)";
        st.classList.add("on");
      }
      if (typeof origRenderAuthBtn === "function") origRenderAuthBtn();
    });
    observer.observe(document.body, { childList: true, subtree: true });
  });
})();