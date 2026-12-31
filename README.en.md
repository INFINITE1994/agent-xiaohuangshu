# Agent小黄书 (Agent Yellow Book)

> A practical guide to AI agents for complete beginners, together with a continuously maintained, publicly published bilingual tutorial website.

**Current version: V0.4.1 · Updated 2026-12-31**

[中文](./README.md) · English

[Read in English](https://infinite1994.github.io/agent-xiaohuangshu/?lang=en) · [在线阅读（中文）](https://infinite1994.github.io/agent-xiaohuangshu/) · [Download English PDF](./Agent-Yellow-Book-PDF.pdf) · [Download Chinese PDF](./Agent小黄书PDF.pdf) · [Author Workbench](https://infinite1994.github.io/agent-xiaohuangshu/author)

## About

The guide takes readers from understanding AI agents and setting up their environment to learning standard development workflows and practical ways to earn with AI. The primary edition is in Simplified Chinese, and a full English edition is also available. The book contains **31 focused units** across **10 parts and appendices**.

The website opens in Simplified Chinese by default. Use the **中文 / English** switch at the top of the page, or open [?lang=en](https://infinite1994.github.io/agent-xiaohuangshu/?lang=en) directly. Both languages support Markdown export for individual chapters and PDF export for individual chapters or the entire book.

![English reading interface](./docs/images/visitor-reading-en.png)

## Contents

| Part | Topics |
| --- | --- |
| Preface & Getting Started | How to use the book; trying AI and your first agent in 30 minutes |
| Part 1: Understanding AI Agents & the 2026 Ecosystem | Core concepts, popular China & overseas AI apps (Doubao, DeepSeek, Qwen, Kimi, ChatGPT, Claude, Gemini, Grok, Perplexity, Manus, Jimeng, Kling, Hailuo), and late-2026 models & coding tools |
| Part 2: Installation & Setup | API keys and local tools; Claude Code, Codex, China no-VPN tools (TRAE / Qwen Code / Hermes), and Ollama |
| Part 3: Frontier Agent Engineering (2026) | Context engineering, spec-driven development, subagents and cloud agents, browser automation, verification loops, and prompt caching |
| Part 4: Skills & MCP Guide | Agent Skills and MCP (SEP-2640), vetting community Skills, writing your own Skill |
| Part 5: Hands-On Walkthroughs (0 to 1) | TRAE CN walkthrough, Claude Code / Codex walkthrough, no-code Lovable / v0 / Coze walkthrough |
| Part 6: Prompt & Workflow Templates | 6 copy-paste templates for specs, plan review, debugging, diff audits, verification, and handoff |
| Part 7: 2026 Monetization Guide | 8 realistic China & global paths, 90-day plan to first payment, anti-scam playbook and AI labeling rules |
| Part 8: Safety & Compliance | Permissions, security rules, prompt-injection defense, legal boundaries |
| Appendices & Resources | Commands, resources, common errors, pricing, glossary, and Appendix F: AI model types quick reference (43 types) |

## Tutorial Files

| Language | Markdown source | Website data | Full PDF |
| --- | --- | --- | --- |
| Simplified Chinese (default) | [`source/agent-xiaohuangshu.md`](./source/agent-xiaohuangshu.md) | [`client/src/data/tutorial.ts`](./client/src/data/tutorial.ts) | [`Agent小黄书PDF.pdf`](./Agent小黄书PDF.pdf) |
| English | [`source/agent-xiaohuangshu.en.md`](./source/agent-xiaohuangshu.en.md) | [`client/src/data/tutorial-en.ts`](./client/src/data/tutorial-en.ts) | [`Agent-Yellow-Book-PDF.pdf`](./Agent-Yellow-Book-PDF.pdf) |

When revising the tutorial, keep each Markdown source in sync with its website data, update the corresponding content in the other language, and regenerate both PDFs.

## Local Development

Requires Node.js 22 and pnpm 10. The site is built with React 19, TypeScript, Vite 7, Tailwind CSS 4, and shadcn/ui.

```bash
pnpm install
pnpm run dev
pnpm run check
pnpm run build:pages
```

### Regenerating the PDFs

```bash
pnpm run pdf
```

This builds the site from the repository content and uses the site's full-book export to regenerate both PDFs in the repository root. It requires Playwright Chromium (`pnpm exec playwright install chromium`) or an installed Chromium / Google Chrome; set `PDF_BROWSER_PATH` to choose a specific browser. Chinese fonts must also be installed. Commit both generated PDFs together with the content changes.

## Deployment

The **Git repository is the source of truth**. Pushing to `main` triggers GitHub Actions to build and publish the static site to GitHub Pages. The repository variable `CONTENT_API_URL` is currently not set.

Edits made in the [`/author`](https://infinite1994.github.io/agent-xiaohuangshu/author) workbench affect only the Chinese edition and are stored as an encrypted snapshot in the current browser. To publish changes to all readers, write them to the repository and commit them to `main`.

**Optional cloud sync:** Render + SQLPub synchronization can be re-enabled by following the [cloud sync guide](./RENDER_SYNC_DEPLOY.md), adding the `CONTENT_API_URL` GitHub Actions repository variable with the Render service URL under **Settings → Secrets and variables → Actions → Variables**, and redeploying. When enabled, published database content takes precedence for Chinese readers, so make sure the database matches the current tutorial first. The English edition always uses repository content. Delete `CONTENT_API_URL` and redeploy to turn cloud sync off again.

## Maintenance

The tutorial is updated continuously: a small update is published directly each day, and a larger revision is submitted as a pull request for review each week. Every update keeps both languages in sync and regenerates both PDFs.

## License

The project code is licensed under MIT; for use and redistribution of the tutorial content, follow the author's statement.
