from zipfile import ZipFile

from scripts.build_pages import build


def test_pages_is_self_contained(tmp_path):
    build(tmp_path)
    html = (tmp_path / "index.html").read_text(encoding="utf-8")
    with ZipFile(tmp_path / "Special-Flight-Alert.zip") as archive:
        assert archive.namelist() == ["Special-Flight-Alert.html"]
        assert archive.read(archive.namelist()[0]).decode("utf-8") == html
    assert '<script src=' not in html
    assert '<link rel="stylesheet"' not in html
    assert "window.APP_CONFIG.hosted = true" in html
    assert "https://api.flightradar24.com/" in html
    assert "https://api.adsb.lol/" in html
    assert "vercel.app" not in html
