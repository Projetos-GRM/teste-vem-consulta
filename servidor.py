"""Servidor local do Vem Consulta. Execute python servidor.py."""
import json
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import urlsplit

ROOT = Path(__file__).resolve().parent
CONFIG = json.loads((ROOT / "vercel.json").read_text(encoding="utf-8"))
ROTAS = {r["source"]: r["destination"] for r in CONFIG["rewrites"]}


class Aplicacao(SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=str(ROOT / CONFIG["outputDirectory"]), **kwargs)

    def send_head(self):
        caminho = urlsplit(self.path).path.rstrip("/")
        if caminho in ROTAS:
            self.path = ROTAS[caminho]
        return super().send_head()


if __name__ == "__main__":
    ThreadingHTTPServer(("127.0.0.1", 5173), Aplicacao).serve_forever()
