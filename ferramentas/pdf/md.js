// Conversor Markdown -> HTML mínimo, cobrindo o subconjunto usado no livro:
// títulos #..###, parágrafos, citações (epígrafes e quadros), blocos de código,
// tabelas pipe, figuras com {w=NN%}, código inline, negrito, itálico e links.
"use strict";

const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

function inline(text) {
	const codes = [];
	let s = text.replace(/`([^`]+)`/g, (_, c) => {
		codes.push(/ /.test(c) && c.length <= 40 ? `<code class="ib">${esc(c)}</code>` : `<code>${esc(c)}</code>`);
		return `\u0000${codes.length - 1}\u0000`;
	});
	s = esc(s);
	// links [texto](url)
	s = s.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (_, t, u) => `<a href="${u.replace(/"/g, "%22")}">${t}</a>`);
	s = s.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
	s = s.replace(/(^|[^*\w])\*([^*\s][^*]*?)\*(?![*\w])/g, "$1<em>$2</em>");
	s = s.replace(/(^|[\s(“"'—])_([^_\s][^_]*?)_(?=[\s.,;:!?)”"'—]|$)/g, "$1<em>$2</em>");
	s = s.replace(/\u0000(\d+)\u0000/g, (_, i) => codes[Number(i)]);
	return s;
}

function paragraphs(lines) {
	const out = [];
	let buf = [];
	const flush = () => {
		if (buf.length) out.push(buf.join(" "));
		buf = [];
	};
	for (const l of lines) {
		if (l.trim() === "") flush();
		else buf.push(l.trim());
	}
	flush();
	return out;
}

// ctx: { chapterNo, figNo (mutável), h2Prefix(bool), idPrefix }
function render(md, ctx) {
	const lines = md.replace(/\r\n/g, "\n").split("\n");
	const out = [];
	const headings = [];
	let i = 0;
	let h2 = 0;
	let firstBlockquotes = true; // epígrafes vêm logo após o título
	while (i < lines.length) {
		const line = lines[i];
		if (line.trim() === "") { i++; continue; }
		// bloco de código
		const fence = line.match(/^```(\w*)\s*$/);
		if (fence) {
			const buf = [];
			i++;
			while (i < lines.length && !/^```\s*$/.test(lines[i])) buf.push(lines[i++]);
			i++;
			out.push(`<pre class="code"><code>${esc(buf.join("\n").replace(/\t/g, "    "))}</code></pre>`);
			firstBlockquotes = false;
			continue;
		}
		// títulos
		const h = line.match(/^(#{1,3})\s+(.*)$/);
		if (h) {
			const level = h[1].length;
			const text = h[2].trim();
			if (level === 1) {
				headings.push({ level, text });
				i++;
				continue; // o título do capítulo é emitido pelo montador
			}
			if (level === 2) {
				h2++;
				const id = `${ctx.idPrefix}-s${h2}`;
				const num = ctx.h2Prefix ? `<span class="secnum">${ctx.chapterNo}.${h2}</span> ` : "";
				out.push(`<h2 id="${id}">${num}${inline(text)}</h2>`);
				headings.push({ level, text, id, num: ctx.h2Prefix ? `${ctx.chapterNo}.${h2}` : null });
			} else {
				out.push(`<h3>${inline(text)}</h3>`);
			}
			firstBlockquotes = false;
			i++;
			continue;
		}
		// citação
		if (line.startsWith(">")) {
			const buf = [];
			while (i < lines.length && lines[i].startsWith(">")) buf.push(lines[i++].replace(/^> ?/, ""));
			const ps = paragraphs(buf);
			const isEpi = ps.length >= 2 && ps[ps.length - 1].startsWith("— ") && firstBlockquotes;
			const isLance = ps[0] && ps[0].startsWith("**Lance de Kleber.**");
			if (isEpi) {
				const body = ps.slice(0, -1).map((p) => `<p>${inline(p)}</p>`).join("");
				out.push(`<blockquote class="epigraph">${body}<p class="attr">${inline(ps[ps.length - 1])}</p></blockquote>`);
			} else if (isLance) {
				const first = ps[0].replace(/^\*\*Lance de Kleber\.\*\*\s*/, "");
				const rest = ps.slice(1).map((p) => `<p>${inline(p)}</p>`).join("");
				out.push(`<aside class="lance"><div class="lance-title">Lance de Kleber</div><p>${inline(first)}</p>${rest}</aside>`);
			} else {
				out.push(`<blockquote>${ps.map((p) => `<p>${inline(p)}</p>`).join("")}</blockquote>`);
			}
			continue;
		}
		firstBlockquotes = false;
		// figura
		const img = line.match(/^!\[(.*)\]\(([^)]+)\)\s*$/);
		if (img) {
			let cap = img[1];
			let w = "90%";
			const wm = cap.match(/\s*\{w=(\d+%)\}\s*$/);
			if (wm) { w = wm[1]; cap = cap.slice(0, wm.index); }
			ctx.figNo++;
			const label = ctx.chapterNo ? `Figura ${ctx.chapterNo}.${ctx.figNo}` : `Figura ${ctx.figNo}`;
			out.push(`<figure><img src="${img[2]}" style="width:${w}" alt=""><figcaption><span class="figlabel">${label}.</span> ${inline(cap)}</figcaption></figure>`);
			i++;
			continue;
		}
		// tabela
		if (line.startsWith("|")) {
			const rows = [];
			while (i < lines.length && lines[i].startsWith("|")) rows.push(lines[i++]);
			const cells = (r) => r.replace(/^\|/, "").replace(/\|\s*$/, "").split("|").map((c) => c.trim());
			const head = cells(rows[0]);
			const body = rows.slice(2).map(cells);
			const align = cells(rows[1]).map((c) => (/^-+:$/.test(c) ? "right" : "left"));
			let t = `<table><thead><tr>${head.map((c, k) => `<th style="text-align:${align[k]}">${inline(c)}</th>`).join("")}</tr></thead><tbody>`;
			for (const r of body) t += `<tr>${r.map((c, k) => `<td style="text-align:${align[k] || "left"}">${inline(c)}</td>`).join("")}</tr>`;
			out.push(t + "</tbody></table>");
			continue;
		}
		// parágrafo
		const buf = [];
		while (i < lines.length && lines[i].trim() !== "" && !/^(```|#{1,3}\s|>|\||!\[)/.test(lines[i])) buf.push(lines[i++].trim());
		out.push(`<p>${inline(buf.join(" "))}</p>`);
	}
	return { html: out.join("\n"), headings };
}

module.exports = { render, inline, esc };
