// Captura páginas de um PDF abertas no visualizador do Edge headless.
// Uso: node shots.js <arquivo.pdf> <pag1,pag2,...> <dirSaida>
"use strict";
const fs = require("fs");
const path = require("path");
const { pathToFileURL } = require("url");
const { spawn } = require("child_process");
const [pdf, lista, outDir] = process.argv.slice(2);
fs.mkdirSync(outDir, { recursive: true });
const EDGE = "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe";
const PORT = 9338;
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
(async () => {
	const proc = spawn(EDGE, ["--headless=new", `--remote-debugging-port=${PORT}`, `--user-data-dir=${path.join(__dirname, "edge-prof-shots")}`, "--no-first-run", "--window-size=900,1250", "about:blank"], { stdio: "ignore" });
	let ws;
	for (let k = 0; k < 100 && !ws; k++) {
		try { const l = await (await fetch(`http://127.0.0.1:${PORT}/json/list`)).json(); const p = l.find((t) => t.type === "page"); if (p) ws = new WebSocket(p.webSocketDebuggerUrl); } catch {}
		if (!ws) await sleep(200);
	}
	await new Promise((r) => (ws.onopen = r));
	let seq = 0; const pend = new Map();
	ws.onmessage = (e) => { const m = JSON.parse(e.data); if (m.id && pend.has(m.id)) { pend.get(m.id)(m); pend.delete(m.id); } };
	const send = (method, params = {}) => new Promise((r) => { const id = ++seq; pend.set(id, r); ws.send(JSON.stringify({ id, method, params })); });
	for (const n of lista.split(",")) {
		await send("Page.navigate", { url: "about:blank" }); await sleep(300);
		await send("Page.navigate", { url: `${pathToFileURL(path.resolve(pdf)).href}#page=${n}&toolbar=0&navpanes=0&view=Fit` });
		await sleep(Number(process.env.ESPERA || 9000));
		const r = await send("Page.captureScreenshot", { format: "png" });
		if (r.result) fs.writeFileSync(path.join(outDir, `p${String(n).padStart(3, "0")}.png`), Buffer.from(r.result.data, "base64"));
		else console.log("falhou", n, JSON.stringify(r.error));
	}
	ws.close(); proc.kill();
	console.log("ok");
})();
