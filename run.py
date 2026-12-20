"""Local launcher. Uses the bundled SDK and never starts a notification job."""
import argparse
import asyncio
import errno
import os
from pathlib import Path
import socket
import subprocess
import sys
import webbrowser

ROOT = Path(__file__).resolve().parent


def ensure_runtime():
    if sys.version_info < (3, 10):
        raise SystemExit("Python 3.10+ required. Try Python 3.12.")
    sys.path.insert(0, str(ROOT / "python"))
    try:
        import fastapi, uvicorn, FlightRadar24, dotenv, openpyxl, bs4, curl_cffi
        if tuple(map(int, curl_cffi.__version__.split(".")[:2])) >= (0, 9):
            return
    except ImportError:
        pass
    if os.environ.get("SFA_BOOTSTRAPPED"):
        raise SystemExit("Missing dependencies after installation. Check the pip output above.")
    env = ROOT / ".venv"
    exe = env / ("Scripts/python.exe" if os.name == "nt" else "bin/python")
    if not exe.exists():
        subprocess.run([sys.executable, "-m", "venv", str(env)], check=True)
    print("Installing project dependencies in .venv …", flush=True)
    subprocess.run([str(exe), "-m", "pip", "install", "-r", "requirements.txt"], check=True)
    os.environ["SFA_BOOTSTRAPPED"] = "1"
    os.execv(str(exe), [str(exe), *sys.argv])


def bind_local(port):
    for candidate in range(port, min(port + 50, 65536)):
        sock = socket.socket()
        try:
            sock.bind(("127.0.0.1", candidate))
            return sock
        except OSError as exc:
            sock.close()
            if exc.errno != errno.EADDRINUSE:
                raise
    raise SystemExit("No free port. Set --port to a different starting port.")


async def check(airports):
    from api.main import app, run_scan
    failed = False
    async with app.router.lifespan_context(app):
        for code in airports:
            try:
                result = await run_scan(code)
            except Exception as exc:
                print(f"{code}: {exc}")
                failed = True
                continue
            if result.get("status") == "degraded":
                print(f"{code}: {result['error_code']} — {result['message']}")
                failed = True
            else:
                print(f"{result['airport']}: FR24 OK | {result['scanned']} in window | "
                      f"{result['count']} matches | {result['queried_at']}")
    return int(failed)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--port", type=int, default=int(os.getenv("WEB_PORT", "8080")))
    parser.add_argument("--no-browser", action="store_true")
    parser.add_argument("--check", nargs="+", metavar="AIRPORT", help="Test FR24 without opening a port")
    args = parser.parse_args()
    if not 1 <= args.port <= 65535:
        parser.error("Port must be 1–65535")
    os.chdir(ROOT)
    ensure_runtime()
    if args.check:
        return asyncio.run(check(args.check))

    import uvicorn
    from starlette.middleware.trustedhost import TrustedHostMiddleware
    from api.main import app

    class LocalServer(uvicorn.Server):
        async def startup(self, sockets=None):
            await super().startup(sockets=sockets)
            if self.started:
                print(f"Special Flight Alert → {url}   (Ctrl+C to stop)", flush=True)
                if not args.no_browser:
                    asyncio.create_task(asyncio.to_thread(webbrowser.open, url))

    app.add_middleware(TrustedHostMiddleware, allowed_hosts=["127.0.0.1", "localhost"])
    try:
        listener = bind_local(args.port)
    except PermissionError:
        raise SystemExit("Cannot listen on 127.0.0.1. Use --check PVD to test FR24 without a server.")
    with listener as sock:
        port = sock.getsockname()[1]
        url = f"http://127.0.0.1:{port}/"
        server = LocalServer(uvicorn.Config(app, host="127.0.0.1", port=port))
        server.run(sockets=[sock])
        return int(not server.started)


if __name__ == "__main__":
    raise SystemExit(main())
