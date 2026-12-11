/* ==========================================================================
   JAMESON ADLER — site script
   --------------------------------------------------------------------------
   Builds every page from the files in /content. You shouldn't need to edit
   this file: the words, books and links all live in /content (see README.md).
   ========================================================================== */
(() => {
  "use strict";

  /* ---------- Content (from /content/*.js) ---------------------------------- */

  const SITE = window.SITE || {};
  const BOOKS = list(window.BOOKS);
  const LOG = list(window.LOG);
  const WIP = list(window.WORK_IN_PROGRESS);
  const PREVIEWS = list(window.PREVIEWS).filter((p) => !p.hidden);
  const NEWSLETTER = SITE.newsletter || {};
  const LIST_NAME = NEWSLETTER.name || "The Dispatch";
  const PEN = SITE.penName || "Jameson Adler";
  const PAGE = document.body.dataset.page || "";
  const IS_LOCAL = location.protocol === "file:" || /^(localhost|127\.0\.0\.1|\[::1\])$/.test(location.hostname);

  BOOKS.forEach((b, i) => { b.id = String(b.id || slug(b.title) || `book-${i + 1}`); });
  PREVIEWS.forEach((p) => {
    p.book = String(p.book || "");
    p.part = String(p.part || "preview");
    p.label = String(p.label || cap(p.part.replace(/-/g, " ")));
  });

  /* ---------- Small helpers ------------------------------------------------- */

  function list(value) { return Array.isArray(value) ? value.filter((x) => x && typeof x === "object") : []; }
  function $(sel, root = document) { return root.querySelector(sel); }
  function $$(sel, root = document) { return Array.from(root.querySelectorAll(sel)); }
  function esc(value) {
    return String(value ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  }
  function fill(sel, html) { const el = $(sel); if (el) el.innerHTML = html; return el; }
  function setText(sel, text) { if (text) $$(sel).forEach((el) => { el.textContent = smarten(text); }); }
  function cap(s) { s = String(s || ""); return s.charAt(0).toUpperCase() + s.slice(1); }
  function slug(s) {
    return String(s || "").toLowerCase().normalize("NFKD").replace(/[̀-ͯ]/g, "")
      .replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
  }
  function pad(n, len = 2) { return String(n).padStart(len, "0"); }
  function fmt(n) { return Math.abs(Math.round(Number(n) || 0)).toLocaleString("en-US"); }
  function empty(message) { return `<p class="empty">${esc(message)}</p>`; }
  function storage(kind) {
    return {
      get(key) { try { return window[kind].getItem(key); } catch { return null; } },
      set(key, value) { try { window[kind].setItem(key, value); } catch { /* storage blocked */ } },
    };
  }
  const local = storage("localStorage");
  const session = storage("sessionStorage");

  const EXT = '<span class="btn__ext" aria-hidden="true">↗</span><span class="sr-only"> (opens in a new tab)</span>';
  const ARROW = '<span aria-hidden="true">→</span>';

  /* Dates: "2026-11-30" → "30 NOV 2026" */
  const MONTHS = ["JAN", "FEB", "MAR", "APR", "MAY", "JUN", "JUL", "AUG", "SEP", "OCT", "NOV", "DEC"];
  function parseDate(s) {
    const m = /^(\d{4})-(\d{1,2})-(\d{1,2})$/.exec(String(s ?? "").trim());
    return m ? new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3])) : null;
  }
  function milDate(s) {
    const d = parseDate(s);
    return d ? `${pad(d.getDate())} ${MONTHS[d.getMonth()]} ${d.getFullYear()}` : esc(s);
  }

  /* ---------- Text: curly quotes + light formatting ------------------------- */

  const SCENE_BREAK = /^(?:(?:\*\s*){3,}|(?:-\s*){3,}|(?:~\s*){3,}|#)$/;

  // Straight quotes → curly quotes, -- → em dash, ... → ellipsis
  function smarten(s) {
    return String(s ?? "")
      .replace(/-{2,3}/g, "—")
      .replace(/\.{3}/g, "…")
      .replace(/(^|[\s(\[{“])'(?=(?:em|cause|til|tis|twas|n|round|bout|kay|\d0s|\d\d)\b)/gi, "$1’")
      .replace(/(^|[\s(\[{])"/g, "$1“")
      .replace(/([—–])"(?=\w)/g, "$1“")
      .replace(/"/g, "”")
      .replace(/(^|[\s(\[{“])'/g, "$1‘")
      .replace(/([—–])'(?=\w)/g, "$1‘")
      .replace(/'/g, "’");
  }

  // One line of text: *italic*, **bold**, [link](url)
  function inline(raw) {
    const links = [];
    let s = String(raw ?? "").replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (_, text, url) => `\u0000${links.push([text, url]) - 1}\u0000`);
    s = esc(smarten(s))
      .replace(/\*\*([^*\s](?:[^*]*?[^*\s])?)\*\*/g, "<strong>$1</strong>")
      .replace(/(^|[^\w*])\*([^*\s](?:[^*]*?[^*\s])?)\*(?![\w*])/g, "$1<em>$2</em>")
      .replace(/(^|[^\w])_([^_\s](?:[^_]*?[^_\s])?)_(?!\w)/g, "$1<em>$2</em>");
    return s.replace(/\u0000(\d+)\u0000/g, (_, i) => {
      const [text, url] = links[Number(i)];
      const href = /^\s*(?:javascript|data|vbscript):/i.test(url) ? "#" : url;
      const external = /^https?:\/\//i.test(href);
      return `<a href="${esc(href)}"${external ? ' target="_blank" rel="noopener"' : ""}>${inline(text)}</a>`;
    });
  }

  // A block of text: every line is a paragraph. Also: ## headings, - lists,
  // > quotes, ![caption](image.jpg), and * * * for a scene break.
  function renderProse(text) {
    const out = [];
    let items = null;
    let quote = null;
    const flush = () => {
      if (items) out.push(`<ul>${items.map((t) => `<li>${inline(t)}</li>`).join("")}</ul>`);
      if (quote) out.push(`<blockquote>${quote.map((t) => `<p>${inline(t)}</p>`).join("")}</blockquote>`);
      items = null;
      quote = null;
    };
    const lines = String(text ?? "").replace(/\r\n?/g, "\n").split("\n").map((l) => l.trim());
    for (const line of lines) {
      let m;
      if (!line) { flush(); continue; }
      if (SCENE_BREAK.test(line)) { flush(); out.push('<hr class="scene-break">'); continue; }
      if ((m = /^(#{1,3})\s+(.+)$/.exec(line))) {
        flush();
        const tag = m[1].length === 3 ? "h4" : "h3";
        out.push(`<${tag}>${inline(m[2])}</${tag}>`);
        continue;
      }
      if ((m = /^!\[([^\]]*)\]\(([^)\s]+)\)$/.exec(line))) {
        flush();
        out.push(`<figure><img src="${esc(m[2])}" alt="${esc(m[1])}" loading="lazy">${m[1] ? `<figcaption>${esc(smarten(m[1]))}</figcaption>` : ""}</figure>`);
        continue;
      }
      if ((m = /^(?:[-•]|\*(?=\s))\s+(.+)$/.exec(line))) { if (quote) flush(); (items ||= []).push(m[1]); continue; }
      if ((m = /^>\s?(.*)$/.exec(line))) { if (items) flush(); (quote ||= []).push(m[1]); continue; }
      flush();
      out.push(`<p>${inline(line)}</p>`);
    }
    flush();
    return out.join("\n");
  }

  // Plain-text teaser for cards
  function plain(text, max = 180) {
    const lines = String(text ?? "").replace(/\r\n?/g, "\n").split("\n").map((l) => l.trim())
      .filter((l) => l && !SCENE_BREAK.test(l) && !/^!\[/.test(l))
      .map((l) => l.replace(/^(?:#{1,3}|>|[-•]|\*(?=\s))\s*/, ""));
    const s = smarten(lines.join(" ")
      .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")
      .replace(/\*\*|\*|(^|\s)_|_(\s|$)/g, "$1$2")
      .replace(/\s+/g, " ")
      .trim());
    if (s.length <= max) return s;
    const cut = s.slice(0, max)
      .replace(/\s+\S*$/, "")                    // drop the half-cut last word
      .replace(/\s+[“‘]\S*$/, "")      // ...and a word that opens a quote
      .replace(/[\s,;:.—–-]+$/, "");
    return `${cut}…`;
  }

  function readMinutes(text) {
    const count = (String(text ?? "").match(/\S+/g) || []).length;
    return Math.max(1, Math.round(count / 230));
  }

  /* ---------- Books --------------------------------------------------------- */

  function findBook(id) { return BOOKS.find((b) => b.id === id); }
  function bookTitle(b) { return !b ? "" : b.classified ? "Untitled" : b.title || "Untitled"; }
  function seriesLine(b) { return b && b.series ? `${b.series}${b.seriesNumber ? ` · Book ${b.seriesNumber}` : ""}` : ""; }
  function titleHTML(b) {
    return b.classified
      ? '<span class="redacted" style="--w:5.2em" aria-hidden="true"></span><span class="sr-only">Title classified</span>'
      : esc(b.title || "Untitled");
  }
  function previewUrl(p) { return `preview.html?book=${encodeURIComponent(p.book)}&part=${encodeURIComponent(p.part)}`; }
  function previewsFor(b) { return PREVIEWS.filter((p) => p.book === b.id); }

  function statusText(b) {
    const release = b.release ? String(b.release) : "";
    switch (b.status) {
      case "available": return "Out now";
      case "preorder": return release ? `Pre-order · Out ${release}` : "Pre-order";
      case "coming-soon": return release ? `Coming ${release}` : "Coming soon";
      default: return "In the works";
    }
  }
  function statusBadge(b) {
    const known = ["available", "preorder", "coming-soon", "in-progress"];
    const cls = known.includes(b.status) ? b.status : "in-progress";
    return `<span class="status status--${cls}">${esc(statusText(b))}</span>`;
  }

  function kuNote() {
    return '<p class="ku"><svg viewBox="0 0 16 16" aria-hidden="true" focusable="false"><path d="M2.5 8.5l3.5 3.5 7.5-8" fill="none" stroke="currentColor" stroke-width="2"/></svg>Read free with Kindle Unlimited</p>';
  }

  function coverHTML(b, { eager = false } = {}) {
    if (b.cover && !b.classified) {
      return `<div class="cover"><img src="${esc(b.cover)}" alt="Cover of ${esc(b.title)}" width="1600" height="2560" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async"></div>`;
    }
    if (b.classified) {
      return `<div class="cover cover--gen cover--classified" role="img" aria-label="Cover not yet revealed"><div class="cover__inner">
        <span class="cover__author">${esc(PEN)}</span><span class="cover__rule"></span>
        <span class="cover__stamp">Classified</span>
        ${seriesLine(b) ? `<span class="cover__series">${esc(seriesLine(b))}</span>` : ""}
      </div></div>`;
    }
    return `<div class="cover cover--gen" data-tone="${esc(b.coverTone || "steel")}" role="img" aria-label="${esc(b.title)} by ${esc(PEN)}"><div class="cover__inner">
      <span class="cover__author">${esc(PEN)}</span><span class="cover__rule"></span>
      <span class="cover__title">${esc(b.title)}</span>
      ${seriesLine(b) ? `<span class="cover__series">${esc(seriesLine(b))}</span>` : ""}
    </div></div>`;
  }

  function buyButtons(b, { small = false } = {}) {
    const links = b.links || {};
    const size = small ? " btn--small" : "";
    const out = [];
    if (links.amazon) {
      const label = b.status === "preorder" ? "Pre-order on Amazon" : "Buy on Amazon";
      out.push(`<a class="btn btn--primary${size}" href="${esc(links.amazon)}" target="_blank" rel="noopener">${label}${EXT}</a>`);
    }
    if (!small) {
      [["paperback", "Paperback"], ["hardcover", "Hardcover"], ["audiobook", "Audiobook"]].forEach(([key, label]) => {
        if (links[key]) out.push(`<a class="btn btn--ghost${size}" href="${esc(links[key])}" target="_blank" rel="noopener">${label}${EXT}</a>`);
      });
    }
    if (!links.amazon) out.push(`<a class="btn ${small ? "btn--ghost" : "btn--primary"}${size}" href="#dispatch">Get notified</a>`);
    return out.join("");
  }

  function cardActions(b) {
    if (b.links && b.links.amazon) return buyButtons(b, { small: true });
    const p = previewsFor(b).find((x) => !x.spoilers) || previewsFor(b)[0];
    if (p) return `<a class="btn btn--ghost btn--small" href="${esc(previewUrl(p))}">Read the ${esc(p.label.toLowerCase())}</a>`;
    return '<a class="btn btn--ghost btn--small" href="#dispatch">Get notified</a>';
  }

  function bookCard(b) {
    const href = `books.html#${encodeURIComponent(b.id)}`;
    return `<article class="book-card">
      <a class="book-card__cover" href="${esc(href)}" tabindex="-1" aria-hidden="true">${coverHTML(b)}</a>
      <div class="book-card__body">
        ${seriesLine(b) ? `<p class="book-card__series">${esc(seriesLine(b))}</p>` : ""}
        <h3 class="book-card__title"><a href="${esc(href)}">${titleHTML(b)}</a></h3>
        ${statusBadge(b)}
        ${b.hook ? `<p class="book-card__hook">${inline(b.hook)}</p>` : ""}
        <div class="book-card__actions">${cardActions(b)}</div>
      </div>
    </article>`;
  }

  function bookRow(b) {
    const blurb = Array.isArray(b.blurb) ? b.blurb.join("\n") : String(b.blurb || "");
    const files = previewsFor(b);
    return `<article class="book-row" id="${esc(b.id)}">
      <div class="book-row__cover">${coverHTML(b)}</div>
      <div class="book-row__body">
        ${seriesLine(b) ? `<p class="book-row__series">${esc(seriesLine(b))}</p>` : ""}
        <h2 class="book-row__title">${titleHTML(b)}</h2>
        <div class="book-row__status">${statusBadge(b)}${b.kindleUnlimited ? kuNote() : ""}</div>
        ${b.hook ? `<p class="book-row__hook">${inline(b.hook)}</p>` : ""}
        ${blurb ? `<div class="prose book-row__blurb">${renderProse(blurb)}</div>` : ""}
        <div class="btn-row">${buyButtons(b)}</div>
        ${files.length ? `<div class="book-row__files">
          <span class="book-row__files-label">Classified previews</span>
          ${files.map((p) => `<a class="link-arrow" href="${esc(previewUrl(p))}">${esc(p.label)}${p.spoilers ? ' <span class="tag tag--alert">Spoilers</span>' : ""} ${ARROW}</a>`).join("")}
        </div>` : ""}
      </div>
    </article>`;
  }

  function bookSolo(b) {
    const blurb = Array.isArray(b.blurb) ? b.blurb.join("\n") : String(b.blurb || "");
    const href = `books.html#${encodeURIComponent(b.id)}`;
    const own = previewsFor(b).find((x) => !x.spoilers);
    return `<article class="book-solo">
      <div class="book-solo__brief">
        ${seriesLine(b) ? `<p class="book-row__series">${esc(seriesLine(b))}</p>` : ""}
        <h3 class="book-solo__title"><a href="${esc(href)}">${titleHTML(b)}</a></h3>
        <div class="book-row__status">${statusBadge(b)}${b.kindleUnlimited ? kuNote() : ""}</div>
        ${b.hook ? `<p class="book-solo__hook">${inline(b.hook)}</p>` : ""}
        <div class="btn-row">${buyButtons(b)}${own ? `<a class="btn btn--ghost" href="${esc(previewUrl(own))}">Read the ${esc(own.label.toLowerCase())}</a>` : ""}</div>
      </div>
      ${blurb ? `<div class="prose book-solo__blurb">${renderProse(blurb)}</div>` : ""}
    </article>`;
  }

  function releaseHTML(b) {
    const own = previewsFor(b).find((x) => !x.spoilers);
    const next = PREVIEWS.find((p) => p.book !== b.id && !p.spoilers);
    const nextBook = next && findBook(next.book);
    return `<p class="release__label"><span>${b.status === "available" ? "Latest release" : "Next release"}</span>${statusBadge(b)}</p>
      <h2 class="release__title"><a href="books.html#${esc(encodeURIComponent(b.id))}">${esc(b.title)}</a></h2>
      ${seriesLine(b) ? `<p class="release__series">${esc(seriesLine(b))}</p>` : ""}
      <div class="btn-row">${buyButtons(b)}${own ? `<a class="btn btn--ghost" href="${esc(previewUrl(own))}">Read the ${esc(own.label.toLowerCase())}</a>` : ""}</div>
      ${b.kindleUnlimited ? kuNote() : ""}
      ${next ? `<p class="release__next">Next up: <a href="${esc(previewUrl(next))}">${esc(bookTitle(nextBook))} — read the ${esc(next.label.toLowerCase())} ${ARROW}</a></p>` : ""}`;
  }

  /* ---------- Previews ------------------------------------------------------ */

  function bars(widths) { return widths.map((w) => `<span class="redact-bar" style="width:${w}%"></span>`).join(""); }

  function fileCard(p, i) {
    const b = findBook(p.book);
    const sealed = Boolean(p.spoilers);
    const when = b && b.status && b.status !== "available" ? ` · ${esc(statusText(b))}` : "";
    return `<article class="file-card">
      <div class="file-card__head">
        <span>File ${pad(i + 1)} · ${esc(p.label)}</span>
        <span class="flag${sealed ? " flag--sealed" : ""}">${sealed ? "Sealed · Spoilers" : "Unclassified"}</span>
      </div>
      ${b ? `<p class="file-card__book">From <strong>${esc(bookTitle(b))}</strong>${when}</p>` : ""}
      <h3 class="file-card__title">${esc(smarten(p.title || p.label))}</h3>
      ${sealed
        ? `<div class="file-card__redactions" aria-hidden="true">${bars([94, 81, 88, 46])}</div><p class="sr-only">Text hidden: contains spoilers.</p>`
        : `<p class="file-card__teaser">${esc(plain(p.body, 170))}</p>`}
      <div class="file-card__foot">
        <span class="file-card__time">${readMinutes(p.body)} min read</span>
        <a class="file-card__link" href="${esc(previewUrl(p))}">${sealed ? "Break the seal" : "Open file"} ${ARROW}</a>
      </div>
    </article>`;
  }

  /* ---------- Field Log ----------------------------------------------------- */

  // Newest first, with stable numbers (LOG 001 = oldest) and link ids.
  function logEntries() {
    const items = LOG.filter((e) => e.title || e.body).map((e, i) => {
      const d = parseDate(e.date);
      return { ...e, _i: i, _t: d ? d.getTime() : 0 };
    });
    items.sort((a, b) => a._t - b._t || b._i - a._i);
    const seen = new Map();
    items.forEach((e, n) => {
      e.num = n + 1;
      const base = `log-${slug(e.date) || "entry"}`;
      const count = (seen.get(base) || 0) + 1;
      seen.set(base, count);
      e.id = count > 1 ? `${base}-${count}` : base;
    });
    return items.reverse();
  }

  function wordsBadge(e) {
    if (e.words === undefined || e.words === null || e.words === "") return "";
    const n = Math.round(Number(e.words));
    if (!Number.isFinite(n)) return "";
    if (n > 0) return `<span class="words">+${fmt(n)} words</span>`;
    if (n < 0) return `<span class="words words--cut">−${fmt(n)} words</span>`;
    return '<span class="words words--zero">0 words</span>';
  }

  function logItem(e) {
    return `<li class="log-item">
      <div class="log-item__meta"><time datetime="${esc(e.date)}">${milDate(e.date)}</time>${wordsBadge(e)}</div>
      <div class="log-item__main">
        <h3 class="log-item__title"><a href="log.html#${esc(e.id)}">${inline(e.title || "Untitled entry")}</a></h3>
        <p class="log-item__excerpt">${esc(plain(e.body, 190))}</p>
      </div>
    </li>`;
  }

  function entryHTML(e) {
    const tags = Array.isArray(e.tags) ? e.tags.filter(Boolean) : [];
    return `<article class="entry" id="${esc(e.id)}">
      <div class="entry__meta">
        <span class="entry__num">Log ${pad(e.num, 3)}</span>
        <time datetime="${esc(e.date)}">${milDate(e.date)}</time>
        ${wordsBadge(e)}
        ${tags.length ? `<span class="entry__tags">${tags.map((t) => `<span class="tag">${esc(t)}</span>`).join("")}</span>` : ""}
      </div>
      <div class="entry__main">
        <h2 class="entry__title"><a href="#${esc(e.id)}">${inline(e.title || "Untitled entry")}</a></h2>
        <div class="prose">${renderProse(e.body)}</div>
      </div>
    </article>`;
  }

  function wipCard(w) {
    const current = Number(w.current) || 0;
    const target = Number(w.target) || 0;
    const pct = target > 0 ? Math.max(0, Math.min(100, Math.round((current / target) * 100))) : 0;
    return `<article class="wip">
      <div class="wip__top"><p class="wip__label">${esc(w.stage || "In progress")}</p><p class="wip__pct">${pct}%</p></div>
      <h3 class="wip__title">${esc(w.title || "Untitled")}</h3>
      ${w.note ? `<p class="wip__note">${esc(w.note)}</p>` : ""}
      <div class="meter" role="meter" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${pct}" aria-label="${esc(w.title || "Progress")}: ${pct}% done"><span class="meter__fill" style="width:${pct}%"></span></div>
      <p class="wip__numbers"><span><strong>${fmt(current)}</strong> / ${fmt(target)} ${esc(w.unit || "words")}</span>${w.updated ? `<span>Updated ${milDate(w.updated)}</span>` : ""}</p>
    </article>`;
  }

  function logStats(entries) {
    const written = entries.reduce((sum, e) => sum + Math.max(0, Math.round(Number(e.words)) || 0), 0);
    const cut = entries.reduce((sum, e) => sum + Math.min(0, Math.round(Number(e.words)) || 0), 0);
    const oldest = entries[entries.length - 1];
    const stats = [
      [String(entries.length), entries.length === 1 ? "Entry" : "Entries", ""],
      [`+${fmt(written)}`, "Words logged", ""],
      cut < 0 ? [`−${fmt(cut)}`, "Words cut", " stat--cut"] : null,
      oldest && parseDate(oldest.date) ? [milDate(oldest.date), "Logging since", ""] : null,
    ].filter(Boolean);
    return stats.map(([value, label, cls]) => `<div class="stat${cls}"><span class="stat__value">${value}</span><span class="stat__label">${label}</span></div>`).join("");
  }

  /* ---------- About --------------------------------------------------------- */

  function dossierHTML() {
    const published = BOOKS.filter((b) => b.status === "available").length;
    const working = BOOKS.length - published;
    const latest = BOOKS.filter((b) => b.status === "available" && !b.classified).slice(-1)[0];
    const debut = BOOKS.find((b) => !b.classified && b.title);
    const bookLink = (b) => `<a href="books.html#${esc(encodeURIComponent(b.id))}"><em>${esc(b.title)}</em></a>`;
    const rows = [
      ["Pen name", esc(PEN)],
      ["Genre", esc(SITE.genre || "Military thrillers")],
      ["Published", published ? `${published} novel${published === 1 ? "" : "s"}` : "First novel on the way"],
      published && working ? ["In the works", String(working)] : null,
      latest ? ["Latest", bookLink(latest)] : null,
      !published && debut ? ["Debut", bookLink(debut)] : null,
    ].filter(Boolean);
    const links = [];
    if (SITE.amazonAuthorPage) links.push({ label: "Amazon author page", url: SITE.amazonAuthorPage });
    list(SITE.socials).forEach((s) => { if (s.url) links.push(s); });
    return `<div class="dossier__head"><span>Dossier</span><span>Unclassified</span></div>
      ${SITE.photo ? `<div class="dossier__photo"><img src="${esc(SITE.photo)}" alt="${esc(PEN)}" loading="lazy"></div>` : ""}
      <dl class="dossier__list">${rows.map(([k, v]) => `<div class="dossier__row"><dt>${k}</dt><dd>${v}</dd></div>`).join("")}</dl>
      ${links.length ? `<div class="dossier__links">${links.map((l) => `<a class="btn btn--ghost btn--small" href="${esc(l.url)}" target="_blank" rel="noopener">${esc(l.label)}${EXT}</a>`).join("")}</div>` : ""}`;
  }

  /* ---------- Pages --------------------------------------------------------- */

  function renderHome() {
    setText("[data-slot=genre]", SITE.genre);
    setText("[data-slot=tagline]", SITE.tagline);

    const featured = BOOKS.find((b) => b.featured && !b.classified)
      || BOOKS.find((b) => b.status === "available" && !b.classified)
      || BOOKS.find((b) => !b.classified);
    if (featured) {
      fill("[data-slot=release]", releaseHTML(featured));
      fill("[data-slot=hero-cover]", coverHTML(featured, { eager: true }));
    } else {
      fill("[data-slot=release]", `<div class="btn-row"><a class="btn btn--primary" href="#dispatch">Join ${esc(LIST_NAME)}</a></div>`);
      $("[data-slot=hero-cover]")?.remove();
      $(".hero")?.classList.add("hero--solo");
    }

    // With a single book, a grid of one card looks empty, so show its blurb instead.
    if (BOOKS.length === 1 && featured === BOOKS[0]) {
      setText("#books-title", "The Book");
      $("#books .section-lede")?.setAttribute("hidden", "");
      $("#books .link-arrow")?.setAttribute("hidden", "");
      fill("[data-slot=books]", bookSolo(featured));
      $("[data-slot=books]")?.classList.replace("book-grid", "book-solo-wrap");
    } else {
      fill("[data-slot=books]", BOOKS.length ? BOOKS.map(bookCard).join("") : empty("The first book is on its way."));
    }

    if (PREVIEWS.length) fill("[data-slot=previews]", PREVIEWS.slice(0, 4).map(fileCard).join(""));
    else $("#previews")?.setAttribute("hidden", "");

    if (WIP.length) fill("[data-slot=wip]", WIP.map(wipCard).join(""));
    else {
      $("[data-slot=wip]")?.parentElement.remove();
      $(".log-layout")?.classList.add("log-layout--single");
    }
    const entries = logEntries();
    fill("[data-slot=log-latest]", entries.length ? entries.slice(0, 3).map(logItem).join("") : `<li>${empty("The first log entry is on its way.")}</li>`);

    const about = Array.isArray(SITE.about) ? SITE.about.join("\n") : String(SITE.about || "");
    fill("[data-slot=about]", renderProse(about));
    fill("[data-slot=dossier]", dossierHTML());
  }

  function renderBooks() {
    fill("[data-slot=book-list]", BOOKS.length ? BOOKS.map(bookRow).join("") : empty("The first book is on its way."));
  }

  function renderLog() {
    const entries = logEntries();
    if (WIP.length) fill("[data-slot=wip]", WIP.map(wipCard).join(""));
    else $$(".log-page__side > .kicker, .log-page__side [data-slot=wip]").forEach((el) => el.remove());
    fill("[data-slot=log-stats]", entries.length ? logStats(entries) : "");

    const holder = $("[data-slot=entries]");
    const more = $("[data-more]");
    if (!holder) return;
    if (!entries.length) { holder.innerHTML = empty("The first entry is on its way."); return; }

    const STEP = 8;
    let target = "";
    try { target = decodeURIComponent(location.hash.slice(1)); } catch { /* bad hash */ }
    let shown = Math.max(STEP, entries.findIndex((e) => e.id === target) + 1);
    const draw = () => {
      holder.innerHTML = entries.slice(0, shown).map(entryHTML).join("");
      if (more) more.hidden = shown >= entries.length;
    };
    more?.addEventListener("click", () => {
      const firstNew = shown;
      shown += STEP;
      draw();
      holder.children[firstNew]?.querySelector(".entry__title a")?.focus();
    });
    draw();
  }

  function renderPreview() {
    const params = new URLSearchParams(location.search);
    const bookId = params.get("book");
    if (!bookId) {
      fill("[data-slot=preview-grid]", PREVIEWS.length ? PREVIEWS.map(fileCard).join("") : empty("No previews right now. Check back soon."));
      return;
    }

    document.documentElement.classList.add("is-reading");
    const part = params.get("part");
    const root = $("[data-slot=reader]");
    if (!root) return;
    const p = PREVIEWS.find((x) => x.book === bookId && (!part || x.part === part));
    if (!p) {
      document.title = `File not found — ${PEN}`;
      root.innerHTML = `<p class="kicker"><span class="kicker__num">404</span><span class="kicker__rule" aria-hidden="true"></span>File not found</p>
        <h1 class="reader__title">Nothing here</h1>
        <p class="page-lede">That preview doesn't exist, or it's been pulled.</p>
        <div class="btn-row" style="margin-top:2rem"><a class="btn btn--ghost" href="preview.html">See all previews</a></div>`;
      return;
    }

    const book = findBook(p.book) || { id: p.book, title: "", status: "" };
    const name = bookTitle(book);
    const key = `unsealed:${p.book}:${p.part}`;
    const sealed = Boolean(p.spoilers) && session.get(key) !== "1";
    const siblings = PREVIEWS.filter((x) => x.book === p.book && x !== p);
    const safeSibling = siblings.find((x) => !x.spoilers);
    document.title = `${p.label}: ${name} — ${PEN}`;

    const canBuy = book.links && book.links.amazon && (book.status === "available" || book.status === "preorder");
    const cta = canBuy
      ? `<p class="reader-cta__kicker">Keep reading</p>
         <p class="reader-cta__title">${esc(name)} is ${book.status === "preorder" ? "up for pre-order" : "out now"}</p>
         <div class="btn-row">${buyButtons(book)}</div>`
      : `<p class="reader-cta__kicker">Want the rest?</p>
         <p class="reader-cta__title">${esc(name)} ${book.release ? `arrives ${esc(book.release)}` : "is on the way"}</p>
         <p class="reader-cta__text">Join ${esc(LIST_NAME)} and you'll hear the moment it's out.</p>
         <div class="btn-row"><a class="btn btn--primary" href="#dispatch">Join ${esc(LIST_NAME)}</a></div>`;

    root.innerHTML = `
      <div class="reader__bar">
        <a class="reader__back" href="preview.html"><span aria-hidden="true">←</span> All previews</a>
        <div class="reader__tools" role="group" aria-label="Reading options">
          <button class="tool" type="button" data-size="-1"><span aria-hidden="true">A−</span><span class="sr-only">Smaller text</span></button>
          <button class="tool" type="button" data-size="1"><span aria-hidden="true">A+</span><span class="sr-only">Larger text</span></button>
          <button class="tool" type="button" data-theme-toggle aria-pressed="false">Paper</button>
        </div>
      </div>

      <header class="reader__head">
        <div class="doc-meta"><span>File · ${esc(p.label)}</span><span>${esc(name)}${seriesLine(book) ? ` · ${esc(seriesLine(book))}` : ""}</span></div>
        <h1 class="reader__title">${esc(smarten(p.title || p.label))}</h1>
        ${p.dateline ? `<p class="reader__dateline">${esc(smarten(p.dateline))}</p>` : ""}
        <div class="doc-meta doc-meta--foot">
          <span class="flag${p.spoilers ? " flag--sealed" : ""}">${p.spoilers ? "Sealed · Contains spoilers" : "Unclassified preview"}</span>
          <span>${readMinutes(p.body)} min read</span>
        </div>
      </header>

      <section class="seal" data-seal aria-labelledby="seal-title"${sealed ? "" : " hidden"}>
        <p class="seal__label"><svg viewBox="0 0 16 16" aria-hidden="true" focusable="false"><path d="M8 1.5 15 14H1z" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M8 6v4M8 11.5v1.2" stroke="currentColor" stroke-width="1.5"/></svg>Sealed file</p>
        <h2 class="seal__title" id="seal-title">Spoiler warning</h2>
        <p class="seal__text">${p.spoilerNote ? esc(smarten(p.spoilerNote)) : `This ${esc(p.label.toLowerCase())} contains major spoilers for <strong>${esc(name)}</strong>. Best read after you've finished the book, or right now if you can't wait.`}</p>
        <div class="seal__redact" aria-hidden="true">${bars([96, 88, 92, 71, 84, 40])}</div>
        <div class="btn-row">
          <button class="btn btn--primary" type="button" data-unseal>Break the seal</button>
          ${safeSibling ? `<a class="link-arrow" href="${esc(previewUrl(safeSibling))}">Read the ${esc(safeSibling.label.toLowerCase())} instead ${ARROW}</a>` : ""}
        </div>
      </section>

      <div class="reader__body prose prose--book" data-body tabindex="-1"${sealed ? " hidden" : ""}>${renderProse(p.body)}</div>

      <footer data-after${sealed ? " hidden" : ""}>
        <p class="end-file">End of file</p>
        <div class="reader-cta">${cta}</div>
        ${siblings.length ? `<nav class="reader-next" aria-label="More from this book">${siblings.map((x) => `
          <a class="reader-next__link" href="${esc(previewUrl(x))}">
            <span class="reader-next__kicker">${esc(x.label)}${x.spoilers ? " · Contains spoilers" : ""}</span>
            <span class="reader-next__title">${esc(smarten(x.title || x.label))}</span>
          </a>`).join("")}</nav>` : ""}
      </footer>`;

    const body = $("[data-body]", root);

    // Text size
    const SIZES = [1, 1.0625, 1.1875, 1.3125, 1.4375, 1.5625];
    let size = Number.parseInt(local.get("reader-size") ?? "2", 10);
    if (!(size >= 0 && size < SIZES.length)) size = 2;
    const applySize = () => {
      root.style.setProperty("--reader-size", `${SIZES[size]}rem`);
      $$("[data-size]", root).forEach((btn) => {
        const step = Number(btn.dataset.size);
        btn.disabled = (step < 0 && size === 0) || (step > 0 && size === SIZES.length - 1);
      });
    };
    $$("[data-size]", root).forEach((btn) => btn.addEventListener("click", () => {
      size = Math.min(SIZES.length - 1, Math.max(0, size + Number(btn.dataset.size)));
      local.set("reader-size", String(size));
      applySize();
    }));
    applySize();

    // Paper / night
    const html = document.documentElement;
    const themeBtn = $("[data-theme-toggle]", root);
    const syncTheme = () => themeBtn.setAttribute("aria-pressed", String(html.dataset.theme === "paper"));
    themeBtn.addEventListener("click", () => {
      if (html.dataset.theme === "paper") { delete html.dataset.theme; local.set("reader-theme", "night"); }
      else { html.dataset.theme = "paper"; local.set("reader-theme", "paper"); }
      syncTheme();
    });
    syncTheme();

    // Reading progress bar
    const bar = $(".read-progress span");
    const updateProgress = () => {
      if (!bar) return;
      if (body.hidden) { bar.style.transform = "scaleX(0)"; return; }
      const r = body.getBoundingClientRect();
      const progress = Math.min(1, Math.max(0, (window.innerHeight * 0.5 - r.top) / r.height));
      bar.style.transform = `scaleX(${progress.toFixed(4)})`;
    };
    let frame = 0;
    window.addEventListener("scroll", () => {
      if (!frame) frame = requestAnimationFrame(() => { frame = 0; updateProgress(); });
    }, { passive: true });
    window.addEventListener("resize", updateProgress);
    updateProgress();

    // Spoiler seal
    $("[data-unseal]", root)?.addEventListener("click", () => {
      session.set(key, "1");
      $("[data-seal]", root).hidden = true;
      body.hidden = false;
      $("[data-after]", root).hidden = false;
      body.focus({ preventScroll: true });
      updateProgress();
    });
  }

  /* ---------- Shared bits: nav, newsletter, footer --------------------------- */

  function initNav() {
    const toggle = $(".nav-toggle");
    const nav = $("#site-nav");
    if (!toggle || !nav) return;
    const setOpen = (open) => {
      toggle.setAttribute("aria-expanded", String(open));
      nav.classList.toggle("is-open", open);
    };
    toggle.addEventListener("click", () => setOpen(toggle.getAttribute("aria-expanded") !== "true"));
    nav.addEventListener("click", (e) => { if (e.target.closest("a")) setOpen(false); });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && nav.classList.contains("is-open")) { setOpen(false); toggle.focus(); }
    });
  }

  function initNewsletter() {
    setText("[data-slot=dispatch-name]", NEWSLETTER.name);
    setText("[data-slot=dispatch-pitch]", NEWSLETTER.pitch);
    const action = String(NEWSLETTER.formAction || "").trim();

    $$("form[data-signup]").forEach((form) => {
      const input = $('input[type="email"]', form);
      const status = $(".signup__status", form);
      if (!input || !status) return;
      if (action) {
        form.action = action;
        form.method = "post";
        form.target = "_blank";
        input.name = NEWSLETTER.emailField || "email";
        Object.entries(NEWSLETTER.extraFields || {}).forEach(([name, value]) => {
          const hidden = document.createElement("input");
          hidden.type = "hidden";
          hidden.name = name;
          hidden.value = value;
          form.append(hidden);
        });
      }
      const say = (message, state) => { status.textContent = message; status.dataset.state = state; };

      form.addEventListener("submit", (e) => {
        const email = input.value.trim();
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
          e.preventDefault();
          input.setAttribute("aria-invalid", "true");
          say("That email address doesn't look right. Check it and try again.", "error");
          input.focus();
          return;
        }
        input.removeAttribute("aria-invalid");
        if (!action) {
          e.preventDefault();
          say(IS_LOCAL
            ? "Not connected yet: add your sign-up form link to content/site.js (see README)."
            : "Sign-ups open soon. Check back shortly.", "info");
          return;
        }
        // The form posts to the email provider in a new tab.
        say("Almost there. Check your inbox and confirm to finish signing up.", "ok");
        setTimeout(() => form.reset(), 100);
      });
    });
  }

  function initFooter() {
    $$("[data-year]").forEach((el) => { el.textContent = String(new Date().getFullYear()); });
    setText("[data-slot=footer-tagline]", SITE.tagline);
    const links = [];
    if (SITE.amazonAuthorPage) links.push({ label: "Amazon", url: SITE.amazonAuthorPage });
    list(SITE.socials).forEach((s) => { if (s.url) links.push(s); });
    fill("[data-slot=footer-social]", links.map((l) => `<a href="${esc(l.url)}" target="_blank" rel="noopener">${esc(l.label)}${EXT}</a>`).join(""));
  }

  // A typo in a content file stops it loading. Say which one (only on your own computer).
  function warnAboutBrokenContent() {
    const globals = { "site.js": "SITE", "books.js": "BOOKS", "log.js": "LOG", "previews.js": "PREVIEWS" };
    const broken = $$('script[src*="content/"]')
      .map((s) => (s.getAttribute("src") || "").split("/").pop())
      .filter((file) => globals[file] && !(globals[file] in window))
      .map((file) => `content/${file}`);
    if (!broken.length) return;
    console.error(`[site] ${broken.join(", ")} didn't load. Usually that's a missing comma, quote or bracket; the error above gives the line number.`);
    if (!IS_LOCAL) return;
    const note = document.createElement("div");
    note.className = "dev-warning";
    note.setAttribute("role", "alert");
    note.innerHTML = `<strong>Heads up:</strong> ${broken.map((f) => `<code>${esc(f)}</code>`).join(", ")} didn't load. That's usually a missing comma, quote or bracket from the last edit. Undo it, or open the browser console to see the line number. <em>(Only shows on your own computer.)</em>`;
    document.body.prepend(note);
  }

  // The Field Log and Previews stay out of sight until they have something in
  // them, then appear by themselves. On the home page the numbered sections
  // (01, 02...) are renumbered to match what's showing.
  function hideEmptySections() {
    const empty = {
      "log.html": "LOG" in window && !LOG.length && !WIP.length,
      "preview.html": "PREVIEWS" in window && !PREVIEWS.length,
    };
    Object.entries(empty).forEach(([file, isEmpty]) => {
      if (!isEmpty) return;
      $$(`.site-nav a[href^="${file}"]:not([aria-current]), .site-footer__nav a[href^="${file}"]`).forEach((a) => { a.hidden = true; });
      $$(`.section .link-arrow[href^="${file}"]`).forEach((a) => a.closest(".section")?.setAttribute("hidden", ""));
    });
    $$("main > .section:not([hidden]) .section-head .kicker__num").forEach((el, i) => { el.textContent = pad(i + 1); });
    const order = ["books.html", "preview.html", "log.html"].filter((file) => !empty[file]);
    const own = { books: "books.html", preview: "preview.html", log: "log.html" }[PAGE];
    const num = $(".page-head .kicker__num");
    if (num && order.includes(own)) num.textContent = pad(order.indexOf(own) + 1);
  }

  // Content is drawn after the page loads, so jump to #anchors ourselves.
  function jumpToHash() {
    let id = "";
    try { id = decodeURIComponent(location.hash.slice(1)); } catch { return; }
    const el = id && document.getElementById(id);
    if (!el) return;
    const html = document.documentElement;
    const previous = html.style.scrollBehavior;
    html.style.scrollBehavior = "auto";
    el.scrollIntoView({ block: "start" });
    html.style.scrollBehavior = previous;
  }

  /* ---------- Go ------------------------------------------------------------ */

  warnAboutBrokenContent();
  initNav();
  initNewsletter();
  initFooter();
  const pages = { home: renderHome, books: renderBooks, log: renderLog, preview: renderPreview };
  try {
    pages[PAGE]?.();
  } catch (err) {
    console.error("[site] Couldn't build this page:", err);
  }
  hideEmptySections();
  jumpToHash();
})();
