const APP_CONFIG = window.APP_CONFIG || {};

function scanRequestUrl(airport) {
  const base = String(APP_CONFIG.apiBaseUrl || "").replace(/\/$/, "");
  const path = `/api/scan?airport=${encodeURIComponent(airport)}`;
  return base ? `${base}${path}` : path;
}

const AIRPORTS = [
  { code: "PVD", name: "Rhode Island T. F. Green International", city: "Providence", region: "Rhode Island, United States", aliases: ["tf green", "providence"] },
  { code: "BOS", name: "Boston Logan International", city: "Boston", region: "Massachusetts, United States", aliases: ["logan"] },
  { code: "BDL", name: "Bradley International", city: "Hartford", region: "Connecticut, United States", aliases: ["bradley"] },
  { code: "JFK", name: "John F. Kennedy International", city: "New York", region: "New York, United States", aliases: ["kennedy"] },
  { code: "LGA", name: "LaGuardia", city: "New York", region: "New York, United States", aliases: ["laguardia"] },
  { code: "EWR", name: "Newark Liberty International", city: "Newark", region: "New Jersey, United States", aliases: ["newark"] },
  { code: "PHL", name: "Philadelphia International", city: "Philadelphia", region: "Pennsylvania, United States", aliases: ["philly"] },
  { code: "IAD", name: "Washington Dulles International", city: "Washington", region: "Virginia, United States", aliases: ["dulles"] },
  { code: "DCA", name: "Ronald Reagan Washington National", city: "Washington", region: "District of Columbia, United States", aliases: ["reagan"] },
  { code: "MIA", name: "Miami International", city: "Miami", region: "Florida, United States", aliases: [] },
  { code: "FLL", name: "Fort Lauderdale-Hollywood International", city: "Fort Lauderdale", region: "Florida, United States", aliases: ["fort lauderdale"] },
  { code: "MCO", name: "Orlando International", city: "Orlando", region: "Florida, United States", aliases: [] },
  { code: "ATL", name: "Hartsfield-Jackson Atlanta International", city: "Atlanta", region: "Georgia, United States", aliases: ["hartsfield"] },
  { code: "ORD", name: "O'Hare International", city: "Chicago", region: "Illinois, United States", aliases: ["ohare", "o'hare"] },
  { code: "DFW", name: "Dallas Fort Worth International", city: "Dallas", region: "Texas, United States", aliases: ["fort worth"] },
  { code: "DEN", name: "Denver International", city: "Denver", region: "Colorado, United States", aliases: [] },
  { code: "LAX", name: "Los Angeles International", city: "Los Angeles", region: "California, United States", aliases: [] },
  { code: "SFO", name: "San Francisco International", city: "San Francisco", region: "California, United States", aliases: [] },
  { code: "SEA", name: "Seattle-Tacoma International", city: "Seattle", region: "Washington, United States", aliases: ["seatac", "sea tac"] },
  { code: "XIY", name: "Xi'an Xianyang International", city: "Xi'an", region: "Shaanxi, China", aliases: ["xian", "xi an", "xianyang", "西安", "咸阳"] },
  { code: "PEK", name: "Beijing Capital International", city: "Beijing", region: "Beijing, China", aliases: ["beijing", "capital", "北京", "首都机场"] },
  { code: "PKX", name: "Beijing Daxing International", city: "Beijing", region: "Beijing, China", aliases: ["beijing", "daxing", "北京", "大兴机场"] },
  { code: "PVG", name: "Shanghai Pudong International", city: "Shanghai", region: "Shanghai, China", aliases: ["shanghai", "pudong", "上海", "浦东"] },
  { code: "SHA", name: "Shanghai Hongqiao International", city: "Shanghai", region: "Shanghai, China", aliases: ["shanghai", "hongqiao", "上海", "虹桥"] },
  { code: "CAN", name: "Guangzhou Baiyun International", city: "Guangzhou", region: "Guangdong, China", aliases: ["guangzhou", "canton", "广州", "白云"] },
  { code: "SZX", name: "Shenzhen Bao'an International", city: "Shenzhen", region: "Guangdong, China", aliases: ["shenzhen", "baoan", "深圳", "宝安"] },
  { code: "CTU", name: "Chengdu Shuangliu International", city: "Chengdu", region: "Sichuan, China", aliases: ["chengdu", "shuangliu", "成都", "双流"] },
  { code: "TFU", name: "Chengdu Tianfu International", city: "Chengdu", region: "Sichuan, China", aliases: ["chengdu", "tianfu", "成都", "天府"] },
  { code: "CKG", name: "Chongqing Jiangbei International", city: "Chongqing", region: "Chongqing, China", aliases: ["chongqing", "重庆", "江北"] },
  { code: "HGH", name: "Hangzhou Xiaoshan International", city: "Hangzhou", region: "Zhejiang, China", aliases: ["hangzhou", "杭州", "萧山"] },
  { code: "NKG", name: "Nanjing Lukou International", city: "Nanjing", region: "Jiangsu, China", aliases: ["nanjing", "南京", "禄口"] },
  { code: "TAO", name: "Qingdao Jiaodong International", city: "Qingdao", region: "Shandong, China", aliases: ["qingdao", "青岛", "胶东"] },
  { code: "XMN", name: "Xiamen Gaoqi International", city: "Xiamen", region: "Fujian, China", aliases: ["xiamen", "厦门", "高崎"] },
];

const AIRLINE_ZH = {
  "Lufthansa": "汉莎航空",
  "Azores Airlines": "亚速尔航空",
  "Swiss": "瑞士国际航空",
  "UPS": "联合包裹航空",
  "FedEx": "联邦快递",
  "Air China": "中国国际航空",
  "Alaska Airlines": "阿拉斯加航空",
  "American Airlines": "美国航空",
  "British Airways": "英国航空",
  "Breeze Airways": "微风航空",
  "Cathay Pacific": "国泰航空",
  "China Airlines": "中华航空",
  "China Eastern": "中国东方航空",
  "China Eastern Airlines": "中国东方航空",
  "China Southern": "中国南方航空",
  "China Southern Airlines": "中国南方航空",
  "Delta Air Lines": "达美航空",
  "EVA Air": "长荣航空",
  "Frontier Airlines": "边疆航空",
  "Hainan Airlines": "海南航空",
  "Hong Kong Airlines": "香港航空",
  "JetBlue": "捷蓝航空",
  "Juneyao Air": "吉祥航空",
  "Shanghai Airlines": "上海航空",
  "Shenzhen Airlines": "深圳航空",
  "Sichuan Airlines": "四川航空",
  "Southwest Airlines": "西南航空",
  "Spirit Airlines": "精神航空",
  "Spring Airlines": "春秋航空",
  "United Airlines": "美联航",
  "Xiamen Air": "厦门航空",
};

const LIVERY_ZH = {
  "DIRECTV On Board": "DIRECTV 机上电视涂装",
  "Puerto Rico Livery": "波多黎各涂装",
  "Boston Celtics Livery": "波士顿凯尔特人队涂装",
  "First flight from Boston Livery": "波士顿首航纪念涂装",
  "Wanderlust Livery": "Wanderlust 旅行主题涂装",
  "Inspire Livery": "Inspire 主题涂装",
  "Jaragua the Ricord's Rock Iguana Livery": "岩鬣蜥 Jaragua 涂装",
  "Hugh the Manatee Livery": "海牛 Hugh 涂装",
  "Boston Bruins Livery": "波士顿棕熊队涂装",
  "BlueUnity Tailfin": "BlueUnity 尾翼",
  "Disneyland-Pixar Toy Story Livery": "迪士尼-皮克斯《玩具总动员》涂装",
  "First Mint Livery": "首航薄荷涂装",
  "Fly-Fi / Exede Internet": "Fly-Fi 网络涂装",
  "I ♥ NY Livery": "我爱纽约涂装",
  "JetBlue for Good Livery": "捷蓝公益涂装",
  "NY Jets Livery": "纽约喷气机队涂装",
  "Oneworld Livery": "寰宇一家涂装",
  "SkyTeam Livery": "天合联盟涂装",
  "Star Alliance Livery": "星空联盟涂装",
};

const COPY = {
  en: {
    brand: "Special Flight Watch",
    typePhoto: "Airline & type reference", loadingPhoto: "Loading photo",
    fullPhoto: "Open original photo", liveMode: "Live", resultsLabel: "Scan results",
    sampleButton: "Try sample airport", sampleHint: "40 matches · works offline",
    sample: "Sample", archive: "Archive", archiveDate: "BOS · 22–23 MAR 2026",
    archiveNote: "Saved watch list · 24 arrivals and 16 departures",
    archiveInfo: "Boston Logan sample · saved schedules, including estimates at scan time. No live queries.",
    archiveTitle: "Boston sample", resetSample: "Show all 40", exitSample: "Exit sample",
    caseJump: "Spotting notes ↓", caseTitle: "Spotting notes", openCSV: "BOS scan log ↗",
    liveryCase: "Special livery · 22 Mar 2026",
    liveryStory: "JetBlue for Good appeared four times at Logan. After B62066 from Fort Myers, the same A320 was due back from Washington as B61354 at 18:52 EDT.",
    liveryAction: "View all four flights →",
    typeCase: "Rare type · 22 Mar 2026",
    typeStory: "Two 747-400 alerts, one aircraft. The scan showed LH422 arriving at 14:44 EDT and the same jet scheduled back to Frankfurt as LH423 at 17:25.",
    typeAction: "View both flights →",
    divertCase: "Reported diversion · 20 Sep 2026",
    divertStory: "Munich-bound LH415 turned back over the Atlantic and landed in Boston. A nearby A380 is a clue. Check the original destination and confirmed landing before calling it a diversion.",
    divertAction: "Read the AeroCorner report ↗",
    method: "How frequency is calculated",
    scopeArchive: "Ratios use only the 40 archived matches, before filtering. The full Logan schedule was not saved. Each arrival and departure counts separately.",
    scopeBoard: "Type share uses all loaded movements with a known type, before watch-list and display filters. Arrivals and departures count separately. Incomplete boards only cover the pages read.",
    scopeImport: "Based on movements with known types in the selected files. Imports stay out of the 90-day history.",
    scopeNearby: "Based on aircraft with a known type in the current 25 NM snapshot, including overflights. Positions do not count as scheduled movements.",
    scopeMatches: "Based on the returned matches with known types only.",
    historyNote: "History is specific to this browser and airport. Scheduled movements are deduplicated and counted over the previous 90 UTC dates with the number of dates sampled. Coverage can be partial. Schedules do not confirm landings.",
    clearHistory: "Clear this airport’s history",
    freqArchive: "archive matches", freqBoard: "flights with known types", freqNearby: "nearby aircraft with known types", freqImport: "flights with known types in file", freqMatches: "matches with known types",
    freqType: "{type} · {n} of {total} {scope}", freqUnknown: "Aircraft type unavailable",
    freqTail: "{reg} occurs {n}× in this set", noTail: "Registration pending",
    freqPast: "Past 90 days · {n} scheduled movements of this type across {days} sampled dates",
    collecting: "90-day history · no past dates sampled yet", noStorage: "90-day history unavailable on this device",
    archiveCount: "{n} of 40 matches", watchType: "Watch-list type",
    headline: "Find unusual aircraft near an airport.",
    airportLabel: "Airport or city",
    scanButton: "Search",
    scanHint: "Search by city, airport name, or 3-letter airport code.",
    statusLabel: "Status",
    statusReady: "Ready",
    portableDownload: "Single HTML file (ZIP)",
    localDownload: "Download local app",
    onlineInfo: "Search the next 24 hours via FR24. If the browser cannot read the board, we check live positions within 25 NM.",
    nearbyInfo: "Nearby now · 25 NM. Schedule unavailable. Positions include overflights and do not confirm arrivals or departures.",
    nearby: "Nearby", seenAt: "Last seen", liveEmpty: "No tracked aircraft matched the watch list within 25 NM.",
    noCoverage: "No position reports in this area. Coverage may be limited.",
    no_feed: "No readable live data. Import a schedule below the search box or use the local app.",
    importTitle: "Import an FR24 schedule",
    importHelp: "Open the airport data, save the JSON and choose it here. You can select several pages for the same airport. Files stay on this device.",
    openBoard: "Open first page", fileLabel: "Imported", partial: "Pages {n}",
    importFailed: "Check that the file is a valid FR24 schedule for this airport.",
    importInfo: "Imported schedule · showing flights in the next 24 hours from the selected files only.",
    scheduleInfo: "FR24 schedule · next 24 hours. Times are local to each airport.",
    statusSearching: "Searching",
    statusComplete: "Complete",
    statusCached: "Cached",
    statusError: "Error",
    scanned: "{n} flights scanned",
    dns: "Cannot resolve the FR24 host. Check your DNS and internet connection.",
    network: "Could not connect to FR24. Check your network.",
    timeout: "FR24 took too long to respond. Try again later.",
    denied: "FR24 refused the request (403). Check whether you can open FR24 on this network.",
    upstream_limit: "FR24 has rate limited requests. Wait before retrying.",
    local_limit: "Local scan limit reached. Please wait one minute.",
    offline: "Cannot reach the local service. Run python run.py and open the address it prints.",
    invalid_schedule: "FR24 returned an unreadable schedule. Try again later.",
    airport: "Unknown airport. Check the IATA or ICAO code.",
    invalid_response: "Unexpected response. Open the address printed by python run.py.",
    statusInvalid: "Invalid",
    matchesLabel: "Matches",
    sourceLabel: "Data",
    boardEyebrow: "Current Board",
    noScanTitle: "No search yet",
    showLabel: "Show",
    allFlights: "All",
    arrivals: "Arrivals",
    departures: "Departures",
    airlineLabel: "Airline",
    allAirlines: "All airlines",
    sortLabel: "Sort",
    sortTimeAsc: "Earliest first",
    sortTimeDesc: "Latest first",
    sortAirlineAsc: "Airline A-Z",
    sortAirlineDesc: "Airline Z-A",
    sortAircraftAsc: "Aircraft A-Z",
    sortAircraftDesc: "Aircraft Z-A",
    sortRegAsc: "Tail A-Z",
    sortRegDesc: "Tail Z-A",
    emptyState: "Search for an airport to see unusual aircraft, special liveries, and rare types.",
    searchingTitle: "Searching {airport}",
    searchingBody: "Checking upcoming flights. This can take a few seconds.",
    noMatches: "No flights match the current filter.",
    airportNeeded: "Choose an airport",
    airportNeededBody: "Type a city, airport name, or airport code, then choose one of the suggestions.",
    searchErrorBody: "Could not search this airport right now. Check the airport code or choose one from the suggestions.",
    degradedBody: "Live flight data is temporarily unavailable. Please try again later.",
    statusDegraded: "Unavailable",
    unavailableTitle: "{airport} search unavailable",
    fallbackUnknown: "Unknown",
    fallbackNoReg: "No registration",
    fallbackNoPhoto: "No photo found",
    unnumberedFlight: "Flight",
    sourceSchedule: "Schedule",
    sourceLive: "Live",
    labelArrival: "Arrival",
    labelDeparture: "Departure",
    labelTime: "Time",
    timePending: "Time pending",
    details: "Details",
    scheduledDeparture: "Scheduled departure",
    estimatedDeparture: "Estimated departure",
    scheduledArrival: "Scheduled arrival",
    estimatedArrival: "Estimated arrival",
    whyListed: "Why listed",
    photos: "Photos",
    registration: "Registration",
    aircraft: "Aircraft",
    airline: "Airline",
    movement: "Direction",
    specialLivery: "Special livery",
    listedBecause: "Listed because it matched this watch list.",
  },
  zh: {
    sampleButton: "体验示例机场", sampleHint: "40 条记录 · 可离线使用",
    sample: "示例", archive: "存档", archiveDate: "BOS · 2026 年 3 月 22–23 日",
    archiveNote: "历史命中记录 · 24 班到达，16 班出发",
    archiveInfo: "波士顿洛根机场示例，展示扫描时保存的计划和预计时间。当前无需连接 FR24。",
    archiveTitle: "波士顿示例", resetSample: "查看全部 40 条", exitSample: "退出示例",
    caseJump: "查看案例 ↓", caseTitle: "拍机记录", openCSV: "查看 BOS 扫描原表 ↗",
    liveryCase: "特殊涂装 · 2026.03.22",
    liveryStory: "捷蓝公益涂装当天在波士顿出现了四条记录。错过从迈尔斯堡飞来的 B62066，还能等同一架 A320 从华盛顿返回，B61354 预计美东时间 18:52 到达。",
    liveryAction: "查看四个航段 →",
    typeCase: "罕见机型 · 2026.03.22",
    typeStory: "两条波音 747-400 提醒，指向同一架飞机。LH422 预计美东时间 14:44 到达波士顿，随后计划于 17:25 执飞 LH423 返回法兰克福。",
    typeAction: "查看往返航段 →",
    divertCase: "临时备降 · 公开报道 · 2026.09.20",
    divertStory: "原定飞往慕尼黑的汉莎 LH415 在大西洋上空折返，备降波士顿。看到附近出现 A380 时，可以核对原目的地和实际落地机场，区别备降与飞越。",
    divertAction: "查看 AeroCorner 报道 ↗",
    method: "这些频次怎么算？",
    scopeArchive: "样本只保留 40 条命中记录，占比以全部 40 条为分母，筛选不会改变占比。到达和出发各算一次。该比例不能代表波士顿全场。",
    scopeBoard: "占比按本次已读取且机型已知的全部进出港班次计算，先统计再筛选。到达和出发各算一次。若只读到部分页面，统计范围也只包含这些页。",
    scopeImport: "按所选文件中机型已知的班次统计，导入内容不计入 90 天历史。",
    scopeNearby: "按当前 25 海里内机型已知的飞机统计，含飞越航班。位置数据不计入机场时刻表历史。",
    scopeMatches: "仅按返回的命中记录中机型已知的班次统计。",
    historyNote: "历史仅保存在当前浏览器。按机场对计划班次去重，统计此前 90 个 UTC 日期，并列出有记录的天数。单日可能仅覆盖部分班次，实际起降以机场记录为准。",
    clearHistory: "清除该机场的本机历史",
    freqArchive: "存档记录", freqBoard: "已知机型班次", freqNearby: "附近已知机型", freqImport: "文件中已知机型班次", freqMatches: "已知机型命中",
    freqType: "{type} · {scope}中占 {n} / {total}", freqUnknown: "机型待定",
    freqTail: "本组记录中 {reg} 出现 {n} 次", noTail: "注册号待定",
    freqPast: "近 90 天 · 本机覆盖 {days} 天，记录该机型 {n} 个计划班次",
    collecting: "近 90 天 · 本机尚无往日记录", noStorage: "当前浏览器无法保存 90 天历史",
    archiveCount: "显示 {n} / 40 条命中", watchType: "关注机型",
    brand: "特殊航班观察",
    typePhoto: "同航司机型参考图", loadingPhoto: "正在加载照片",
    fullPhoto: "查看原图", liveMode: "实时", resultsLabel: "查询结果",
    headline: "查找机场附近值得拍的特殊飞机。",
    airportLabel: "机场或城市",
    scanButton: "搜索",
    scanHint: "可以输入城市、机场名，或三字机场码。",
    statusLabel: "状态",
    statusReady: "待搜索",
    portableDownload: "下载单文件版（ZIP）",
    localDownload: "下载 Python 版",
    onlineInfo: "优先查询 FR24 未来 24 小时时刻表。若浏览器无法读取，则查询机场周边 25 海里的实时飞机。",
    nearbyInfo: "当前仅显示机场周边 25 海里的实时飞机，包含飞越航班。未获取到时刻表，无法确认这些飞机是否在本场起降。",
    nearby: "附近", seenAt: "最后接收", liveEmpty: "25 海里内已接收到的飞机暂时没有命中观察名单。",
    noCoverage: "该区域未收到位置报告，可能存在覆盖盲区。",
    no_feed: "无法读取实时数据。可在搜索框下方导入时刻表，或下载本地版。",
    importTitle: "导入 FR24 时刻表",
    importHelp: "打开所选机场的数据，另存为 JSON 后在这里选择文件。可同时选择同一机场的多页数据，文件仅在本机解析。",
    openBoard: "打开第一页数据", fileLabel: "已导入", partial: "已读取 {n} 页",
    importFailed: "请检查文件是否为当前机场的 FR24 时刻表 JSON。",
    importInfo: "已导入时刻表，仅显示所选文件中未来 24 小时内的航班。",
    scheduleInfo: "FR24 未来 24 小时时刻表，时间为各机场当地时间。",
    statusSearching: "搜索中",
    statusComplete: "完成",
    statusCached: "缓存",
    statusError: "错误",
    scanned: "已扫描 {n} 个航班",
    dns: "无法解析 FR24 域名，请检查网络和 DNS 设置。",
    network: "本机无法连接 FR24，请检查网络。",
    timeout: "FR24 响应超时，请稍后重试。",
    denied: "FR24 拒绝了本次请求（403）。请确认当前网络能否打开 FR24。",
    upstream_limit: "FR24 已限制请求频率，请稍后再试。",
    local_limit: "已达到本机扫描频率上限，请等一分钟再查。",
    offline: "连接不到本机服务，请运行 python run.py，打开终端显示的网址。",
    invalid_schedule: "FR24 返回的时刻表格式异常，请稍后再试。",
    airport: "未找到机场，请检查三字码或四字码。",
    invalid_response: "服务响应格式不正确，请打开运行 python run.py 后显示的网址。",
    statusInvalid: "无效",
    matchesLabel: "结果",
    sourceLabel: "数据",
    boardEyebrow: "当前列表",
    noScanTitle: "还没有搜索",
    showLabel: "显示",
    allFlights: "全部",
    arrivals: "到达",
    departures: "出发",
    airlineLabel: "航司",
    allAirlines: "全部航司",
    sortLabel: "排序",
    sortTimeAsc: "从早到晚",
    sortTimeDesc: "从晚到早",
    sortAirlineAsc: "航司 A-Z",
    sortAirlineDesc: "航司 Z-A",
    sortAircraftAsc: "机型 A-Z",
    sortAircraftDesc: "机型 Z-A",
    sortRegAsc: "注册号 A-Z",
    sortRegDesc: "注册号 Z-A",
    emptyState: "搜索机场后，可以看到特殊涂装、稀有机型和其他值得关注的飞机。",
    searchingTitle: "正在搜索 {airport}",
    searchingBody: "正在检查未来航班，通常需要几秒钟。",
    noMatches: "当前筛选条件下没有结果。",
    airportNeeded: "请选择机场",
    airportNeededBody: "输入城市、机场名或机场码，然后从提示里选择机场。",
    searchErrorBody: "暂时无法搜索这个机场。请检查机场码，或从提示里选择一个机场。",
    degradedBody: "实时航班数据暂时不可用，请稍后再试。",
    statusDegraded: "不可用",
    unavailableTitle: "{airport} 暂时无法搜索",
    fallbackUnknown: "未知",
    fallbackNoReg: "暂无注册号",
    fallbackNoPhoto: "暂无照片",
    unnumberedFlight: "航班",
    sourceSchedule: "计划航班",
    sourceLive: "实时",
    labelArrival: "到达",
    labelDeparture: "出发",
    labelTime: "时间",
    timePending: "时间待定",
    details: "详情",
    scheduledDeparture: "计划出发",
    estimatedDeparture: "预计出发",
    scheduledArrival: "计划到达",
    estimatedArrival: "预计到达",
    whyListed: "入选原因",
    photos: "照片",
    registration: "注册号",
    aircraft: "机型",
    airline: "航司",
    movement: "方向",
    specialLivery: "特殊涂装",
    listedBecause: "因为命中了观察规则。",
  },
};

const hosted = APP_CONFIG.hosted || location.protocol === "https:" && !["localhost", "127.0.0.1", "[::1]"].includes(location.hostname);
const panel = document.querySelector("#onlinePanel");
panel.hidden = !hosted;
document.querySelector("#portableDownload").hidden = location.protocol === "file:";
const form = document.querySelector("#scanForm");
const input = document.querySelector("#airportInput");
const button = document.querySelector("#scanButton");
const languageToggle = document.querySelector("#languageToggle");
const suggestions = document.querySelector("#airportSuggestions");
const scopeAirport = document.querySelector("#scopeAirport");
const statusText = document.querySelector("#statusText");
const countText = document.querySelector("#countText");
const sourceText = document.querySelector("#sourceText");
const resultTitle = document.querySelector("#resultTitle");
const queryTime = document.querySelector("#queryTime");
const movementFilter = document.querySelector("#movementFilter");
const airlineFilter = document.querySelector("#airlineFilter");
const sortMode = document.querySelector("#sortMode");
const emptyState = document.querySelector("#emptyState");
const resultsList = document.querySelector("#resultsList");
const template = document.querySelector("#flightCardTemplate");

const airportPattern = /^[A-Za-z]{3,4}$/;
const board = document.querySelector("#board");
const sampleButton = document.querySelector("#sampleButton");
const archiveBar = document.querySelector("#archiveBar");
const clearHistory = document.querySelector("#clearHistory");
let sampleTail = "";
let previousBoard = null;
let currentPayload = null;
let currentLanguage = "en";

function t(key, params = {}) {
  let value = COPY[currentLanguage][key] || COPY.en[key] || key;
  Object.entries(params).forEach(([name, replacement]) => {
    value = value.replace(`{${name}}`, replacement);
  });
  return value;
}

function localizeAirline(name) {
  const raw = clean(name, "").trim();
  if (!raw || currentLanguage !== "zh") return raw;
  if (AIRLINE_ZH[raw]) return AIRLINE_ZH[raw];
  const normalized = normalizeAirlineName(raw);
  return AIRLINE_ZH[normalized] || raw;
}

function localizeLivery(name) {
  const raw = clean(name, "").trim();
  if (!raw || currentLanguage !== "zh") return raw;
  if (LIVERY_ZH[raw]) return LIVERY_ZH[raw];
  const withoutSuffix = raw.replace(/\s+livery$/i, "").trim();
  if (withoutSuffix !== raw) {
    const base = LIVERY_ZH[withoutSuffix] || withoutSuffix;
    return `${base}涂装`;
  }
  return raw;
}

function localizeOperator(raw) {
  const value = clean(raw, "").trim();
  if (!value || currentLanguage !== "zh") return value;
  const match = value.match(/^(.+?)\s*\(([^)]+)\)\s*$/);
  if (match) {
    return `${localizeAirline(match[1].trim())}（${localizeLivery(match[2].trim())}）`;
  }
  return localizeAirline(value);
}

function localizeReason(reason) {
  const raw = clean(reason, "").trim();
  const type = raw.match(/^Rare aircraft type:\s*(\w+)$/i);
  if (type) return t("watchType") + (currentLanguage === "zh" ? "：" : ": ") + type[1];
  if (!raw || currentLanguage !== "zh") return raw;
  if (/^Military operator ICAO:/i.test(raw)) return raw.replace(/^Military operator ICAO:/i, "军用运营方 ICAO 代码");
  const special = raw.match(/^Special livery:\s*(.+)$/i);
  if (special) return `${t("specialLivery")}：${localizeLivery(special[1].trim())}`;
  return raw;
}

function applyLanguage() {
  document.title = t("brand");
  document.querySelector(".scan-deck").setAttribute("aria-label", t("brand"));
  board.setAttribute("aria-label", t("resultsLabel"));
  document.querySelector("#scopeMode").textContent = currentPayload?.sample ? t("sample") : t("liveMode");
  renderCasePhotos();
  document.documentElement.lang = currentLanguage === "zh" ? "zh-Hans" : "en";
  document.body.classList.toggle("lang-zh", currentLanguage === "zh");
  document.querySelectorAll("[data-i18n]").forEach((node) => {
    node.textContent = t(node.dataset.i18n);
  });
  input.placeholder = currentLanguage === "zh"
    ? "试试 Providence、Boston、Xi'an、西安 或 PVD"
    : "Try Providence, Boston, Xi'an, or PVD";
  languageToggle.textContent = currentLanguage === "zh" ? "English" : "中文";
  if (!currentPayload) {
    statusText.textContent = t("statusReady");
    resultTitle.textContent = t("noScanTitle");
  } else {
    renderFlights(currentPayload, { preserveFilters: true });
  }
  if (hosted && !currentPayload) showSource({});
  if (currentPayload || document.activeElement !== input) suggestions.hidden = true;
  else renderSuggestions();
}

function showSource(payload) {
  if (!hosted) return;
  const note = payload.sample ? "archiveInfo" : payload.nearby ? "nearbyInfo" : payload.imported ? "importInfo" :
    payload.queried_at ? "scheduleInfo" : "onlineInfo";
  document.querySelector("#feedInfo").textContent = t(note) + (payload.partial ? " · "+t("partial",{n:payload.partial}) : "");
  const link = document.querySelector("#rawBoard");
  const code = resolveAirportCode(input.value);
  link.hidden = !code;
  if (code) link.href = window.FlightWatch.boardURL(code);
  movementFilter.disabled = Boolean(payload.nearby);
  if (payload.nearby) movementFilter.value = "all";
}

function setBusy(isBusy) {
  for (const action of document.querySelectorAll("[data-tail], #sampleButton, #resetSample, #exitSample")) {
    action.disabled = isBusy;
  }
  document.querySelector("#importFiles").disabled = isBusy;
  languageToggle.disabled = isBusy;
  button.disabled = isBusy;
  input.disabled = isBusy;
  document.body.classList.toggle("is-scanning", isBusy);
}

function setStatus(text, tone = "neutral") {
  statusText.textContent = text;
  statusText.dataset.tone = tone;
}

function clean(value, fallback = "Unknown") {
  if (value === null || value === undefined || value === "") return fallback;
  return String(value);
}

function normalizeSearchText(value) {
  return String(value || "")
    .trim()
    .toLowerCase()
    .replace(/[’']/g, "")
    .replace(/[^a-z0-9\u4e00-\u9fff]+/g, " ");
}

function findAirport(value) {
  const term = normalizeSearchText(value);
  if (!term) return null;
  return AIRPORTS.find((airport) => {
    const searchable = [
      airport.code,
      airport.city,
      airport.name,
      airport.region,
      ...airport.aliases,
    ].map(normalizeSearchText);
    return (
      searchable.some((item) => item === term) ||
      searchable.some((item) => item.replace(/\s+/g, "") === term.replace(/\s+/g, ""))
    );
  });
}

function matchingAirports(value) {
  const term = normalizeSearchText(value);
  if (!term) return AIRPORTS.slice(0, 5);
  return AIRPORTS.filter((airport) => {
    const searchable = [
      airport.code,
      airport.city,
      airport.name,
      airport.region,
      ...airport.aliases,
    ].map(normalizeSearchText);
    const compactTerm = term.replace(/\s+/g, "");
    return searchable.some((item) => {
      return item.includes(term) || item.replace(/\s+/g, "").includes(compactTerm);
    });
  }).slice(0, 7);
}

function resolveAirportCode(value) {
  const trimmed = value.trim();
  const airport = findAirport(trimmed);
  if (airport) return airport.code;
  if (airportPattern.test(trimmed)) return trimmed.toUpperCase();
  return null;
}

function renderSuggestions() {
  const matches = matchingAirports(input.value);
  suggestions.innerHTML = "";
  suggestions.hidden = matches.length === 0;
  matches.forEach((airport) => {
    const buttonEl = document.createElement("button");
    buttonEl.type = "button";
    buttonEl.className = "suggestion-row";
    buttonEl.innerHTML = `
      <span class="suggestion-main">
        <strong>${airport.name}</strong>
        <small>${airport.city} · ${airport.region}</small>
      </span>
      <span class="suggestion-code">${airport.code}</span>
    `;
    buttonEl.addEventListener("click", () => {
      input.value = airport.code;
      if (hosted) showSource(currentPayload || {});
      if (!currentPayload?.sample) scopeAirport.textContent = airport.code;
      suggestions.hidden = true;
      input.focus();
    });
    suggestions.append(buttonEl);
  });
}

function formatQueryTime(payload) {
  if (!payload.queried_at) return "";
  const date = new Date(payload.queried_at);
  if (Number.isNaN(date.getTime())) return payload.queried_at;
  return date.toLocaleString(currentLanguage === "zh" ? "zh-CN" : "en-US", {
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

function formatShortDateTime(value) {
  if (!value) return "";
  const match = String(value).match(
    /^(\d{4})-(\d{2})-(\d{2})\s+(\d{2}):(\d{2})(?::\d{2})?\s*(?:\(([^)]+)\))?$/
  );
  if (!match) return String(value).replace(/^\d{4}-/, "");

  const [, , monthRaw, dayRaw, hourRaw, minuteRaw, tzRaw] = match;
  const monthNames = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  const month = monthNames[Number(monthRaw) - 1] || monthRaw;
  const day = String(Number(dayRaw));
  const hour24 = Number(hourRaw);
  const suffix = hour24 >= 12 ? "PM" : "AM";
  const hour12 = hour24 % 12 || 12;
  const tz = tzRaw ? ` ${tzRaw}` : "";
  if (currentLanguage === "zh") {
    return `${Number(monthRaw)}月${Number(dayRaw)}日 ${hourRaw}:${minuteRaw}${tz}`;
  }
  return `${month} ${day}, ${hour12}:${minuteRaw} ${suffix}${tz}`;
}

function formatCompactDateTime(value) {
  const full = formatShortDateTime(value);
  return full.replace(/^([A-Z][a-z]{2})\s+(\d+),\s+/, "$1 $2 ");
}

function parseTime(value) {
  if (!value) return Number.POSITIVE_INFINITY;
  const time = new Date(value).getTime();
  return Number.isNaN(time) ? Number.POSITIVE_INFINITY : time;
}

function primaryTime(flight) {
  const movement = clean(flight.movement, "").toLowerCase();
  if (flight.primary_time || flight.primary_time_local) {
    return {
      label: clean(flight.primary_time_label, movement || "time"),
      display: formatCompactDateTime(flight.primary_time_local) || t("timePending"),
      sort: parseTime(flight.primary_time),
    };
  }
  if (movement === "departure") {
    return {
      label: "departure",
      display:
        formatCompactDateTime(flight.estimated_departure_local || flight.scheduled_departure_local) ||
        t("timePending"),
      sort: parseTime(flight.estimated_departure || flight.scheduled_departure),
    };
  }
  if (movement === "arrival") {
    return {
      label: "arrival",
      display:
        formatCompactDateTime(flight.estimated_arrival_local || flight.scheduled_arrival_local) ||
        t("timePending"),
      sort: parseTime(flight.estimated_arrival || flight.scheduled_arrival),
    };
  }
  return {
    label: "time",
    display:
      formatCompactDateTime(
        flight.estimated_departure_local ||
          flight.scheduled_departure_local ||
          flight.estimated_arrival_local ||
          flight.scheduled_arrival_local
      ) ||
      t("timePending"),
    sort: parseTime(
      flight.estimated_departure ||
        flight.scheduled_departure ||
        flight.estimated_arrival ||
        flight.scheduled_arrival
    ),
  };
}

function routeEndpoint(flight, key) {
  if (key === "origin") return clean(flight.origin, "----");
  return clean(flight.destination, "----");
}

function matchTitle(flight) {
  const reasons = flight.reasons || [];
  const livery = flight.livery_name || flight.livery_airline;
  const type = flight.aircraft_type;
  const military = reasons.find((reason) => /military|operator/i.test(reason));
  const special = reasons.find((reason) => /livery/i.test(reason));
  const sep = currentLanguage === "zh" ? "：" : ": ";

  if (livery) return `${t("specialLivery")}${sep}${localizeLivery(livery)}`;
  if (military) return localizeReason(military);
  if (special) return localizeReason(special);
  if (type) return `${t("watchType")}${sep}${type}`;
  return localizeReason(reasons[0]) || "Rule match";
}

function matchDescription(flight) {
  const reasons = flight.reasons || [];
  const title = matchTitle(flight).toLowerCase();
  if (flight.livery_description) {
    const localized = localizeOperator(flight.livery_description);
    if (localized.toLowerCase() !== title) return localized;
  }
  const uniqueReasons = [...new Set(reasons)]
    .map(localizeReason)
    .filter((reason) => reason && reason.toLowerCase() !== title);
  if (uniqueReasons.length > 0) return uniqueReasons.join(currentLanguage === "zh" ? "，" : ", ");
  return "";
}

function setActionLink(link, url) {
  if (url) {
    link.href = url;
    link.hidden = false;
    link.removeAttribute("aria-disabled");
  } else {
    link.hidden = true;
    link.removeAttribute("href");
    link.setAttribute("aria-disabled", "true");
  }
}

function normalizeAirlineName(value) {
  let name = clean(value, "").trim();
  if (!name) return "";
  name = name.replace(/\s*\([^)]*\)\s*/g, " ").replace(/\s+/g, " ").trim();

  const lower = name.toLowerCase();
  const aliases = [
    [/^jetblue\b|jet blue/, "JetBlue"],
    [/^american airlines\b|^american\b/, "American Airlines"],
    [/^delta air lines\b|^delta\b/, "Delta Air Lines"],
    [/^united airlines\b|^united\b/, "United Airlines"],
    [/^southwest airlines\b|^southwest\b/, "Southwest Airlines"],
    [/^alaska airlines\b|^alaska\b/, "Alaska Airlines"],
    [/^spirit airlines\b|^spirit\b/, "Spirit Airlines"],
    [/^frontier airlines\b|^frontier\b/, "Frontier Airlines"],
    [/^breeze airways\b|^breeze\b/, "Breeze Airways"],
  ];
  const match = aliases.find(([pattern]) => pattern.test(lower));
  return match ? match[1] : name;
}

const photoJobs = new WeakMap();
const photoObserver = window.IntersectionObserver && new IntersectionObserver(entries => {
  for (const {target, isIntersecting} of entries) {
    if (!isIntersecting) continue;
    photoObserver.unobserve(target);
    if (target.isConnected) photoJobs.get(target)?.();
  }
}, {rootMargin:"350px"});

function displayPhoto(media, credit, photo, reg) {
  const img = media.querySelector("img");
  const label = photo.reference ? t("typePhoto") : reg;
  img.alt = label + " · " + t("photos");
  media.href = photo.link;
  media.title = photo.title || t("fullPhoto");
  media.removeAttribute("aria-disabled");
  credit.replaceChildren();
  if (photo.reference) credit.append(label + " · ");
  if (photo.author) credit.append("© " + photo.author);
  if (photo.license) {
    const license = document.createElement("a");
    license.href = photo.licenseUrl;
    license.target = "_blank";
    license.rel = "noopener";
    license.textContent = photo.license;
    credit.append(" · ", license);
  }
  credit.hidden = !credit.textContent;
  media.querySelector(".aircraft-fallback")?.setAttribute("hidden", "");
  img.hidden = false;
  img.src = photo.src;
}

function decorateMedia(card, flight, sample, imported) {
  const media = card.querySelector(".aircraft-media");
  const img = media.querySelector("img");
  const credit = card.querySelector(".photo-credit");
  const fallback = media.querySelector(".aircraft-fallback");
  const reg = registrationKey(flight);
  const local = window.FlightPhotos.archive(flight);
  const target = flight.links?.jetphotos || flight.jetphotos_url || flight.links?.planespotters;
  const fail = () => {
    img.hidden = credit.hidden = true;
    fallback.hidden = false;
    if (target) media.href = target;
    else media.removeAttribute("href");
    media.querySelector(".fallback-reg").textContent =
      (reg || t("fallbackNoReg")) + " · " + t("fallbackNoPhoto");
  };
  const showLocal = () => {
    if (!local) return fail();
    img.onerror = fail;
    displayPhoto(media, credit, local, reg);
  };
  media.querySelector(".fallback-type").textContent = clean(flight.aircraft_type, t("aircraft"));
  fail();
  // Sample and imported files never send registrations to an external photo service.
  if (sample || imported || !reg || (local && !local.reference)) return showLocal();
  media.querySelector(".fallback-reg").textContent = reg + " · " + t("loadingPhoto");
  const load = async () => {
    const src = flight.image_url || flight.photo_url || flight.links?.image;
    const photo = src && (flight.photo_page_url || target)
      ? {src, link:flight.photo_page_url || target, author:flight.photo_credit}
      : await window.FlightPhotos.lookup(reg);
    if (!media.isConnected) return;
    if (!photo) return showLocal();
    img.onerror = showLocal;
    displayPhoto(media, credit, photo, reg);
  };
  if (!photoObserver) queueMicrotask(load);
  else {
    photoJobs.set(media, load);
    photoObserver.observe(media);
  }
}

function renderCasePhotos() {
  for (const article of document.querySelectorAll("[data-photo]")) {
    const reg = article.dataset.photo;
    const media = article.querySelector(".aircraft-media");
    const credit = article.querySelector(".photo-credit");
    displayPhoto(media, credit, window.AircraftPhotos[reg], reg);
  }
}

function operatorKey(flight) {
  return flight.operator_display || normalizeAirlineName(flight.operator || flight.airline_icao);
}

function registrationKey(flight) {
  return clean(flight.registration, "").trim();
}

function aircraftKey(flight) {
  return clean(flight.aircraft_type, "").trim();
}

function updateAirlineFilter(payload) {
  const previous = airlineFilter.value;
  const airlines = [...new Set((payload.flights || []).map(operatorKey).filter(Boolean))]
    .sort((a, b) => a.localeCompare(b));

  airlineFilter.innerHTML = "";
  const allOption = document.createElement("option");
  allOption.value = "all";
  allOption.textContent = t("allAirlines");
  airlineFilter.append(allOption);
  airlines.forEach((airline) => {
    const option = document.createElement("option");
    option.value = airline;
    option.textContent = localizeAirline(airline);
    airlineFilter.append(option);
  });

  if (previous && [...airlineFilter.options].some((option) => option.value === previous)) {
    airlineFilter.value = previous;
  }
}

function withSharedImages(flights) {
  const imagesByRegistration = new Map();
  flights.forEach((flight) => {
    const reg = registrationKey(flight).toUpperCase();
    const image = flight.image_url || flight.photo_url;
    if (reg && image && !imagesByRegistration.has(reg)) {
      imagesByRegistration.set(reg, image);
    }
  });
  return flights.map((flight) => {
    const reg = registrationKey(flight).toUpperCase();
    const sharedImage = reg ? imagesByRegistration.get(reg) : null;
    if (!sharedImage || flight.image_url || flight.photo_url) return flight;
    return { ...flight, image_url: sharedImage, photo_url: sharedImage };
  });
}

function filteredAndSortedFlights(payload) {
  const selectedMovement = movementFilter.value;
  const selectedAirline = airlineFilter.value;
  const selectedSort = sortMode.value;
  const airport = payload.airport;

  return withSharedImages(payload.flights || [])
    .map((flight) => ({
      ...flight,
      origin: flight.display_origin || flight.origin || (flight.movement === "departure" ? airport : null),
      destination: flight.display_destination || flight.destination || (flight.movement === "arrival" ? airport : null),
      _primaryTime: primaryTime(flight),
    }))
    .filter((flight) => !payload.sample || !sampleTail || flight.registration === sampleTail)
    .filter((flight) => selectedMovement === "all" || flight.movement === selectedMovement)
    .filter((flight) => selectedAirline === "all" || operatorKey(flight) === selectedAirline)
    .sort((a, b) => {
      if (selectedSort === "time-desc") return b._primaryTime.sort - a._primaryTime.sort;
      if (selectedSort === "airline-asc") {
        return operatorKey(a).localeCompare(operatorKey(b));
      }
      if (selectedSort === "airline-desc") {
        return operatorKey(b).localeCompare(operatorKey(a));
      }
      if (selectedSort === "type-asc") {
        return aircraftKey(a).localeCompare(aircraftKey(b));
      }
      if (selectedSort === "type-desc") {
        return aircraftKey(b).localeCompare(aircraftKey(a));
      }
      if (selectedSort === "registration-asc") {
        return registrationKey(a).localeCompare(registrationKey(b));
      }
      if (selectedSort === "registration-desc") {
        return registrationKey(b).localeCompare(registrationKey(a));
      }
      return a._primaryTime.sort - b._primaryTime.sort;
    });
}

function showFrequency(card, flight, stats) {
  const f = window.FlightStats.rarity(stats, flight);
  const box = card.querySelector(".frequency");
  const scope = stats.scope[0].toUpperCase() + stats.scope.slice(1);
  const share = f.percent < 0.1 ? "<0.1" : Number(f.percent.toFixed(1));
  box.querySelector("strong").textContent = f.percent === null ? t("freqUnknown") :
    t("freqType", {type:f.type, n:f.count, total:f.total, scope:t("freq"+scope)}) + " ("+share+"%)";
  box.querySelector("span").textContent = f.sameTail
    ? t("freqTail", {reg:flight.registration, n:f.sameTail}) : t("noTail");
  const past = box.querySelector("small");
  past.hidden = stats.scope !== "board" || !f.type;
  if (!past.hidden) past.textContent = f.past !== null
    ? t("freqPast", {n:f.past, days:stats.history.coverage})
    : t(stats.history ? "collecting" : "noStorage");
}

function boardMode(sample) {
  archiveBar.hidden = !sample;
  document.querySelector("#scopeMode").textContent = sample ? t("sample") : t("liveMode");
  document.querySelector(".radar-panel").classList.toggle("archived", sample);
  document.querySelector("#sampleRecovery").hidden = true;
  document.querySelector("#method").hidden = true;
  sampleButton.setAttribute("aria-pressed", String(sample));
}

function renderFlights(payload) {
  board.hidden = false;
  boardMode(Boolean(payload.sample));
  currentPayload = payload;
  showSource(payload);
  updateAirlineFilter(payload.sample && sampleTail
    ? {flights:payload.flights.filter(f => f.registration === sampleTail)} : payload);
  photoObserver?.disconnect();
  resultsList.innerHTML = "";

  if (payload.status === "degraded") {
    document.querySelector("#sampleRecovery").hidden = false;
    setStatus(t("statusDegraded"), "bad");
    countText.textContent = "--";
    sourceText.textContent = payload.source === "fallback" ? t("statusDegraded") : t("statusError");
    resultTitle.textContent = t("unavailableTitle", { airport: payload.airport });
    queryTime.textContent = "";
    emptyState.hidden = false;
    emptyState.querySelector("p").textContent = COPY[currentLanguage][payload.error_code] || t("degradedBody");
    return;
  }

  setStatus(payload.cached ? t("statusCached") : t("statusComplete"), payload.cached ? "cached" : "good");
  const flights = filteredAndSortedFlights(payload);
  const stats = payload.stats ||= window.FlightStats.prepare(payload);
  document.querySelector("#method").hidden = false;
  document.querySelector("#scopeDescription").textContent = t("scope"+stats.scope[0].toUpperCase()+stats.scope.slice(1));
  document.querySelector("#historyNote").hidden = stats.scope !== "board";
  clearHistory.hidden = !stats.history;

  countText.textContent = String(flights.length);
  sourceText.textContent = payload.nearby ? "ADS-B" : payload.imported ? t("fileLabel") : payload.cached ? `${t("statusCached")} ${payload.cache_age_seconds}s` : "FR24";
  resultTitle.textContent = currentLanguage === "zh"
    ? `${payload.airport} 特殊航班`
    : `${payload.airport} watch list`;
  if (payload.nearby) resultTitle.textContent = payload.airport + " · " + t("nearby") + " 25 NM";
  queryTime.textContent = [formatQueryTime(payload),
    Number.isInteger(payload.scanned) ? t("scanned", { n: payload.scanned }) : ""
  ].filter(Boolean).join(" · ");
  if (payload.sample) {
    setStatus(t("sample"), "good");
    sourceText.textContent = t("archive");
    resultTitle.textContent = sampleTail || t("archiveTitle");
    queryTime.textContent = t("archiveCount", {n:flights.length});
  }
  emptyState.hidden = flights.length > 0;

  if (flights.length === 0) {
    emptyState.querySelector("p").textContent = t(payload.nearby ? (payload.scanned ? "liveEmpty" : "noCoverage") : "noMatches");
    return;
  }

  flights.forEach((flight, index) => {
    const card = template.content.firstElementChild.cloneNode(true);
    card.querySelectorAll("[data-i18n]").forEach((node) => {
      node.textContent = t(node.dataset.i18n);
    });
    const time = flight._primaryTime;
    card.style.setProperty("--delay", `${Math.min(index, 6) * 45}ms`);
    decorateMedia(card, flight, payload.sample, payload.imported);
    showFrequency(card, flight, stats);
    const sourceLabel = flight.source === "schedule" ? t("sourceSchedule") : t("sourceLive");
    card.querySelector(".flight-kicker").textContent = (payload.sample ? t("archive") : sourceLabel).toUpperCase();
    card.querySelector("h3").textContent = clean(flight.flight_number, t("unnumberedFlight"));
    const timeLabelKey = `label${time.label.charAt(0).toUpperCase()}${time.label.slice(1)}`;
    card.querySelector(".time-label").textContent = t(timeLabelKey);
    card.querySelector(".primary-time").textContent = time.display;
    card.querySelector(".origin").textContent = routeEndpoint(flight, "origin");
    card.querySelector(".destination").textContent = routeEndpoint(flight, "destination");
    card.querySelector(".registration").textContent = clean(flight.registration, t("fallbackUnknown"));
    card.querySelector(".aircraft-type").textContent = clean(flight.aircraft_type, t("fallbackUnknown"));
    card.querySelector(".operator").textContent = localizeOperator(
      flight.operator_display || flight.operator
    ) || t("fallbackUnknown");
    card.querySelector(".movement").textContent = flight.movement === "arrival" ? t("arrivals") : flight.movement === "departure" ? t("departures") : clean(flight.movement, t("fallbackUnknown"));

    if (payload.nearby) {
      card.classList.add("live-card");
      card.querySelector(".time-label").textContent = t("seenAt");
      card.querySelector(".movement").textContent = t("nearby");
      card.querySelector(".origin").textContent = payload.airport+" · 25 NM";
    }
    card.querySelector(".livery-chip").textContent = matchTitle(flight);
    const description = matchDescription(flight);
    card.querySelector(".livery-description").textContent = description;
    card.querySelector(".livery-description").hidden = !description;

    card.querySelector(".scheduled-departure").textContent = clean(
      formatShortDateTime(flight.scheduled_departure_local)
    );
    card.querySelector(".estimated-departure").textContent = clean(
      formatShortDateTime(flight.estimated_departure_local)
    );
    card.querySelector(".scheduled-arrival").textContent = clean(
      formatShortDateTime(flight.scheduled_arrival_local)
    );
    card.querySelector(".estimated-arrival").textContent = clean(
      formatShortDateTime(flight.estimated_arrival_local)
    );
    card.querySelector(".reasons").textContent = matchTitle(flight);

    setActionLink(card.querySelector(".fr24-link"), flight.links?.fr24);
    setActionLink(
      card.querySelector(".photo-link"),
      flight.links?.jetphotos || flight.jetphotos_url || flight.photo_page_url || flight.links?.planespotters || window.FlightPhotos.archive(flight)?.link
    );

    resultsList.append(card);
  });
}

function failedScan(airport, error_code) {
  return { airport, status: "degraded", error_code, flights: [] };
}

async function fetchScan(airport) {
  if (typeof hosted !== "undefined" && hosted) {
    try { return await window.FlightWatch.scan(airport); }
    catch { return failedScan(airport, "no_feed"); }
  }
  if (location.protocol === "file:") return failedScan(airport, "offline");
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 100000);
  try {
    const res = await fetch(scanRequestUrl(airport), { signal: controller.signal });
    if (res.status === 429) return failedScan(airport, "local_limit");
    if (res.status === 400) return failedScan(airport, "airport");
    if (!res.ok) return failedScan(airport, "invalid_response");
    const data = await res.json();
    if (!Array.isArray(data?.flights) || data.airport !== airport) {
      return failedScan(airport, "invalid_response");
    }
    return data;
  } catch (error) {
    if (controller.signal.aborted) return failedScan(airport, "timeout");
    return failedScan(airport, error instanceof SyntaxError ? "invalid_response" : "offline");
  } finally {
    clearTimeout(timeout);
  }
}

function leaveSample() {
  previousBoard = null;
  sampleTail = "";
  if (location.hash === "#sample" && location.protocol !== "file:") {
    history.replaceState(null, "", location.pathname + location.search);
  }
}

async function scanAirport(airport) {
  if (currentPayload?.sample) {
    movementFilter.value = "all";
    sortMode.value = "time-asc";
  }
  leaveSample();
  board.hidden = false;
  boardMode(false);
  setBusy(true);
  currentPayload = null;
  if (hosted) {
    showSource({});
    document.querySelector("#importMessage").textContent = "";
  }
  photoObserver?.disconnect();
  resultsList.innerHTML = "";
  setStatus(t("statusSearching"), "working");
  countText.textContent = "--";
  sourceText.textContent = "FR24";
  resultTitle.textContent = t("searchingTitle", { airport });
  queryTime.textContent = "";
  emptyState.hidden = false;
  emptyState.querySelector("p").textContent = t("searchingBody");

  try {
    airlineFilter.value = "all";
    renderFlights(await fetchScan(airport));
  } catch (error) {
    console.error("Could not render scan", error);
    renderFlights(failedScan(airport, "invalid_response"));
  } finally {
    setBusy(false);
  }
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const airport = resolveAirportCode(input.value);

  if (!airport) {
    leaveSample();
    boardMode(false);
    board.hidden = false;
    setStatus(t("statusInvalid"), "bad");
    currentPayload = null;
    photoObserver?.disconnect();
    resultsList.innerHTML = "";
    resultTitle.textContent = t("airportNeeded");
    emptyState.hidden = false;
    emptyState.querySelector("p").textContent = t("airportNeededBody");
    renderSuggestions();
    return;
  }

  input.value = airport;
  scopeAirport.textContent = airport;
  suggestions.hidden = true;
  scanAirport(airport);
});

input.addEventListener("input", () => {
  const airport = resolveAirportCode(input.value);
  if (hosted) showSource(currentPayload || {});
  if (!currentPayload?.sample) scopeAirport.textContent = airport || input.value.trim().slice(0, 4).toUpperCase() || "---";
  renderSuggestions();
});

movementFilter.addEventListener("change", () => {
  if (currentPayload) renderFlights(currentPayload);
});

airlineFilter.addEventListener("change", () => {
  if (currentPayload) renderFlights(currentPayload);
});

sortMode.addEventListener("change", () => {
  if (currentPayload) renderFlights(currentPayload);
});

languageToggle.addEventListener("click", () => {
  currentLanguage = currentLanguage === "zh" ? "en" : "zh";
  applyLanguage();
});


if (hosted) {
  document.querySelector("#importFiles").addEventListener("change", async event => {
    const files = [...event.target.files];
    if (!files.length) return;
    const message = document.querySelector("#importMessage");
    const airport = resolveAirportCode(input.value);
    setBusy(true);
    try {
      if (!airport || files.length > 12 || files.some(f => f.size > 10000000)) throw Error();
      const packets = await Promise.all(files.map(async file => JSON.parse(await file.text())));
      const result = window.FlightWatch.schedule(packets,airport);
      airlineFilter.value = movementFilter.value = "all";
      suggestions.hidden = true;
      message.textContent = "";
      leaveSample();
      scopeAirport.textContent = airport;
      renderFlights({...result,imported:true});
    } catch {
      message.textContent = t("importFailed");
    } finally {
      event.target.value = "";
      setBusy(false);
    }
  });
}
function openSample(tail = "") {
  if (!currentPayload?.sample) {
    previousBoard = {payload:currentPayload, input:input.value, movement:movementFilter.value,
      airline:airlineFilter.value, sort:sortMode.value};
  }
  input.value = scopeAirport.textContent = "BOS";
  suggestions.hidden = true;
  document.querySelector("#importMessage").textContent = "";
  sampleTail = tail;
  airlineFilter.value = movementFilter.value = "all";
  sortMode.value = "time-asc";
  renderFlights({airport:"BOS", sample:true, flights:window.BostonSample});
  board.focus({preventScroll:true});
  board.scrollIntoView({block:"start"});
}

document.querySelector("#caseJump").addEventListener("click", () => {
  document.querySelector("#cases").focus({preventScroll:true});
  document.querySelector("#cases").scrollIntoView({block:"start"});
});
document.querySelector("#sampleRecovery").addEventListener("click", () => openSample());
sampleButton.addEventListener("click", () => openSample());
document.querySelector("#resetSample").addEventListener("click", () => openSample());
for (const action of document.querySelectorAll("[data-tail]")) {
  action.addEventListener("click", () => openSample(action.dataset.tail));
}
document.querySelector("#exitSample").addEventListener("click", () => {
  const prior = previousBoard;
  leaveSample();
  boardMode(false);
  input.value = prior.input;
  scopeAirport.textContent = resolveAirportCode(input.value) || "---";
  movementFilter.value = prior.movement;
  sortMode.value = prior.sort;
  currentPayload = prior.payload;
  if (currentPayload) {
    updateAirlineFilter(currentPayload);
    airlineFilter.value = prior.airline;
    renderFlights(currentPayload);
  } else {
    board.hidden = true;
    resultsList.replaceChildren();
    setStatus(t("statusReady"));
    countText.textContent = "--";
    sourceText.textContent = "FR24";
    showSource({});
  }
  sampleButton.focus();
  sampleButton.scrollIntoView({block:"center"});
});
clearHistory.addEventListener("click", () => {
  const payload = currentPayload;
  if (!payload?.stats?.history) return;
  try {
    window.FlightStats.clear(payload.airport);
    payload.stats.history = {coverage:0};
  } catch { payload.stats.history = null; }
  renderFlights(payload);
  clearHistory.hidden = true;
});

applyLanguage();
if (location.hash === "#sample") openSample();
