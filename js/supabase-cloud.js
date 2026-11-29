(function () {
  const SUPABASE_URL = "https://sunygyjszqfxcwkatqdn.supabase.co";
  const SUPABASE_KEY = "sb_publishable_fPDEu2gae27T40AvFBtRxw_XvGQe...";
  const TABLE = "gelombang_users";
  const SESSION_KEY = "kiwify.sb_user.v1";
  const CLOUD_STATE_KEY = "kiwify.sb_state.v1";

  let cloudUser = null;
  let useSupabase = false;

  try {
    const saved = JSON.parse(localStorage.getItem(SESSION_KEY) || "null");
    if (saved && saved.id && saved.username) cloudUser = saved;
  } catch (e) {}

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

  function saveSessionUser(u) {
    cloudUser = u;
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

  async function checkPhpAvailable() {
    try {
      const r = await fetch("api/api.php?action=ping", { cache: "no-store" });
      if (!r.ok) return false;
      const j = await r.json();
      return !!(j && j.ok);
    } catch (e) {
      return false;
    }
  }

  window.api = async function (action, opts = {}) {
    if (action === "ping") {
      const phpOk = await checkPhpAvailable();
      if (phpOk) {
        useSupabase = false;
        const r = await fetch("api/api.php?action=ping", opts);
        return r.json();
      }
      useSupabase = true;
      if (typeof SERVER !== "undefined") SERVER = true;
      if (typeof USER !== "undefined") USER = cloudUser;
      return { ok: true, cloud: "supabase", user: cloudUser };
    }

    if (!useSupabase) {
      const r = await fetch("api/api.php?action=" + encodeURIComponent(action), opts);
      const data = await r.json();
      if (!r.ok || (data && data.ok === false)) {
        throw new Error((data && data.error) || ("Server error " + r.status));
      }
      return data;
    }

    const body = opts && opts.body ? JSON.parse(opts.body) : {};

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
      const u = { id: row.id, username: row.username };
      saveSessionUser(u);
      writeCloudCache(null);
      if (typeof USER !== "undefined") USER = u;
      return { ok: true, user: u };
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
      const u = { id: match.id, username: match.username };
      saveSessionUser(u);
      if (match.state && Object.keys(match.state).length > 0) {
        writeCloudCache(match.state);
      } else {
        writeCloudCache(null);
      }
      if (typeof USER !== "undefined") USER = u;
      return { ok: true, user: u };
    }

    if (action === "logout") {
      saveSessionUser(null);
      writeCloudCache(null);
      if (typeof USER !== "undefined") USER = null;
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

    if (action === "call_signal") {
      const sender = cloudUser || (typeof USER !== "undefined" ? USER : null);
      if (!sender || !sender.id) return { ok: true };
      const toId = String(body.toId || "").trim();
      const signal = body.signal || null;
      if (!toId || !signal) return { ok: true };
      await sbRequest("call_signals", {
        method: "POST",
        headers: { "Prefer": "return=minimal" },
        body: JSON.stringify({
          from_id: String(sender.id),
          to_id: toId,
          signal: { ...signal, fromId: String(sender.id) }
        })
      });
      return { ok: true };
    }

    if (action === "call_poll") {
      const receiver = cloudUser || (typeof USER !== "undefined" ? USER : null);
      if (!receiver || !receiver.id) return { ok: true, signals: [] };
      const me = encodeURIComponent(String(receiver.id));
      const rows = await sbRequest(
        `call_signals?select=id,from_id,signal&to_id=eq.${me}&order=id.asc&limit=30`
      );
      const list = Array.isArray(rows) ? rows : [];
      if (list.length) {
        const ids = list.map((r) => r.id).filter((x) => x !== undefined && x !== null);
        if (ids.length) {
          await sbRequest(`call_signals?id=in.(${ids.join(",")})`, {
            method: "DELETE",
            headers: { "Prefer": "return=minimal" }
          }).catch(() => {});
        }
      }
      return {
        ok: true,
        signals: list.map((r) => ({
          id: r.id,
          fromId: String((r.signal && r.signal.fromId) || r.from_id || ""),
          ...(r.signal || {})
        }))
      };
    }

    return { ok: true };
  };

  window.addEventListener("DOMContentLoaded", () => {
    if (typeof window.applyState === "function" && !window.__sbStatePatched) {
      window.__sbStatePatched = true;
      const origApplyState = window.applyState;
      window.applyState = function (d) {
        const cached = useSupabase && cloudUser ? readCloudCache() : null;
        origApplyState(d || cached);
      };
    }

    if (typeof window.save === "function" && !window.__sbSavePatched) {
      window.__sbSavePatched = true;
      const origSave = window.save;
      window.save = function () {
        if (typeof origSave === "function") origSave();
        if (!useSupabase || !cloudUser || typeof S === "undefined") return;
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
          theme: S.theme,
          edits: typeof editsForSave === "function" ? editsForSave() : S.edits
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
    }

    const observer = new MutationObserver(() => {
      if (useSupabase) {
        if (typeof SERVER !== "undefined" && !SERVER) SERVER = true;
        if (typeof USER !== "undefined" && !USER && cloudUser) USER = cloudUser;
        const st = document.getElementById("srv-status");
        if (st) {
          st.textContent = cloudUser
            ? `● Cloud aktif (@${cloudUser.username})`
            : "● Cloud aktif (Supabase)";
          st.classList.add("on");
        }
        if (typeof window.renderAuthBtn === "function") window.renderAuthBtn();
      }
    });
    observer.observe(document.body, { childList: true, subtree: true });
  });
})();