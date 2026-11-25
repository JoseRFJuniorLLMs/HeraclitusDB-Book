// Monta o livro em HTML a partir dos Markdown e imprime em PDF pelo Edge (CDP),
// em passadas sucessivas até os números de página do sumário estabilizarem.
// Uso: node build.js <dirLivro> <saida.pdf>
"use strict";
const fs = require("fs");
const path = require("path");
const { pathToFileURL } = require("url");
const { spawn } = require("child_process");
const { render, inline, esc } = require("./md.js");

const [bookDir, outPdf] = process.argv.slice(2).map((p) => path.resolve(p));
const work = path.join(__dirname, "out");
fs.mkdirSync(work, { recursive: true });
const rd = (f) => fs.readFileSync(path.join(bookDir, f), "utf8");

const props = Object.fromEntries(
	rd("book.properties").split(/\r?\n/).filter((l) => l.includes("=")).map((l) => {
		const k = l.slice(0, l.indexOf("="));
		return [k, l.slice(l.indexOf("=") + 1).replace(/^"|"$/g, "")];
	})
);
const comp = JSON.parse(rd("COMPOSICAO-EDITORIAL.json"));
const partes = JSON.parse(rd("partes.json"));

function buildHtml(pages) {
	const pg = (id) => (pages && pages[id] ? String(pages[id]) : "000");
	const toc = [];
	const body = [];
	const linha = (cls, id, label) =>
		`<div class="linha ${cls}"><a class="t" href="#${id}">${label}</a><span class="pontos"></span><span class="p">${pg(id)}</span></div>`;

	// capa e rosto
	body.push(`<div class="capa"><div class="capa-fundo"><div class="capa-topo">HISTÓRIA · EVIDÊNCIA · ENGENHARIA</div><div class="capa-titulo">HeraclitusDB</div><div class="capa-sub">O banco que não esquece</div><div class="capa-linha"></div><div class="capa-autor">${esc(props.AUTHOR)}</div><svg class="capa-ondas" viewBox="0 0 600 170" preserveAspectRatio="none">${Array.from({length:10},(_,k)=>`<path d="M0 ${40+k*9} C 150 ${10+k*9}, 300 ${70+k*9}, 600 ${30+k*9}" fill="none" stroke="#3f7f93" stroke-width="1.1" opacity="0.85"/>`).join("")}</svg><div class="capa-ed">EDIÇÃO REVISTA · NOVEMBRO DE 2026</div><div class="capa-nota">Manuscrito com nove partes e laboratório</div></div></div>`);
	const [titulo, subtitulo] = props.TITLE.split(" — ");
	body.push(`<div class="rosto"><div class="titulo">${esc(titulo)}</div><div class="titulo" style="font-size:17pt;font-weight:600">${esc(subtitulo || "")}</div><p class="subtitulo">${esc(props.DESCRIPTION)}</p><p class="autor">${esc(props.AUTHOR)}</p><p class="nota">Manuscrito para avaliação editorial — revisão de 25 de novembro de 2026</p><p class="nota">Base técnica: HeraclitusDB v3.0.6, commit 51aa95e</p></div>`);

	// abertura
	for (const f of comp.front_matter) {
		const md = rd(f);
		const title = md.split("\n")[0].replace(/^# /, "");
		const id = path.basename(f, ".md");
		const r = render(md, { chapterNo: 0, figNo: 0, h2Prefix: false, idPrefix: id });
		if (f.includes("dedicatoria")) {
			body.push(`<section class="dedicatoria" id="${id}">${r.html}</section>`);
			continue;
		}
		body.push(`<section class="abertura" id="${id}"><h1>${inline(title)}</h1>${r.html}</section>`);
		if (f.includes("prefacio")) {
			// o sumário vem antes do prefácio
			const sumarioPos = body.length - 1;
			body.splice(sumarioPos, 0, "%%SUMARIO%%");
			toc.push(linha("cap", id, inline(title)));
		}
	}

	// partes e capítulos
	const ordem = comp.body;
	const capNo = (f) => ordem.indexOf(f) + 1;
	const grupos = partes.parts.map((p) => ({ rotulo: `Parte ${p.number}`, titulo: p.title, sub: p.subtitle, caps: p.chapters }));
	grupos.push({ rotulo: "Complemento", titulo: "Laboratório complementar", sub: "", caps: [partes.supplement] });
	grupos.forEach((g, gi) => {
		const pid = `parte-${gi + 1}`;
		toc.push(`<div class="parte"><a href="#${pid}">${esc(g.rotulo === "Complemento" ? g.titulo : `${g.rotulo} — ${g.titulo}${g.sub ? " — " + g.sub : ""}`)}</a></div>`);
		body.push(`<section class="parte-pagina" id="${pid}"><div class="num">${esc(g.rotulo)}</div><h1>${esc(g.titulo)}</h1>${g.sub ? `<p class="sub">${esc(g.sub)}</p>` : ""}</section>`);
		for (const f of g.caps) {
			const n = capNo(f);
			const md = rd(f);
			const title = md.split("\n")[0].replace(/^# /, "");
			const id = `c${String(n).padStart(2, "0")}`;
			const r = render(md, { chapterNo: n, figNo: 0, h2Prefix: true, idPrefix: id });
			body.push(`<section class="capitulo" id="${id}"><div class="rotulo">Capítulo ${n}</div><h1>${inline(title)}</h1>${r.html}</section>`);
			toc.push(linha("cap", id, `${n} &nbsp;${inline(title)}`));
			for (const h of r.headings.filter((x) => x.level === 2)) toc.push(linha("sec", h.id, `${h.num} &nbsp;${inline(h.text)}`));
		}
	});

	const sumario = `<section class="sumario" id="sumario"><h1>Sumário</h1><div class="toc">${toc.join("\n")}</div></section>`;
	const html = body.join("\n").replace("%%SUMARIO%%", sumario);
	const base = pathToFileURL(bookDir + path.sep).href;
	const css = pathToFileURL(path.join(__dirname, "livro.css")).href;
	return `<!DOCTYPE html><html lang="pt-BR"><head><meta charset="utf-8"><base href="${base}"><title>${esc(props.TITLE)}</title><meta name="author" content="${esc(props.AUTHOR)}"><link rel="stylesheet" href="${css}"></head><body>${html}</body></html>`;
}

// ---------- CDP ----------
const EDGE = "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe";
const PORT = 9337;
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function startEdge() {
	const prof = path.join(__dirname, "edge-prof");
	const proc = spawn(EDGE, ["--headless=new", `--remote-debugging-port=${PORT}`, `--user-data-dir=${prof}`, "--no-first-run", "--no-default-browser-check", "--disable-gpu", "--disable-extensions", "about:blank"], { stdio: "ignore" });
	for (let k = 0; k < 100; k++) {
		try {
			const r = await fetch(`http://127.0.0.1:${PORT}/json/list`);
			const list = await r.json();
			const page = list.find((t) => t.type === "page");
			if (page) return { proc, wsUrl: page.webSocketDebuggerUrl };
		} catch {}
		await sleep(200);
	}
	proc.kill();
	throw new Error("Edge não respondeu ao CDP");
}

function cdp(wsUrl) {
	const ws = new WebSocket(wsUrl);
	let seq = 0;
	const pending = new Map();
	const listeners = [];
	ws.onmessage = (ev) => {
		const m = JSON.parse(ev.data);
		if (m.id && pending.has(m.id)) {
			const { res, rej } = pending.get(m.id);
			pending.delete(m.id);
			m.error ? rej(new Error(JSON.stringify(m.error))) : res(m.result);
		} else if (m.method) listeners.forEach((l) => l(m));
	};
	const ready = new Promise((r, j) => { ws.onopen = r; ws.onerror = j; });
	return {
		ready,
		send: (method, params = {}) => new Promise((res, rej) => { const id = ++seq; pending.set(id, { res, rej }); ws.send(JSON.stringify({ id, method, params })); }),
		once: (method) => new Promise((res) => { const l = (m) => { if (m.method === method) { listeners.splice(listeners.indexOf(l), 1); res(m.params); } }; listeners.push(l); }),
		close: () => ws.close(),
	};
}

async function printPdf(client, htmlPath, pdfPath) {
	await client.send("Page.enable");
	const loaded = client.once("Page.loadEventFired");
	await client.send("Page.navigate", { url: pathToFileURL(htmlPath).href });
	await loaded;
	await client.send("Runtime.evaluate", {
		expression: "Promise.all([document.fonts.ready, ...Array.from(document.images).map(i => i.decode().catch(() => null))]).then(() => document.images.length)",
		awaitPromise: true,
	});
	const r = await client.send("Page.printToPDF", {
		preferCSSPageSize: true,
		printBackground: true,
		displayHeaderFooter: false,
		generateDocumentOutline: true,
		generateTaggedPDF: true,
		transferMode: "ReturnAsBase64",
	});
	fs.writeFileSync(pdfPath, Buffer.from(r.data, "base64"));
}

// ---------- leitura dos destinos nomeados no PDF ----------
function parseDests(pdfPath) {
	const s = fs.readFileSync(pdfPath).toString("latin1");
	const objs = new Map();
	const re = /(\d+) 0 obj([\s\S]*?)endobj/g;
	let m;
	while ((m = re.exec(s))) objs.set(Number(m[1]), m[2]);
	// ordem das páginas a partir da raiz /Pages
	const catalogo = [...objs.values()].find((o) => /\/Type\s*\/Catalog/.test(o));
	const rootPages = Number(catalogo.match(/\/Pages\s+(\d+) 0 R/)[1]);
	const ordem = [];
	const walk = (n) => {
		const o = objs.get(n);
		if (/\/Type\s*\/Pages/.test(o)) {
			const kids = o.match(/\/Kids\s*\[([^\]]*)\]/)[1].match(/(\d+) 0 R/g).map((k) => Number(k.split(" ")[0]));
			kids.forEach(walk);
		} else ordem.push(n);
	};
	walk(rootPages);
	const idx = new Map(ordem.map((n, i) => [n, i + 1]));
	// destinos: dicionário /Dests ou árvore /Names
	const pages = {};
	const scan = (txt) => {
		const rx = /(?:\/([A-Za-z0-9_\-#.]+)|\(([^)]*)\))\s*\[\s*(\d+) 0 R\s*\/XYZ/g;
		let d;
		while ((d = rx.exec(txt))) {
			const nome = (d[1] || d[2]).replace(/#([0-9A-Fa-f]{2})/g, (_, h) => String.fromCharCode(parseInt(h, 16)));
			if (idx.has(Number(d[3]))) pages[nome] = idx.get(Number(d[3]));
		}
	};
	for (const o of objs.values()) if (/\/XYZ/.test(o) && !/\/Type\s*\/Annot/.test(o)) scan(o);
	return { pages, total: ordem.length };
}

(async () => {
	const { proc, wsUrl } = await startEdge();
	const client = cdp(wsUrl);
	await client.ready;
	try {
		let pages = null;
		let anterior = "";
		for (let passada = 1; passada <= 4; passada++) {
			const htmlPath = path.join(work, "livro.html");
			fs.writeFileSync(htmlPath, buildHtml(pages), "utf8");
			const tmp = path.join(work, `passada${passada}.pdf`);
			await printPdf(client, htmlPath, tmp);
			const r = parseDests(tmp);
			const assinatura = JSON.stringify(r.pages);
			console.log(`passada ${passada}: ${r.total} páginas, ${Object.keys(r.pages).length} destinos`);
			if (assinatura === anterior) {
				fs.copyFileSync(tmp, outPdf);
				console.log(`estável; PDF final em ${outPdf}`);
				return;
			}
			anterior = assinatura;
			pages = r.pages;
		}
		throw new Error("números de página não estabilizaram em 4 passadas");
	} finally {
		client.close();
		proc.kill();
	}
})().catch((e) => { console.error(e); process.exit(1); });
