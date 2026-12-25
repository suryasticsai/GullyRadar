import { store } from '../../app/store.js';
import { showToast } from '../../app/ui.js';
import { esc, safeFilePart } from '../../utils/format.js';
import { formatRaginaAnswer } from './render.js';

export function fallbackCopyText(text, done) {
  try {
    const ta = document.createElement('textarea');
    ta.value = text; ta.style.position = 'fixed'; ta.style.opacity = '0';
    document.body.appendChild(ta); ta.select();
    const ok = document.execCommand && document.execCommand('copy');
    ta.remove();
    if (ok && done) done();
    else showToast('Copy is not available in this browser', 'warn');
  } catch (e) { showToast('Copy is not available in this browser', 'warn'); }
}

export async function copyText(text, doneMsg = 'Copied to clipboard') {
  if (navigator.clipboard?.writeText) {
    try { await navigator.clipboard.writeText(text); showToast(doneMsg, 'success'); return true; } catch { /* fall through */ }
  }
  return new Promise((resolve) => {
    fallbackCopyText(text, () => { showToast(doneMsg, 'success'); resolve(true); });
    setTimeout(() => resolve(false), 50);
  });
}

export async function shareTextOrCopy(title, text) {
  if (navigator.share) {
    try { await navigator.share({ title, text }); showToast('Shared', 'success'); return; } catch (e) { if (e && e.name === 'AbortError') return; }
  }
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(text);
      showToast('Copied to clipboard — paste anywhere to share', 'success');
      return;
    }
    throw new Error('clipboard unavailable');
  } catch (e) {
    fallbackCopyText(text, () => showToast('Copied to clipboard — paste anywhere to share', 'success'));
  }
}

export function raginaExportCss() {
  return `
    :root { --primary:#2563eb; --primary-dark:#1d4ed8; --muted:#64748b; --border:#e2e8f0; --surface:#f8fafc; --text:#0f172a; --bg:#f1f5f9; }
    * { box-sizing: border-box; }
    body { margin:0; background:var(--bg); color:var(--text); font-family: Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Arial, sans-serif; line-height:1.55; }
    .wrap { max-width: 880px; margin: 0 auto; padding: 26px 16px 48px; }
    .hero { background: linear-gradient(135deg, #2563eb, #0891b2); color:#fff; border-radius: 20px; padding: 22px 24px; box-shadow: 0 14px 34px -14px rgba(37,99,235,.6); margin-bottom: 18px; }
    .hero h1 { margin:0 0 4px; font-size: 1.35rem; letter-spacing: -.01em; }
    .hero p { margin:0; opacity:.9; font-size:.82rem; }
    .q { display:flex; justify-content:flex-end; margin: 8px 0 4px; }
    .q > div { max-width: 85%; background: linear-gradient(135deg, #2563eb, #1d4ed8); color:#fff; padding: 10px 14px; border-radius: 16px 16px 4px 16px; font-size: .88rem; box-shadow: 0 8px 18px -10px rgba(37,99,235,.7); }
    .qlabel { display:block; font-size:.64rem; text-transform:uppercase; letter-spacing:.08em; opacity:.8; margin-bottom:4px; }
    .a { background:#fff; border:1px solid var(--border); border-radius:16px; box-shadow: 0 10px 24px -18px rgba(15,23,42,.35); margin: 10px 0 20px; overflow:hidden; }
    .ahead { display:flex; align-items:center; justify-content:space-between; gap:10px; padding: 11px 15px; background: linear-gradient(135deg, rgba(37,99,235,.09), rgba(6,182,212,.08)); border-bottom:1px solid var(--border); font-size:.82rem; font-weight:700; }
    .ahead .tag { font-size:.66rem; font-weight:600; color:var(--primary); background:#eff6ff; border-radius:999px; padding:2px 9px; }
    .q-inline { padding: 10px 15px 0; color: var(--muted); font-size: .78rem; font-style: italic; }
    .abody { padding: 12px 15px; font-size: .86rem; }
    .abody p { margin: 3px 0; }
    .abody h4 { margin: 8px 0 3px; font-size: .96rem; }
    .abody code { background: var(--surface); padding: 1px 5px; border-radius: 4px; font-size: .92em; }
    .ragina-table-wrap { overflow-x: auto; margin: 8px 0; }
    .ragina-table { border-collapse: collapse; width: 100%; font-size: .78rem; }
    .ragina-table th, .ragina-table td { border: 1px solid var(--border); padding: 6px 8px; text-align: left; vertical-align: top; }
    .ragina-table th { background: #eff6ff; color: #1e40af; font-weight: 700; }
    .ai-link { display: inline-flex; align-items: center; gap: 4px; margin: 2px 4px 2px 0; padding: 3px 9px; border-radius: 999px; background:#eff6ff; color:var(--primary); text-decoration:none; font-weight:600; font-size:.76rem; border:1px solid rgba(37,99,235,.22); }
    .ai-link:hover { background: var(--primary); color: #fff; }
    .ai-link i { margin-right: 4px; }
    .ai-source-note { font-size: .72rem; color: var(--muted); margin-top: 8px; padding-top: 7px; border-top: 1px dashed var(--border); }
    .meta { padding: 9px 15px; border-top: 1px solid var(--border); font-size: .68rem; color: var(--muted); background: #fbfdff; }
    .foot { margin-top: 22px; text-align:center; font-size:.72rem; color:var(--muted); }
    @media print { body { background:#fff; } .a { box-shadow:none; break-inside: avoid; } .hero { box-shadow:none; } .wrap { max-width:none; padding: 0; } }
  `;
}

export function buildStandaloneRaginaHtml(entries, title = 'RAGina chat · GullyRadar') {
  const generated = new Date().toLocaleString();
  const cards = (entries || []).map((e) => {
    if (e.role === 'user') {
      return `<div class="q"><div><span class="qlabel"><i class="fa-solid fa-user"></i> You</span>${esc(e.text || '')}</div></div>`;
    }
    const meta = e.meta || {};
    const badges = [];
    if (meta.source) badges.push(esc(meta.source));
    if (Array.isArray(meta.dataUsed) && meta.dataUsed.length) badges.push('Data: ' + esc(meta.dataUsed.join(', ')));
    if (e.at) badges.push(esc(new Date(e.at).toLocaleString()));
    return `<article class="a">
      <div class="ahead"><span><i class="fa-solid fa-satellite-dish"></i> RAGina</span><span class="tag">GullyRadar · Hyderabad</span></div>
      ${e.question ? `<div class="q-inline"><i class="fa-solid fa-user"></i> ${esc(e.question)}</div>` : ''}
      <div class="abody">${formatRaginaAnswer(e.text || '')}</div>
      ${badges.length ? `<div class="meta">${badges.join(' · ')}</div>` : ''}
    </article>`;
  }).join('\n');
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>${esc(title)}</title>
<link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.2/css/all.min.css" crossorigin="anonymous" referrerpolicy="no-referrer" />
<style>${raginaExportCss()}</style>
</head>
<body>
<div class="wrap">
  <header class="hero">
    <h1><i class="fa-solid fa-satellite-dish"></i> ${esc(title)}</h1>
    <p>Exported from GullyRadar · Hyderabad community map &amp; RAGina · ${esc(generated)}</p>
  </header>
  ${cards || '<article class="a"><div class="abody">No messages.</div></article>'}
  <div class="foot">Generated by RAGina on GullyRadar · Live bus/Sheet data changes over time — tap official links for the latest info.</div>
</div>
</body>
</html>`;
}

export function downloadRaginaHtml(filename, html) {
  let launched = false;
  try {
    if (typeof Blob !== 'undefined' && typeof URL !== 'undefined' && typeof URL.createObjectURL === 'function') {
      const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url; a.download = filename; a.style.display = 'none';
      document.body.appendChild(a); a.click(); a.remove();
      setTimeout(() => { try { URL.revokeObjectURL(url); } catch (e) { /* ignore */ } }, 1500);
      launched = true;
    }
  } catch (e) { launched = false; }
  if (!launched) {
    const a = document.createElement('a');
    a.href = 'data:text/html;charset=utf-8,' + encodeURIComponent(html);
    a.download = filename; a.style.display = 'none';
    document.body.appendChild(a); a.click(); a.remove();
  }
  showToast(`HTML exported: ${filename}`, 'success');
  return true;
}

export function exportRaginaThreadHtml() {
  const history = store.getState().aiThread.filter((e) => !e.pending && e.role);
  if (!history.length) { showToast('Ask RAGina something first — then save the chat as HTML', 'info'); return false; }
  const html = buildStandaloneRaginaHtml(history, 'RAGina chat · GullyRadar Hyderabad');
  const stamp = new Date().toISOString().replace(/[:.]/g, '-').slice(0, 19);
  return downloadRaginaHtml(`gullyradar-ragina-chat-${stamp}.html`, html);
}

export function exportAnswerHtml(entry) {
  if (!entry) { showToast('Answer not found — ask again and retry export', 'warn'); return false; }
  const entries = [];
  if (entry.question) entries.push({ role: 'user', text: entry.question });
  entries.push({ role: 'assistant', text: entry.text, question: entry.question, at: entry.at, meta: entry.meta });
  const html = buildStandaloneRaginaHtml(entries, `RAGina · ${entry.question || 'Hyderabad answer'}`);
  return downloadRaginaHtml(`ragina-answer-${safeFilePart(entry.id)}.html`, html);
}

export function historyToPlainText(entries) {
  return (entries || []).filter((e) => !e.pending).map((e) => e.role === 'user'
    ? `You: ${e.text}`
    : `RAGina:${e.question ? `\nQuestion: ${e.question}` : ''}\n${e.text}`
  ).join('\n\n---\n\n');
}

export function shareRaginaThread() {
  const entries = store.getState().aiThread;
  if (!entries.some((e) => !e.pending)) { showToast('Ask RAGina something first — then share the chat', 'info'); return; }
  shareTextOrCopy('RAGina chat · GullyRadar Hyderabad', historyToPlainText(entries));
}

export function shareAnswerText(entry) {
  if (!entry) { showToast('Answer not found in history', 'warn'); return; }
  shareTextOrCopy('RAGina · GullyRadar Hyderabad', `${entry.question ? 'Q: ' + entry.question + '\n\n' : ''}${entry.text}\n\n— RAGina · GullyRadar`);
}

export function copyAnswerText(entry) {
  const text = entry ? `${entry.question ? entry.question + '\n\n' : ''}${entry.text}` : '';
  copyText(text, 'Answer copied');
}
