/* Device-local storage: small state in localStorage, documents (PDF/images) in IndexedDB. */
(function () {
  const KEY = "trip:" + window.TRIP.id + ":state";

  function load() {
    try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { return {}; }
  }
  let state = load();

  function save() {
    try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) { /* storage full or blocked */ }
  }

  function get(path, fallback) {
    let cur = state;
    for (const k of path.split(".")) {
      if (cur == null || typeof cur !== "object" || !(k in cur)) return fallback;
      cur = cur[k];
    }
    return cur;
  }

  function set(path, value) {
    const keys = path.split(".");
    let cur = state;
    keys.slice(0, -1).forEach(k => {
      if (typeof cur[k] !== "object" || cur[k] === null) cur[k] = {};
      cur = cur[k];
    });
    if (value === undefined) delete cur[keys[keys.length - 1]];
    else cur[keys[keys.length - 1]] = value;
    save();
  }

  /* ---------- IndexedDB for documents ---------- */
  const DB_NAME = "trip-docs-" + window.TRIP.id;
  let dbPromise = null;
  function db() {
    if (!dbPromise) {
      dbPromise = new Promise((resolve, reject) => {
        if (!window.indexedDB) return reject(new Error("IndexedDB not available"));
        const req = indexedDB.open(DB_NAME, 1);
        req.onupgradeneeded = () => {
          const os = req.result.createObjectStore("docs", { keyPath: "id" });
          os.createIndex("owner", "owner");
        };
        req.onsuccess = () => resolve(req.result);
        req.onerror = () => reject(req.error);
      });
    }
    return dbPromise;
  }

  function tx(mode, fn) {
    return db().then(d => new Promise((resolve, reject) => {
      const t = d.transaction("docs", mode);
      const out = fn(t.objectStore("docs"));
      t.oncomplete = () => resolve(out && out.result !== undefined ? out.result : out);
      t.onerror = () => reject(t.error);
    }));
  }

  const docs = {
    add(owner, file) {
      const rec = { id: owner + ":" + Date.now() + ":" + Math.random().toString(36).slice(2, 7),
        owner, name: file.name, type: file.type, size: file.size, added: Date.now(), blob: file };
      return tx("readwrite", s => s.put(rec)).then(() => rec);
    },
    list(owner) {
      return db().then(d => new Promise((resolve, reject) => {
        const req = d.transaction("docs").objectStore("docs").index("owner").getAll(owner);
        req.onsuccess = () => resolve(req.result.sort((a, b) => a.added - b.added));
        req.onerror = () => reject(req.error);
      })).catch(() => []);
    },
    get(id) {
      return db().then(d => new Promise((resolve, reject) => {
        const req = d.transaction("docs").objectStore("docs").get(id);
        req.onsuccess = () => resolve(req.result);
        req.onerror = () => reject(req.error);
      }));
    },
    remove(id) { return tx("readwrite", s => s.delete(id)); }
  };

  window.Store = { get, set, docs };
})();
