if ("serviceWorker" in navigator) (async () => {
  try {
    await loadPython(); // Python first, extra packages afterwards
    await navigator.serviceWorker.register("sw.js");
    await navigator.serviceWorker.ready;
    if (!navigator.serviceWorker.controller) await new Promise(r => navigator.serviceWorker.addEventListener("controllerchange", r, { once: true }));
    for (const f of await (await fetch("pyodide/offline-files.json")).json()) {
      const r = await fetch("pyodide/" + f); if (!r.ok) throw new Error(f); await r.arrayBuffer();
    }
    toast("Ready to use offline");
  } catch { toast("Offline download incomplete. Reopen while online."); }
})();
