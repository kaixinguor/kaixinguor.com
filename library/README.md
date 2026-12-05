# 拾页 · 我的书屋

挂在 kaixinguor.com 上的静态书屋。它有书架视图、列表视图、多选主题筛选、全文内容搜索，以及每本书的中文导读详情页。

> **电子书边界**：这个目录只放书屋代码、封面和书目信息，**不含任何 PDF / EPUB**，页面里也没有电子书文件下载链接。电子书原文留在本地 `books/`，不上传、不部署。

- 纯静态：HTML + CSS + 原生 JavaScript，没有构建步骤，没有后端。
- 不用框架：把整个文件夹放到任何静态托管上即可。
- 内容与页面分离：书目都在 `assets/js/books.js`，照着改就能换成你自己的书房。
- 搜索范围：书名、副标题、作者、出版社、ISBN、主题标签、中文导读、核心观点、目录、适合读者。
- 详情页包含：中文导读、核心收获、全书脉络、适合谁读、主题标签、版本 / ISBN / 定价等出版信息，以及购买或延伸阅读链接。
- 不包含电子书文件本身。`library/` 里只有封面和书目信息，PDF / EPUB 仍留在你自己的电脑上。

## 本地预览

直接双击 `index.html` 也能打开。若想更接近线上环境：

```bash
cd library
python3 -m http.server 8080
# 浏览器打开 http://localhost:8080
```

或者使用 `./tools/serve.sh`。

## 挂到个人站

这间书屋已经挂在 kaixinguor.com 的 `/library/` 下，页头有「← 回主站」。部署时只上传这个 `library/` 目录，**不要**把上一级的 `books/` 一起传上去。

```text
kaixinguor.com/
├── index.html          ← 主站（导航里的「书屋」链到这里）
└── library/
    ├── index.html
    ├── .nojekyll
    └── assets/
        ├── css/style.css
        ├── js/books.js
        ├── js/app.js
        └── covers/*.webp
```

- `books/` 里的 PDF / EPUB 只留在本地，不上传、不部署；`npm run stage` 会硬检查部署产物，发现电子书文件就中止。
- 页面只链出版社、书店、豆瓣等外部页面；详情页的「馆藏格式 / 文件」只是书目说明，不是下载链接。
- **个人服务器 / Nginx / Apache**：把 `library/` 作为静态目录上传，访问 `https://你的域名/library/`。
- **GitHub Pages**：可以把 `library/` 的内容放到仓库根目录，或整个文件夹放进仓库后通过 Pages 访问 `/library/`。`.nojekyll` 已包含，避免 Jekyll 处理静态文件。
- **Netlify / Vercel / Cloudflare Pages**：构建命令留空，发布目录设为 `library`，或上传该文件夹。
- URL 使用 hash 路由（如 `#/book/make-it-stick`），静态托管无需配置 SPA 重写规则。

## 改成你自己的书房

### 1. 品牌与文案

编辑 `index.html` 中的：

- 页面标题、`meta description`；
- 顶部 `拾页` / `SHIYE LIBRARY`；
- 首页大标题、介绍文案、统计数字旁的说明；
- 底部 `关于这间书房` 与页脚文字。

颜色在 `assets/css/style.css` 顶部的 `:root` 中：

```css
--paper: #f6f1e7;       /* 纸张底色 */
--ink: #202923;         /* 墨色 */
--accent: #2f5f50;      /* 主色 */
--vermilion: #b64a31;   /* 印章红 */
```

### 2. 新增一本书

1. 把封面放进 `assets/covers/`，建议宽度 900px、比例接近 2:3 的 WebP。
2. 打开 `assets/js/books.js`，复制一个现成对象，替换内容。`id` 必须唯一。
3. 保存后刷新页面。不需要改 HTML。

最小书目对象如下：

```js
{
  id: "my-new-book",
  title: "中文书名",
  subtitle: "一句副标题",
  originalTitle: "Original Title",
  author: "作者名",
  authorNote: "作者简介或译者",
  translator: "",
  publisher: "出版社",
  published: "2026",
  edition: "第 1 版",
  pages: 320,
  isbn: "978-7-xxxx-xxxx-x",
  price: "¥68.00",
  binding: "平装 / 电子书",
  language: "中文",
  format: "PDF",              // PDF / EPUB
  fileNote: "320 页 PDF",      // 馆藏文件说明，不会暴露本地路径
  accent: "#2f5f50",           // 详情页主色
  accentSoft: "#e5f0eb",       // 详情页浅色背景
  cover: "./assets/covers/my-new-book.webp",
  featured: false,             // 只设置一本书为 true
  featuredNote: "",
  tags: ["学习科学", "教学法", "中文原创"],
  blurb: "用于卡片和详情页顶部的一句话介绍。",
  summary: [
    "第一段中文导读。",
    "第二段中文导读。"
  ],
  audience: "这本书适合谁读。",
  readingPrompt: "带一个什么问题去读。",
  takeaways: [
    "核心观点一。",
    "核心观点二。",
    "核心观点三。",
    "核心观点四。"
  ],
  toc: [
    "第 1 章 ……",
    "第 2 章 ……"
  ],
  buyLinks: [
    {
      label: "出版社",
      note: "版本与定价信息",
      url: "https://example.com/book"
    }
  ]
}
```

排序：

- 书架默认按 `books.js` 中的数组顺序排列；把想放在前面的书往前移。
- `featured: true` 的书会出现在首页的“馆藏推荐”区域。
- “出版年份”排序会自动取 `published` 里最后一个四位数年份。

搜索：

- 不用额外配置，所有文本字段都会进入全文索引。
- 多个关键词用空格分隔，必须全部命中；中文连续的词按包含匹配。
- 主题筛选可多选，默认是“任一主题命中”。
- 这里的“全文检索”指对 `books.js` 中已经整理好的中文字段（导读、观点、目录等）做检索，**不会自动读取 PDF / EPUB 的全文**。如果希望把整本书的文本也纳入搜索，需要先自行抽取文本，再作为字段加入书目数据。

### 3. 从 PDF 提取封面

需要 `pdftoppm`（Poppler）与 ImageMagick 的 `magick`：

```bash
cd library
./tools/extract-cover.sh ~/books/my-book.pdf my-new-book
# 默认取第 1 页；如需第 3 页：
./tools/extract-cover.sh ~/books/my-book.pdf my-new-book 3
```

EPUB 可以解压后找到 `cover-image`：

```bash
unzip -l "my-book.epub" | grep -i cover
unzip -p "my-book.epub" OEBPS/images/cover.jpg > /tmp/cover.jpg
magick /tmp/cover.jpg -resize '900x1350>' -strip -quality 84 assets/covers/my-new-book.webp
```

路径以实际 EPUB 内文件为准。

### 4. 购买链接怎么写

每条 `buyLinks` 由 `label`、`note`、`url` 组成：

- 优先放**出版社页面**或**作者 / 官方购买页**；
- 再放 Amazon、Google Books、豆瓣读书、京东、当当等比价或二手入口；
- 用 ISBN 生成的搜索链接比硬编码单个商品链接更耐久：

```text
Amazon:        https://www.amazon.com/s?k=9780674729018
Google Books:  https://books.google.com/books?vid=ISBN9780674729018
豆瓣:          https://book.douban.com/isbn/9780674729018/
京东:          https://search.jd.com/Search?keyword=9780674729018
当当:          http://search.dangdang.com/?key=9780674729018
```

价格和库存会变化，页面中的 `price` 是“参考定价”字段；没有把握时可以留空，详情页会显示“以商家页面为准”。

## 文件结构

```text
library/
├── index.html                 # 页面骨架与首页文案
├── README.md
├── .nojekyll
├── assets/
│   ├── favicon.svg
│   ├── css/
│   │   └── style.css          # 全部样式与响应式规则
│   ├── js/
│   │   ├── books.js           # 书目数据（主要编辑入口）
│   │   └── app.js             # 搜索、筛选、路由、详情渲染
│   └── covers/                # 900px 左右的 WebP 封面
└── tools/
    ├── extract-cover.sh       # 从 PDF 第 1 页提取封面
    └── serve.sh               # 本地静态服务器
```

## 实现说明

- **路由**：hash 路由。`#/` 是书架，`#/book/<id>` 是详情。刷新详情页不会丢失，静态托管不需要回退配置。
- **搜索**：客户端在 `books.js` 数据上做 NFKC 归一化与多关键词 AND 匹配，并在结果卡片里显示命中的摘要片段。
- **筛选**：主题多选，OR 匹配；主题与搜索同时生效时为 AND。
- **视图偏好**：书架 / 列表的选择保存在 `localStorage`，不会上传。
- **无障碍**：跳转链接、可见焦点、`aria-live` 结果计数、键盘 `/` 聚焦搜索、Esc 清空搜索。
- **减少动效**：尊重 `prefers-reduced-motion`。
- **打印**：详情页隐藏站点导航与购买区，保留正文。

## 自定义清单

- [ ] 替换 `index.html` 的站名、标题、介绍和 `about` 文案。
- [ ] 修改 `:root` 中的纸张色 / 墨色 / 主色。
- [ ] 把封面放进 `assets/covers/`。
- [ ] 在 `books.js` 里替换书目与中文导读。
- [ ] 核对 ISBN、出版信息和购买链接。
- [ ] 选一本 `featured: true`。
- [ ] 把整个 `library/` 上传到个人站。
