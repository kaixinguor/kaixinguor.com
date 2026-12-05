#!/usr/bin/env node
/* 由 daily-ai/*.html 生成：
   - index.html 的中文 / 英文「今日日报」区与「往期侧栏」
   - feed.xml（中文 RSS）/ feed-en.xml（英文 RSS）
   - sitemap.xml（含中英文往期）
   不依赖任何第三方包。

   用法：
     node scripts/build.mjs            # 生成
     node scripts/build.mjs --check    # 只检查生成结果是否已是最新（CI 用）
*/

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { buildEconomy } from "./build-economy.mjs";
import { buildEducation } from "./build-education.mjs";
import { buildPsychology } from "./build-psychology.mjs";
import {
  readIssues,
  renderHomeIssue,
  renderArchiveSidebar,
  renderFeed,
  renderSitemap,
  applyMarkers,
  writeIfChanged,
  SECTIONS
} from "./lib/issue.mjs";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const DAILY_DIR = path.join(ROOT, "daily-ai", "web");
const INDEX = path.join(ROOT, "index.html");
const FEED = path.join(ROOT, "feed.xml");
const FEED_EN = path.join(ROOT, "feed-en.xml");
const SITEMAP = path.join(ROOT, "sitemap.xml");
const FEED_ECON = path.join(ROOT, "feed-economy.xml");
const FEED_ECON_EN = path.join(ROOT, "feed-economy-en.xml");
const FEED_EDU = path.join(ROOT, "feed-education.xml");
const FEED_EDU_EN = path.join(ROOT, "feed-education-en.xml");
const FEED_PSY = path.join(ROOT, "feed-psychology.xml");
const FEED_PSY_EN = path.join(ROOT, "feed-psychology-en.xml");
const CHECK = process.argv.includes("--check");
const QUIET = process.argv.includes("--quiet");

function rel(file) {
  return path.relative(ROOT, file) || ".";
}

function fail(message) {
  console.error(`\n✗ ${message}`);
  process.exit(1);
}

function validate(issue) {
  const warnings = [];
  if (!issue.deckText) warnings.push(`${rel(issue.file)}: 导语为空`);
  if (!issue.tldr.length) warnings.push(`${rel(issue.file)}: 速览为空`);
  if (!issue.chapters.length) warnings.push(`${rel(issue.file)}: 没有栏目`);
  if (!issue.count) warnings.push(`${rel(issue.file)}: 没有条目`);
  for (const card of issue.cards) {
    if (!/^https?:\/\//i.test(card.sourceUrl)) {
      warnings.push(`${rel(issue.file)}: 「${card.titleText.slice(0, 30)}」缺少原文链接`);
    }
  }
  const urls = issue.links;
  if (urls.length < issue.count) {
    warnings.push(`${rel(issue.file)}: 原文链接数（${urls.length}）少于条目数（${issue.count}）`);
  }
  return warnings;
}

if (!fs.existsSync(DAILY_DIR)) fail("找不到 daily-ai/web/ 目录");

const issues = readIssues(DAILY_DIR);
if (!issues.length) fail("daily-ai/web/ 里还没有任何 YYYY-MM-DD.html");

const warnings = issues.flatMap(validate);
for (const issue of issues) {
  if (issue.en) warnings.push(...validate(issue.en));
  else if (issue !== issues[0]) warnings.push(`daily-ai/web/${issue.dateISO}.html: 没有对应的英文版 -en.html`);
}

const latest = issues[0];
if (!latest.en) {
  fail(`最新一期 ${latest.dateISO} 缺少英文版 daily-ai/web/${latest.dateISO}-en.html；先运行 publish-daily 并带 --en。`);
}

/* 经济日报：先构建 economy.html，同时拿到它的期次（后面生成 RSS 和 sitemap 要用） */
let econ = { skipped: true };
try {
  econ = buildEconomy({ check: CHECK, quiet: true });
} catch (err) {
  fail(err.message);
}
const econIssues = econ.issues || [];

/* 教育日报：同理，先构建 education.html，再拿它的期次生成 RSS 与 sitemap */
let edu = { skipped: true };
try {
  edu = buildEducation({ check: CHECK, quiet: true });
} catch (err) {
  fail(err.message);
}
const eduIssues = edu.issues || [];

/* 心理学日报：同样先构建 psychology.html，再拿期次生成 RSS 与 sitemap */
let psy = { skipped: true };
try {
  psy = buildPsychology({ check: CHECK, quiet: true });
} catch (err) {
  fail(err.message);
}
const psyIssues = psy.issues || [];

/* 日报首页：四份日报收在同一页，AI 日报是主刊，其余三份用页内切换。
   每份日报仍保留自己的独立版块页（economy.html / education.html / psychology.html）
   作为直达链接与旧链接的落点；这里只负责首页的四个面板与四个往期列表。 */
const sectionDefs = [
  {
    key: "ai",
    dir: "daily-ai",
    issues,
    meta: SECTIONS.ai,
    idSuffix: "-ai"
  },
  {
    key: "economy",
    dir: "daily-economy",
    issues: econIssues,
    meta: SECTIONS.economy,
    idSuffix: "-econ"
  },
  {
    key: "education",
    dir: "daily-education",
    issues: eduIssues,
    meta: SECTIONS.education,
    idSuffix: "-edu"
  },
  {
    key: "psychology",
    dir: "daily-psychology",
    issues: psyIssues,
    meta: SECTIONS.psychology,
    idSuffix: "-psy"
  }
];

function renderDailyPanel(section) {
  const primary = section.key === "ai";
  const latestIssue = section.issues[0];
  if (!latestIssue) {
    return `    <section class="daily-panel" id="daily-${section.key}" data-daily-panel="${section.key}"${primary ? "" : " hidden"}>
      <div class="wrap"><p class="daily-empty">这一版还没有内容。</p></div>
    </section>`;
  }

  const zh = renderHomeIssue(latestIssue, "zh", {
    kicker: section.meta.kickerZh,
    kickerEn: section.meta.subtitle,
    idSuffix: section.idSuffix
  });
  const en = latestIssue.en
    ? renderHomeIssue(latestIssue.en, "en", {
        kicker: section.meta.kickerEn,
        kickerEn: section.meta.subtitle,
        idSuffix: section.idSuffix
      })
    : `    <div class="wrap"><p class="daily-empty">English edition is not available yet.</p></div>`;

  return `    <section class="daily-panel${primary ? " is-active" : ""}" id="daily-${section.key}" data-daily-panel="${section.key}" aria-labelledby="daily-tab-${section.key}"${primary ? "" : " hidden"}>
      <div class="today-lang" data-lang="zh">
${zh}
      </div>
      <div class="today-lang" data-lang="en" hidden>
${en}
      </div>
    </section>`;
}

function renderArchiveSection(section) {
  const primary = section.key === "ai";
  const prefix = `${section.dir}/web/`;
  const zh = renderArchiveSidebar(section.issues, "zh", { prefix });
  const en = renderArchiveSidebar(section.issues, "en", { prefix });

  return `      <div class="archive-section" data-archive-section="${section.key}"${primary ? "" : " hidden"}>
        <div class="archive-lang" data-lang="zh">
${zh}
        </div>
        <div class="archive-lang" data-lang="en" hidden>
${en}
        </div>
      </div>`;
}

const dailyPanels = sectionDefs.map(renderDailyPanel).join("\n\n");
const archiveSections = sectionDefs.map(renderArchiveSection).join("\n\n");
const feed = renderFeed(issues, "zh", { section: "ai" });
const feedEn = renderFeed(issues, "en", { section: "ai" });
const feedEcon = econIssues.length ? renderFeed(econIssues, "zh", { section: "economy" }) : null;
const feedEconEn = econIssues.length ? renderFeed(econIssues, "en", { section: "economy" }) : null;
const feedEdu = eduIssues.length ? renderFeed(eduIssues, "zh", { section: "education" }) : null;
const feedEduEn = eduIssues.length ? renderFeed(eduIssues, "en", { section: "education" }) : null;
const feedPsy = psyIssues.length ? renderFeed(psyIssues, "zh", { section: "psychology" }) : null;
const feedPsyEn = psyIssues.length ? renderFeed(psyIssues, "en", { section: "psychology" }) : null;
const sitemap = renderSitemap(issues, { economy: econIssues, education: eduIssues, psychology: psyIssues });

const indexHtml = applyMarkers(fs.readFileSync(INDEX, "utf8"), {
  DAILY_PANELS: dailyPanels,
  ARCHIVE_SECTIONS: archiveSections
});

const outputs = [
  [INDEX, indexHtml],
  [FEED, feed],
  [FEED_EN, feedEn],
  [SITEMAP, sitemap]
];
if (feedEcon) outputs.push([FEED_ECON, feedEcon], [FEED_ECON_EN, feedEconEn]);
if (feedEdu) outputs.push([FEED_EDU, feedEdu], [FEED_EDU_EN, feedEduEn]);
if (feedPsy) outputs.push([FEED_PSY, feedPsy], [FEED_PSY_EN, feedPsyEn]);

if (CHECK) {
  let stale = 0;
  for (const [file, content] of outputs) {
    const current = fs.existsSync(file) ? fs.readFileSync(file, "utf8") : null;
    if (current !== content) {
      stale++;
      console.error(`✗ ${rel(file)} 不是最新，需要运行 npm run build`);
    }
  }
  if (warnings.length) {
    for (const w of warnings) console.error(`! ${w}`);
  }
  if (stale || econ.stale || edu.stale || psy.stale) {
    console.error(`\n✗ ${stale + (econ.stale ? 1 : 0) + (edu.stale ? 1 : 0) + (psy.stale ? 1 : 0)} 个文件需要重新生成。`);
    process.exit(1);
  }
  console.log(`✓ 生成结果已是最新（${issues.length} 期，最新 ${latest.dateISO}）`);
  if (!econ.skipped) console.log(`✓ 经济日报 economy.html 已是最新（${econ.issues.length} 期）`);
  if (!edu.skipped) console.log(`✓ 教育日报 education.html 已是最新（${edu.issues.length} 期）`);
  if (!psy.skipped) console.log(`✓ 心理学日报 psychology.html 已是最新（${psy.issues.length} 期）`);
  process.exit(0);
}

const changed = [];
for (const [file, content] of outputs) {
  const result = writeIfChanged(file, content);
  if (result.changed) changed.push(rel(file));
}

for (const w of warnings) console.error(`! ${w}`);

if (!QUIET) {
  console.log(`\nAI 日报 · 已收录 ${issues.length} 期`);
  console.log(`  最新：${latest.dateISO} ${latest.weekday} · ${latest.count} 条 · ${latest.issueLabel || "—"}`);
  console.log(`  头条：${latest.headline}`);
  console.log(changed.length ? `\n✓ 已更新：${changed.join("、")}` : "\n✓ 所有生成文件已是最新");
  console.log("  首页 index.html / feed.xml / feed-en.xml / sitemap.xml\n");
}
