// Hosted mode uses the visitor's own network. No private tunnels or shared FR24 proxy.
(function (root) {
  const points = {
    PVD:[41.724,-71.428], BOS:[42.365,-71.01], BDL:[41.939,-72.683], JFK:[40.64,-73.779],
    LGA:[40.777,-73.873], EWR:[40.69,-74.174], PHL:[39.872,-75.241], IAD:[38.944,-77.456],
    DCA:[38.852,-77.038], MIA:[25.796,-80.287], FLL:[26.072,-80.153], MCO:[28.431,-81.309],
    ATL:[33.64,-84.427], ORD:[41.974,-87.907], DFW:[32.897,-97.04], DEN:[39.856,-104.674],
    LAX:[33.943,-118.408], SFO:[37.619,-122.375], SEA:[47.45,-122.31], XIY:[34.447,108.752],
    PEK:[40.08,116.584], PKX:[39.51,116.41], PVG:[31.143,121.805], SHA:[31.198,121.336],
    CAN:[23.392,113.299], SZX:[22.639,113.811], CTU:[30.578,103.947], TFU:[30.31,104.44],
    CKG:[29.72,106.642], HGH:[30.23,120.434], NKG:[31.742,118.862], TAO:[36.362,120.088], XMN:[24.544,118.128]
  };
  const rules = {"tails": {"N248AK": ["Boeing 100 Years Strong", "Alaska Airlines"], "N265AK": ["Honoring Those Who Serve (2016)", "Alaska Airlines"], "N280AK": ["Kevin Durant Photo", "Alaska Airlines"], "N296AK": ["Chief Football Officer / Russell Wilson", "Alaska Airlines"], "N318AS": ["We’re Going to Disneyland Resort", "Alaska Airlines"], "N403AS": ["Spirit of Education", "Alaska Airlines"], "N453AS": ["Go Russell! Champions Never Rest", "Alaska Airlines"], "N486AS": ["oneworld Livery", "Alaska Airlines"], "N491AS": ["oneworld Livery", "Alaska Airlines"], "N492AS": ["Our Commitment / UNCF", "Alaska Airlines"], "N493AS": ["More to Love / Virgin America Merger", "Alaska Airlines"], "N512AS": ["Spirit of Seattle / Dreamliner Colors", "Alaska Airlines"], "N519AS": ["Disney-Pixar Incredibles 2", "Alaska Airlines"], "N537AS": ["Pixar Pier - Follow us to Disneyland Resort", "Alaska Airlines"], "N538AS": ["Disneyland Resort Star Wars Galaxy’s Edge", "Alaska Airlines"], "N548AS": ["Fly & Ski Snowbird", "Alaska Airlines"], "N559AS": ["Xáat Kwáani / Salmon People Livery", "Alaska Airlines"], "N560AS": ["Spirit of the Islands", "Alaska Airlines"], "N562AS": ["Hawaiian Lei Tail", "Alaska Airlines"], "N565AS": ["Mickey’s Toontown Express - Follow us to Disneyland", "Alaska Airlines"], "N568AS": ["Employee Powered", "Alaska Airlines"], "N569AS": ["Starliner 75 Retrojet", "Alaska Airlines"], "N570AS": ["Honoring Those Who Serve (2019)", "Alaska Airlines"], "N584AS": ["Hawaiian Lei Tail", "Alaska Airlines"], "N589AS": ["Disney Pixar Toy Story 4", "Alaska Airlines"], "N592AS": ["Hawaiian Lei Tail", "Alaska Airlines"], "N596AS": ["Tiana’s Bayou Adventure Flyer", "Alaska Airlines"], "N806AK": ["Honoring Those Who Serve (2024)", "Alaska Airlines"], "N854VA": ["Pride in the Skies / Fly with Pride", "Alaska Airlines"], "N913AK": ["The Gift of Travel", "Alaska Airlines"], "N915AK": ["Seattle Kraken", "Alaska Airlines"], "N924VA": ["San Francisco Giants Logojet", "Alaska Airlines"], "N926VA": ["More to Love", "Alaska Airlines"], "N927VA": ["More to Love", "Alaska Airlines"], "N932AK": ["West Coast Wonders", "Alaska Airlines"], "N933AK": ["Seattle Kraken", "Alaska Airlines"], "N936AK": ["Lou Seal / San Francisco Giants", "Alaska Airlines"], "N162AA": ["Stand Up To Cancer", "American Airlines"], "N167AN": ["Flagship Valor", "American Airlines"], "N174AA": ["oneworld Livery", "American Airlines"], "N343AN": ["oneworld Livery", "American Airlines"], "N395AN": ["oneworld Livery", "American Airlines"], "N578UW": ["US Airways Heritage Livery", "American Airlines"], "N579UW": ["Allegheny Heritage Livery", "American Airlines"], "N580UW": ["America West Heritage Livery", "American Airlines"], "N581UW": ["Piedmont Heritage Livery", "American Airlines"], "N582UW": ["PSA Heritage Livery", "American Airlines"], "N735AT": ["Flagship DFW", "American Airlines"], "N791AN": ["oneworld Livery", "American Airlines"], "N796AN": ["oneworld Livery", "American Airlines"], "N837NN": ["oneworld Livery", "American Airlines"], "N838NN": ["oneworld Livery", "American Airlines"], "N915NN": ["TWA Heritage Livery", "American Airlines"], "N916NN": ["Reno Air Heritage Livery", "American Airlines"], "N917NN": ["AirCal Heritage Livery", "American Airlines"], "N919NN": ["oneworld Livery", "American Airlines"], "N921NN": ["Bare Metal Livery", "American Airlines"], "N951AA": ["Astrojet Retro Livery", "American Airlines"], "N3758Y": ["SkyTeam Livery", "Delta Air Lines"], "N3761R": ["SkyTeam Livery", "Delta Air Lines"], "N381DN": ["SkyTeam Livery", "Delta Air Lines"], "N391DN": ["Thank You Plane", "Delta Air Lines"], "N411DX": ["Team USA / Beijing 2022 Livery", "Delta Air Lines"], "N521DN": ["Team USA / Paris 2024 Livery", "Delta Air Lines"], "N522DZ": ["Team USA / LA28 Livery", "Delta Air Lines"], "N527DN": ["100 Years Livery", "Delta Air Lines"], "N531DN": ["Team USA / Milano Cortina 2026 Livery", "Delta Air Lines"], "N589DT": ["100 Years Livery", "Delta Air Lines"], "N844MH": ["SkyTeam Livery", "Delta Air Lines"], "N845MH": ["Breast Cancer Research Foundation / Pink Delta", "Delta Air Lines"], "N304JB": ["Blueprint Livery", "JetBlue"], "N510JB": ["DIRECTV On Board", "JetBlue"], "N531JL": ["Blue Finest", "JetBlue"], "N537JT": ["Wicked Blue", "JetBlue"], "N561JB": ["Cloudtop Cruiser", "JetBlue"], "N569JB": ["10th Anniversary", "JetBlue"], "N586JB": ["I ♥ Blue York", "JetBlue"], "N595JB": ["Lucky Blue / Boston Celtics", "JetBlue"], "N598JB": ["Bluemanity / 15th Anniversary", "JetBlue"], "N605JB": ["Blue Monster / Boston Red Sox", "JetBlue"], "N615JB": ["Blue Bravest", "JetBlue"], "N623JB": ["JetBlue Vacations", "JetBlue"], "N632JB": ["Bear Force One", "JetBlue"], "N633JB": ["BK Blue", "JetBlue"], "N643JB": ["Brewing Altitude", "JetBlue"], "N648JB": ["JetBlue Vacations", "JetBlue"], "N651JB": ["Yahoo! BlackBerry", "JetBlue"], "N655JB": ["Blue 100", "JetBlue"], "N657JB": ["Yo Soy Boricua", "JetBlue"], "N658JB": ["Woo-Hoo JetBlue", "JetBlue"], "N706JB": ["This Peacock Can Fly", "JetBlue"], "N709JB": ["Fly-Fi / Exede Internet", "JetBlue"], "N746JB": ["New York Jets Updated Logojet", "JetBlue"], "N763JB": ["What’s Old is Blue Again", "JetBlue"], "N775JB": ["Vets in Blue (2022)", "JetBlue"], "N779JB": ["Real Salt Lake", "JetBlue"], "N809JB": ["JetBlue for Good", "JetBlue"], "N970JB": ["BlueUnity Tailfin", "JetBlue"], "N14102": ["Her Art Here / New York-New Jersey", "United Airlines"], "N14106": ["Her Art Here / California", "United Airlines"], "N24988": ["The Future is SAF", "United Airlines"], "N44550": ["100 Years Anniversary Marking", "United Airlines"], "N475UA": ["Friend Ship / Stars and Bars Retro Livery", "United Airlines"], "N75435": ["Continental Heritage Livery", "United Airlines"]}, "types": ["A124", "A225", "A306", "A342", "A343", "A345", "A346", "A388", "A3ST", "A400", "AN12", "AN22", "AN24", "AN26", "AN32", "AN72", "AN74", "B741", "B742", "B743", "B744", "B748", "B74S", "BLCF", "C135", "C17", "C295", "C30J", "C5M", "C919", "IL76", "K35E", "K35R"], "military": ["CNV", "EVAC", "IAM", "NAF", "RCH", "RRR"]};
  const cache = new Map();
  const iso = t => t ? new Date(t*1000).toISOString() : null;
  function stamp(t,zone) {
    if (!t) return "";
    const date = new Date(t*1000);
    try {
      const fmt = new Intl.DateTimeFormat("en-CA",{timeZone:zone?.name || "UTC",
        year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit",
        hourCycle:"h23",timeZoneName:"short"});
      const d=Object.fromEntries(fmt.formatToParts(date).map(x=>[x.type,x.value]));
      return d.year+"-"+d.month+"-"+d.day+" "+d.hour+":"+d.minute+" ("+d.timeZoneName+")";
    } catch { return date.toISOString().slice(0,16).replace("T"," ")+" (UTC)"; }
  }
  function match(reg,type,op,icao,hour) {
    const key = reg.replace(/[ -]/g,"").toUpperCase();
    const record = Object.hasOwn(rules.tails,key) ? rules.tails[key] : null;
    const livery = op.match(/\(([^)]+)\)/)?.[1] || record?.[0] || "";
    const reasons = [];
    if (livery) reasons.push("Special livery: "+livery);
    if (rules.types.includes(type)) reasons.push("Rare aircraft type: "+type);
    if (rules.military.includes(icao)) reasons.push("Military operator ICAO: "+icao);
    const score = 50*reasons.length - (hour>=3 && hour<6 ? 15 : 0);
    if (score<50) return null;
    const tail=encodeURIComponent(reg.toLowerCase());
    return {registration:reg,aircraft_type:type,operator:op || record?.[1] || "",
      operator_display:op.split(" (")[0] || record?.[1] || "",reasons,score,livery_name:livery,
      links:{fr24:reg?"https://www.flightradar24.com/data/aircraft/"+tail:null,
        jetphotos:reg?"https://www.jetphotos.com/registration/"+encodeURIComponent(reg):null}};
  }
  function read(packet,airport) {
    const code=packet?.result?.request?.code;
    const board=packet?.result?.response?.airport?.pluginData?.schedule;
    if (!code || code.toUpperCase()!==airport || ![board?.arrivals,board?.departures].some(x=>Array.isArray(x?.data))) throw Error("invalid_schedule");
    return board;
  }
  function schedule(packets,airport,now=Date.now()/1000) {
    const flights=[], observations=[], seen=new Set();
    let scanned=0;
    for(const packet of packets) {
      const board=read(packet,airport);
      for (const movement of ["arrival","departure"]) for(const {flight:f} of board[movement+"s"]?.data || []) {
        const s=f?.time?.scheduled, e=f?.time?.estimated;
        const at=e?.[movement] || f?.time?.real?.[movement] || (movement==="arrival" && f?.time?.other?.eta) || s?.[movement];
        if (!at || at<now || at>now+86400) continue;
        const dep=f.airport?.origin,arr=f.airport?.destination;
        const local=stamp(at,(movement==="arrival"?arr:dep)?.timezone);
        const fn=f.identification?.number?.default || f.identification?.callsign || "";
        const reg=f.aircraft?.registration || "";
        const key=movement+"|"+(f.identification?.row || fn+"|"+(s?.[movement] || at)+"|"+(fn ? "" : reg));
        if(seen.has(key)) continue;
        seen.add(key); scanned++;
        observations.push([f.aircraft?.model?.code || "", reg, s?.[movement], key]);
        const data=match(reg,f.aircraft?.model?.code || "",f.airline?.name || "",f.airline?.code?.icao || "",Number(local.slice(11,13)));
        if(!data) continue;
        if(fn) data.links.fr24="https://www.flightradar24.com/data/flights/"+encodeURIComponent(fn.toLowerCase());
        flights.push({...data,source:"schedule",movement,flight_number:fn,origin:dep?.code?.iata,
          destination:arr?.code?.iata,primary_time:iso(at),primary_time_local:local,
          scheduled_departure_local:stamp(s?.departure,dep?.timezone),scheduled_arrival_local:stamp(s?.arrival,arr?.timezone),
          estimated_departure_local:stamp(e?.departure,dep?.timezone),estimated_arrival_local:stamp(e?.arrival,arr?.timezone)});
      }
    }
    return {airport,flights,observations,scanned,count:flights.length,queried_at:iso(now)};
  }
  function nearby(packet,airport) {
    const rows=packet?.ac || packet?.aircraft;
    if(!Array.isArray(rows)) throw Error("no_feed");
    const now=Date.now()/1000;
    const stampTime=Number(packet.now) > 1e12 ? packet.now/1000 : Number(packet.now);
    if(stampTime && Math.abs(now-stampTime)>300) throw Error("stale");
    const flights=[], observations=[];
    let scanned=0;
    for(const a of rows) {
      if (a.seen>120 || a.seen_pos>120) continue;
      scanned++;
      observations.push([a.t, a.r]);
      const fn=(a.flight || "").trim();
      const data=match(a.r || "",a.t || "",a.ownOp || "",fn.slice(0,3),-1);
      if(!data) continue;
      const time=(stampTime || now)-(a.seen||0);
      const height=Number.isFinite(a.alt_baro)?a.alt_baro.toLocaleString("en-US")+" ft":a.alt_baro==="ground"?"GND":"—";
      flights.push({...data,flight_number:fn,source:"live",movement:"nearby",origin:airport,
        destination:height,primary_time:iso(time),primary_time_local:stamp(time),primary_time_label:"time"});
    }
    return {airport,flights,observations,scanned,count:flights.length,nearby:true,queried_at:iso(stampTime||now)};
  }
  const boardURL=(airport,page=1)=>"https://api.flightradar24.com/common/v1/airport.json?format=json&code="+encodeURIComponent(airport)+"&limit=100&page="+page;
  async function get(url,signal) {
    const response=await fetch(url,{signal,credentials:"omit",referrerPolicy:"no-referrer"});
    if(!response.ok) throw Error(String(response.status));
    return response.json();
  }
  async function scan(airport) {
    const previous=cache.get(airport);
    if(previous && Date.now()-previous.at<(previous.data.nearby?30000:300000))
      return {...previous.data,cached:true,cache_age_seconds:Math.floor((Date.now()-previous.at)/1000)};
    let data;
    const controller=new AbortController();
    const timeout=setTimeout(()=>controller.abort(),18000);
    try {
      const packets=[await get(boardURL(airport),controller.signal)];
      const board=read(packets[0],airport);
      const pages=Math.max(1,board.arrivals?.page?.total||1,board.departures?.page?.total||1);
      for(let n=2;n<=Math.min(12,pages);n++) {
        try { const packet=await get(boardURL(airport,n),controller.signal);read(packet,airport);packets.push(packet); }
        catch { break; }
      }
      data=schedule(packets,airport);
      if(packets.length<pages) data.partial=packets.length+"/"+pages;
    } catch {
      const point=points[airport.replace(/^K(?=[A-Z]{3}$)/,"")];
      if(!point) throw Error("no_feed");
      const live=new AbortController();
      const stop=setTimeout(()=>live.abort(),10000);
      try {
        const url="https://api.adsb.lol/v2/lat/"+point[0]+"/lon/"+point[1]+"/dist/25";
        data=nearby(await get(url,live.signal),airport);
      } finally { clearTimeout(stop); }
    } finally { clearTimeout(timeout); }
    cache.set(airport,{at:Date.now(),data});
    return data;
  }
  root.FlightWatch={scan,schedule,nearby,boardURL};
})(typeof window==="undefined"?module.exports:window);
