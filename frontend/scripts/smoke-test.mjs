import { spawn } from "node:child_process";
import { createServer } from "node:http";
import { setTimeout as delay } from "node:timers/promises";

const food = { id: 1, resName: "테스트 식당" };
const backend = createServer((req, res) => {
  if (req.url === "/api/foods" || req.url === "/api/foods?name=test") {
    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(JSON.stringify([food]));
  } else if (req.url === "/api/foods/1") {
    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(JSON.stringify(food));
  } else if (req.url === "/save/post/test" && req.method === "POST") {
    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(JSON.stringify({ ok: true }));
  } else {
    res.writeHead(404); res.end();
  }
});

await new Promise((resolve, reject) => backend.listen(0, "127.0.0.1", resolve).once("error", reject));
const port = backend.address().port;
const frontendPort = 32179;
const app = spawn(process.execPath, ["node_modules/next/dist/bin/next", "dev", "-p", String(frontendPort)], {
  env: { ...process.env, BACKEND_URL: `http://127.0.0.1:${port}` },
  stdio: "pipe",
});
let output = "";
app.stdout.on("data", (data) => { output += data; });
app.stderr.on("data", (data) => { output += data; });

try {
  const origin = `http://localhost:${frontendPort}`;
  let ready = false;
  for (let i = 0; i < 40; i++) {
    if (app.exitCode !== null) throw new Error(`Next.js exited: ${output}`);
    try { if ((await fetch(origin)).ok) { ready = true; break; } } catch {}
    await delay(250);
  }
  if (!ready) throw new Error(`Next.js did not start: ${output}`);
  for (const path of ["/", "/?name=test", "/detail/1", "/admin"]) {
    const response = await fetch(`${origin}${path}`);
    if (!response.ok) throw new Error(`${path}: ${response.status}`);
  }
  for (const path of ["/api/foods", "/api/foods?name=test", "/api/foods/1"]) {
    const response = await fetch(`${origin}${path}`);
    if (!response.ok) throw new Error(`${path}: ${response.status}`);
    const body = await response.json();
    if ((Array.isArray(body) ? body[0] : body).id !== 1) throw new Error(`${path}: unexpected response`);
  }
  const form = new FormData(); form.set("resName", "테스트 식당");
  const response = await fetch(`${origin}/save/post/test`, { method: "POST", body: form });
  if (!response.ok || !(await response.json()).ok) throw new Error("Form proxy failed");
  console.log("Smoke test passed: pages, API rewrites, and multipart proxy.");
} finally {
  app.kill();
  backend.close();
}
