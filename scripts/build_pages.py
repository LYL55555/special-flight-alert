"""Package the static scanner. Only checked-in public web assets are inputs."""
from base64 import b64encode
from pathlib import Path
from zipfile import ZIP_DEFLATED, ZipFile

ROOT = Path(__file__).resolve().parents[1]
WEB = ROOT / "web"
NAME = "Special-Flight-Alert"


def bundle():
    html = (WEB / "index.html").read_text(encoding="utf-8")
    for name in ("styles.css", "config.js", "online.js", "boston.js", "catalog.js", "photos.js", "insights.js", "app.js"):
        css = name.endswith(".css")
        tag = "style" if css else "script"
        reference = (f'<link rel="stylesheet" href="./{name}" />' if css
                     else f'<script src="./{name}"></script>')
        content = (WEB / name).read_text(encoding="utf-8")
        if html.count(reference) != 1 or f"</{tag}" in content.lower():
            raise ValueError(f"Check inline asset: {name}")
        if name == "catalog.js":
            for photo in (WEB / "previews").glob("*.jpg"):
                src = f"./previews/{photo.name}"
                if content.count(src) != 1:
                    raise ValueError(f"Check photo attribution: {src}")
                content = content.replace(src, "data:image/jpeg;base64," + b64encode(photo.read_bytes()).decode("ascii"))
            if "./previews/" in content:
                raise ValueError("Missing aircraft preview")
        if name == "config.js":
            # Keep direct browser queries even when opened from a local file.
            content += "\nwindow.APP_CONFIG.hosted = true;"
        html = html.replace(reference, f"<{tag}>\n{content}\n</{tag}>")
    return html


def build(out):
    out.mkdir(parents=True, exist_ok=True)
    html = bundle()
    (out / "index.html").write_text(html, encoding="utf-8")
    with ZipFile(out / f"{NAME}.zip", "w", compression=ZIP_DEFLATED) as z:
        z.writestr(f"{NAME}.html", html.encode("utf-8"))


if __name__ == "__main__":
    build(ROOT / "dist" / "pages")
