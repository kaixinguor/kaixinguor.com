/* kaixinguor · 全站共用的小脚本
   1. 深浅色切换（默认深色，用户手动选过才记 localStorage）
   2. 日报阅读进度条
   3. 目录锚点兜底滚动
   4. 工具页标签筛选
   没有依赖，任何一页缺少对应元素都会安静跳过。 */
(function () {
  "use strict";

  var root = document.documentElement;
  var THEME_KEY = "kaixinguor.theme";

  /* ---------- 1. 深浅色 ---------- */
  function paintTheme(mode) {
    if (mode === "dark") root.setAttribute("data-theme", "dark");
    else root.removeAttribute("data-theme");

    var btn = document.querySelector("[data-theme-toggle]");
    if (btn) {
      var dark = mode === "dark";
      var en = /^en\b/i.test(root.lang || "");
      btn.textContent = dark ? "◑" : "◐";
      btn.setAttribute("aria-pressed", dark ? "true" : "false");
      btn.setAttribute("aria-label", en
        ? (dark ? "Switch to light mode" : "Switch to dark mode")
        : (dark ? "切换到日间模式" : "切换到夜间模式"));
      btn.setAttribute("title", en
        ? (dark ? "Light mode" : "Dark mode")
        : (dark ? "日间模式" : "夜间模式"));
    }

    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", mode === "dark" ? "#14110f" : "#f6f1e7");
  }

  function setTheme(mode, persist) {
    paintTheme(mode);
    if (persist) {
      try { localStorage.setItem(THEME_KEY, mode); } catch (e) {}
    }
  }

  // 首屏由 <head> 里的内联脚本先定好，避免闪白/闪黑。
  paintTheme(root.getAttribute("data-theme") === "dark" ? "dark" : "light");

  document.addEventListener("click", function (e) {
    var btn = e.target.closest ? e.target.closest("[data-theme-toggle]") : null;
    if (!btn) return;
    var next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    setTheme(next, true);
  });

  window.addEventListener("storage", function (e) {
    if (e.key === THEME_KEY) paintTheme(e.newValue === "dark" ? "dark" : "light");
  });

  // lang.js 切换语言后，把主题按钮的 aria-label / title 也跟着换掉
  document.addEventListener("kaixinguor:lang", function () {
    paintTheme(root.getAttribute("data-theme") === "dark" ? "dark" : "light");
  });

  /* ---------- 2. 阅读进度条 ---------- */
  var bar = document.getElementById("progress");
  if (bar) {
    var ticking = false;
    var update = function () {
      var max = root.scrollHeight - root.clientHeight;
      var p = max > 0 ? (root.scrollTop || document.body.scrollTop) / max : 0;
      bar.style.width = (p * 100).toFixed(2) + "%";
      ticking = false;
    };
    window.addEventListener("scroll", function () {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    }, { passive: true });
    update();
  }

  /* ---------- 3. 目录锚点兜底 ---------- */
  document.querySelectorAll('.toc a[href^="#"]').forEach(function (a) {
    a.addEventListener("click", function (e) {
      var id = a.getAttribute("href").slice(1);
      var target = id && document.getElementById(id);
      if (!target) return;
      e.preventDefault();
      target.scrollIntoView({ behavior: "smooth", block: "start" });
      if (history.replaceState) history.replaceState(null, "", "#" + id);
    });
  });

  /* ---------- 3b. 首页左侧往期抽屉 ---------- */
  var drawer = document.querySelector("[data-archive-drawer]");
  if (drawer) {
    var drawerSummary = drawer.querySelector("summary");
    var syncDrawer = function () {
      var open = drawer.open;
      document.documentElement.classList.toggle("archive-open", open);
      if (drawerSummary) {
        var en = /^en\b/i.test(document.documentElement.lang || "");
        drawerSummary.setAttribute("aria-expanded", open ? "true" : "false");
        drawerSummary.setAttribute("aria-label", en
          ? (open ? "Close archive" : "Open archive")
          : (open ? "关闭往期" : "打开往期"));
      }
    };
    var openDrawer = function () {
      drawer.open = true;
      syncDrawer();
      if (drawerSummary) drawerSummary.focus();
    };
    var closeDrawer = function () {
      drawer.open = false;
      syncDrawer();
      if (drawerSummary) drawerSummary.focus();
    };

    drawer.addEventListener("toggle", syncDrawer);
    document.addEventListener("kaixinguor:lang", syncDrawer);
    syncDrawer();

    if (location.hash === "#archive") openDrawer();
    window.addEventListener("hashchange", function () {
      if (location.hash === "#archive") openDrawer();
    });
    document.querySelectorAll('a[href="#archive"]').forEach(function (a) {
      a.addEventListener("click", function (e) {
        e.preventDefault();
        e.stopPropagation();
        openDrawer();
        if (history.replaceState) history.replaceState(null, "", "#archive");
      });
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && drawer.open) closeDrawer();
    });
    document.addEventListener("click", function (e) {
      if (drawer.open && !drawer.contains(e.target)) closeDrawer();
    });
  }

  /* ---------- 4. 工具页标签筛选 ---------- */
  var tablist = document.querySelector("[data-tool-tabs]");
  if (tablist) {
    var tabs = Array.prototype.slice.call(tablist.querySelectorAll("[data-filter]"));
    var cards = Array.prototype.slice.call(document.querySelectorAll("[data-tool-card]"));
    var empty = document.querySelector("[data-tool-empty]");

    var select = function (value, updateHash, focus) {
      var visible = 0;
      tabs.forEach(function (tab) {
        var on = tab.getAttribute("data-filter") === value;
        tab.setAttribute("aria-selected", on ? "true" : "false");
        tab.setAttribute("tabindex", on ? "0" : "-1");
        if (on && focus) tab.focus();
      });
      cards.forEach(function (card) {
        var show = value === "all" || card.getAttribute("data-cat") === value;
        card.hidden = !show;
        if (show) visible++;
      });
      if (empty) empty.hidden = visible !== 0;
      if (updateHash) {
        var next = value === "all" ? location.pathname + location.search : "#" + value;
        if (history.replaceState) history.replaceState(null, "", next);
      }
    };

    // 计数从卡片算，不依赖手写数字。加一张卡只要写 data-cat。
    tabs.forEach(function (tab) {
      var filter = tab.getAttribute("data-filter");
      var n = filter === "all" ? cards.length : cards.filter(function (card) {
        return card.getAttribute("data-cat") === filter;
      }).length;
      var badge = tab.querySelector(".n");
      if (badge) badge.textContent = String(n).padStart(2, "0");
    });

    tabs.forEach(function (tab, i) {
      tab.addEventListener("click", function () {
        select(tab.getAttribute("data-filter"), true, false);
      });
      tab.addEventListener("keydown", function (e) {
        var key = e.key;
        var next = null;
        if (key === "ArrowRight" || key === "ArrowDown") next = (i + 1) % tabs.length;
        if (key === "ArrowLeft" || key === "ArrowUp") next = (i - 1 + tabs.length) % tabs.length;
        if (key === "Home") next = 0;
        if (key === "End") next = tabs.length - 1;
        if (next === null) return;
        e.preventDefault();
        select(tabs[next].getAttribute("data-filter"), true, true);
      });
    });

    var initial = location.hash ? location.hash.slice(1) : "all";
    if (!tabs.some(function (t) { return t.getAttribute("data-filter") === initial; })) initial = "all";
    select(initial, false, false);
  }

  /* ---------- 5. 日报版块切换 ----------
     四份日报收在首页：AI 日报是主刊，经济 / 教育 / 心理学在页内切换。
     每个版块都有自己的往期列表，抽屉里只显示当前版块。 */
  var dailySwitch = document.querySelector("[data-daily-switch]");
  if (dailySwitch) {
    var dailyTabs = Array.prototype.slice.call(dailySwitch.querySelectorAll("[data-daily-tab]"));
    var dailyPanels = Array.prototype.slice.call(document.querySelectorAll("[data-daily-panel]"));
    var archiveSections = Array.prototype.slice.call(document.querySelectorAll("[data-archive-section]"));
    var archiveSecLabel = document.querySelector("[data-archive-sec]");
    var archiveDrawerEl = document.querySelector("[data-archive-drawer]");
    var DAILY_SECTIONS = {
      ai: { zh: "AI 日报", en: "AI Daily" },
      economy: { zh: "经济日报", en: "Economic Daily" },
      education: { zh: "教育日报", en: "Education Daily" },
      psychology: { zh: "心理学日报", en: "Psychology Daily" }
    };
    var currentDaily = "ai";

    var dailyIsEn = function () {
      return /^en\b/i.test(document.documentElement.lang || "");
    };

    var dailyScrollBehavior = function () {
      return window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "auto"
        : "smooth";
    };

    var sectionFromHash = function (hash) {
      var direct = /^#daily-(ai|economy|education|psychology)$/.exec(hash || "");
      if (direct) return direct[1];
      var suffix = /-(ai|econ|edu|psy)$/.exec(hash || "");
      if (!suffix) return null;
      return { ai: "ai", econ: "economy", edu: "education", psy: "psychology" }[suffix[1]] || null;
    };

    var syncArchiveLabel = function () {
      if (!archiveSecLabel) return;
      var name = DAILY_SECTIONS[currentDaily] || DAILY_SECTIONS.ai;
      archiveSecLabel.textContent = dailyIsEn() ? name.en : name.zh;
    };

    var setDailySection = function (section, options) {
      options = options || {};
      if (!DAILY_SECTIONS[section]) section = "ai";
      currentDaily = section;

      dailyTabs.forEach(function (tab) {
        var on = tab.getAttribute("data-daily-tab") === section;
        tab.classList.toggle("is-active", on);
        if (on) tab.setAttribute("aria-current", "page");
        else tab.removeAttribute("aria-current");
      });

      dailyPanels.forEach(function (panel) {
        var on = panel.getAttribute("data-daily-panel") === section;
        panel.hidden = !on;
        panel.classList.toggle("is-active", on);
      });

      archiveSections.forEach(function (block) {
        block.hidden = block.getAttribute("data-archive-section") !== section;
      });

      syncArchiveLabel();

      if (options.closeDrawer && archiveDrawerEl && archiveDrawerEl.open) {
        archiveDrawerEl.open = false;
      }
    };

    dailyTabs.forEach(function (tab) {
      tab.addEventListener("click", function (e) {
        e.preventDefault();
        var section = tab.getAttribute("data-daily-tab");
        setDailySection(section, { closeDrawer: true });
        if (history.replaceState) history.replaceState(null, "", "#daily-" + section);
        var top = dailySwitch.getBoundingClientRect().top + (window.scrollY || window.pageYOffset || 0) - 8;
        window.scrollTo({ top: top, behavior: dailyScrollBehavior() });
      });
    });

    window.addEventListener("hashchange", function () {
      var section = sectionFromHash(location.hash);
      if (!section) return;
      setDailySection(section, { closeDrawer: true });
      var target = location.hash.indexOf("#daily-") !== 0
        ? document.getElementById(location.hash.slice(1))
        : null;
      if (target) target.scrollIntoView({ behavior: dailyScrollBehavior(), block: "start" });
    });

    document.addEventListener("kaixinguor:lang", syncArchiveLabel);

    var initialSection = sectionFromHash(location.hash) || "ai";
    setDailySection(initialSection);
    if (location.hash && location.hash.indexOf("#daily-") !== 0) {
      var initialTarget = document.getElementById(location.hash.slice(1));
      if (initialTarget && !initialTarget.hidden) {
        window.setTimeout(function () {
          initialTarget.scrollIntoView({ behavior: "auto", block: "start" });
        }, 0);
      }
    }
  }
})();
