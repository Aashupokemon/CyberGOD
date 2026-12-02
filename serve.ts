// Minimal static file server for local preview of CyberShield.
// Run: bun run serve.ts   →  http://127.0.0.1:4321
const root = import.meta.dir;
const port = Number(process.env.PORT || 4321);

const types: Record<string, string> = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".svg": "image/svg+xml",
  ".ico": "image/x-icon",
  ".txt": "text/plain; charset=utf-8",
};

const server = Bun.serve({
  hostname: "127.0.0.1",
  port,
  async fetch(req) {
    const url = new URL(req.url);
    let path = decodeURIComponent(url.pathname);
    if (path === "/" || path === "") path = "/index.html";
    if (path.includes("..")) return new Response("Forbidden", { status: 403 });

    const file = Bun.file(root + path);
    if (!(await file.exists())) return new Response("Not found", { status: 404 });

    const ext = path.slice(path.lastIndexOf("."));
    return new Response(file, {
      // Revalidate every time: a heuristically cached app.js makes local
      // testing show old code after an edit (the GitHub Pages deploy is not
      // affected — this server only ever runs on 127.0.0.1).
      headers: {
        "content-type": types[ext] ?? "application/octet-stream",
        "cache-control": "no-cache",
      },
    });
  },
});

console.log(`CyberShield running at ${server.url} (pid ${process.pid})`);
