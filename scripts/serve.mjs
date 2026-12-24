// Local stand-in for Netlify: pretty URLs plus the redirects and headers in netlify.toml.
import { createServer } from "node:http";
import { readFileSync, statSync, createReadStream } from "node:fs";
import { extname, join, resolve } from "node:path";

const root = resolve(process.argv[2] ?? "dist");
const port = Number(process.argv[3] ?? 8888);
const toml = readFileSync(new URL("../netlify.toml", import.meta.url), "utf8");

const types = {
  ".html": "text/html; charset=UTF-8", ".htm": "text/html; charset=UTF-8", ".css": "text/css; charset=UTF-8",
  ".js": "application/javascript; charset=UTF-8", ".json": "application/json", ".xml": "application/xml",
  ".txt": "text/plain; charset=UTF-8", ".md": "text/markdown; charset=UTF-8", ".py": "text/x-python; charset=UTF-8",
  ".png": "image/png", ".jpg": "image/jpeg", ".jpeg": "image/jpeg", ".webp": "image/webp", ".gif": "image/gif",
  ".svg": "image/svg+xml", ".ico": "image/x-icon", ".pdf": "application/pdf", ".woff": "font/woff",
  ".woff2": "font/woff2", ".ttf": "font/ttf", ".eot": "application/vnd.ms-fontobject", ".mp4": "video/mp4",
};

function tables(name) {
  return toml.split(`[[${name}]]`).slice(1).map((block) => {
    const body = block.split(/\n\[\[/)[0];
    const entry = { values: {} };
    let inValues = false;
    for (const line of body.split("\n")) {
      if (/^\s*\[headers\.values\]/.test(line)) inValues = true;
      const m = line.match(/^\s*([\w-]+)\s*=\s*(.+?)\s*$/);
      if (!m) continue;
      const raw = m[2];
      const value = /^["']/.test(raw) ? raw.slice(1, -1) : raw === "true" ? true : Number(raw);
      if (inValues) entry.values[m[1]] = value;
      else entry[m[1]] = value;
    }
    return entry;
  });
}

const redirects = tables("redirects").filter((r) => r.from.startsWith("/"));
const headers = tables("headers");

function file(path) {
  try {
    const p = join(root, decodeURIComponent(path));
    if (!p.startsWith(root)) return null;
    return statSync(p).isFile() ? p : null;
  } catch {
    return null;
  }
}

function resolvePath(pathname) {
  if (pathname.endsWith("/")) {
    const index = file(pathname + "index.html");
    if (index) return { file: index };
    const trimmed = pathname.slice(0, -1);
    if (trimmed && file(trimmed + ".html")) return { redirect: trimmed };
    return null;
  }
  if (pathname.endsWith("/index") && file(pathname + ".html")) return { redirect: pathname.slice(0, -5) };
  const exact = file(pathname);
  if (exact) return { file: exact };
  const html = file(pathname + ".html");
  if (html) return { file: html };
  if (file(pathname + "/index.html")) return { redirect: pathname + "/" };
  return null;
}

createServer((req, res) => {
  const url = new URL(req.url, "http://localhost");
  let { pathname } = url;
  const rule = redirects.find((r) => r.from === pathname);
  let found = resolvePath(pathname);
  if (rule && (rule.force || !found || found.redirect)) {
    if (rule.status === 200) found = resolvePath(rule.to);
    else {
      res.writeHead(rule.status, { Location: rule.to });
      return res.end();
    }
  }
  if (found?.redirect) {
    res.writeHead(301, { Location: found.redirect + url.search });
    return res.end();
  }
  if (!found) {
    res.writeHead(404, { "Content-Type": "text/html; charset=utf-8" });
    return res.end(file("/404.html") ? readFileSync(file("/404.html")) : "Not Found");
  }
  const extra = Object.assign({}, ...headers.filter((h) => h.for === "/*" || h.for === pathname).map((h) => h.values));
  res.writeHead(200, { "Content-Type": types[extname(found.file).toLowerCase()] ?? "application/octet-stream", ...extra });
  createReadStream(found.file).pipe(res);
}).listen(port, () => console.log(`Serving ${root} on http://localhost:${port}`));
