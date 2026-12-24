// Keep reference photos offline. Live thumbnails always come from the provider.
(function (root) {
  const cache = new Map();
  const key = reg => String(reg || "").trim().toUpperCase();
  const https = url => typeof url === "string" && url.startsWith("https://");

  function archive(flight) {
    const reg = key(flight.registration);
    const catalog = root.AircraftPhotos;
    if (Object.hasOwn(catalog, reg) && catalog[reg].type === flight.aircraft_type) {
      return catalog[reg];
    }
    // Only use a substitute when both the operator and model match.
    if (flight.aircraft_type === "A306" && ["FedEx", "UPS"].includes(flight.operator)) {
      return {...catalog[flight.operator], reference:true};
    }
    if (flight.aircraft_type === "A21N" && /^Frontier\b/i.test(flight.operator)) {
      return {...catalog.N642FR, reference:true};
    }
    return null;
  }

  async function request(reg) {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 8000);
    try {
      const res = await fetch("https://api.planespotters.net/pub/photos/reg/" + encodeURIComponent(reg), {
        credentials:"omit", signal:controller.signal, referrerPolicy:"origin"
      });
      if (!res.ok) return null;
      const {photos} = await res.json();
      for (const p of photos || []) {
        const src = p.thumbnail_large?.src || p.thumbnail?.src;
        if (https(src) && https(p.link) && p.photographer) {
          return {src, link:p.link, author:p.photographer};
        }
      }
    } catch { /* A photo failure must never interrupt a scan. */ }
    finally { clearTimeout(timeout); }
    return null;
  }

  function lookup(registration) {
    const reg = key(registration);
    if (!/^[A-Z0-9-]{2,16}$/.test(reg)) return Promise.resolve(null);
    const entry = cache.get(reg);
    if (entry && entry.expires > Date.now()) return entry.pending;
    const item = {pending:request(reg), expires:Date.now()+3600000};
    cache.set(reg, item);
    item.pending.then(photo => { if (!photo) item.expires = Date.now()+60000; });
    if (cache.size > 300) cache.delete(cache.keys().next().value);
    return item.pending;
  }

  root.FlightPhotos = {archive, lookup};
})(typeof window === "undefined" ? module.exports : window);
