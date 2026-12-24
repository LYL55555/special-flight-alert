# Special Flight Alert

Scan airports for **special liveries**, **rare aircraft types**, and other noteworthy flights using [Flightradar24](https://www.flightradar24.com/) schedule data (via the community [FlightRadarAPI](https://github.com/JeanExtreme002/FlightRadarAPI) SDK).

This repo is designed as a **local-first** project: run the API and web UI on your Mac (or PC), use your home network IP to reach FR24, and keep secrets out of git.

**中文说明** → [README.zh-CN.md](README.zh-CN.md)

> **Disclaimer:** Personal and educational use only. Respect Flightradar24 [terms and conditions](https://www.flightradar24.com/terms-and-conditions). For commercial use, see the [official FR24 API](https://fr24api.flightradar24.com/).

---

## Browser version

The page opens in English. Select **中文** to switch languages. Click a preview to open the original photo. The sample and spotting notes use bundled [Wikimedia Commons photos](web/catalog.js) with individual credits and licenses. Photos illustrate the aircraft and may show earlier paint schemes. When only the airline and type match, the card labels the photo as a reference. Live scans can request thumbnails from [Planespotters.net](https://www.planespotters.net/photo/api) using the registration as a card comes into view. Samples and imports use only bundled photos.

[Try Boston Logan without FR24](https://lyl55555.github.io/special-flight-alert/#sample). Filter, sort and inspect 40 alerts saved on March 22–23, 2026. Replay four flights by JetBlue’s N809JB and both legs of Lufthansa’s D-ABVU. The LH415 diversion is a [reported example](https://aerocorner.com/news/lufthansa-lh415-a380-boston-diversion/). Run `python scripts/build_sample.py` to rebuild the sample from the BOS CSV.

**How common is this aircraft?** The sample’s 2/40 for the 747-400 refers to the archived alerts alone. Live scans calculate shares across all loaded flights with known types before filtering. This browser stores deduplicated schedules per site and airport. The rolling count covers the previous 90 UTC dates and shows how many dates have observations. History starts empty, coverage may be partial and schedules cannot confirm actual movements. Samples, imports and nearby positions stay out of history. Expand the frequency notes to clear an airport’s history.

[Open scanner (GitHub Pages)](https://lyl55555.github.io/special-flight-alert/) · [Vercel mirror](https://special-flight-alert.vercel.app/) · [Download single-file edition (ZIP)](https://lyl55555.github.io/special-flight-alert/Special-Flight-Alert.zip)

Unzip and open `Special-Flight-Alert.html` in a desktop browser. Share the file directly if the site is hard to reach. It includes the UI and watch list. Live queries still need internet access to the data providers from your browser. If unavailable, import a saved schedule.

Changes to web assets on `main` republish Pages and the ZIP. Download a new copy to update a saved file. To build locally run `python scripts/build_pages.py` from the repository root and open `dist/pages/`.

The hosted web UI queries FR24 directly from the visitor's browser. If the schedule cannot be read, supported airports can show live positions within 25 NM from [adsb.lol](https://www.adsb.lol/) ([ODbL 1.0](https://opendatacommons.org/licenses/odbl/1-0/)). The live view includes overflights. It does not establish arrivals or departures. For schedule-only use, run the local app below. Imported JSON stays in the browser. Run `python scripts/web_rules.py` after editing the default type or livery lists.

## Features

Everything runs on your machine (or via GitHub Actions for scheduled scans). Home broadband works best with Flightradar24.

| Feature | What it does |
|---------|--------------|
| **Telegram push** | After each alert-engine scan: text digest + Excel snapshots (configure locally or in GitHub Actions secrets) |
| **Web UI** | Bilingual (EN/zh) search board — filter airlines, sort by time, browse special liveries with photos |
| **Cursor MCP** | Ask the AI in Cursor to scan an airport for you |
| **Alert engine (CLI)** | Score flights, export CSV/Excel, run on a schedule (`--loop`) |
| **HTTP API** | `GET /api/scan?airport=PVD` for scripts and the web UI |
| **GitHub Actions** | Scheduled **PVD** scans at Eastern 00:00 / 06:00 / 12:00 / 18:00, optional Telegram via repository secrets |

> **Notifications:** Telegram is supported. Email is not implemented in this repo.

---

## Screenshots

**Search** — pick an airport and scan for special flights.

![Search screen](img/dash1-en.png)

**Results** — filter by airline, sort by time, and browse special liveries with photos.

![Flight board](img/dash2-en.png)

---

## Run locally

Use Python 3.10 or later, preferably 3.12. Extract the archive or clone the repository. Double-click `Start.command` on macOS or `Start.cmd` on Windows. Alternatively, from the project root run one of these commands.

```bash
# macOS / Linux
./scripts/run_demo.sh
# Windows
py -3 run.py
```

Missing dependencies are installed into a project-local `.venv` on the first run. Search PVD or BOS in the browser that opens. Keep the terminal open and press Ctrl+C to stop. Each person uses their own computer's network connection, including any active VPN or proxy. No public deployment, tunnel, Telegram account or shared machine is required.

**Never commit real tokens.** Credentials go in `alert_engine/.env` (gitignored) or GitHub **Repository Secrets** for CI — not in source code.

---

## Telegram push

After each alert-engine run, the bot sends a **text digest** (new / expired / current special flights) and **Excel snapshot** attachments.

**Default airport:** **PVD** (including GitHub Actions in `.github/workflows/run.yml`). Use `--airports` to scan other codes locally.

### 1. Create a bot

1. Open Telegram and chat with [@BotFather](https://t.me/BotFather).
2. Send `/newbot`, follow the prompts, and copy the **bot token**.

### 2. Get your chat ID

1. Open a chat with your new bot and send `/start` (required — the bot cannot message you until you do).
2. In a browser, open:

   `https://api.telegram.org/bot<YOUR_TOKEN>/getUpdates`

   Replace `<YOUR_TOKEN>` with your real token.
3. In the JSON response, find `"chat":{"id":123456789}` — that number is your **chat ID**.

> Tip: [@userinfobot](https://t.me/userinfobot) can also show your numeric user ID.

#### Group / channel chat ID

If you want to send alerts to a Telegram group instead of a private chat:

1. Add the bot to the target group.
2. Send a message in the group, such as `/start` or `hello`.
3. Open:

   `https://api.telegram.org/bot<YOUR_TOKEN>/getUpdates`

4. Find the group / supergroup entry in the JSON response and copy its `"chat":{"id":...}` value.

Group chat IDs are usually negative numbers, for example:

```bash
TELEGRAM_CHAT_ID=-1001234567890
```

Note: [@userinfobot](https://t.me/userinfobot) usually returns your personal user ID, which may not work for group alerts. For group chats, prefer the `chat.id` returned by `getUpdates`.

### 3. Configure (local)

```bash
cp alert_engine/.env.example alert_engine/.env
```

Edit `alert_engine/.env`:

```bash
TELEGRAM_BOT_TOKEN=your_bot_token_here
TELEGRAM_CHAT_ID=your_chat_id_here
```

#### Security notes

- Do not hard-code `TELEGRAM_BOT_TOKEN` in source files.
- Do not commit `alert_engine/.env` to GitHub.
- Do not expose the bot token in screenshots, issues, or public chats.
- If the token leaks, regenerate it immediately via [@BotFather](https://t.me/BotFather).
- For GitHub Actions, store the token in **Repository Secrets**, not in workflow files.

### 4. Run a scan

```bash
cd alert_engine
python main.py --airports PVD
```

You should receive:

- A **digest message** listing flight changes since the last run
- **Excel files** attached (under `alert_engine/alert data/`)

### Optional: one message per alert

By default only the digest is sent. To also get a separate message for every qualifying flight (noisy on busy airports):

```bash
TELEGRAM_EACH_ALERT=1
```

Add that line to `alert_engine/.env`.

### Scheduled pushes (loop mode)

```bash
cd alert_engine
python main.py --loop --poll-seconds 14400 --airports PVD
```

`14400` = every 4 hours. Change airports in the command or in `alert_engine/config.py`.

### GitHub Actions (CI)

The workflow runs `python main.py --airports PVD` on a schedule. Add the same two variables under **Settings → Secrets and variables → Actions**:

- `TELEGRAM_BOT_TOKEN`
- `TELEGRAM_CHAT_ID`

You can also trigger a run manually from the **Actions** tab (`workflow_dispatch`).

> **Note:** GitHub Actions runs from cloud/datacenter IPs, which Flightradar24 / Cloudflare may block with 403 responses. So even if Telegram is configured correctly, scheduled CI runs may send empty or degraded results. This is not a Telegram setup issue. Local residential-network runs, or a local API exposed through a tunnel, are usually more reliable.

---

## Web UI and live check

The UI and API share a loopback address, starting at `http://127.0.0.1:8080/`. If that port is busy, use the next address printed in the terminal. Avoid opening the HTML file directly. Options include `--port 9000` and `--no-browser`.

```bash
./scripts/run_demo.sh --check PVD BOS
# Windows
py -3 run.py --check PVD BOS
```

The check fetches and scores FR24 schedules without starting a server or sending alerts. `FR24 OK` means a readable board was returned. `in window` counts eligible rows and `matches` counts special flights. Zero matches can be valid. Any failed airport produces exit code 1.

| Code | What to check |
|---|---|
| offline | Open the URL printed by the running local launcher |
| dns / network | Check internet connectivity and name resolution |
| denied / 403 | FR24 declined access. This can also occur on home networks |
| local_limit / upstream_limit | Wait before retrying. Successful scans are cached for five minutes |
| invalid_schedule | The schedule was missing or unreadable. Flight count is unknown |

`/health` only reports server availability. Use `/api/scan?airport=PVD` to check data. The UI uses times from the schedule board and loads photos separately. Night penalties use the flight's local time at the monitored airport. Aircraft swaps and older registration records may affect livery predictions.

---

## Cursor MCP

1. Install deps: `pip install -r mcp_server/requirements.txt` and `pip install -r requirements.txt`
2. Cursor loads `.cursor/mcp.json` automatically
3. In chat: *“Scan PVD for special flights using MCP”*

Tools: `scan_airport`, `health_check`

---

## Alert engine (CLI)

Background monitoring, CSV alerts, and Excel snapshots (pairs with [Telegram push](#telegram-push) above):

```bash
cd alert_engine
python main.py --airports PVD          # one-shot schedule scan
python main.py --live --airports PVD   # live radius mode
python main.py --loop --poll-seconds 14400
python main.py --help
```

Tune airports, scores, and horizons in `alert_engine/config.py`.  
Special liveries database: `alert_engine/db/special_liveries.csv`.

---

## API behavior notes

- Successful scans return flight JSON with `count`, `flights`, etc.
- If Flightradar24 is unreachable, `/api/scan` returns **HTTP 200** with `status: "degraded"` (not 502) so the UI stays usable.
- Works best on a **residential network**. Datacenter hosts (Render, GitHub Actions runners) are often blocked by FR24/Cloudflare — that is why this project defaults to **local** execution.

---

## Project layout

```
special-flight-alert/
├── api/                 # FastAPI HTTP API
├── alert_engine/        # CLI alert bot + scoring engine
├── web/                 # Static frontend
├── python/              # Vendored FlightRadarAPI SDK
├── mcp_server/          # Cursor MCP
├── img/                 # README screenshots
├── scripts/
│   ├── install_deps.sh  # pip install helper
│   ├── run_demo.sh      # local API + web UI
│   └── stop_demo.sh     # stop instructions
├── requirements.txt     # install from repo root
└── tests/
```

---

## Development

```bash
pip install -r requirements.txt
python3 -m pip install pytest httpx
python3 -m pytest tests -q
```

---

## Acknowledgments

Built on **[FlightRadarAPI](https://github.com/JeanExtreme002/FlightRadarAPI)** (MIT). See `LICENSE`.
