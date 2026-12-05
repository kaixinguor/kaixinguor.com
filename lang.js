// 极简双语：中文写在 HTML 里，英文放这张表。
// <span data-i18n="key">中文</span> → 切换时替换成英文。
// 表里缺的键会保持中文（说明那段还没翻）。
// 首次访问默认中文（localStorage 里没有选择时）；用户切过就记住选择。
// 日报正文不走这张表：首页的整份日报按 data-lang 分成中英两块，切换时整块显示/隐藏。

const I18N = {
  en: {
    "nav.ai": "AI Daily",
    "nav.econ": "Economic Daily",
    "nav.edu": "Education Daily",
    "nav.psy": "Psychology Daily",
    "nav.daily": "Daily",
    "nav.library": "Library",
    "nav.tools": "Tools",
    "nav.wish": "Wish",
    "nav.theme": "Theme",
    "daily.switch": "Sections",
    "daily.main": "Lead",
    "daily.note": "Updated daily · Chinese & English",
    "daily.alone": "Standalone edition page",
    "footer.privacy": "Privacy",
    "footer.tagline": "A spring wells up and never stops, day or night; it fills the hollows, then moves on, until it reaches the four seas.<span class=\"foot-src\">— Mencius, Li Lou II</span>",
    "footer.daily": "Daily · updated whenever there is news",
    "footer.econ": "Economic Daily · updated whenever there is news",
    "footer.edu": "Education Daily · updated whenever there is news",
    "footer.psy": "Psychology Daily · updated whenever there is news",
    "footer.built": "Static site · built with DeepSeek Harness",

    "home.lead": "Today's lead",
    "home.readall": "Read the full issue",
    "home.latest": "Latest issues",
    "home.tools": "Tools already built",
    "home.tools.all": "All tools",
    "home.tools.deck": "Two small macOS tools. Both work locally first.",
    "home.zhonly": "The daily brief is in Chinese for now.",

    "tools.title": "Tools",
    "tools.deck": "A small, growing shelf. Tabs are for the categories that already have something in them.",
    "tools.tab.all": "All",
    "tools.tab.listen": "Listening",
    "tools.tab.read": "Reading",
    "tools.tab.wish": "Wish",
    "tools.empty": "Nothing in this tab yet.",
    "tools.count": "items",
    "tools.hark.name": "Hark",
    "tools.hark": "Live captions for online lectures. A timestamped transcript when class ends.",
    "tools.hark.cat": "Listening",
    "tools.snipread.name": "SnipRead",
    "tools.snipread": "Box text on a scanned PDF. Highlight, annotate, note, shelve.",
    "tools.snipread.cat": "Reading",
    "tools.wish": "Nothing yet. You decide",
    "tools.wish.sub": "Tell me what to build next",
    "tools.wish.cta": "Not here yet? Say the word",
    "tools.wish.note": "No account, and nothing is sent until you send it.",
    "tools.view": "Open",

    "meta.internal": "Testing",
    "meta.testflight": "TestFlight",
    "meta.macos": "macOS",
    "meta.free": "Free",
    "meta.beta": "Beta",

    "archive.title": "Archive",
    "archive.label": "Issues",
    "archive.deck": "Every issue of the AI Daily, newest first. Each one covers a strict 24-hour window.",
    "archive.empty": "No issues yet.",
    "archive.read": "Read",

    "wish.title": "What should it do?",
    "wish.deck": "A tool starts with one concrete annoyance. Tell me yours.",
    "wish.q1": "What should it do for you?",
    "wish.q1.ph": "e.g. pull the key points out of a lecture and turn them into a list.",
    "wish.q2": "How do you cope today?",
    "wish.q2.ph": "e.g. type notes by hand while listening — four pages a class, still miss things.",
    "wish.q2.note": "A need with no workaround is rarely a real need.",
    "wish.q3": "How often?",
    "wish.q4": "Which device?",
    "wish.contact.lead": "Rather talk? Add me on WeChat",
    "wish.contact.qr": "Scan on WeChat",
    "wish.contact.note": "Wishes are async — I read every one, but I don't always reply. If it's urgent or you'd rather just talk, scan the code.",
    "wish.send": "Send",
    "wish.note": "Hit Send and it goes straight to me — or copy it into your own mail app.",
    "wish.dlg.title": "One last look, then send",
    "wish.dlg.hint": "Both fields are editable. Sending mails it to me once; nothing is stored in a database.",
    "wish.dlg.subject": "Subject",
    "wish.dlg.body": "Message",
    "wish.dlg.cancel": "Cancel",
    "wish.dlg.copy": "Copy",
    "wish.dlg.send": "Send now",
    "wish.f1": "Daily",
    "wish.f2": "Weekly",
    "wish.f3": "Monthly",
    "wish.f4": "A few times a year",
    "wish.d2": "Mac + iPhone",
    "wish.d3": "iPad",
    "wish.d4": "Mostly Windows",

    "site.privacy.title": "Privacy",
    "site.privacy.sub": "This is the privacy note for <strong>this website</strong>, not for an app.",
    "site.privacy.apps": "For each app's privacy policy, see that app's page:",
    "site.privacy.p1": "This site is a set of static pages. It has no account, no analytics, no ads, and no tracking scripts.",
    "site.privacy.p2": "No cookies. The only things stored in your browser are your language and theme choices (localStorage). Clear your browser data and they're gone.",
    "site.privacy.p3": "The wish form sends nothing until you press Send. Then the text goes out as one email to me — no database, no analytics. Copy and the mail app are there if you would rather send it yourself.",
    "site.privacy.p4": "The site is served by Cloudflare, which keeps standard access logs for security and abuse prevention.",
    "site.privacy.p6": "The wish form does not collect your email or WeChat. If you want to talk, use the address shown at the bottom of the page — that step is yours to start.",
    "site.privacy.p5": "For privacy of each app, see the page of that app.",

    "e404.title": "Page not found.",
    "e404.lead": "The link may have changed, or I typed it wrong.",
    "e404.home": "Back home",
    "zhonly": "This page is in Chinese for now."
  }
};

(function () {
  const KEY = "kaixinguor.lang";
  const titleZh = document.title;
  const titleEn = document.documentElement.getAttribute("data-title-en") || "";

  // 存了偏好就用偏好；存储被禁用（无痕模式、站点数据被拦）时按默认中文走，不让整页脚本挂掉。
  function readLang() {
    try { return localStorage.getItem(KEY); } catch (e) { return null; }
  }
  function writeLang(lang) {
    try { localStorage.setItem(KEY, lang); } catch (e) {}
  }

  function apply(lang) {
    const en = lang === "en";
    document.documentElement.lang = en ? "en" : "zh-CN";
    if (titleEn) document.title = en ? titleEn : titleZh;

    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      if (!el.dataset.zh) el.dataset.zh = el.innerHTML;
      const key = el.dataset.i18n;
      el.innerHTML = (en && I18N.en[key]) ? I18N.en[key] : el.dataset.zh;
    });

    document.querySelectorAll("[data-i18n-ph]").forEach(function (el) {
      if (!el.dataset.zhPh) el.dataset.zhPh = el.placeholder || "";
      const key = el.dataset.i18nPh;
      el.placeholder = (en && I18N.en[key]) ? I18N.en[key] : el.dataset.zhPh;
    });

    document.querySelectorAll("[data-zh-only]").forEach(function (el) {
      el.hidden = !en;
    });

    // 首页中文/英文整份日报、侧栏和 RSS 链接：语言切换时彻底隐藏另一版
    document.querySelectorAll("[data-lang]").forEach(function (el) {
      el.hidden = (el.getAttribute("data-lang") === "en") !== en;
    });

    const btn = document.getElementById("lang-toggle");
    if (btn) btn.textContent = en ? "中文" : "EN";

    document.documentElement.removeAttribute("data-pending");

    // 通知 site.js：主题按钮的英文/中文 aria-label 也要跟着切
    try {
      document.dispatchEvent(new CustomEvent("kaixinguor:lang", { detail: { lang: document.documentElement.lang } }));
    } catch (e) {}
  }

  window.toggleLang = function () {
    // 以当前渲染出来的语言为准，而不是 localStorage：首次访问没有存值，
    // 但页面可能已经是默认的中文，按存值判断会点了没反应。
    const current = document.documentElement.lang === "en" ? "en" : "zh";
    const next = current === "en" ? "zh" : "en";
    writeLang(next);
    apply(next);
  };

  // 首次访问默认中文；用户点过切换后以 localStorage 里的选择为准。
  const saved = readLang() || "zh";
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", function () { apply(saved); });
  } else {
    apply(saved);
  }
})();
