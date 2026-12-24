# Special Flight Alert（特殊航班观察）

通过 [Flightradar24](https://www.flightradar24.com/) 机场时刻表数据（社区 [FlightRadarAPI](https://github.com/JeanExtreme002/FlightRadarAPI) SDK），扫描你关心的机场，找出**特殊涂装**、**稀有机型**等值得关注的航班。

本项目以**完全本地运行**为主：API 和网页都在你自己电脑上跑，走家庭宽带 IP 访问 FR24，**不要把 Token 等凭证提交到 Git**。

**English** → [README.md](README.md)

> **免责声明：** 仅供个人学习使用。请遵守 Flightradar24 [服务条款](https://www.flightradar24.com/terms-and-conditions)。商业用途请使用 [官方 FR24 API](https://fr24api.flightradar24.com/)。

---

## 在线版

页面默认英文，点击右上角 **中文** 切换。点击预览图可查看照片原页。示例和拍机记录内置 [Wikimedia Commons 照片](web/catalog.js)，每张图分别标注作者和许可。照片可能展示历史涂装。仅能匹配航司和机型时，卡片会标注为参考图。实时查询时，浏览器可按注册号向 [Planespotters.net](https://www.planespotters.net/photo/api) 请求进入视野的航班缩略图。示例和导入文件仅使用内置照片。

[直接体验波士顿示例机场](https://lyl55555.github.io/special-flight-alert/#sample) · 无需连接 FR24。示例包含 2026 年 3 月 22–23 日 BOS 的 40 条历史提醒，可筛选、排序和展开详情。拍机记录可回放捷蓝 N809JB 的四个航段和汉莎 D-ABVU 的往返航段。LH415 备降案例来自[公开报道](https://aerocorner.com/news/lufthansa-lh415-a380-boston-diversion/)。运行 `python scripts/build_sample.py` 可从仓库内的 BOS CSV 重新生成示例。

**怎么看频次？** 示例中 747-400 占 2/40，分母仅包含存档提醒。实时查询按筛选前读到的所有已知机型班次统计。网页在当前浏览器按站点和机场保存去重后的排班记录，展示过去 90 个 UTC 日期内的机型频次和实际覆盖天数。首次使用没有历史，单日可能只覆盖部分班次，排班不等于实际起降。示例、文件导入和附近飞机不计入历史。展开频次说明可清除该机场的历史。

[直接查询（GitHub Pages）](https://lyl55555.github.io/special-flight-alert/) · [备用入口（Vercel）](https://special-flight-alert.vercel.app/) · [下载单文件版（ZIP）](https://lyl55555.github.io/special-flight-alert/Special-Flight-Alert.zip)

单文件版解压后用电脑浏览器打开 `Special-Flight-Alert.html`，无需安装 Python，文件可以转发。页面已包含样式、查询代码和涂装库。实时查询仍需联网，网站和单文件版都由当前浏览器直接连接数据源。打开页面不代表一定能读到 FR24。若网络受限，可导入已保存的时刻表。

推送网页更新到 `main` 后会自动更新 GitHub Pages 和 ZIP。已下载的文件需重新下载。也可在仓库根目录运行 `python scripts/build_pages.py` 生成 `dist/pages/`。

线上页面由访客的浏览器直接查询 FR24。读取不到时刻表时，部分机场支持显示周边 25 海里内的 [adsb.lol](https://www.adsb.lol/) 实时位置（[ODbL 1.0](https://opendatacommons.org/licenses/odbl/1-0/)）。附近飞机包含飞越航班，无法据此确认进出港。需要时刻表时可使用下方本地版，也可在浏览器内导入 JSON，文件不会上传。更新默认机型或涂装库后运行 `python scripts/web_rules.py` 同步网页规则。

## 功能概览

所有模块都可以在本机运行；定时任务也可通过 GitHub Actions 在云端跑（家庭宽带访问 FR24 最稳定）。

| 功能 | 说明 |
|------|------|
| **Telegram 推送** | 每次扫描后发文字摘要 + Excel 快照（本地 `.env` 或 GitHub Secrets 配置） |
| **网页前端** | 中英文界面，按航司筛选、按时间排序，查看特殊涂装与飞机照片 |
| **Cursor MCP** | 在 Cursor 里让 AI 直接扫描机场 |
| **告警引擎（CLI）** | 航班评分、CSV/Excel 导出、定时循环扫描（`--loop`） |
| **HTTP API** | `GET /api/scan?airport=PVD`，供网页和脚本调用 |
| **GitHub Actions** | 定时扫描 **PVD**（美东 00:00 / 06:00 / 12:00 / 18:00），可选 Telegram 推送 |

> **通知方式：** 目前支持 Telegram，尚未实现邮件推送。

---

## 界面预览

**搜索页** — 选择机场，扫描特殊航班。

![搜索界面](img/dash1-cn.png)

**结果列表** — 按航司筛选、按时间排序，查看特殊涂装与飞机照片。

![航班列表](img/dash2-cn.png)

---

## 本地启动

安装 Python 3.10 或更新版本，推荐 3.12。下载并解压后，Mac 双击 `Start.command`，Windows 双击 `Start.cmd`。也可以在项目根目录运行以下命令。

```bash
# macOS / Linux
./scripts/run_demo.sh
# Windows
py -3 run.py
```

首次启动若缺依赖，程序会在项目中创建 `.venv` 并联网安装。网页启动后输入 PVD 或 BOS。保留终端窗口，按 Ctrl+C 停止。每个人都在自己的电脑上启动，FR24 请求使用这台电脑的网络出口，VPN 或代理可能改变实际出口。无需公网服务、隧道、Telegram 或别人的设备。

**切勿把真实 Token 提交到 GitHub。** 凭证写在 `alert_engine/.env`（已 gitignore），或 GitHub **Repository Secrets**（CI 用），不要写进代码。

---

## Telegram 推送

每次告警引擎扫描结束后，Bot 会发送**文字摘要**（新增 / 过期 / 当前特殊航班）和 **Excel 快照附件**。

**默认机场：** **PVD**（GitHub Actions 工作流 `.github/workflows/run.yml` 同样扫描 PVD）。本地可用 `--airports` 指定其他机场。

### 1. 创建 Bot

1. 打开 Telegram，找到 [@BotFather](https://t.me/BotFather)。
2. 发送 `/newbot`，按提示操作，记下返回的 **bot token**。

### 2. 获取 chat ID

1. 找到你刚创建的 Bot，发送 `/start`（**必须先发**，否则 Bot 无法给你发消息）。
2. 在浏览器打开：

   `https://api.telegram.org/bot<你的TOKEN>/getUpdates`

   把 `<你的TOKEN>` 换成真实 token。
3. 在返回的 JSON 里找到 `"chat":{"id":123456789}`，这个数字就是 **chat ID**。

> 提示：也可以用 [@userinfobot](https://t.me/userinfobot) 查看你的数字用户 ID。

#### 群聊 / 频道 chat ID

如果你想把告警推送到 Telegram 群聊，而不是私聊：

1. 把 bot 加入目标群聊。
2. 在群里发送一条消息，例如 `/start` 或 `hello`。
3. 再打开：

   `https://api.telegram.org/bot<你的TOKEN>/getUpdates`

4. 在返回 JSON 里找到对应群聊的 `"chat":{"id":...}`。

群聊的 chat_id 通常是负数，例如：

```bash
TELEGRAM_CHAT_ID=-1001234567890
```

注意：[@userinfobot](https://t.me/userinfobot) 通常只能拿到你的个人 user ID，不一定适用于群聊。群聊推送请优先使用 `getUpdates` 里返回的 group / supergroup chat id。

### 3. 本地配置

```bash
cp alert_engine/.env.example alert_engine/.env
```

编辑 `alert_engine/.env`：

```bash
TELEGRAM_BOT_TOKEN=你的_bot_token
TELEGRAM_CHAT_ID=你的_chat_id
```

#### 安全提醒

- 不要把 `TELEGRAM_BOT_TOKEN` 写进代码。
- 不要把 `alert_engine/.env` 提交到 GitHub。
- 不要在截图、issue、公开聊天里暴露 bot token。
- 如果 token 泄露，请立刻去 [@BotFather](https://t.me/BotFather) 重新生成 token。
- GitHub Actions 使用的 token 应该放在 **Repository Secrets**，而不是写进 workflow 文件。

### 4. 跑一次扫描

```bash
cd alert_engine
python main.py --airports PVD
```

正常情况下你会收到：

- **摘要消息** — 与上次扫描相比的航班变化
- **Excel 附件** — 保存在 `alert_engine/alert data/`

### 可选：每条告警单独推送

默认只发摘要。若希望每条命中航班都单独来一条消息（繁忙机场会很吵），在 `.env` 里加上：

```bash
TELEGRAM_EACH_ALERT=1
```

### 定时推送（循环模式）

```bash
cd alert_engine
python main.py --loop --poll-seconds 14400 --airports PVD
```

`14400` 表示每 4 小时一次。机场可在命令行指定，或在 `alert_engine/config.py` 里改默认列表。

### GitHub Actions（CI）

工作流执行 `python main.py --airports PVD`。在仓库 **Settings → Secrets and variables → Actions** 添加：

- `TELEGRAM_BOT_TOKEN`
- `TELEGRAM_CHAT_ID`

也可在 **Actions** 页手动触发（`workflow_dispatch`）。

> **注意：** GitHub Actions 运行在云端数据中心 IP 上，Flightradar24 / Cloudflare 可能会返回 403。因此 GitHub Actions 即使 Telegram 配置正确，也可能只推送空结果或 `degraded` 状态。这不是 Telegram 配置错误，而是 FR24 对云端 IP 的限制。本地家庭网络或通过本机 tunnel 运行通常更稳定。

---

## 网页和联网自检

网页和 API 共用本机地址，默认 `http://127.0.0.1:8080/`。端口冲突时自动顺延，以终端打印的网址为准。不要直接打开 HTML。可用 `--port 9000` 指定起始端口，`--no-browser` 关闭自动打开。

```bash
./scripts/run_demo.sh --check PVD BOS
# Windows
py -3 run.py --check PVD BOS
```

自检会直接请求 FR24、解析时刻表并评分，不启动服务器、不发消息。出现 `FR24 OK` 表示读到了有效时刻表，`in window` 为筛选时间范围内的航班数，`matches` 为命中数。零命中可以是正常结果。任一机场失败时退出码为 1。

| 提示 | 含义和处理 |
|---|---|
| offline | 检查启动窗口是否仍在运行，并打开它显示的网址 |
| dns / network | 本机无法解析域名或连接 FR24，检查网络及 DNS |
| denied / 403 | FR24 拒绝请求，住宅网络也可能遇到。检查该网络的正常访问权限 |
| local_limit / upstream_limit | 本机或 FR24 限流。稍后再试，成功结果缓存 5 分钟 |
| invalid_schedule | 数据缺失或格式不符，不能据此判断没有航班 |

`/health` 仅检查进程。实际查询用 `/api/scan?airport=PVD`。网页使用时刻表中的预计及计划时间，图片按需加载。夜间扣分按到达或出发机场的当地航班时间计算。航班换机或数据库过期可能影响涂装判断。

---

## Cursor MCP 用法

1. 安装：`pip install -r mcp_server/requirements.txt` 和 `pip install -r requirements.txt`
2. Cursor 会自动读取 `.cursor/mcp.json`
3. 在对话中说：「用 MCP 扫描 PVD 的特殊航班」

可用工具：`scan_airport`、`health_check`

---

## 告警引擎（命令行）

适合后台监控、导出 CSV/Excel（配合上方 [Telegram 推送](#telegram-推送)）：

```bash
cd alert_engine
python main.py --airports PVD          # 单次扫描未来时刻表
python main.py --live --airports PVD   # 实时半径模式
python main.py --loop --poll-seconds 14400
python main.py --help
```

机场列表、评分阈值等在 `alert_engine/config.py` 里调整。  
特殊涂装数据库：`alert_engine/db/special_liveries.csv`。

---

## API 行为说明

- 扫描成功：返回 `count`、`flights` 等字段
- FR24 暂时不可用：返回 **HTTP 200** + `status: "degraded"`（不是 502），网页按 `error_code` 显示具体原因
- **家庭网络**下数据最稳定；数据中心 IP（Render、GitHub Actions 等）常被 FR24/Cloudflare 拦截，因此项目默认**本地运行**

---

## 目录结构

```
special-flight-alert/
├── api/                 # FastAPI 后端
├── alert_engine/        # 命令行告警引擎
├── web/                 # 静态前端
├── python/              # 内置 FlightRadarAPI SDK
├── mcp_server/          # Cursor MCP
├── img/                 # README 截图
├── scripts/
│   ├── install_deps.sh  # 安装依赖
│   ├── run_demo.sh      # 本地一键 Demo
│   └── stop_demo.sh     # 停止说明
├── requirements.txt     # 根目录 pip install
└── tests/
```

---

## 开发

```bash
pip install -r requirements.txt
python3 -m pip install pytest httpx
python3 -m pytest tests -q
```

---

## 致谢

基于 **[FlightRadarAPI](https://github.com/JeanExtreme002/FlightRadarAPI)**（MIT），详见 `LICENSE`。
