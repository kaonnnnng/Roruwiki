/* =========================================================
   RoruWiki 엔진
   - 문서는 pages/*.js 에서 Roru.page({...}) 로 등록합니다.
   - 주소 형식: index.html#/w/문서이름
   - 빌드 도구 없이 index.html 을 바로 열어도 동작합니다.
   ========================================================= */
(function () {
  "use strict";

  const Roru = (window.Roru = window.Roru || {});
  Roru.pages = {};          // 제목 -> 문서
  Roru.mods = Roru.mods || [];
  Roru.modTree = Roru.modTree || [];
  const HOME = "대문";

  /* ---------- 문서 등록 ---------- */
  Roru.page = function (p) {
    if (!p || !p.title) return;
    p.categories = p.categories || [];
    p.aliases = p.aliases || [];
    p.links = p.links || [];
    p.file = (document.currentScript && document.currentScript.getAttribute("src")) || "";
    Roru.pages[p.title] = p;
    p.aliases.forEach(a => { Roru.aliasMap[a] = p.title; });
  };
  Roru.aliasMap = {};

  /* ---------- 유틸 ---------- */
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const href = t => "#/w/" + encodeURIComponent(t);
  const store = {
    get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set(k, v) { try { localStorage.setItem(k, v); } catch (e) { /* 저장 불가 환경 */ } }
  };
  /* 분류 트리 도우미 (대분류 > 중분류 > 소분류) */
  function allNodes(list, parent, out) {
    list.forEach(n => { n.parent = parent; out.push(n); if (n.children) allNodes(n.children, n, out); });
    return out;
  }
  const nodes = () => Roru._nodes || (Roru._nodes = allNodes(Roru.modTree, null, []));
  const nodeById = id => nodes().find(n => n.id === id);
  const nodeByName = name => nodes().find(n => n.name === name);
  const leafIds = n => n.children ? n.children.flatMap(leafIds) : [n.id];
  const modsIn = n => { const ids = n ? leafIds(n) : []; return Roru.mods.filter(m => ids.includes(m.cat)); };
  const pathOf = n => { const p = []; while (n) { p.unshift(n); n = n.parent; } return p; };
  const catLink = n => `[[분류:${n.name}|${esc(n.name)}]]`;
  const modByTitle = t => Roru.mods.find(m => m.name === t || m.id === t);

  /* 제목 → 실제 문서 이름 (별칭·모드 ID 포함) */
  function resolve(title) {
    if (Roru.pages[title]) return title;
    if (Roru.aliasMap[title]) return Roru.aliasMap[title];
    const m = modByTitle(title);
    if (m) return Roru.pages[m.name] ? m.name : m.name;
    return title;
  }
  /* 문서가 있는가: 등록 문서, 모드 자동 문서, 분류 문서, 특수 문서 */
  function exists(title) {
    const t = resolve(title);
    return !!(Roru.pages[t] || modByTitle(t) || t.startsWith("분류:") || t.startsWith("특수:"));
  }

  /* ---------- 테마 ---------- */
  function currentTheme() {
    return document.documentElement.getAttribute("data-theme") || "light";
  }
  function setTheme(t) {
    document.documentElement.setAttribute("data-theme", t);
    store.set("roru-theme", t);
    const b = $("#themeBtn");
    if (b) {
      b.innerHTML = t === "dark" ? icon("sun") + '<span class="label">라이트</span>' : icon("moon") + '<span class="label">다크</span>';
      b.title = t === "dark" ? "라이트 모드로 전환" : "다크 모드로 전환";
    }
  }

  /* ---------- 아이콘 (인라인 SVG) ---------- */
  function icon(name) {
    const p = {
      moon: '<path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/>',
      sun: '<circle cx="12" cy="12" r="4.5"/><path d="M12 1.5v3M12 19.5v3M4.2 4.2l2.1 2.1M17.7 17.7l2.1 2.1M1.5 12h3M19.5 12h3M4.2 19.8l2.1-2.1M17.7 6.3l2.1-2.1"/>',
      shuffle: '<path d="M16 3h5v5M4 20 21 3M21 16v5h-5M15 15l6 6M4 4l5 5"/>',
      search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
      list: '<path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/>',
      book: '<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20V3H6.5A2.5 2.5 0 0 0 4 5.5z"/><path d="M4 19.5V21h16"/>',
      up: '<path d="m18 15-6-6-6 6"/>', down: '<path d="m6 9 6 6 6-6"/>',
      link: '<path d="M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-1.7 1.7"/><path d="M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l1.7-1.7"/>',
      file: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6"/>',
      server: '<rect x="3" y="4" width="18" height="7" rx="1.5"/><rect x="3" y="13" width="18" height="7" rx="1.5"/><path d="M7 7.5h.01M7 16.5h.01"/>',
      clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>'
    }[name] || "";
    return `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p}</svg>`;
  }
  Roru.icon = icon;

  /* ---------- 위키 문법 → HTML ----------
     [[문서]]  [[문서|보이는 글]]  [[https://주소|보이는 글]]
     <fn>각주</fn>   <fold title="제목">내용</fold>   <toc></toc>
     <mods cat="tech"></mods>  모드 목록   <modsections></modsections>  분류별 문단 전체
     <box type="warn">틀</box> */
  function preprocess(src) {
    return src.replace(/\[\[([^\]|]+?)(?:\|([^\]]+?))?\]\]/g, (_, target, label) => {
      target = target.trim();
      const text = label ? label : target;
      if (/^https?:\/\//.test(target)) return `<a class="ext" href="${esc(target)}" target="_blank" rel="noopener">${text}</a>`;
      const [page, sec] = target.split("#");
      const ok = exists(page);
      return `<a href="${href(resolve(page))}"${sec ? ` data-sec="${esc(sec)}"` : ""} class="${ok ? "" : "missing"}"${ok ? "" : ' title="아직 없는 문서"'}>${text}</a>`;
    });
  }

  function modListHTML(id) {
    const list = modsIn(nodeById(id));
    if (!list.length) return '<p class="cat-desc">(해당 모드 없음)</p>';
    return '<ul class="mod-grid">' + list.map(m =>
      `<li><a href="${href(m.name)}">${esc(m.name)}</a>${m.desc ? `<span class="mod-desc">(${esc(m.desc)})</span>` : ""}</li>`).join("") + "</ul>";
  }

  /* 분류 트리를 문단 제목 계층으로: level 2 = h2 (대분류), 3 = h3 (중분류), 4 = h4 (소분류) */
  function treeHTML(list, level, skip) {
    return list.filter(n => !skip.includes(n.id)).map(n => {
      const h = "h" + Math.min(level, 5);
      const count = modsIn(n).length;
      const head = `<${h}>${esc(n.name)}</${h}>`;
      const desc = `<p class="cat-desc">${n.desc ? esc(n.desc) + " " : ""}<span class="pill">${count}개</span></p>`;
      if (n.children) return head + desc + treeHTML(n.children, level + 1, skip);
      const list = modListHTML(n.id);
      return n.id === "lib"
        ? `${head}${desc}<fold title="${esc(n.name)} 목록 펼치기 · 접기">${list}</fold>`
        : head + desc + list;
    }).join("");
  }

  function expandMacros(root) {
    $$("modsections", root).forEach(el => {
      const skip = (el.getAttribute("skip") || "").split(",").map(s => s.trim());
      el.outerHTML = treeHTML(Roru.modTree, 2, skip);
    });
    $$("mods", root).forEach(el => { el.outerHTML = modListHTML(el.getAttribute("cat")); });
  }

  /* 문단 제목에 번호를 매기고, 제목 아래 내용을 .section 으로 묶어 접을 수 있게 함 */
  function buildSections(root) {
    const heads = $$("h2,h3,h4,h5", root);
    if (!heads.length) return [];
    const counters = [0, 0, 0, 0];
    const base = Math.min(...heads.map(h => +h.tagName[1]));
    const toc = [];
    heads.forEach((h, i) => {
      const lv = Math.min(+h.tagName[1] - base, 3);
      counters[lv]++;
      for (let k = lv + 1; k < 4; k++) counters[k] = 0;
      const num = counters.slice(0, lv + 1).join(".") + ".";
      const id = "s-" + counters.slice(0, lv + 1).join(".");
      const text = h.innerHTML;
      h.id = id;
      h.innerHTML = `<a class="h-num" href="#" data-toc="1">${num}</a><span class="h-text">${text}</span>`;
      toc.push({ id, num, lv, text: h.textContent.replace(/^[\d.]+/, "").trim() });
    });
    // 제목 다음 형제들을 같은 단계 이상의 다음 제목 전까지 .section 으로 감싸기 (안쪽부터)
    [...heads].reverse().forEach(h => {
      const lv = +h.tagName[1];
      const sec = document.createElement("div");
      sec.className = "section";
      let n = h.nextSibling;
      while (n && !(n.nodeType === 1 && /^H[2-5]$/.test(n.tagName) && +n.tagName[1] <= lv)) {
        const next = n.nextSibling;
        sec.appendChild(n);
        n = next;
      }
      h.after(sec);
    });
    return toc;
  }

  function tocHTML(toc) {
    if (toc.length < 2) return "";
    let html = '<div class="toc" id="toc"><div class="toc-title">목차</div>';
    let depth = -1;
    toc.forEach(t => {
      while (depth < t.lv) { html += "<ol>"; depth++; }
      while (depth > t.lv) { html += "</ol>"; depth--; }
      html += `<li><a href="#" data-sec="${t.id}"><span class="t-num">${t.num}</span>${esc(t.text)}</a></li>`;
    });
    while (depth-- >= 0) html += "</ol>";
    return html + "</div>";
  }

  function buildFootnotes(root) {
    const notes = [];
    $$("fn", root).forEach((el, i) => {
      const n = i + 1;
      notes.push(el.innerHTML);
      el.outerHTML = `<a class="fn-ref" id="rfn-${n}" href="#" data-fn="${n}">[${n}]</a>`;
    });
    if (!notes.length) return "";
    return '<div class="footnotes">' + notes.map((h, i) =>
      `<div id="fn-${i + 1}"><a class="fn-back" href="#" data-rfn="${i + 1}">[${i + 1}]</a>${h}</div>`).join("") + "</div>";
  }

  function buildFolds(root) {
    $$("fold", root).forEach(el => {
      const d = document.createElement("div");
      d.className = "fold" + (el.hasAttribute("open") ? " open" : "");
      d.innerHTML = `<button type="button" class="fold-btn">[ ${esc(el.getAttribute("title") || "펼치기 · 접기")} ]</button><div class="fold-body"></div>`;
      const body = d.lastChild;
      while (el.firstChild) body.appendChild(el.firstChild);
      el.replaceWith(d);
    });
    $$("box", root).forEach(el => {
      const d = document.createElement("div");
      d.className = "frame " + (el.getAttribute("type") || "");
      while (el.firstChild) d.appendChild(el.firstChild);
      el.replaceWith(d);
    });
    $$("table", root).forEach(t => {
      if (t.parentElement.classList.contains("tbl")) return;
      const w = document.createElement("div"); w.className = "tbl" + (t.classList.contains("infobox") ? " infobox-wrap" : "");
      t.replaceWith(w); w.appendChild(t);
    });
  }

  /* ---------- 자동 문서 ---------- */
  function modStubPage(m) {
    const c = nodeById(m.cat);
    return {
      title: m.name, auto: true, categories: [c ? c.name : "미분류"],
      links: m.url ? [{ label: "공식 페이지", url: m.url }] : [],
      body: `
<box type="warn"><p>이 문서는 아직 작성되지 않았습니다. 아래는 모드 파일에서 자동으로 뽑은 기본 정보입니다.</p></box>
<table>
<tr><th>모드 이름</th><td>${esc(m.name)}</td></tr>
<tr><th>설명</th><td>${m.desc ? esc(m.desc) : "(없음)"}</td></tr>
<tr><th>모드 ID</th><td><code>${esc(m.id)}</code></td></tr>
<tr><th>분류</th><td>${c ? pathOf(c).map(catLink).join(" › ") : "미분류"}</td></tr>
<tr><th>파일</th><td><code>${esc(m.jar)}</code></td></tr>
<tr><th>공식 페이지</th><td>${m.url ? `[[${m.url}|${esc(m.url.replace(/^https?:\/\//, ""))}]]` : "(정보 없음)"}</td></tr>
</table>`
    };
  }

  function categoryPage(title) {
    const n = nodeByName(title.slice(3));
    const cname = n ? n.name : title.slice(3);
    const pages = Object.values(Roru.pages).filter(p => p.categories.includes(cname)).sort((a, b) => a.title.localeCompare(b.title, "ko"));
    let body = "";
    if (n) {
      const path = pathOf(n);
      if (path.length > 1) body += `<p>상위 분류: ${path.slice(0, -1).map(catLink).join(" › ")}</p>`;
      if (n.desc) body += `<p>${esc(n.desc)} <span class="pill">${modsIn(n).length}개</span></p>`;
      body += n.children ? treeHTML(n.children, 2, []) : `<h2>모드</h2>${modListHTML(n.id)}`;
    }
    if (pages.length) body += `<h2>문서 (${pages.length}개)</h2><ul>` + pages.map(p => `<li>[[${p.title}]]</li>`).join("") + "</ul>";
    if (!body) body = "<p>이 분류에 속한 문서가 없습니다.</p>";
    return { title, auto: true, body };
  }

  function searchPage(q) {
    const hits = searchIndex(q, 200);
    const body = hits.length
      ? `<p>"${esc(q)}" 검색 결과 ${hits.length}건</p><ul>` + hits.map(h => `<li>[[${h.title}]] ${h.sub ? `<small class="pill">${esc(h.sub)}</small>` : ""}</li>`).join("") + "</ul>"
      : `<p>"${esc(q)}"에 맞는 문서가 없습니다.</p>`;
    return { title: "특수:검색", auto: true, body };
  }

  function missingPage(title) {
    return {
      title, auto: true, missing: true,
      body: `<box type="danger"><p>'${esc(title)}' 문서가 없습니다.</p><p>새 문서는 <code>pages</code> 폴더에 파일을 만들어 추가합니다. 방법은 [[RoruWiki:문서 작성법]]을 참고하세요.</p></box>`
    };
  }

  /* ---------- 검색 ---------- */
  function searchIndex(q, limit = 8) {
    q = q.trim().toLowerCase();
    if (!q) return [];
    const seen = new Set(), out = [];
    const add = (title, sub, score) => { if (!seen.has(title)) { seen.add(title); out.push({ title, sub, score }); } };
    const score = (s) => { s = s.toLowerCase(); return s === q ? 0 : s.startsWith(q) ? 1 : s.includes(q) ? 2 : -1; };
    Object.values(Roru.pages).forEach(p => {
      const sc = Math.max(-1, ...[p.title, ...p.aliases].map(score).filter(x => x >= 0).map(x => 3 - x));
      if (sc >= 0) add(p.title, "문서", 3 - sc);
    });
    Roru.mods.forEach(m => {
      const s = [m.name, m.id].map(score).filter(x => x >= 0);
      if (s.length) add(m.name, (nodeById(m.cat) || {}).name || "모드", Math.min(...s) + .5);
    });
    nodes().forEach(c => { const s = score(c.name); if (s >= 0) add("분류:" + c.name, "분류", s + .2); });
    return out.sort((a, b) => a.score - b.score || a.title.localeCompare(b.title, "ko")).slice(0, limit);
  }

  function setupSearch() {
    const input = $("#q"), box = $("#suggest");
    let items = [], active = -1;
    const render = () => {
      box.innerHTML = items.map((h, i) => `<li class="${i === active ? "active" : ""}" data-t="${esc(h.title)}"><span>${esc(h.title)}</span><small>${esc(h.sub || "")}</small></li>`).join("");
      box.classList.toggle("open", items.length > 0);
    };
    const go = () => {
      const q = input.value.trim();
      if (!q) return;
      const pick = active >= 0 ? items[active].title : null;
      box.classList.remove("open");
      if (pick) location.hash = href(pick);
      else if (exists(q) && !resolve(q).startsWith("특수:")) location.hash = href(resolve(q));
      else location.hash = "#/search/" + encodeURIComponent(q);
      input.blur();
    };
    input.addEventListener("input", () => { items = searchIndex(input.value); active = -1; render(); });
    input.addEventListener("keydown", e => {
      if (e.key === "ArrowDown") { active = Math.min(active + 1, items.length - 1); render(); e.preventDefault(); }
      else if (e.key === "ArrowUp") { active = Math.max(active - 1, -1); render(); e.preventDefault(); }
      else if (e.key === "Enter") { go(); e.preventDefault(); }
      else if (e.key === "Escape") { box.classList.remove("open"); }
    });
    input.addEventListener("blur", () => setTimeout(() => box.classList.remove("open"), 150));
    box.addEventListener("mousedown", e => { const li = e.target.closest("li"); if (li) { location.hash = href(li.dataset.t); box.classList.remove("open"); } });
    $("#goBtn").addEventListener("click", go);
    document.addEventListener("keydown", e => {
      if (e.key === "/" && !/INPUT|TEXTAREA/.test(document.activeElement.tagName)) { e.preventDefault(); input.focus(); }
    });
  }

  /* ---------- 렌더 ---------- */
  function getPage(title) {
    if (title.startsWith("분류:")) return categoryPage(title);
    if (Roru.pages[title]) return Roru.pages[title];
    const m = modByTitle(title);
    if (m) return modStubPage(m);
    return missingPage(title);
  }

  function render() {
    const h = decodeURIComponent(location.hash.replace(/^#/, ""));
    let page, sec = null;
    if (h.startsWith("/search/")) page = searchPage(h.slice(8));
    else {
      let t = h.startsWith("/w/") ? h.slice(3) : HOME;
      if (!t) t = HOME;
      page = getPage(resolve(t));
    }
    const art = $("#article");
    const ns = page.title.includes(":") ? page.title.split(":")[0] + ":" : "";
    const bare = ns ? page.title.slice(ns.length) : page.title;

    const tools = [];
    (page.links || []).forEach(l => tools.push(`<a class="btn" href="${esc(l.url)}" target="_blank" rel="noopener">${icon("link")}${esc(l.label)}</a>`));
    if (page.file) tools.push(`<button class="btn" type="button" data-copy="${esc(page.file)}" title="VS Code에서 이 파일을 열어 고치면 됩니다 (누르면 경로 복사)">${icon("file")}${esc(page.file)}</button>`);

    const cats = (page.categories || []).length
      ? `<div class="cat-box"><b>분류</b>${page.categories.map(c => `<a href="${href("분류:" + c)}">${esc(c)}</a>`).join("")}</div>` : "";

    const holder = document.createElement("div");
    holder.className = "wiki";
    holder.innerHTML = preprocess(page.body || "");
    expandMacros(holder);
    buildFolds(holder);
    const fns = buildFootnotes(holder);
    const toc = buildSections(holder);
    const tocBox = tocHTML(toc);
    const marker = $("toc", holder);
    if (marker) marker.outerHTML = tocBox;
    else if (tocBox) {
      const first = $("h2,h3,h4,h5", holder);
      if (first) first.insertAdjacentHTML("beforebegin", tocBox);
    }
    holder.insertAdjacentHTML("beforeend", fns);

    art.innerHTML = `
      <div class="doc-head">
        <div>
          <h1 class="doc-title">${ns ? `<span class="ns">${esc(ns)}</span>` : ""}${esc(bare)}</h1>
          ${page.updated ? `<div class="doc-time">최근 수정 시각 : ${esc(page.updated)}</div>` : page.auto ? '<div class="doc-time">자동 생성 문서</div>' : ""}
        </div>
        <div class="doc-tools">${tools.join("")}</div>
      </div>
      ${cats}`;
    art.appendChild(holder);
    document.title = page.title + " - RoruWiki";
    renderSidebar();
    window.scrollTo(0, 0);
  }

  function renderSidebar() {
    const catList = Roru.modTree.map(c =>
      `<li><a href="${href("분류:" + c.name)}">${esc(c.name)}</a><small>${modsIn(c).length}</small></li>`).join("");
    const recent = Object.values(Roru.pages).filter(p => p.updated)
      .sort((a, b) => b.updated.localeCompare(a.updated)).slice(0, 8)
      .map(p => `<li><a href="${href(p.title)}">${esc(p.title)}</a><small>${esc(p.updated.slice(5, 10))}</small></li>`).join("");
    $("#sidebar").innerHTML = `
      <div class="card side-card"><h3>${icon("server")}서버</h3><ul>
        <li><a href="${href("서버 안내")}">서버 안내 · 규칙</a></li>
        <li><a href="${href("RoruWiki:문서 작성법")}">문서 작성법</a></li></ul></div>
      <div class="card side-card"><h3>${icon("list")}모드 분류</h3><ul>${catList}</ul></div>
      <div class="card side-card"><h3>${icon("clock")}최근 작성 문서</h3><ul>${recent || "<li>없음</li>"}</ul></div>`;
  }

  /* ---------- 클릭 처리 (목차·각주·접기·문단 접기·복사) ---------- */
  let pop = null;
  function scrollToEl(el) { if (el) el.scrollIntoView({ behavior: "smooth", block: "start" }); }
  function onClick(e) {
    const a = e.target.closest("a,button,h2,h3,h4,h5");
    if (!a) return;
    if (a.matches("[data-toc]")) { e.preventDefault(); scrollToEl($("#toc")); return; }
    if (a.matches("a[data-sec]") && (!a.getAttribute("href") || a.getAttribute("href") === "#")) {
      e.preventDefault(); scrollToEl(document.getElementById(a.dataset.sec)); return;
    }
    if (a.matches("[data-fn]")) { e.preventDefault(); scrollToEl($("#fn-" + a.dataset.fn)); return; }
    if (a.matches("[data-rfn]")) { e.preventDefault(); scrollToEl($("#rfn-" + a.dataset.rfn)); return; }
    if (a.matches(".fold-btn")) { a.parentElement.classList.toggle("open"); return; }
    if (a.matches(".copy-btn")) {
      const pre = a.parentElement.querySelector("pre");
      const t = pre ? pre.textContent : "";
      const done = () => { a.textContent = "복사됨"; setTimeout(() => { a.textContent = "복사"; }, 1200); };
      const fallback = () => {
        const r = document.createRange(); r.selectNodeContents(pre);
        const sel = window.getSelection(); sel.removeAllRanges(); sel.addRange(r);
        a.textContent = "Ctrl+C로 복사하세요";
      };
      try { navigator.clipboard.writeText(t).then(done, fallback); } catch (err) { fallback(); }
      return;
    }
    if (a.matches("[data-copy]")) {
      const t = a.dataset.copy;
      (navigator.clipboard ? navigator.clipboard.writeText(t) : Promise.reject()).then(
        () => { a.lastChild.textContent = " 복사됨"; setTimeout(() => { a.lastChild.textContent = t; }, 1200); },
        () => { window.prompt("파일 경로", t); });
      return;
    }
    if (/^H[2-5]$/.test(a.tagName) && !e.target.closest("a")) { a.classList.toggle("folded"); return; }
  }
  function onOver(e) {
    const a = e.target.closest(".fn-ref");
    if (!a) return;
    const note = $("#fn-" + a.dataset.fn);
    if (!note) return;
    hidePop();
    pop = document.createElement("div");
    pop.className = "fn-pop";
    pop.innerHTML = note.innerHTML;
    $(".fn-back", pop)?.remove();
    document.body.appendChild(pop);
    const r = a.getBoundingClientRect();
    const left = Math.min(window.scrollX + r.left, window.scrollX + document.documentElement.clientWidth - pop.offsetWidth - 8);
    pop.style.left = Math.max(8, left) + "px";
    pop.style.top = window.scrollY + r.bottom + 6 + "px";
  }
  function hidePop() { if (pop) { pop.remove(); pop = null; } }

  /* ---------- 시작 ---------- */
  function navHTML() {
    return `
    <div class="nav-inner">
      <a class="brand" href="${href(HOME)}" title="대문으로">
        <svg viewBox="0 0 16 16" aria-hidden="true"><rect width="16" height="16" fill="#866043"/><rect width="16" height="5" fill="#5daa3a"/><rect x="0" y="5" width="3" height="2" fill="#5daa3a"/><rect x="6" y="5" width="2" height="3" fill="#5daa3a"/><rect x="11" y="5" width="3" height="2" fill="#5daa3a"/><rect x="3" y="10" width="2" height="2" fill="#6e4e36"/><rect x="10" y="12" width="2" height="2" fill="#6e4e36"/><rect x="2" y="1" width="2" height="1" fill="#7cc34e"/><rect x="9" y="2" width="3" height="1" fill="#7cc34e"/></svg>
        <span>RoruWiki</span>
      </a>
      <nav class="nav-menu">
        <a href="${href("서버 안내")}">${icon("server")}<span class="label">서버 안내</span></a>
        <a href="#/random" id="randomBtn">${icon("shuffle")}<span class="label">랜덤</span></a>
      </nav>
      <div class="nav-spacer"></div>
      <div class="search">
        <input id="q" type="search" placeholder="여기에서 검색 ( / )" autocomplete="off" aria-label="검색">
        <button class="go" id="goBtn" type="button" aria-label="검색">${icon("search")}</button>
        <ul class="suggest" id="suggest"></ul>
      </div>
      <button class="nav-btn" id="themeBtn" type="button"></button>
    </div>`;
  }

  Roru.start = function () {
    $("#nav").innerHTML = navHTML();
    setTheme(currentTheme());
    $("#themeBtn").addEventListener("click", () => setTheme(currentTheme() === "dark" ? "light" : "dark"));
    $("#randomBtn").addEventListener("click", e => {
      e.preventDefault();
      const all = [...Object.keys(Roru.pages), ...Roru.mods.filter(m => m.cat !== "lib").map(m => m.name)];
      location.hash = href(all[Math.floor(Math.random() * all.length)]);
    });
    setupSearch();
    document.addEventListener("click", onClick);
    document.addEventListener("mouseover", onOver);
    document.addEventListener("mouseout", e => { if (e.target.closest(".fn-ref")) hidePop(); });
    document.addEventListener("scroll", hidePop, { passive: true });
    $("#toTop").addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
    $("#toBottom").addEventListener("click", () => window.scrollTo({ top: document.body.scrollHeight, behavior: "smooth" }));
    window.addEventListener("hashchange", render);
    render();
  };

  /* pages/_pages.js 에 적힌 문서 파일들을 차례로 불러온 뒤 시작 */
  Roru.loadPages = function (files) {
    let i = 0;
    const next = () => {
      if (i >= files.length) { Roru.start(); return; }
      const s = document.createElement("script");
      s.src = "pages/" + files[i++] + ".js";
      s.onload = next;
      s.onerror = () => { console.warn("문서 파일을 불러오지 못함:", s.src); next(); };
      document.body.appendChild(s);
    };
    next();
  };
})();
