/**
 * Tiny zero-dependency static server for the exported `out/` folder.
 * Usage: npm run build && npm start   (PORT=3000 by default)
 */
import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..", "out");
const port = Number(process.env.PORT || 3000);

const MIME = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".mjs": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".gif": "image/gif",
  ".ico": "image/x-icon",
  ".woff2": "font/woff2",
  ".ttf": "font/ttf",
  ".mp4": "video/mp4",
  ".mov": "video/quicktime",
  ".txt": "text/plain; charset=utf-8",
};

function safeJoin(base, requestPath) {
  const target = path.normalize(path.join(base, requestPath));
  return target.startsWith(base) ? target : null;
}

function resolveFile(pathname) {
  let decoded;
  try {
    decoded = decodeURIComponent(pathname);
  } catch {
    decoded = pathname;
  }
  const clean = decoded.replace(/^\/+/, "");
  const candidates = [];
  if (decoded.endsWith("/")) {
    candidates.push(path.join(clean, "index.html"));
  } else {
    candidates.push(clean);
    candidates.push(`${clean}.html`);
    candidates.push(path.join(clean, "index.html"));
  }
  for (const rel of candidates) {
    const file = safeJoin(root, rel);
    if (file && fs.existsSync(file) && fs.statSync(file).isFile()) return file;
  }
  return null;
}

const server = http.createServer((req, res) => {
  const url = new URL(req.url || "/", `http://localhost:${port}`);
  let file = resolveFile(url.pathname);
  let status = 200;
  if (!file) {
    status = 404;
    file = path.join(root, "404.html");
  }
  if (!fs.existsSync(file)) {
    res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
    res.end("404 - Not found. Run `npm run build` first.");
    return;
  }
  const ext = path.extname(file).toLowerCase();
  res.writeHead(status, {
    "Content-Type": MIME[ext] || "application/octet-stream",
    "Cache-Control": ext === ".html" ? "no-cache" : "public, max-age=86400",
  });
  fs.createReadStream(file).pipe(res);
});

server.listen(port, () => {
  console.log(`Sepidar Beauty static site running at http://localhost:${port}`);
});
