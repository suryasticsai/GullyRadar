import { esc } from '../../utils/format.js';
import { emojiToFaHtml } from '../../utils/icons.js';

export function inlineRagina(s) {
  let out = esc(s);
  out = out.replace(/`([^`]+)`/g, '<code style="background:var(--surface);padding:1px 5px;border-radius:4px;font-size:0.92em;">$1</code>');
  out = out.replace(/\[\[fa:([a-z0-9-]+)(?:\|(#[0-9a-fA-F]{3,8}))?\]\]/g, (m, name, color) =>
    `<i class="fa-solid fa-${name}"${color ? ` style="color:${color}"` : ''} aria-hidden="true"></i>`);
  out = emojiToFaHtml(out);
  const links = [];
  out = out.replace(/\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)/g, (m, label, url) => {
    links.push(`<a class="ai-link" href="${url}" target="_blank" rel="noopener">${label} <i class="fa-solid fa-arrow-up-right-from-square"></i></a>`);
    return `\u0000L${links.length - 1}\u0000`;
  });
  out = out.replace(/(https?:\/\/[^\s<]+)/g, (url) => `<a class="ai-link" href="${url}" target="_blank" rel="noopener">${url}</a>`);
  out = out.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
  out = out.replace(/\u0000L(\d+)\u0000/g, (m, i) => links[Number(i)] || '');
  return out;
}

export function markdownTableToHtml(rows) {
  const parsed = rows.map((r) => r.trim().replace(/^\|/, '').replace(/\|$/, '').split('|').map((c) => c.trim()));
  const body = parsed.filter((cells) => !cells.every((c) => /^:?-{2,}:?$/.test(c)));
  if (!body.length) return '';
  const [head, ...rest] = body;
  return `<div class="ragina-table-wrap"><table class="ragina-table"><thead><tr>${head.map((h) => `<th>${inlineRagina(h)}</th>`).join('')}</tr></thead><tbody>${rest.map((row) => `<tr>${row.map((c) => `<td>${inlineRagina(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
}

/** Turns RAGina's markdown-ish reply into safe HTML, including real tables and links. */
export function formatRaginaAnswer(text) {
  const lines = String(text || '').split('\n');
  let html = '';
  let table = [];
  const flush = () => { if (table.length) { html += markdownTableToHtml(table); table = []; } };
  for (const line of lines) {
    if (/^\s*\|.*\|\s*$/.test(line)) { table.push(line); continue; }
    flush();
    if (!line.trim()) { html += '<div style="height:4px"></div>'; continue; }
    if (/^\s*---+\s*$/.test(line)) { html += '<hr style="border:none;border-top:1px dashed var(--border);margin:8px 0;">'; continue; }
    if (/^\s*#{1,4}\s+/.test(line)) {
      html += `<h4>${inlineRagina(line.replace(/^\s*#{1,4}\s+/, ''))}</h4>`;
      continue;
    }
    if (/^\s*[-*]\s+/.test(line)) {
      html += `<div style="display:flex;gap:7px;margin:3px 0;"><i class="fa-solid fa-circle" style="font-size:5px;margin-top:8px;color:var(--primary);flex-shrink:0;" aria-hidden="true"></i><span>${inlineRagina(line.replace(/^\s*[-*]\s+/, ''))}</span></div>`;
      continue;
    }
    if (/^_.+_$/.test(line.trim())) {
      html += `<div class="ai-source-note">${inlineRagina(line.trim().replace(/^_|_$/g, ''))}</div>`;
      continue;
    }
    html += `<p style="margin:3px 0;">${inlineRagina(line)}</p>`;
  }
  flush();
  return html || '<span style="color:var(--muted)">No answer.</span>';
}
