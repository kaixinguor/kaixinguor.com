# kaixinguor.com

一个人做的小工具 + 一页四版块日报 + 一间只上书目的书屋。纯静态站点，报刊编辑风。

- **日报**：首页一页收四份——**AI 日报**为主刊，**经济日报 / 教育日报 / 心理学日报**作为附属版块，在页内切换；四个版块仍各有独立页（`/economy.html`、`/education.html`、`/psychology.html`）作为直达链接与旧链接落点
- **书屋**：`/library/` = 「拾页」私人书屋，书架视图、列表视图、主题筛选、书目全文检索、每本一页中文导读
- **电子书边界**：书屋只部署代码、封面与书目；`books/` 里的 PDF / EPUB 不上传，页面里没有电子书文件下载链接
- 顶部导航收成四项：**日报 / 书屋 / 工具 / 许愿**
- 首页的四个日报面板共用左侧往期抽屉，抽屉跟着当前版块切换；AI 日报是默认打开的主刊
- `/tools.html` = 标签式工具列表
- `/daily-ai/web/YYYY-MM-DD.html`、`/daily-ai/web/YYYY-MM-DD-en.html` = AI 日报中英文
- `/daily-economy/web/YYYY-MM-DD.html`、`/daily-economy/web/YYYY-MM-DD-en.html` = 经济日报中英文
- `/daily-education/web/YYYY-MM-DD.html`、`/daily-education/web/YYYY-MM-DD-en.html` = 教育日报中英文
- `/daily-psychology/web/YYYY-MM-DD.html`、`/daily-psychology/web/YYYY-MM-DD-en.html` = 心理学日报中英文
- `/feed.xml` / `/feed-en.xml` = AI 日报 RSS；`/feed-economy.xml` / `/feed-economy-en.xml` = 经济日报 RSS；`/feed-education.xml` / `/feed-education-en.xml` = 教育日报 RSS；`/feed-psychology.xml` / `/feed-psychology-en.xml` = 心理学日报 RSS

视觉语言来自 `ai-daily/2026-10-26.html`，抽成了 `style.css`；日报、首页、工具、许愿共用同一套 tokens 和组件。站点**默认深色**（`#14110f` 纸色 + `#f2ece3` 墨色 + `#e8805f` 朱红），右上角 ◐ 可切到日间；日间与书屋同一套纸墨（`#f6f1e7` 纸 + `#202923` 墨 + `#2f5f50` 墨绿 + `#b64a31` 印章红）。

日报每期都有中文和英文两个页面；首页把四份最新一期收在同一页，默认显示 AI 日报主刊，点版块标签在页内切换，并根据站点语言只显示中文或英文其中一版。往期抽屉跟着当前版块切换。每个版块用 `#daily-ai`、`#daily-economy`、`#daily-education`、`#daily-psychology` 深链；栏目锚点和往期链接仍然可用。

站点**首次访问默认中文**：`localStorage` 里没有 `kaixinguor.lang` 时按中文渲染，右上角的「中文 / EN」按钮切换后会把选择存下来。改默认语言要同时改两处——页面 `<head>` 里的预渲染脚本和 `lang.js` 里的 `const saved`。

站点**首次访问默认深色**：没有存过 `kaixinguor.theme` 时一律按 `data-theme="dark"` 渲染；只有手动点过切换才会写入 `light`。改默认主题要同时改三处——页面 `<head>` 的内联脚本（现为 `t = "dark"`）、`site.js`、以及 `templates/issue.html`。公众号配图（`scripts/social/template.mjs`）也固定使用同一套深色 tokens。

---

## 本地预览

```bash
cd site
npm run preview        # http://127.0.0.1:8899/
```

不需要安装依赖，Node 20+ 即可。

> 改 `style.css` / `site.js` / `lang.js` 后，记得把页面里对应的 `?v=` 一起加一（例如 `style.css?v=7` → `?v=8`）；Cloudflare 对这些静态资源有 1 小时缓存，不换版本号浏览器可能继续用旧 CSS。

---

## 发布一期日报

四份日报用同一个流程，只是写到不同目录、更新对应版块页、首页日报模块与 RSS。

> 同一天四份一起更新时，按 [`docs/每日四报统一规则.md`](docs/每日四报统一规则.md) 执行：四份共用同一个窗口终点，按 **AI → 经济 → 教育 → 心理学** 发布，只有 AI 日报出 5 张公众号图；封面是「摘要 + 今日三条」，不再放大重复的头条标题。

```bash
cd site

# AI 日报 → daily-ai/ + index.html + feed.xml / feed-en.xml
node scripts/publish-daily.mjs daily-ai/web/2026-10-26.html \
  --en daily-ai/web/2026-10-26-en.html \
  --push

# 经济日报 → daily-economy/ + economy.html + feed-economy*.xml
node scripts/publish-economy.mjs daily-economy/web/2026-10-30.html \
  --en daily-economy/web/2026-10-30-en.html \
  --push

# 教育日报 → daily-education/ + education.html + feed-education*.xml
node scripts/publish-education.mjs daily-education/web/2026-11-03.html \
  --en daily-education/web/2026-11-03-en.html \
  --push

# 心理学日报 → daily-psychology/ + psychology.html + feed-psychology*.xml
node scripts/publish-psychology.mjs daily-psychology/web/2026-11-09.html \
  --en daily-psychology/web/2026-11-09-en.html \
  --push
```

它会：

1. 解析中文版和英文版 HTML（自包含母版或已套壳页面都行）
2. 套上 `templates/issue.html`，写到对应版块的 `YYYY-MM-DD.html` 与 `-en.html`
3. 重新生成对应版块首页与 `index.html` 里的四个日报面板、四套往期、两套 RSS、`sitemap.xml`
4. 逐条检查原文链接（打不开就停，默认开启）
5. 可选：`git commit` + `git push`（只提交本版块相关的文件）

同一天重跑会覆盖，不会追加。`--social` 只属于 AI 日报。

源稿与成品同路径：`daily-ai/`、`daily-economy/`、`daily-education/`、`daily-psychology/` 里的 `YYYY-MM-DD.html` 既是源稿也是上线页。

---

## 生成公众号图片消息图（本地）

```bash
cd site
npm run social -- daily-ai/web/2026-10-29.html
# 或 node scripts/make-social.mjs daily-ai/web/2026-10-29.html
```

默认写到 `daily-ai/social/YYYY-MM-DD/`，已在 `.gitignore`，不会进 git、不会上线。经济日报自 2026-11-02 起不再生成配图，旧图保留在 `daily-economy/social/`：

- `wechat/`：**5 张** 1080×1440（3:4）：封面 → 3 条重点 → 速览，**没有尾页**
- `公众号-图片消息.md`：标题 / 描述 / 逐图说明 / 发布步骤，直接复制去发
- `README.txt`、`manifest.json`（`--zip` 时另出 `AI-Daily-YYYY-MM-DD-wechat.zip`）

标题固定为 `AI 日报 · M月D日`。**只做公众号，不再生成小红书图**——完整规则见 [`docs/社交配图规则.md`](docs/社交配图规则.md)。同一天重跑会覆盖。

需要 Python 3 + Playwright 的 Chromium：

```bash
python3 -m pip install playwright
python3 -m playwright install chromium
```

---

## 目录

```
site/
├── index.html              日报模块：AI 主刊 + 经济/教育/心理学面板（页内切换 + 四套往期抽屉）
├── economy.html            经济日报独立页（完整一期 + 左侧往期抽屉）
├── education.html          教育日报独立页（完整一期 + 左侧往期抽屉）
├── psychology.html         心理学日报独立页（完整一期 + 左侧往期抽屉）
├── archive.html            旧 /archive.html 跳转到 /#archive
├── tools.html              工具（标签筛选）
├── wish.html               许愿
├── privacy.html / 404.html / download.html / changelog.html
├── library/                我的书屋（拾页）：只含代码、封面、书目，不含 PDF/EPUB
├── daily-ai/web/YYYY-MM-DD.html        AI 日报（中/英）
├── daily-economy/web/YYYY-MM-DD.html   经济日报（中/英）
├── daily-education/web/YYYY-MM-DD.html 教育日报（中/英）
├── daily-psychology/web/YYYY-MM-DD.html 心理学日报（中/英）
├── hark/  snipread/        两个产品子站
├── style.css               全站唯一设计系统
├── site.js                 深浅色 / 进度条 / 目录 / 日报版块切换 / 工具标签
├── lang.js                 站点框架 zh/en
├── templates/issue.html    日报外壳
├── scripts/
│   ├── build.mjs           生成日报首页四面板、四套 RSS、sitemap
│   ├── build-economy.mjs   经济日报独立页 economy.html（build.mjs 会调用）
│   ├── build-education.mjs 教育日报独立页 education.html（build.mjs 会调用）
│   ├── build-psychology.mjs 心理学日报独立页 psychology.html（build.mjs 会调用）
│   ├── publish-daily.mjs   发布一期 AI 日报
│   ├── publish-economy.mjs 发布一期经济日报
│   ├── publish-education.mjs 发布一期教育日报
│   ├── publish-psychology.mjs 发布一期心理学日报
│   ├── lib/publish.mjs     四个发布命令共用的流程
│   ├── make-social.mjs     生成公众号图片消息图（5 张，本地）
│   ├── social/             配图版式与 Playwright 截图
│   ├── check-links.mjs     原文链接逐条检查
│   └── stage.mjs           生成 dist/site/ 部署产物（含电子书硬检查）
├── feed.xml / feed-en.xml                  AI 日报 RSS（自动生成）
├── feed-economy.xml / feed-economy-en.xml  经济日报 RSS（自动生成）
├── feed-education.xml / feed-education-en.xml  教育日报 RSS（自动生成）
├── feed-psychology.xml / feed-psychology-en.xml  心理学日报 RSS（自动生成）
├── sitemap.xml             自动生成
├── docs/自动化与部署.md     更新链路、Cloudflare / 服务器部署
├── docs/每日生成任务.md     AI 日报的作业说明
├── docs/每日生成任务-经济日报.md  经济日报的作业说明
├── docs/每日生成任务-教育日报.md  教育日报的作业说明
├── docs/每日生成任务-心理学日报.md  心理学日报的作业说明
├── docs/写作风格.md         四份日报的写作标准与四种声音
├── docs/写作风格-改写示例.md  四份各一条改写前后对照
├── docs/社交配图规则.md     公众号图片消息的图数 / 标题 / 发布规则
└── .github/workflows/      CI：校验 + 可选 Cloudflare Pages 部署
```

---

## 书屋（/library/）

书屋是主站下的独立房间，保留「拾页」的纸张色和书房版式；页头有「← 回主站」，主站导航也有「书屋」入口。

- **只上代码与书目**：`library/` 里是 `index.html`、`assets/css/style.css`、`assets/js/app.js`、`assets/js/books.js`、封面 WebP、README 和封面提取脚本。
- **电子书不上传**：`books/` 里的 PDF / EPUB 不复制进 `site/`；`npm run stage` 会在部署产物里做扩展名硬检查，发现 PDF / EPUB / MOBI 等直接中止。
- **不链接电子书文件**：详情页只显示「馆藏格式 / 页数 / ISBN」等书目信息，购买或延伸阅读只链出版社、书店、豆瓣等外部页面；详情页有一段固定说明「电子书文件只保存在本地，本页不提供下载」。
- **改书**：编辑 `library/assets/js/books.js`（每本书一个对象，`id` 唯一）；封面放 `library/assets/covers/`，建议 900px 宽、2:3 的 WebP。新增书目后不需要改 HTML。
- **改文案**：`library/index.html` 的站名、hero、about 与页脚；颜色在 `library/assets/css/style.css` 的 `:root`。
- **搜索**：在 `books.js` 已整理的中文字段上做全文检索，不会读取 PDF / EPUB 原文。

---

## 检查

```bash
npm run build          # 生成
npm run check          # 生成文件是否最新（CI 用）
npm run check:links    # 最新一期中英文外链
npm run stage          # dist/site/
```

---

## 部署

推荐 **Cloudflare Pages + GitHub**：push 即上线，不需要服务器。

- 构建命令：`node scripts/stage.mjs`
- 输出目录：`dist/site`
- 环境变量：`NODE_VERSION=20`

完整方案（含 GitHub Actions、自有服务器 rsync / cron、nginx、RSS）见 [`docs/自动化与部署.md`](docs/自动化与部署.md)。

每日 09:00 / 09:30 / 10:00 / 10:30 依次生成并发布四份日报（Ubuntu + DSH 定时任务、开机补跑、手机通知）见 [`docs/每日定时任务.md`](docs/每日定时任务.md)。

---

## 这次改版的几个决定

- **日报是一个模块，不是四个并列入口**：首页一页收四份最新一期，AI 日报是主刊、默认打开；经济 / 教育 / 心理学是附属版块，用顶部版块条在页内切换。每份仍是完整一期：报头 + 目录 + 速览 + 全部栏目 + 期脚注。往期收进最左侧贴边的 ARCHIVE 抽屉，抽屉跟着当前版块走；四个独立版块页保留，给直达链接和旧链接兜底。
- **导航收成四项**：日报 / 书屋 / 工具 / 许愿。产品子站和日报期页也共用这套导航。
- **书屋是独立房间**：保留「拾页」的纸张色与书房版式，页头放「← 回主站」；主站只以「书屋」入口链过去。书屋只上代码、封面与书目，电子书文件不上传、不链接。
- **工具页用标签**：全部 / 听课 / 阅读 / 许愿，标签只列已经有内容的分类；计数从卡片自动算，加工具时只加一张卡。
- **全站一套视觉**：深色仍是深色报刊；浅色统一到书屋的暖纸、墨绿和印章红。日报的纸张色、墨色、衬线/等宽三层字体、发丝线、栏目色条，全部收进 `style.css`；产品子站也换上了同一套页头和页脚。
- **日报双语**：每期同时生成中文页和英文页；英文不是逐字直译，按标准英语重写标题、导语、摘要和「看点」。首页、往期抽屉、RSS 都按语言分开。
- **页脚**：`源泉混混，不舍昼夜，盈科而后进，放乎四海。——《孟子·离娄下》`；英文用对应译文。页脚同时放 ICP 备案和公安联网备案：图标 `assets/gongan-beian.png`，链接 `京公网安备11010502064434号`，新页面别漏。
- **日报脚注**：固定声明（与配图封面底部、公众号文案里的一字不差）——本期内容由 AI Agent 搜索、整理并总结，所有条目均链接原文；事实与数字以原文为准，仅供参考。标题与点评由 AI 生成，不代表任何来源立场。
- **更新链路**：生成 → `publish-daily.mjs` → GitHub → Cloudflare Pages。RSS 兜底，不依赖任何推送服务。
