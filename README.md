# Agent小黄书

> 面向零基础学习者的 AI 智能体实践指南，以及一套可持续维护、公开发布的中英文双语教程网站。

**当前版本：V0.4.2 · 2027-01-01 更新**

中文 · [English](./README.en.md)

[在线阅读](https://infinite1994.github.io/agent-xiaohuangshu/) · [Read in English](https://infinite1994.github.io/agent-xiaohuangshu/?lang=en) · [下载中文 PDF](./Agent小黄书PDF.pdf) · [下载英文 PDF](./Agent-Yellow-Book-PDF.pdf) · [作者工作台](https://infinite1994.github.io/agent-xiaohuangshu/author) · [云端同步部署说明](./RENDER_SYNC_DEPLOY.md)

## 教程定位

**Agent小黄书**不是单一工具的操作手册，而是一条从理解 AI 智能体、完成环境配置、掌握开发工作流，到形成可交付能力与变现路径的学习路线。教程以简体中文为主版本，并提供完整英文版本；两种版本均采用可执行步骤和持续修订的出版物形式，适合第一次接触 AI Agent 的学习者，也适合希望整理实践方法的开发者与内容创作者。

全书目前包含 **31 个核心内容单元**与 **10 个篇章及附录**。网站默认显示简体中文，读者可通过页面顶部的 **中文 / English** 切换语言，也可直接打开 [?lang=en](https://infinite1994.github.io/agent-xiaohuangshu/?lang=en) 阅读英文版。读者可以在线阅读、复制代码与表格，并将当前语言的单个章节或整本教程导出为 PDF 或 Markdown。

## 界面预览

### 访客阅读端

![Agent小黄书访客阅读端：目录、书封、章节阅读、语言切换与导出入口](./docs/images/visitor-reading.png)

### 作者内容工作台

![Agent小黄书作者工作台：章节目录、内容编辑、图片插入与预览](./docs/images/author-workbench.png)

## 内容地图

| 模块 | 学习重点 | 覆盖内容 |
| --- | --- | --- |
| 前言与准备 | 建立学习路径与最短上手路线 | 教程使用方式、30 分钟上手 AI 与第一个智能体 |
| 第一篇：认识智能体与 2026 生态 | 理解概念与中海外热门应用 | 智能体原理、2026 年底中国大陆与海外热门 AI 应用（豆包/DeepSeek/千问/Kimi/元宝/即梦/可灵/ChatGPT/Claude/Gemini/Grok/Perplexity/Manus）、主流模型与编码工具格局 |
| 第二篇：安装与配置 | 完成基础环境 | API Key 与环境三件套、Claude Code、Codex、免魔法国产工具（TRAE / Qwen Code / Hermes）与 Ollama 本地部署 |
| 第三篇：2026 前沿智能体工程实战 | 掌握最新工程工作法 | 上下文工程、规格驱动开发、子智能体与云端后台任务、浏览器自动化、自动验收与 Prompt Caching 降本 |
| 第四篇：Skill 与 MCP 完全指南 | 建立可复用能力单元 | Agent Skills 与 MCP（SEP-2640）、社区 Skill 安全筛选、零基础编写模板 |
| 第五篇：主流应用操作指南（从 0 到 1） | 照着做完并上线真实项目 | 国内免魔法 TRAE 实战、Claude Code / Codex 实战、零代码 Lovable / v0 / 扣子实战 |
| 第六篇：标准提示词与项目协作模板 | 拿来就用的高效指令 | 规格澄清、方案评审、排错、按 diff 自查、自动验收与交接 6 套模板 |
| 第七篇：2026 变现指南 | 务实合规拿到第一笔收入 | 中海外 8 条可落地路径、90 天行动清单、防骗手册与 AI 内容标识新规 |
| 第八篇：安全与合规 | 建立必要边界 | 权限与安全铁律、提示词注入防护、法律红线与合规速查 |
| 附录与资源 | 随时查阅与落地 | 命令速查、2026-12 工具资源、常见报错、模型费用与提示词缓存、术语表、附录 F：AI 模型类型速查（43 类模型怎么选） |

## 教程文件

| 语言 | Markdown 原稿 | 网站内置数据 | 完整 PDF |
| --- | --- | --- | --- |
| 简体中文（默认） | [`source/agent-xiaohuangshu.md`](./source/agent-xiaohuangshu.md) | [`client/src/data/tutorial.ts`](./client/src/data/tutorial.ts) | [`Agent小黄书PDF.pdf`](./Agent小黄书PDF.pdf) |
| English | [`source/agent-xiaohuangshu.en.md`](./source/agent-xiaohuangshu.en.md) | [`client/src/data/tutorial-en.ts`](./client/src/data/tutorial-en.ts) | [`Agent-Yellow-Book-PDF.pdf`](./Agent-Yellow-Book-PDF.pdf) |

修订教程时，请直接修改仓库中的文件，保持同一种语言的 Markdown 原稿与网站内置数据一致，并同步更新另一语言的对应章节。更新正文后，请重新生成两种语言的 PDF，并与正文一起提交。

## 项目能力

该项目将教程作为一个可以长期修订的公开知识库，而非一次性静态页面。阅读端以清晰的目录、双语切换、章节阅读、代码和表格复制、章节/整本导出为主；作者端使用受保护的 `/author` 工作台完成中文章节检索、富文本 Markdown 编辑与实时预览。

| 领域 | 实现方式 |
| --- | --- |
| 内容阅读 | 简体中文与英文切换、Markdown 渲染、目录导航、章节阅读、代码/引用/表格复制与 PDF/Markdown 导出 |
| 作者维护 | 独立工作台、中文章节新增/编辑/删除、排版工具栏与实时预览；默认保存为当前浏览器的本地快照 |
| 内容安全 | 本地模式采用 AES-GCM 加密快照与 IndexedDB 会话密钥；可选云端模式采用短期作者会话令牌 |
| 内容发布 | 以 Git 仓库为准，推送到 `main` 后由 GitHub Actions 自动构建并发布 |
| 搜索发现 | 页面元数据、JSON-LD、中英文 hreflang 链接、robots.txt、XML sitemap 与 GitHub Pages 规范 URL 生成 |

## 技术架构

前端使用 **React 19、TypeScript、Vite 7、Tailwind CSS 4 与 shadcn/ui**。教程正文由 `marked` 渲染，并在展示前使用 DOMPurify 清理；路由使用 Wouter，并支持 GitHub Pages 的项目子路径。

当前以 **Git 仓库作为内容来源**，线上站点是纯静态阅读站。GitHub Actions 仓库变量 `CONTENT_API_URL` 目前未设置，网站读取构建时打包的双语教程数据。

```text
作者提交教程修改与 PDF
    │
    ▼
GitHub 仓库（main）
    │
    ▼
GitHub Actions（构建）
    │
    ▼
GitHub Pages（中英文阅读站） ──► 公开读者
```

Render + SQLPub 云端同步是可选功能。重新启用后，Render 托管 Node/Express 同步服务，SQLPub MySQL 保存作者发布的中文内容与图片；数据库凭据仅保存在 Render 环境变量中，不会进入 Git 仓库或浏览器端代码。英文版始终读取仓库内置数据。

## 项目结构

```text
Agent小黄书PDF.pdf          中文完整教程 PDF
Agent-Yellow-Book-PDF.pdf   英文完整教程 PDF
client/
  src/pages/                阅读页与作者工作台
  src/data/tutorial.ts      站点内置中文教程数据
  src/data/tutorial-en.ts   站点内置英文教程数据
  src/lib/                  Markdown、导出、加密、云端同步与图片处理模块
  public/offline-assets/    书封与品牌静态资源
server/
  sync-api.mjs              可选的 Render 同步 API
  sql/                      SQLPub 初始化脚本
source/
  agent-xiaohuangshu.md     中文教程原稿
  agent-xiaohuangshu.en.md  英文教程原稿（English edition）
scripts/
  prepare-github-pages.mjs  Pages 规范 URL、robots 与 sitemap 生成
  generate-pdfs.mjs         重新生成中英文完整 PDF
.github/workflows/
  deploy-pages.yml          GitHub Pages 自动部署
```

## 本地运行

本项目使用 Node.js 22 与 pnpm 10。安装依赖后，可按以下命令启动、检查和构建。

```bash
pnpm install
pnpm run dev
pnpm run check
pnpm run build:pages
```

`pnpm run dev` 启动本地阅读站；`pnpm run check` 执行 TypeScript 检查；`pnpm run build:pages` 会生成兼容 GitHub Pages 项目子路径的生产产物，并同步生成 `robots.txt`、`sitemap.xml` 与规范 URL。

### 重新生成 PDF

每次更新教程正文并同步网站内置数据后，运行以下命令，即可一次性重新生成根目录的中英文完整 PDF：

```bash
pnpm run pdf
```

该命令会自动构建并启动仅使用仓库内置内容的本地站点，通过网站的整本导出功能生成两种语言的 PDF。需要安装 Playwright Chromium（`pnpm exec playwright install chromium`），或使用系统中的 Chromium / Google Chrome；也可通过 `PDF_BROWSER_PATH` 指定浏览器。生成中文 PDF 需要系统安装中文字体。生成后请将两个 PDF 文件一起提交。

## 部署方式

推送到 `main` 分支后，GitHub Actions 会自动构建并发布至 GitHub Pages，读者看到的是仓库中提交的最新教程。

在当前模式下，作者在 `/author` 工作台中的编辑只会以加密快照保存在当前浏览器，不会发布给其他读者。若要让所有读者看到修改，需要将对应内容写入仓库并提交到 `main`。

### 可选：重新启用 Render + SQLPub 云端同步

1. 按 [云端同步部署说明](./RENDER_SYNC_DEPLOY.md) 准备 Render 服务与 SQLPub MySQL。Render 可使用仓库根目录的 [`render.yaml`](./render.yaml) 部署。
2. 在 GitHub 仓库的 **Settings → Secrets and variables → Actions → Variables** 中新建 `CONTENT_API_URL`，值设为 Render 服务地址。
3. 重新运行 **Deploy static site to GitHub Pages** 工作流，或向 `main` 推送一次修改。

启用后，只要数据库中已有发布内容，中文阅读页就会优先显示数据库版本，而不是仓库内置版本。因此重新启用前，请先确认数据库内容与当前教程一致；如需用仓库内容覆盖，可在作者工作台恢复原始教程并发布。关闭云端同步时，删除 `CONTENT_API_URL` 并重新部署即可。`DB_PASSWORD`、`AUTHOR_SESSION_SECRET` 与作者访问控制相关配置必须仅保存在 Render 环境变量中，不能提交到仓库。

若需要本地运行云端同步 API，请先配置数据库环境变量，再执行：

```bash
pnpm run start:sync-api
```

## 维护原则

教程正文应保持可验证、可执行与面向初学者的写作方式。教程根据最新信息持续更新：每天做一次小幅修订并直接发布，每周做一次较大幅度的整理并通过 Pull Request 审阅后发布；每次更新都需同步两种语言并重新生成 PDF。技术实现遵循公开阅读优先、作者操作受控、密钥不进入前端、内容发布可回溯的原则。提交代码时，应保留与产品和运行有关的说明，避免将临时任务、内部审计、设计过程或调试记录加入公开仓库。

## 许可

项目代码采用 MIT 许可；教程内容的使用与转载请遵循作者声明。
