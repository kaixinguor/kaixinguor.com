(function () {
  "use strict";

  const BOOKS = Array.isArray(window.LIBRARY_BOOKS) ? window.LIBRARY_BOOKS : [];
  const STORAGE_VIEW = "shiyue.view";

  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));

  const els = {
    header: $("#site-header"),
    homeView: $("#home-view"),
    detailView: $("#detail-view"),
    featuredSlot: $("#featured-slot"),
    shelfStage: $("#shelf-stage"),
    listStage: $("#list-stage"),
    topicChips: $("#topic-chips"),
    toggleTopics: $("#toggle-topics"),
    sortSelect: $("#sort-select"),
    resultCount: $("#result-count"),
    shelfCount: $("#shelf-count"),
    clearFilters: $("#clear-filters"),
    activeFilterLine: $("#active-filter-line"),
    headerSearch: $("#header-search"),
    heroSearch: $("#hero-search"),
    headerSearchForm: $("#header-search-form"),
    heroSearchForm: $("#hero-search-form"),
    menuButton: $(".menu-button"),
    mobileNav: $("#mobile-nav"),
    toast: $("#toast")
  };

  const state = {
    query: "",
    tags: new Set(),
    sort: "curated",
    view: "shelf",
    topicsExpanded: false
  };

  const searchIndex = new Map();
  const tagStats = [];

  let lastColumns = getColumns();
  let toastTimer = 0;

  /* -------------------------------------------------------
     Utilities
     ------------------------------------------------------- */

  function escapeHTML(value) {
    return String(value == null ? "" : value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function escapeAttr(value) {
    return escapeHTML(value);
  }

  function norm(value) {
    return String(value == null ? "" : value)
      .normalize("NFKC")
      .toLowerCase()
      .replace(/\s+/g, " ")
      .trim();
  }

  function compact(value) {
    return norm(value).replace(/[\s\p{P}\p{S}]+/gu, "");
  }

  function isAsciiToken(value) {
    return /^[\x00-\x7F]+$/.test(value) && /[a-z0-9]/i.test(value);
  }

  function escapeRegExp(value) {
    return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  }

  function tokenMatches(text, token, compactText) {
    if (!token) return false;
    if (isAsciiToken(token)) {
      const pattern = new RegExp("(^|[^a-z0-9])" + escapeRegExp(token), "i");
      if (pattern.test(text)) return true;
      if (token.replace(/[^a-z0-9]/gi, "").length >= 5 && compactText && compactText.includes(compact(token))) return true;
      return false;
    }
    if (text.includes(token)) return true;
    return compactText ? compactText.includes(compact(token)) : false;
  }

  function getColumns() {
    if (window.innerWidth >= 1280) return 5;
    if (window.innerWidth >= 980) return 4;
    if (window.innerWidth >= 700) return 3;
    return 2;
  }

  function chunk(list, size) {
    const result = [];
    for (let i = 0; i < list.length; i += size) result.push(list.slice(i, i + size));
    return result;
  }

  function getTokens() {
    const q = norm(state.query);
    return q ? q.split(" ").filter(Boolean) : [];
  }

  function getYear(book) {
    const years = String(book.published || "").match(/\d{4}/g);
    return years ? Number(years[years.length - 1]) : 0;
  }

  function bookById(id) {
    return BOOKS.find((book) => book.id === id);
  }

  function searchableFields(book) {
    return [
      { label: "导读", value: (book.summary || []).join(" ") },
      { label: "观点", value: (book.takeaways || []).join(" ") },
      { label: "目录", value: (book.toc || []).join(" ") },
      { label: "适合", value: book.audience || "" },
      { label: "提问", value: book.readingPrompt || "" },
      { label: "主题", value: (book.tags || []).join(" · "), short: true },
      { label: "作者", value: [book.author, book.authorNote, book.translator].filter(Boolean).join(" · "), short: true },
      { label: "书名", value: [book.title, book.subtitle, book.originalTitle].filter(Boolean).join(" · "), short: true },
      { label: "出版", value: [book.publisher, book.published, book.isbn].filter(Boolean).join(" · "), short: true }
    ];
  }

  function buildSearchIndex() {
    BOOKS.forEach((book) => {
      const fields = searchableFields(book);
      const corpus = norm([
        book.title,
        book.subtitle,
        book.originalTitle,
        book.author,
        book.authorNote,
        book.translator,
        book.publisher,
        book.published,
        book.edition,
        book.language,
        book.format,
        book.isbn,
        book.blurb,
        book.audience,
        book.readingPrompt,
        (book.tags || []).join(" "),
        (book.summary || []).join(" "),
        (book.takeaways || []).join(" "),
        (book.toc || []).join(" ")
      ].filter(Boolean).join(" "));
      searchIndex.set(book.id, { fields, corpus, compactCorpus: compact(corpus) });
    });
  }

  function buildTagStats() {
    const counts = new Map();
    BOOKS.forEach((book) => {
      (book.tags || []).forEach((tag) => counts.set(tag, (counts.get(tag) || 0) + 1));
    });
    counts.forEach((count, tag) => tagStats.push([tag, count]));
    tagStats.sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0], "zh-CN"));
  }

  function highlightText(text, tokens) {
    if (!tokens.length) return escapeHTML(text);

    const source = String(text || "");
    const lower = source.toLowerCase();
    const ranges = [];

    tokens.forEach((token) => {
      if (!token) return;
      let from = 0;
      while (from < lower.length) {
        const at = lower.indexOf(token, from);
        if (at < 0) break;
        ranges.push([at, at + token.length]);
        from = at + token.length;
      }
    });

    if (!ranges.length) return escapeHTML(source);

    ranges.sort((a, b) => a[0] - b[0] || a[1] - b[1]);
    const merged = [];
    ranges.forEach((range) => {
      const last = merged[merged.length - 1];
      if (last && range[0] <= last[1]) {
        last[1] = Math.max(last[1], range[1]);
      } else {
        merged.push([range[0], range[1]]);
      }
    });

    let html = "";
    let cursor = 0;
    merged.forEach(([start, end]) => {
      html += escapeHTML(source.slice(cursor, start));
      html += "<mark>" + escapeHTML(source.slice(start, end)) + "</mark>";
      cursor = end;
    });
    html += escapeHTML(source.slice(cursor));
    return html;
  }

  function makeSnippet(text, tokens) {
    const source = String(text || "").replace(/\s+/g, " ").trim();
    if (!source) return "";
    const lower = source.toLowerCase();
    let index = -1;
    let length = 0;

    tokens.forEach((token) => {
      const at = lower.indexOf(token);
      if (at >= 0 && (index < 0 || at < index)) {
        index = at;
        length = token.length;
      }
    });

    if (index < 0) return "";

    const start = Math.max(0, index - 34);
    const end = Math.min(source.length, index + Math.max(84, length + 62));
    const body = source.slice(start, end).trim();
    return (start > 0 ? "…" : "") + body + (end < source.length ? "…" : "");
  }

  function findHit(book, tokens) {
    if (!tokens.length) return null;
    const index = searchIndex.get(book.id);
    if (!index) return null;

    for (const field of index.fields) {
      if (!field.value) continue;
      const normalized = norm(field.value);
      const compactNormalized = compact(field.value);
      const matched = tokens.some((token) => tokenMatches(normalized, token, compactNormalized));
      if (!matched) continue;

      const snippet = field.short ? String(field.value) : (makeSnippet(field.value, tokens) || String(field.value).slice(0, 120) + (String(field.value).length > 120 ? "…" : ""));
      if (snippet) return { label: field.label, text: snippet };
    }
    return null;
  }

  function getFilteredBooks() {
    const tokens = getTokens();
    let books = BOOKS.filter((book) => {
      const index = searchIndex.get(book.id);
      if (!index) return false;

      if (state.tags.size) {
        const tagMatch = (book.tags || []).some((tag) => state.tags.has(tag));
        if (!tagMatch) return false;
      }

      if (tokens.length) {
        const keywordMatch = tokens.every((token) => tokenMatches(index.corpus, token, index.compactCorpus));
        if (!keywordMatch) return false;
      }

      return true;
    });

    if (state.sort === "year") {
      books = books.slice().sort((a, b) => getYear(b) - getYear(a) || a.title.localeCompare(b.title, "zh-CN"));
    } else if (state.sort === "title") {
      books = books.slice().sort((a, b) => a.title.localeCompare(b.title, "zh-CN"));
    }

    return books;
  }

  /* -------------------------------------------------------
     Home: featured, tag index, results
     ------------------------------------------------------- */

  function renderFeature() {
    if (!els.featuredSlot || !BOOKS.length) return;
    const book = BOOKS.find((item) => item.featured) || BOOKS[0];
    const note = book.featuredNote || book.blurb;

    els.featuredSlot.innerHTML = `
      <a class="featured-cover" href="#/book/${encodeURIComponent(book.id)}" aria-label="馆藏推荐：${escapeAttr(book.title)}">
        <img src="${escapeAttr(book.cover)}" alt="" width="500" height="750" fetchpriority="high">
      </a>
      <div class="featured-caption">
        <p class="featured-kicker"><span>馆藏推荐</span><span>PICK / 01</span></p>
        <h2>${escapeHTML(book.title)}</h2>
        <p>${escapeHTML(note)}</p>
        <a href="#/book/${encodeURIComponent(book.id)}">翻开这本书 <span aria-hidden="true">→</span></a>
      </div>
    `;
  }

  function syncTopicExpandUI() {
    if (!els.toggleTopics) return;
    const label = els.toggleTopics.querySelector(".toggle-label");
    els.toggleTopics.setAttribute("aria-expanded", String(state.topicsExpanded));
    els.topicChips.classList.toggle("is-collapsed", !state.topicsExpanded);
    if (label) label.textContent = state.topicsExpanded ? "收起主题" : `展开全部 · ${tagStats.length}`;
  }

  function renderTopicChips() {
    if (!els.topicChips) return;

    const ordered = tagStats.slice().sort((a, b) => {
      const aActive = state.tags.has(a[0]) ? 1 : 0;
      const bActive = state.tags.has(b[0]) ? 1 : 0;
      if (aActive !== bActive) return bActive - aActive;
      return b[1] - a[1] || a[0].localeCompare(b[0], "zh-CN");
    });

    const allChip = `
      <button class="topic-chip is-all${state.tags.size ? "" : " is-active"}" type="button" data-tag="__all" aria-pressed="${state.tags.size ? "false" : "true"}">
        全部 <small>${BOOKS.length}</small>
      </button>
    `;

    const chips = ordered.map(([tag, count]) => {
      const active = state.tags.has(tag);
      return `
        <button class="topic-chip${active ? " is-active" : ""}" type="button" data-tag="${escapeAttr(tag)}" aria-pressed="${active ? "true" : "false"}">
          ${escapeHTML(tag)} <small>${count}</small>
        </button>
      `;
    }).join("");

    els.topicChips.innerHTML = allChip + chips;
    syncTopicExpandUI();
  }

  function cardTemplate(book, index, tokens) {
    const hit = findHit(book, tokens);
    const tags = (book.tags || []).slice(0, 2);
    return `
      <article class="book-card" style="--i:${Math.min(index, 10)}" role="listitem">
        <a class="book-link" href="#/book/${encodeURIComponent(book.id)}" aria-label="${escapeAttr(book.title)}，${escapeAttr(book.author)}">
          <div class="book-cover">
            <img src="${escapeAttr(book.cover)}" alt="" width="800" height="1200" loading="${index < 5 ? "eager" : "lazy"}" decoding="async">
            <span class="book-format">${escapeHTML(book.format || "BOOK")}</span>
          </div>
          <div class="book-meta">
            <h3 class="book-title">${escapeHTML(book.title)}</h3>
            <p class="book-author">${escapeHTML(book.author)}</p>
            <div class="book-tags">${tags.map((tag) => `<span>${escapeHTML(tag)}</span>`).join("")}</div>
            ${hit ? `<p class="hit-note"><span class="hit-label">${escapeHTML(hit.label)}</span>${highlightText(hit.text, tokens)}</p>` : ""}
          </div>
        </a>
      </article>
    `;
  }

  function emptyState(tokens) {
    const q = state.query.trim();
    let message = "这一格书架还是空的。";
    if (q && state.tags.size) {
      message = `没有找到同时匹配“${escapeHTML(q)}”和所选主题的书。试试更短的关键词，或减少主题筛选。`;
    } else if (q) {
      message = `没有找到与“${escapeHTML(q)}”相关的书。试试书名、作者、主题，或摘要里的一个词。`;
    } else if (state.tags.size) {
      message = "所选主题下暂时没有书。换一个主题看看。";
    }

    return `
      <div class="empty-state">
        <div class="empty-icon" aria-hidden="true">
          <svg class="icon" viewBox="0 0 24 24" fill="none">
            <path d="M4 5.5h6.2c1 0 1.8.8 1.8 1.8v11.2H6c-1.1 0-2-.9-2-2V5.5Z" stroke="currentColor" stroke-width="1.4"/>
            <path d="M20 5.5h-6.2c-1 0-1.8.8-1.8 1.8v11.2H18c1.1 0 2-.9 2-2V5.5Z" stroke="currentColor" stroke-width="1.4"/>
            <path d="M9 10.2c.7-.5 1.4-.7 2.2-.6M15 10.2c-.7-.5-1.4-.7-2.2-.6" stroke="currentColor" stroke-width="1.2" stroke-linecap="round"/>
          </svg>
        </div>
        <h3>没有找到这本书</h3>
        <p>${message}</p>
        <button type="button" data-clear-all>清除搜索与筛选</button>
      </div>
    `;
  }

  function renderShelf(books, tokens) {
    if (!books.length) {
      els.shelfStage.innerHTML = emptyState(tokens);
      return;
    }

    const columns = getColumns();
    lastColumns = columns;
    const rows = chunk(books, columns);

    els.shelfStage.innerHTML = `
      <div class="shelf" aria-label="书架">
        ${rows.map((row, rowIndex) => `
          <div class="shelf-row">
            <div class="shelf-grid" style="--cols:${columns}" role="list">
              ${row.map((book, i) => cardTemplate(book, rowIndex * columns + i, tokens)).join("")}
            </div>
            <div class="shelf-plank" aria-hidden="true"></div>
          </div>
        `).join("")}
      </div>
    `;
  }

  function renderList(books, tokens) {
    if (!books.length) {
      els.listStage.innerHTML = emptyState(tokens);
      return;
    }

    els.listStage.innerHTML = `
      <div role="list" aria-label="书目列表">
        ${books.map((book, index) => {
          const hit = findHit(book, tokens);
          return `
            <article class="list-row" style="--i:${Math.min(index, 12)}" role="listitem">
              <a class="list-link" href="#/book/${encodeURIComponent(book.id)}" aria-label="${escapeAttr(book.title)}，${escapeAttr(book.author)}">
                <img class="list-cover" src="${escapeAttr(book.cover)}" alt="" width="160" height="240" loading="${index < 5 ? "eager" : "lazy"}" decoding="async">
                <div class="list-info">
                  <div class="list-titleline">
                    <h3>${escapeHTML(book.title)}</h3>
                    <span class="list-year">${escapeHTML(String(book.published).split(" ")[0])}</span>
                  </div>
                  <p class="list-sub">${escapeHTML(book.subtitle || book.originalTitle || "")}</p>
                  ${hit
                    ? `<p class="hit-note list-hit"><span class="hit-label">${escapeHTML(hit.label)}</span>${highlightText(hit.text, tokens)}</p>`
                    : `<p class="list-blurb">${escapeHTML(book.blurb)}</p>`}
                  <div class="list-tags">${(book.tags || []).slice(0, 4).map((tag) => `<span>${escapeHTML(tag)}</span>`).join("")}</div>
                </div>
                <div class="list-action">
                  <span>${escapeHTML(book.format || "")}</span>
                  <span class="list-arrow" aria-hidden="true">→</span>
                </div>
              </a>
            </article>
          `;
        }).join("")}
      </div>
    `;
  }

  function updateViewButtons() {
    $$(".view-toggle button[data-view]").forEach((button) => {
      button.setAttribute("aria-pressed", String(button.dataset.view === state.view));
    });
  }

  function updateResultSummary(books, tokens) {
    const hasQuery = tokens.length > 0;
    const hasFilters = hasQuery || state.tags.size > 0;
    const count = books.length;

    if (hasQuery) {
      const visibleQuery = state.query.trim().length > 22 ? state.query.trim().slice(0, 22) + "…" : state.query.trim();
      els.resultCount.innerHTML = `“${escapeHTML(visibleQuery)}” 找到 <strong>${count}</strong> 本`;
    } else if (state.tags.size) {
      els.resultCount.innerHTML = `主题筛选 · <strong>${count}</strong> 本`;
    } else {
      els.resultCount.innerHTML = `书架共 <strong>${count}</strong> 本书`;
    }

    els.clearFilters.hidden = !hasFilters;
    els.shelfCount.textContent = String(BOOKS.length);
    els.shelfCount.title = `书房共有 ${BOOKS.length} 本书`;
  }

  function renderActiveFilters() {
    const tags = Array.from(state.tags);
    if (!tags.length) {
      els.activeFilterLine.hidden = true;
      els.activeFilterLine.innerHTML = "";
      return;
    }

    els.activeFilterLine.hidden = false;
    els.activeFilterLine.innerHTML = `
      <span class="label">已选主题</span>
      ${tags.map((tag) => `
        <span class="filter-pill">
          ${escapeHTML(tag)}
          <button type="button" data-remove-tag="${escapeAttr(tag)}" aria-label="移除主题 ${escapeAttr(tag)}">×</button>
        </span>
      `).join("")}
      <button class="clear-filters" type="button" data-clear-tags>清除主题</button>
    `;
  }

  function renderResults() {
    const tokens = getTokens();
    const books = getFilteredBooks();

    renderTopicChips();
    updateResultSummary(books, tokens);
    updateViewButtons();
    renderActiveFilters();

    const showShelf = state.view === "shelf";
    els.shelfStage.hidden = !showShelf;
    els.listStage.hidden = showShelf;

    if (showShelf) {
      renderShelf(books, tokens);
    } else {
      renderList(books, tokens);
    }
  }

  /* -------------------------------------------------------
     Detail view
     ------------------------------------------------------- */

  function detailTags(book) {
    return (book.tags || []).map((tag) => (
      `<button class="tag-button" type="button" data-tag="${escapeAttr(tag)}">${escapeHTML(tag)}</button>`
    )).join("");
  }

  function buyLinksTemplate(book) {
    if (!book.buyLinks || !book.buyLinks.length) {
      return `<p class="purchase-note">暂无已整理的购买链接，可用 ISBN 在书店或图书馆检索。</p>`;
    }

    return `<div class="buy-links">
      ${book.buyLinks.map((link, index) => `
        <a class="buy-link" href="${escapeAttr(link.url)}" target="_blank" rel="noopener noreferrer">
          <span class="buy-index">${String(index + 1).padStart(2, "0")}</span>
          <span class="buy-body">
            <strong>${escapeHTML(link.label)}</strong>
            <small>${escapeHTML(link.note || "")}</small>
          </span>
          <svg class="icon" aria-hidden="true" viewBox="0 0 24 24" fill="none">
            <path d="M8 16 16 8M9 8h7v7" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
        </a>
      `).join("")}
    </div>`;
  }

  function pagerTemplate(book, direction) {
    if (!book) return "<span aria-hidden=\"true\"></span>";
    const isNext = direction === "next";
    return `
      <a class="pager-link${isNext ? " is-next" : ""}" href="#/book/${encodeURIComponent(book.id)}">
        <img class="pager-cover" src="${escapeAttr(book.cover)}" alt="" width="100" height="150" loading="lazy" decoding="async">
        <span class="pager-info">
          <span>${isNext ? "下一本 / NEXT" : "上一本 / PREVIOUS"}</span>
          <strong>${escapeHTML(book.title)}</strong>
        </span>
      </a>
    `;
  }

  function detailHTML(book) {
    const currentIndex = BOOKS.findIndex((item) => item.id === book.id);
    const number = String(currentIndex + 1).padStart(2, "0");
    const total = String(BOOKS.length).padStart(2, "0");
    const previous = currentIndex > 0 ? BOOKS[currentIndex - 1] : null;
    const next = currentIndex >= 0 && currentIndex < BOOKS.length - 1 ? BOOKS[currentIndex + 1] : null;
    const original = book.originalTitle
      ? `<p class="detail-original">${escapeHTML(book.originalTitle)}</p>`
      : "";
    const translator = book.translator && !String(book.authorNote || "").includes(book.translator)
      ? `<span>${escapeHTML(book.translator)} 译</span>`
      : "";

    return `
      <div class="detail-shell wrap">
        <div class="detail-topbar">
          <a class="back-link" href="#/" data-scroll="shelf">
            <svg class="icon" aria-hidden="true" viewBox="0 0 24 24" fill="none">
              <path d="M19 12H5m6-6-6 6 6 6" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
            返回书架
          </a>
          <span class="detail-index">LIB-${number} / ${total}</span>
        </div>

        <section class="detail-hero">
          <div class="detail-cover-wrap">
            <img class="detail-cover" src="${escapeAttr(book.cover)}" alt="${escapeAttr(book.title)} 封面">
            <div class="detail-cover-caption">
              <span>SHIYE LIBRARY</span>
              <span>${escapeHTML(book.format || "BOOK")} · ${escapeHTML(String(book.pages || ""))} PAGES</span>
            </div>
          </div>

          <div class="detail-intro">
            <p class="detail-kicker">
              <span class="dot"></span>
              ${escapeHTML(book.language)} · ${escapeHTML(book.format)} · 馆藏导读
            </p>
            <h1 class="detail-title">${escapeHTML(book.title)}</h1>
            ${original}
            <p class="detail-byline">
              <span class="author">${escapeHTML(book.author)}</span>
              ${book.authorNote ? `<span class="divider" aria-hidden="true"></span><span>${escapeHTML(book.authorNote)}</span>` : ""}
              ${translator}
            </p>
            <p class="detail-lede">${escapeHTML(book.blurb)}</p>
            <div class="detail-tags">${detailTags(book)}</div>
            <div class="detail-actions">
              <button class="button button-primary" type="button" data-scroll-to="purchase">
                获取这本书
                <svg class="icon" aria-hidden="true" viewBox="0 0 24 24" fill="none">
                  <path d="M5 12h14m-5-5 5 5-5 5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                </svg>
              </button>
              <button class="button button-ghost" type="button" data-copy-link>复制本页链接</button>
            </div>
          </div>
        </section>

        <dl class="detail-facts" aria-label="书籍基本信息">
          <div class="fact"><dt>出版</dt><dd>${escapeHTML(book.published)}</dd></div>
          <div class="fact"><dt>页数</dt><dd>${escapeHTML(String(book.pages))} 页</dd></div>
          <div class="fact"><dt>语言</dt><dd>${escapeHTML(book.language)}</dd></div>
          <div class="fact"><dt>馆藏格式</dt><dd>${escapeHTML(book.format)}</dd></div>
        </dl>

        <div class="detail-body">
          <div class="detail-main">
            <section class="content-section" aria-labelledby="summary-title">
              <p class="section-eyebrow">01 / 导读</p>
              <h2 id="summary-title">这本书讲什么</h2>
              <div class="prose">
                ${(book.summary || []).map((paragraph) => `<p>${escapeHTML(paragraph)}</p>`).join("")}
              </div>
              <div class="prompt-card">
                <span>带着这个问题读</span>
                <p>${escapeHTML(book.readingPrompt)}</p>
              </div>
              <h3 class="subhead">适合谁读</h3>
              <p class="audience-text">${escapeHTML(book.audience)}</p>
            </section>

            <section class="content-section" aria-labelledby="takeaways-title">
              <p class="section-eyebrow">02 / 核心收获</p>
              <h2 id="takeaways-title">读完之后，可以带走什么</h2>
              <ol class="takeaway-list">
                ${(book.takeaways || []).map((item) => `<li>${escapeHTML(item)}</li>`).join("")}
              </ol>
            </section>

            <section class="content-section" aria-labelledby="toc-title">
              <p class="section-eyebrow">03 / 全书脉络</p>
              <h2 id="toc-title">目录一览</h2>
              <ol class="toc-list">
                ${(book.toc || []).map((item) => `<li>${escapeHTML(item)}</li>`).join("")}
              </ol>
            </section>
          </div>

          <aside class="detail-aside">
            <section class="purchase-card" id="purchase" aria-labelledby="purchase-title">
              <p class="purchase-kicker"><span>GET THE BOOK</span><span>购买 / 获取</span></p>
              <h2 id="purchase-title">把这本书带回去</h2>
              <div class="purchase-price">
                <span>${book.price ? escapeHTML(book.price) : "以商家页面为准"}</span>
                <small>${book.price ? "参考定价" : "PRICE MAY VARY"}</small>
              </div>
              ${buyLinksTemplate(book)}
              <p class="purchase-note"><strong>ISBN ${escapeHTML(book.isbn)}</strong><br>价格与库存以商家页面为准；ISBN 可用于比价、馆藏检索或购买二手书。</p>
            </section>

            <p class="local-note">电子书文件只保存在本地，本页不提供下载；「馆藏文件」只说明我手里的版本，不是下载入口。</p>

            <section class="aside-block">
              <h3>主题标签</h3>
              <div class="detail-tags">${detailTags(book)}</div>
            </section>

            <section class="aside-block">
              <h3>馆藏信息</h3>
              <dl class="aside-meta">
                <div><dt>出版社</dt><dd>${escapeHTML(book.publisher)}</dd></div>
                <div><dt>版本</dt><dd>${escapeHTML(book.edition)}</dd></div>
                <div><dt>装帧</dt><dd>${escapeHTML(book.binding)}</dd></div>
                <div><dt>定价</dt><dd>${book.price ? escapeHTML(book.price) : "以商家页面为准"}</dd></div>
                <div>
                  <dt>ISBN</dt>
                  <dd class="isbn-line">
                    <span>${escapeHTML(book.isbn)}</span>
                    <button class="copy-mini" type="button" data-copy-isbn="${escapeAttr(book.isbn)}" aria-label="复制 ISBN" title="复制 ISBN">
                      <svg class="icon" aria-hidden="true" viewBox="0 0 24 24" fill="none">
                        <rect x="8" y="8" width="11" height="11" rx="1.2" stroke="currentColor" stroke-width="1.5"/>
                        <path d="M16 8V6.2c0-.7-.5-1.2-1.2-1.2H6.2C5.5 5 5 5.5 5 6.2v8.6c0 .7.5 1.2 1.2 1.2H8" stroke="currentColor" stroke-width="1.5"/>
                      </svg>
                    </button>
                  </dd>
                </div>
                <div><dt>馆藏文件</dt><dd>${escapeHTML(book.fileNote || `${book.format} · ${book.pages} 页`)}</dd></div>
              </dl>
            </section>
          </aside>
        </div>

        <nav class="book-pager" aria-label="书架导航">
          ${pagerTemplate(previous, "previous")}
          ${pagerTemplate(next, "next")}
        </nav>
      </div>
    `;
  }

  function showDetail(book) {
    els.homeView.hidden = true;
    els.detailView.hidden = false;
    els.detailView.style.setProperty("--detail-accent", book.accent || "#2f5f50");
    els.detailView.style.setProperty("--detail-soft", book.accentSoft || "#e5ebf4");
    els.detailView.innerHTML = detailHTML(book);
    document.title = `${book.title} · 拾页书房`;
    $$(".site-nav a").forEach((link) => link.removeAttribute("aria-current"));
    window.scrollTo({ top: 0, left: 0, behavior: "auto" });
    els.detailView.focus({ preventScroll: true });
  }

  function showNotFound() {
    els.homeView.hidden = true;
    els.detailView.hidden = false;
    els.detailView.style.setProperty("--detail-accent", "#b64a31");
    els.detailView.style.setProperty("--detail-soft", "#f3e4dc");
    els.detailView.innerHTML = `
      <div class="wrap">
        <div class="not-found">
          <span class="seal-large" aria-hidden="true">拾</span>
          <h1>这页书签掉出去了</h1>
          <p>没有找到这本书。也许它被放在了另一格书架上。</p>
          <a class="button button-primary" href="#/" data-scroll="shelf">回到书架</a>
        </div>
      </div>
    `;
    document.title = "没有找到这本书 · 拾页书房";
    $$(".site-nav a").forEach((link) => link.removeAttribute("aria-current"));
    window.scrollTo({ top: 0, left: 0, behavior: "auto" });
  }

  function showHome() {
    els.homeView.hidden = false;
    els.detailView.hidden = true;
    document.title = "拾页 · 我的书屋 | kaixinguor";
    $$(".site-nav a").forEach((link) => {
      if (link.dataset.scroll === "shelf") link.setAttribute("aria-current", "page");
      else link.removeAttribute("aria-current");
    });
  }

  /* -------------------------------------------------------
     Navigation & UI state
     ------------------------------------------------------- */

  function currentBookId() {
    const match = location.hash.match(/^#\/book\/([^?]+)/);
    if (!match) return null;
    try {
      return decodeURIComponent(match[1]);
    } catch (error) {
      return null;
    }
  }

  function route() {
    const id = currentBookId();
    if (!id) {
      showHome();
      return;
    }
    const book = bookById(id);
    if (book) showDetail(book);
    else showNotFound();
  }

  function syncSearchFields() {
    $$("[data-search-input]").forEach((input) => {
      if (input.value !== state.query) input.value = state.query;
      const field = input.closest(".search-field");
      if (field) field.classList.toggle("has-value", state.query.length > 0);
      const clear = field && field.querySelector("[data-clear-search]");
      if (clear) clear.disabled = state.query.length === 0;
    });
  }

  function focusSearch() {
    const target = els.headerSearch || els.heroSearch;
    if (!target) return;
    target.focus({ preventScroll: true });
    target.select();
  }

  function closeMobileNav() {
    if (!els.mobileNav || !els.menuButton) return;
    els.mobileNav.classList.remove("is-open");
    els.menuButton.setAttribute("aria-expanded", "false");
  }

  function toggleMobileNav() {
    if (!els.mobileNav || !els.menuButton) return;
    const open = !els.mobileNav.classList.contains("is-open");
    els.mobileNav.classList.toggle("is-open", open);
    els.menuButton.setAttribute("aria-expanded", String(open));
  }

  function scrollToTarget(target) {
    if (target === "top") {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    const element = document.getElementById(target);
    if (element) element.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function navigateHome(target = "top", options = {}) {
    const fromDetail = !els.detailView.hidden;
    if (fromDetail) {
      const method = options.replace ? "replaceState" : "pushState";
      history[method](null, "", "#/");
      showHome();
    }
    if (fromDetail) {
      const focusTarget = target === "shelf"
        ? document.getElementById("shelf-title")
        : document.getElementById("main");
      if (focusTarget) {
        focusTarget.setAttribute("tabindex", "-1");
        focusTarget.focus({ preventScroll: true });
      }
    }

    if (target) {
      requestAnimationFrame(() => scrollToTarget(target));
    }
  }

  function handleSearchInput(input) {
    state.query = input.value;
    syncSearchFields();

    if (els.homeView.hidden) {
      history.replaceState(null, "", "#/");
      showHome();
      renderResults();
      requestAnimationFrame(() => {
        const shelf = document.getElementById("shelf");
        if (shelf) window.scrollTo({ top: shelf.offsetTop - 84, behavior: "auto" });
      });
    } else {
      renderResults();
    }
  }

  function clearSearch(input) {
    state.query = "";
    syncSearchFields();
    renderResults();
    if (input) input.focus({ preventScroll: true });
  }

  function toggleTag(tag, fromDetail) {
    if (tag === "__all") {
      state.tags.clear();
    } else if (fromDetail) {
      state.tags = new Set([tag]);
      state.query = "";
      syncSearchFields();
    } else if (state.tags.has(tag)) {
      state.tags.delete(tag);
    } else {
      state.tags.add(tag);
    }

    renderResults();

    if (fromDetail) {
      navigateHome("shelf");
    }
  }

  function clearAllFilters() {
    state.query = "";
    state.tags.clear();
    syncSearchFields();
    renderResults();
  }

  function setView(view) {
    if (view !== "shelf" && view !== "list") return;
    state.view = view;
    try {
      localStorage.setItem(STORAGE_VIEW, view);
    } catch (error) {
      /* Storage can be unavailable in private contexts. */
    }
    renderResults();
  }

  function showToast(message) {
    if (!els.toast) return;
    window.clearTimeout(toastTimer);
    els.toast.textContent = message;
    els.toast.classList.add("is-visible");
    toastTimer = window.setTimeout(() => {
      els.toast.classList.remove("is-visible");
    }, 2200);
  }

  async function copyText(text, message) {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
      } else {
        const helper = document.createElement("textarea");
        helper.value = text;
        helper.setAttribute("readonly", "");
        helper.style.position = "fixed";
        helper.style.top = "-1000px";
        helper.style.opacity = "0";
        document.body.appendChild(helper);
        helper.select();
        const copied = document.execCommand("copy");
        helper.remove();
        if (!copied) throw new Error("copy command failed");
      }
      showToast(message);
    } catch (error) {
      showToast("复制失败，请手动选择");
    }
  }

  /* -------------------------------------------------------
     Events
     ------------------------------------------------------- */

  function bindEvents() {
    $$("[data-search-input]").forEach((input) => {
      input.addEventListener("input", () => handleSearchInput(input));
    });

    [els.headerSearchForm, els.heroSearchForm].forEach((form) => {
      if (!form) return;
      form.addEventListener("submit", (event) => {
        event.preventDefault();
        if (els.homeView.hidden) {
          history.replaceState(null, "", "#/");
          showHome();
          renderResults();
        }
        if (els.sortSelect) els.sortSelect.value = state.sort;
        requestAnimationFrame(() => scrollToTarget("shelf"));
        if (document.activeElement && document.activeElement.blur) document.activeElement.blur();
      });
    });

    if (els.sortSelect) {
      els.sortSelect.value = state.sort;
      els.sortSelect.addEventListener("change", () => {
        state.sort = els.sortSelect.value;
        renderResults();
      });
    }

    if (els.toggleTopics) {
      els.toggleTopics.addEventListener("click", () => {
        state.topicsExpanded = !state.topicsExpanded;
        syncTopicExpandUI();
      });
    }

    if (els.clearFilters) {
      els.clearFilters.addEventListener("click", clearAllFilters);
    }

    if (els.menuButton) {
      els.menuButton.addEventListener("click", toggleMobileNav);
    }

    window.addEventListener("hashchange", route);

    window.addEventListener("scroll", () => {
      if (!els.header) return;
      els.header.classList.toggle("is-scrolled", window.scrollY > 8);
    }, { passive: true });

    window.addEventListener("resize", () => {
      if (window.innerWidth > 900) closeMobileNav();
      const columns = getColumns();
      if (columns !== lastColumns && state.view === "shelf" && !els.homeView.hidden) {
        renderResults();
      }
    });

    document.addEventListener("keydown", (event) => {
      const active = document.activeElement;
      const typing = active && (active.tagName === "INPUT" || active.tagName === "TEXTAREA" || active.tagName === "SELECT");

      if (event.key === "/" && !typing) {
        event.preventDefault();
        focusSearch();
        return;
      }

      if (event.key === "Escape") {
        closeMobileNav();
        if (active && active.matches("[data-search-input]") && state.query) {
          event.preventDefault();
          clearSearch(active);
        }
      }
    });

    document.addEventListener("click", (event) => {
      const scrollLink = event.target.closest("[data-scroll]");
      if (scrollLink) {
        event.preventDefault();
        closeMobileNav();
        navigateHome(scrollLink.dataset.scroll);
        return;
      }

      const searchFocus = event.target.closest("[data-search-focus]");
      if (searchFocus) {
        closeMobileNav();
        navigateHome("top");
        window.setTimeout(() => {
          if (els.heroSearch) {
            els.heroSearch.focus({ preventScroll: true });
            els.heroSearch.scrollIntoView({ block: "center", behavior: "smooth" });
          }
        }, 280);
        return;
      }

      const viewButton = event.target.closest("[data-view]");
      if (viewButton) {
        setView(viewButton.dataset.view);
        return;
      }

      const tagButton = event.target.closest("[data-tag]");
      if (tagButton) {
        event.preventDefault();
        toggleTag(tagButton.dataset.tag, !els.detailView.hidden);
        return;
      }

      const removeTag = event.target.closest("[data-remove-tag]");
      if (removeTag) {
        state.tags.delete(removeTag.dataset.removeTag);
        renderResults();
        return;
      }

      const clearTags = event.target.closest("[data-clear-tags]");
      if (clearTags) {
        state.tags.clear();
        renderResults();
        return;
      }

      const clearAll = event.target.closest("[data-clear-all]");
      if (clearAll) {
        clearAllFilters();
        return;
      }

      const clearSearchButton = event.target.closest("[data-clear-search]");
      if (clearSearchButton) {
        const field = clearSearchButton.closest(".search-field");
        const input = field ? field.querySelector("[data-search-input]") : null;
        clearSearch(input);
        return;
      }

      const scrollTo = event.target.closest("[data-scroll-to]");
      if (scrollTo) {
        event.preventDefault();
        scrollToTarget(scrollTo.dataset.scrollTo);
        return;
      }

      const copyLink = event.target.closest("[data-copy-link]");
      if (copyLink) {
        event.preventDefault();
        copyText(location.href, "本页链接已复制");
        return;
      }

      const copyIsbn = event.target.closest("[data-copy-isbn]");
      if (copyIsbn) {
        event.preventDefault();
        copyText(copyIsbn.dataset.copyIsbn, "ISBN 已复制");
        return;
      }

      const navLink = event.target.closest(".mobile-nav a");
      if (navLink) closeMobileNav();
    });
  }

  function updateCounts() {
    const tagCount = new Set(BOOKS.flatMap((book) => book.tags || [])).size;
    const languageCount = new Set(BOOKS.map((book) => book.language).filter(Boolean)).size;

    $$(".js-book-count").forEach((node) => { node.textContent = String(BOOKS.length); });
    $$(".js-tag-count").forEach((node) => { node.textContent = String(tagCount); });
    $$(".js-language-count").forEach((node) => { node.textContent = String(languageCount); });
    if (els.shelfCount) els.shelfCount.textContent = String(BOOKS.length);
  }

  function initViewPreference() {
    try {
      const saved = localStorage.getItem(STORAGE_VIEW);
      if (saved === "shelf" || saved === "list") state.view = saved;
    } catch (error) {
      /* Ignore storage errors. */
    }
  }

  function init() {
    if (!BOOKS.length) {
      if (els.shelfStage) {
        els.shelfStage.innerHTML = `<div class="empty-state"><h3>书房里还没有书</h3><p>在 assets/js/books.js 中加入第一本书吧。</p></div>`;
      }
      return;
    }

    buildSearchIndex();
    buildTagStats();
    initViewPreference();
    updateCounts();
    renderFeature();
    bindEvents();
    syncSearchFields();
    renderResults();
    els.detailView.setAttribute("tabindex", "-1");
    route();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
