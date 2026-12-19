# 佳宜时光 · K1-WV

> Joye's Golden Times — 幼儿园小班寒假

原创中文儿童成长故事系列。三岁半女孩于佳宜的幼儿园小班寒假，10 篇小日记：提前贴上的红春联、排练过年的小红包、第一场雪、热闹的庙会、会看病的兔子灯、冬天的汤圆、迎春灯会，还有窗台上那颗没带回家的小豆子。

- 在线地址：<https://zideer.github.io/joye-k1wv/>
- 当前册：幼儿园小班寒假（K1-WV）
- 幼儿园：星光国际幼儿园 · 小一班
- 时间范围：2024-01-21 — 2024-02-05
- 篇数：10 篇故事 · 2 个章节 · 6 位主要人物
- 适读：3—4 岁 · 亲子共读
- 本册主题：冬天很冷，我们很暖。

## 这一册讲什么

> 快过年啦，兔子灯摇啊摇。

### 章节一览

| 章节 | 篇目 | 时间 | 主题 |
| --- | --- | --- | --- |
| 第 1 章 · 寒假撞进了年味里 | 01—05 | 2024-01-21 — 2024-01-30 | 从教室到家，从家到年 |
| 第 2 章 · 灯笼亮着，春天近了 | 06—10 | 2024-02-01 — 2024-02-05 | 汤圆、兔子灯和一点点春天 |

## 故事目录

### 第 1 章 · 寒假撞进了年味里（01—05 · 2024-01-21 — 2024-01-30）

- 01 · 《寒假第一天，提前贴上了红春联》 · 2024-01-21
- 02 · 《寒假第二天，我们先排练了一次过年》 · 2024-01-22
- 03 · 《第一场雪，落在我的袖子上》 · 2024-01-24
- 04 · 《小豆子，你在幼儿园冷吗》 · 2024-01-27
- 05 · 《庙会上，李文允给了我一颗糖》 · 2024-01-30

### 第 2 章 · 灯笼亮着，春天近了（06—10 · 2024-02-01 — 2024-02-05）

- 06 · 《魏佳悦来我家，我们包了圆圆的汤圆》 · 2024-02-01
- 07 · 《门框上，又长高了一点点》 · 2024-02-02
- 08 · 《会看病的兔子灯》 · 2024-02-03
- 09 · 《立春，春天在树枝上打了个哈欠》 · 2024-02-04
- 10 · 《灯笼亮着，书包也收拾好了》 · 2024-02-05

## 主要人物

### 主角与朋友

| 人物 | 身份 | 一句话 |
| --- | --- | --- |
| 于佳宜 Joye | 小一班 · 佳宜的成长日记 | 我还小，可是我每天都在长大一点点。 |
| 李文允 | 小一班 · 佳宜的好朋友 | 我不太说话，可是我什么都听得见。 |
| 魏佳悦 | 小一班 · 爱漂亮的小朋友 | 今天，我要穿会转圈的裙子！ |
| 方嘉桐 | 小一班 · 小小车迷 | 为什么轮子会转呀？ |
| 杨依鹿 | 小一班 · 喜欢装扮的小朋友 | 我们来玩看病的游戏吧，我是医生。 |
| 张申浦 | 小一班 · 想保护大家的小朋友 | 我是超级英雄！我来保护你！ |

### 家人与老师

| 人物 | 身份 |
| --- | --- |
| 于爸爸 | 爸爸 · 程序员 |
| 于妈妈 | 妈妈 |
| 林老师 | 小一班班主任 |
| 何老师 | 小一班生活老师 |
| 方明 | 方嘉桐的爸爸 · 大众汽车工程师 |
| 李老师 | 李文允的妈妈 · 钢琴老师 |
| 杨医生 | 杨依鹿的爸爸 · 医生 |

## 网站功能

- **完整故事阅读**：10 篇原创故事，每篇包含日期、章节、摘要、正文、故事感想、2 个亲子问答、关键词与插画说明。
- **故事目录**：按章节筛选、按阅读状态筛选、全文搜索（标题 / 摘要 / 关键词 / 正文），支持 `Ctrl/⌘ + K` 聚焦搜索。
- **阅读体验**：上一篇 / 下一篇、阅读进度、字号调节、自动记录已读、回到顶部。
- **我的收藏**：LocalStorage 本地保存，不登录、不上传、不收集儿童数据。
- **随机一篇 / 今日推荐**：每次打开都有一点新鲜感。
- **人物介绍**：6 位主要人物与 7 位大人，包含性格、喜好、优点、小缺点与登场篇目。
- **系列计划**：首页与「关于我们」展示长期学期规划。
- **响应式设计**：手机、平板、桌面均可阅读；移动端提供抽屉式导航。
- **SEO**：每页独立标题与描述、Open Graph、`sitemap.xml`、语义化结构。

## 技术栈

- **构建**：Vite 7
- **前端**：原生 JavaScript（ES Modules）+ 原生 CSS，无框架
- **路由**：Hash 路由（`#/stories/1`），可直接静态托管
- **数据**：10 个独立 ES Module 故事文件，`import.meta.glob` 自动收集
- **存储**：LocalStorage（收藏、已读、字号），无后端、无数据库、无账号
- **图像处理**：Sharp，将源图统一裁切并压缩为 WebP
- **截图**：playwright-core + Microsoft Edge
- **部署**：GitHub Actions → GitHub Pages

## 本地开发

```bash
npm install
npm run dev         # 开发服务器 http://localhost:5176/joye-k1wv/
npm run validate    # 校验 10 篇故事的结构、字数、人物覆盖与日期顺序
npm run build       # 生成 sitemap 并构建到 dist/
npm run preview     # 预览构建产物 http://localhost:4176/joye-k1wv/
npm run images      # 将 raw-images/generated/ 中的 PNG 转为 WebP
npm run screenshots # 截图到 docs/screenshots/
```

运行 `npm run screenshots` 前需先启动 `npm run preview`。

## 项目结构

```text
joye-k1wv/
├─ index.html
├─ vite.config.js
├─ public/
│  ├─ favicon.svg
│  └─ images/              # 插画与占位图（见「插画与截图」）
├─ src/
│  ├─ main.js
│  ├─ app.js               # 应用入口、路由渲染、全局交互
│  ├─ router.js            # Hash 路由
│  ├─ components/          # 页头页脚、故事卡片等
│  ├─ pages/               # 首页、目录、详情、篇章、人物、关于、404 等
│  ├─ data/
│  │  ├─ site.js           # 站点信息与系列计划
│  │  ├─ characters.js     # 人物档案
│  │  ├─ chapters.js       # 章节数据
│  │  ├─ categories.js     # 故事分类
│  │  ├─ stories/          # 10 篇故事（01.js—10.js + index.js）
│  │  └─ story-bible/      # 人物、世界观与连续性设定
│  ├─ styles/main.css
│  └─ utils/               # 路由、SEO、存储、图标与资源工具
├─ docs/                   # 截图与插画清单
├─ scripts/                # 校验、sitemap、图片处理与截图脚本
└─ .github/workflows/deploy.yml
```

## 插画与截图

### 插画

已生成 WebP 插画：首页主视觉 1 张、章节封面 2 张、人物立绘 7 张、故事插画 10 张、装饰插画 8 张。图片加载失败时会自动回退到 `public/images/placeholder.svg`。

图片统一存放于 `public/images/`，原始 PNG 放入 `raw-images/generated/` 后运行 `npm run images`，由 Sharp 按用途裁切压缩为 WebP：

- 首页主视觉：`hero/hero.webp`（1792×1024）
- 章节封面：`chapters/chapter-N.webp`（1536×1024）
- 人物立绘：`characters/*.webp`（900×1200）
- 故事插画：`stories/NN.webp`（1024×768）
- 场景 / 装饰插画：`scenes/*.webp`、`decorations/*.webp`（1024×768）

### 网站截图

以下截图位于 `docs/screenshots/`，由 `npm run screenshots` 在真实浏览器（Microsoft Edge + playwright-core）中访问构建产物后截取：

- 桌面首页：`home-desktop.png`
- 手机首页：`home-mobile.png`
- 首页完整长页：`home-full.png`
- 故事目录：`stories-desktop.png`
- 故事详情：`story-detail-desktop.png`
- 手机故事页：`story-mobile.png`
- 人物介绍：`characters-desktop.png`
- 篇章页：`chapter-desktop.png`
- 关于我们：`about-desktop.png`
- 关于我们 · 地点：`about-places-desktop.png`
- 404 页面：`not-found-desktop.png`
- 手机端菜单：`menu-mobile.png`

## 部署到 GitHub Pages

仓库已包含 `.github/workflows/deploy.yml`，推送到 `main` 后会自动执行：

1. `npm ci`
2. `npm run validate`
3. `npm run build`
4. 上传 `dist/` 并部署到 GitHub Pages

首次使用需在仓库 **Settings → Pages → Build and deployment** 中将 Source 设为 **GitHub Actions**。目标地址为 <https://zideer.github.io/joye-k1wv/>。

## 原创与版权说明

- 本项目的 10 篇故事与人物设定均为《佳宜时光 · Joye's Golden Times》原创内容；插画（如已生成）使用 AI 图像生成工具制作，并统一裁切压缩为 WebP，不含运行时外链图片。
- 本项目未复制任何现有出版物的文字、人物、情节或插画；故事中出现的品牌、作品名称仅作为日常生活的真实语汇，不包含相关形象、标志或官方美术。
- 除设定中明确要求的机构与职业外，未使用真实学校、真实人物或真实品牌。
- 本项目不收集、不上传任何个人信息；收藏、已读与字号仅保存在访问者本机的 LocalStorage 中。

## 系列与接续

- 上一册：[K1-S1 幼儿园小班上学期](https://zideer.github.io/joye-k1s1/)（35 篇，2023-08-06 — 2024-01-20）
- 下一册：[K1-S2 幼儿园小班下学期](https://zideer.github.io/joye-k1s2/)（35 篇，2024-02-06 — 2024-07-21）
