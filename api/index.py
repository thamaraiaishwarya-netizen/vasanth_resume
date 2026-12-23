"""Vercel Python Serverless Function for Vasanthakumar V's portfolio API.

Uses only the Python standard library (no Flask or Django required).
Contact form enquiries are handled directly via WhatsApp integration on the
frontend, so SMTP/email delivery logic has been removed from this API.

Supported endpoints:
  - GET /api/health -> API health status
  - GET /api/info   -> Public portfolio owner metadata
"""

from http.server import BaseHTTPRequestHandler, HTTPServer
import json
import os
from urllib.parse import urlparse


class handler(BaseHTTPRequestHandler):
    """Vercel-compatible HTTP request handler."""

    server_version = "PortfolioAPI/1.0"

    def _allowed_origin(self) -> str:
        return os.environ.get("ALLOWED_ORIGIN", "*").strip() or "*"

    def _send_json(self, status_code: int, payload: dict) -> None:
        encoded = json.dumps(payload, ensure_ascii=False).encode("utf-8")
        self.send_response(status_code)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(encoded)))
        self.send_header("Access-Control-Allow-Origin", self._allowed_origin())
        self.send_header("Access-Control-Allow-Methods", "GET, OPTIONS")
        self.send_header("Access-Control-Allow-Headers", "Content-Type, Accept")
        self.send_header("X-Content-Type-Options", "nosniff")
        self.send_header("Cache-Control", "no-store")
        self.end_headers()
        self.wfile.write(encoded)

    def _normalized_path(self) -> str:
        parsed = urlparse(self.path).path.rstrip("/")
        return parsed or "/"

    def log_message(self, format: str, *args) -> None:  # noqa: A002
        return

    def do_OPTIONS(self) -> None:  # noqa: N802
        self.send_response(204)
        self.send_header("Access-Control-Allow-Origin", self._allowed_origin())
        self.send_header("Access-Control-Allow-Methods", "GET, OPTIONS")
        self.send_header("Access-Control-Allow-Headers", "Content-Type, Accept")
        self.send_header("Access-Control-Max-Age", "86400")
        self.end_headers()

    def do_GET(self) -> None:  # noqa: N802
        path = self._normalized_path()

        if path in {"/", "/api", "/api/health", "/health"}:
            self._send_json(
                200,
                {
                    "ok": True,
                    "service": "vasanthakumar-portfolio-api",
                    "runtime": "python-stdlib",
                    "contactChannel": "whatsapp",
                    "endpoints": ["/api/health", "/api/info"],
                },
            )
            return

        if path in {"/api/info", "/info"}:
            self._send_json(
                200,
                {
                    "ok": True,
                    "owner": "Vasanthakumar V",
                    "role": "Mechanical Design Engineer | CAD / CAM / CAE",
                    "location": "Tamil Nadu, India",
                    "email": "vasanthrvn8121@gmail.com",
                    "whatsapp": "https://wa.me/919080662078",
                },
            )
            return

        self._send_json(404, {"ok": False, "error": "Endpoint not found."})


if __name__ == "__main__":
    host = os.environ.get("HOST", "127.0.0.1")
    port = int(os.environ.get("PORT", "8000"))
    server = HTTPServer((host, port), handler)
    print(f"Portfolio Python API running locally at http://{host}:{port}")
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        print("\nShutting down API server.")
        server.server_close()
