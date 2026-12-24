// Each observation is [aircraft type, registration, scheduled epoch seconds, movement ID].
// Only counts and pending type assignments are kept on this device.
(function (root) {
  const DAY = 86400;
  const PREFIX = "flight-watch:v1:";
  const norm = value => String(value || "").trim().toUpperCase();
  const tail = value => norm(value).replace(/[- ]/g, "");

  function distribution(observations) {
    const types = new Map(), tails = new Map();
    let known = 0;
    for (const [type, reg] of observations) {
      const model = norm(type), key = tail(reg);
      if (model) {
        known++;
        types.set(model, (types.get(model) || 0) + 1);
      }
      if (key) tails.set(key, (tails.get(key) || 0) + 1);
    }
    return {known, types, tails};
  }

  function updateHistory(storage, airport, observations, now) {
    const key = PREFIX + airport;
    const today = Math.floor(now / DAY);
    const saved = JSON.parse(storage.getItem(key) || "{}");
    const days = saved.days || {};
    const pending = new Map(saved.pending || []);
    for (const [model, , scheduled, id] of observations) {
      if (!id || !Number.isFinite(scheduled) || scheduled <= 0) continue;
      const day = Math.floor(scheduled / DAY);
      if (day < today || day > today + 1) continue;
      pending.set(id, [day, norm(model)]);
    }
    // A schedule may be read repeatedly before departure or have an aircraft swap.
    // Collapse it once, on the next UTC date. Never include future slots in history.
    for (const [id, [day, type]] of pending) {
      if (day >= today) continue;
      pending.delete(id);
      if (!type || day < today - 90) continue;
      const bucket = days[day] ||= {};
      bucket[type] = (bucket[type] || 0) + 1;
    }
    const types = new Map();
    for (const [day, bucket] of Object.entries(days)) {
      if (day < today - 90 || day >= today) {
        delete days[day];
        continue;
      }
      for (const [type, count] of Object.entries(bucket)) {
        types.set(type, (types.get(type) || 0) + count);
      }
    }
    storage.setItem(key, JSON.stringify({days, pending:[...pending]}));
    return {coverage:Object.keys(days).length, types};
  }

  function prepare(payload, now = Date.now()/1000) {
    const rows = payload.observations || payload.flights.map(f => [f.aircraft_type, f.registration]);
    const stats = distribution(rows);
    const scope = payload.sample ? "archive" : payload.nearby ? "nearby" :
      payload.imported ? "import" : payload.observations ? "board" : "matches";
    if (scope === "board") {
      try { stats.history = updateHistory(root.localStorage, payload.airport, rows, now); }
      catch { stats.history = null; } // Restricted storage must not break a scan.
    }
    return {...stats, scope};
  }

  function rarity(stats, flight) {
    const type = norm(flight.aircraft_type);
    const count = stats.types.get(type) || 0;
    return {type, count, total:stats.known, sameTail:stats.tails.get(tail(flight.registration)) || 0,
      percent:count && stats.known ? 100 * count / stats.known : null,
      past:stats.history?.coverage && type ? stats.history.types.get(type) || 0 : null};
  }

  root.FlightStats = {prepare, rarity, updateHistory,
    clear: airport => root.localStorage.removeItem(PREFIX + airport)};
})(typeof window === "undefined" ? module.exports : window);
