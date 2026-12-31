# Agent Yellow Book: From Complete Beginner to Monetization

> **V0.3 (Restructured 2026-12-31)** | Streamlined into **27 focused units** covering popular AI apps & models in both Mainland China and overseas, late-2026 coding tools, official native installers, practical agent workflows, safety rules, copy-paste templates, and **bilingual Chinese / English reading**.
>
> Who this is for: complete beginners, office workers, students, freelancers, and anyone who wants to put AI to real work.

---

## How to Use This Guide

This is a plain-English handbook for **AI apps and AI Agents**. No academic jargon—every chapter gives you one-line takeaways, everyday analogies, up-to-date tool tables, command cheat sheets, and copy-paste prompt templates.

**Three ways to read, depending on your goal:**

| Your Goal | Recommended Path |
|-----------|-----------------|
| Total beginner—don't want to touch a terminal yet | Start with Chapter 1 + **Chapter 2 (Popular China & Overseas AI Apps)** and use them right away |
| Want to install your first local coding/file agent | Follow the "30-Minute Quick Start" → Part 2 (Chapters 4–8) step by step |
| Already use AI—want to build projects, Skills, or earn money | Jump to Part 3 (Skills) + Part 4 (Project Workflows & Templates) + Parts 5–6 (Monetization & Safety) |

> **Important Notice**: This guide is not financial, legal, or medical advice. AI tools, prices, and free tiers change fast—always verify on official websites, use official channels, and follow local laws.

---

## 30-Minute Quick Start: Try AI & Run Your First Agent

> **Don't read the whole book before trying anything.** If you just want everyday AI first, pick a consumer app from Chapter 2 and start chatting. If you want an AI agent on your computer that writes code and edits files, follow these 5 steps in 30 minutes:

| Step | What to Do | Where to Look | How You Know It Worked |
|------|-----------|---------------|------------------------|
| 1 | Get an API Key (start with a free or ultra-low-cost tier like Zhipu GLM, DeepSeek, Xiaomi MiMo, or Doubao) | Chapter 4, Step 1 | You created and safely copied your API Key |
| 2 | Install Git, Node.js, and Python | Chapter 4, Steps 2–4 | All 3 version commands pass in a **new** terminal window |
| 3 | Install one AI agent (Claude Code, Codex, Hermes Desktop, Qwen Code, TRAE, ZCode, or Deveco Code) | Chapters 5–7 | You launch the agent and it replies to your greeting |
| 4 | Give it your first task: "Build a simple webpage with a black background and white centered text reading Hello" | Chapter 6 (App Walkthrough) | Double-click the generated HTML file and see it in your browser |
| 5 | Spend 10 minutes reading the Five Safety Rules | Chapter 17 | You know the 5 rules and which dangerous commands to stop immediately |

> **Stuck on an error?** Copy the exact error message to any AI and ask: *"I'm a beginner. Explain this error in plain English and tell me step-by-step how to fix it."* That solves 90% of setup issues.

## Part 1: Understanding AI Agents & the 2026 Ecosystem

### Chapter 1: What Is an AI Agent, Really?

> Difficulty: Beginner | Updated: 2026-12-31
>
> **Bottom line first**: An AI Agent = Large Language Model (the brain) + Tools (hands & feet) + Memory (experience) + Workflow (habits). Think of it as a smart but inexperienced intern who needs clear instructions, guardrails, and your final review.

#### From "Chatbot" to "Agent"

| Term | Plain-English Meaning | Everyday Analogy |
|------|----------------------|------------------|
| LLM (Large Language Model) | The "brain" trained on massive books, websites, and code that predicts text word by word | A bright fresh graduate |
| AI Agent | That brain equipped with tools, memory, and manuals so it can actually get work done | An intern with a desk, computer, and handbook |
| API Key | A personal "keycard" tied to your account balance; every request uses credit | Office keycard |
| Base URL | The server address where your agent sends its requests | Mailing address |
| Skill | A reusable instruction sheet teaching the agent how to handle a specific type of task | A standard recipe |
| MCP | Model Context Protocol—a universal plug standard connecting agents to external tools and data | A USB port |
| Multimodal | A model that can read text, view images, hear audio, and understand video | Full set of senses |

> **Beginner Note**: Three more words you'll see often: **Token** = the unit AI charges by (roughly 1 English word ≈ 1.3 tokens; 1 Chinese character ≈ 1–2 tokens); **Terminal / CLI** = the text command window (on Windows press `Win+R`, type `cmd`, hit Enter); **Sandbox** = a safety playpen that stops the agent from touching files outside your project. See **Appendix E (Beginner Glossary)** for more.

**Why does an Agent need an LLM?** Without a model, an agent is just a rigid script. With an LLM as its brain, it can understand messy human requests, break them into steps, and decide which tool to call next.

#### The #1 Mindset: Treat It Like an Intern

> An agent can handle most routine work, **not everything**. It is an intern, not a god. You must guide it, limit its permissions, and inspect its output. Never delegate a critical task whose results you cannot verify yourself.

#### Quick Answers to Common Beginner Questions

| Question | Answer |
|----------|--------|
| Why can't my agent read screenshots? | You connected a text-only model instead of a multimodal model. Switch to a multimodal model. |
| Why does it keep replying in another language? | Tell it directly: "Always reply in English from now on." |
| Why does my agent seem clueless? | It probably lacks a Skill or project instructions—just like a new hire without a handbook (see Part 3). |
| Why did it break or delete files? | You likely turned on "full access" mode. Always use minimum permissions (see Part 6). |
| Why is my local model super slow? | The model is too large for your RAM/GPU, or not quantized. Switch to a smaller quantized model (see Chapter 8). |
| How do I pick a model? | Match the task: DeepSeek V4 for math/value, GLM-5.4 for coding/multimodal, Kimi K3.1 for long docs, Claude 5.6 / GPT-6.3 for top-tier complex engineering. |
| How do I save money on tokens? | Use free or Flash-tier models (GLM-4.7-Flash free, GLM-5.3-Flash, DeepSeek V4.1-Flash, MiMo-V2.6-Flash, MiniMax-M3.1-Flash) for everyday tasks, and save flagship models for hard problems. |

#### What Can an Agent Do for You?

Analyze spreadsheets, write code, build webpages, draft slide decks, organize folders, automate workflows, and troubleshoot computer errors. Start with two quick practice tasks: (1) generate a company intro slide outline from a short brief; (2) build a clean personal homepage. You'll immediately feel what your "intern" can—and can't—do.

> **Takeaway**: An AI agent is a capable intern with tools. Teach it, put guardrails around it, and check its work.

### Chapter 2: Popular AI Apps in China & Overseas (Dec 2026)

> Difficulty: Beginner | Updated: 2026-12-31
>
> **Bottom line first**: You do NOT need to touch a command line to benefit from AI! By late 2026, both Mainland China and overseas ecosystems have polished mobile and desktop apps for writing, search, office tasks, image editing, video creation, and autonomous work.

#### 1. Popular AI Apps in Mainland China (Dec 2026)

Based on Mainland China iPhone App Store Top 100 rankings (late Dec 2026) and independent benchmarks, the top consumer & assistant apps are:

| App | Maker | Late-2026 Positioning & Strengths | Best For |
|-----|-------|-----------------------------------|----------|
| **Doubao (豆包)** | ByteDance | Top all-around everyday AI app—chat, voice, files/data, image generation, and slide decks in one place | Complete beginners & daily use |
| **WorkBuddy** | Tencent Cloud | Top-10 chart AI office assistant that invokes skills via chat to finish everyday work tasks | Office workers & light automation |
| **Qwen (千问)** | Alibaba | Flagship Alibaba AI assistant (powered by Qwen3.8-Max) for research, document creation, and work tasks | Research, writing & office work |
| **Quark (夸克)** | Alibaba | Qwen-powered AI search & study assistant for lookups, homework, and document handling | Students & heavy searchers |
| **DeepSeek** | DeepSeek | Official free assistant (DeepSeek-V4-Pro / V4.1-Flash), famous for reasoning, math, and coding | Technical users, math & coding |
| **Kimi** | Moonshot AI | Powered by Kimi K3 / K3.1 Pro; top-tier long-document analysis and Chinese writing | Reading long PDFs & writing reports |
| **Zhipu Qingyan (智谱清言)** | Zhipu AI | Powered by GLM-5.3 / GLM-5.4 with strong coding, multimodal, and agent features | Developers & office workflows |
| **Ernie (文心)** | Baidu | Powered by ERNIE 5.1, tightly paired with Baidu's Chinese knowledge & search ecosystem | Chinese research & copywriting |
| **Tencent Yuanbao (腾讯元宝)** | Tencent | Powered by Hunyuan Hy3, deeply integrated with WeChat articles & Tencent Docs | Heavy WeChat ecosystem users |
| **Lingguang (灵光)** | Ant Group | Popular personal AI agent app that breaks down complex tasks and tracks them over time | Personal planning & follow-through |

**Top Chinese AI Image & Video Creation Apps (Dec 2026):**

| App | Maker | Late-2026 Highlights |
|-----|-------|----------------------|
| **Jimeng AI (即梦 AI)** | ByteDance | Strong image/video generation, local editing, and start/end-frame control; added Seedance 2.6 and Kuaishou's Kling 4.5 Preview in Dec 2026 |
| **Kling (可灵)** | Kuaishou | Kling 4.0 (Oct 2026, up to 10 keyframes) and Kling 4.5 Preview (Dec 2026, up to 45s direct clips + low-cost 480p draft mode) |
| **Hailuo AI (海螺 AI)** | MiniMax | Text-to-video, start/end frames, and reference-asset video generation with steady product/character consistency |

#### 2. Popular Overseas AI Apps (Dec 2026)

Based on US App Store Top 100 rankings (late Dec 2026) and independent reviews:

| App | Maker | Late-2026 Positioning & Strengths | Typical Pricing |
|-----|-------|-----------------------------------|-----------------|
| **ChatGPT** | OpenAI | Best all-rounder (chat, voice, Images 2.5, desktop app uniting Chat / Work / Codex, powered by GPT-6.3 Astra) | Free tier; Plus ~$20/mo |
| **Claude** | Anthropic | Top pick for careful writing and coding (Claude Opus 5.6 & Sonnet 5.6 launched Dec 2026), plus Desktop Live Artifacts & Tasks | Free tier; Pro ~$20/mo |
| **Google Gemini** | Google | High-value multimodal assistant with **Nano Banana 2.1** (leading image editor) and **Veo 3.1** video, integrated with Google Workspace | Free tier; Google AI Pro $19.99/mo |
| **Grok & Grok Bot** | xAI | Grok (Grok 4.7) excels at real-time info & X; **Grok Bot** executes cross-app and web tasks autonomously even after you close your laptop | Free tier; X / xAI plans |
| **Muse from Meta / Meta AI** | Meta | Muse topped US App Store charts as a personal AI agent (calendar, email, bookings, shopping); Meta AI integrates with social & smart glasses | Free |
| **Perplexity** | Perplexity | Go-to AI research engine with cited web sources for fact-checking | Free tier; Pro ~$20/mo |
| **Manus** | Manus AI | Hosted autonomous general agent (independent since Sept 2026); **Manus 2.0 Max** added Persistent Mode (Dec 2026) to build, test, and refine projects overnight | Free starter tier + subscription |

> **15-minute beginner test**: Ignore online hype wars. Take **3 real tasks from your own week** (e.g., rewrite a resume, summarize a PDF, draft a post) and run them through 2–3 free apps. Keep whichever feels best, and only pay once you outgrow the free tier.

### Chapter 3: Late-2026 Models & AI Coding Tools Landscape

> **Beginner Tip**: Want to start installing right now? Skip to Chapter 4 and come back to this landscape overview anytime.

> Difficulty: Beginner | Updated: 2026-12-31
>
> **In plain English**: Over five years, AI coding evolved from line autocomplete (Copilot) → chat Q&A (ChatGPT) → editor co-pilots → **autonomous engineering agents** (read repo → plan → edit → run tests → open PR). By late 2026, flagship models jumped another generation, prompt caching slashed API bills, and several famous coding tools merged, renamed, or shut down.

#### 1. Leading Flagship & High-Value Models (Dec 2026)

| Model | Provider | Verified Late-2026 Facts |
|-------|----------|--------------------------|
| **Claude Opus 5.6 & Sonnet 5.6** | Anthropic | Released Dec 21, 2026; Opus 5.6 ($4/$20 per 1M tokens) leads independent coding & reasoning indexes; Sonnet 5.6 ($2/$10) is the daily coding workhorse |
| **GPT-6.3 Astra** | OpenAI | Released Dec 11, 2026 & default in Codex CLI; 1.05M context, $8/$40 API ($0.40 cached input) |
| **Google Gemini (latest)** | Google | Strong multimodal value paired with Nano Banana 2.1 image editing and Veo 3.1 video |
| **Grok 4.7** | xAI | 500K context; $2/$6 API under 200K input ($0.50 cached input) |
| **DeepSeek V4.1-Flash & V4-Pro** | DeepSeek | Legacy `deepseek-chat`/`deepseek-reasoner` retired; now `deepseek-flash` (off-peak $0.15/$0.60) & `deepseek-v4-pro` (off-peak $0.66/$1.98), with OpenAI & Anthropic endpoints |
| **Zhipu GLM-5.4 / 5.3-Flash** | Zhipu AI | GLM-5.4 multimodal flagship (1M context, ¥8/¥28); GLM-5.3-Flash ¥0.8/¥2.8; **GLM-4.7-Flash free** |
| **Qwen3.8-Max** | Alibaba | Top-ranked Chinese general & coding model powering Qwen |
| **Kimi K3 / K3.1 Pro** | Moonshot AI | 1M context; K3.1 Pro (¥13/¥68) is 30%+ cheaper than K3; legacy K2.6/K2.7 retired at year-end |
| **Xiaomi MiMo-V2.6** | Xiaomi | V2.5 retired Oct 21, 2026; `mimo-v2.6-pro` (¥3/¥6, cached ¥0.025) & `mimo-v2.6-flash` (¥1/¥2) |
| **MiniMax-M3 / M3.1-Flash** | MiniMax | High-value standout: M3 (¥2.1/¥8.4, 1M context), M3.1-Flash ¥1/¥4 |
| **ERNIE 5.1 / Doubao Seed-2.1 / Hunyuan Hy3** | Baidu / ByteDance / Tencent | Flagship models powering Ernie, Doubao, and Yuanbao ecosystems |

#### 2. Mainstream AI Coding Agents (Dec 2026)

| Tool | Positioning | Late-2026 Status |
|------|-------------|------------------|
| **Claude Code** | Anthropic's terminal & desktop partner | v2.1.358; **npm install deprecated in favor of native installer**; supports cross-session messaging, Routines, Live Artifacts & Claude 5.6 |
| **Codex** | OpenAI's multi-surface engineering agent | CLI v0.180.0, **defaults to GPT-6.3 Astra**; integrated into ChatGPT Desktop (Chat / Work / Codex), adds `--effort` & MCP task progress |
| **Hermes Agent** | Nous Research open-source self-improving agent | **v1.1.2 stable**; native **Hermes Desktop** (macOS / Windows / Linux) is now GA |
| **TRAE** | ByteDance Agent Workbench + IDE | Merged TraeWork + TraeCode in Oct 2026; supports 21 Chinese flagship models + BYOK + SOLO mode |
| **Qwen Code** | Alibaba open-source coding agent | **v0.35.0** (Apache 2.0, 31k+ GitHub stars) across terminal, editor, desktop, and browser |
| **ZCode** | Zhipu GLM coding workspace | Upgraded with Goal mode, Subagents, Remote Control & Idle Task for GLM-5.4 |
| **Deveco Code** | Huawei HarmonyOS + general coding CLI | Built on open-source OpenCode with Provider / MCP / Skill / Plugin support |
| **GitHub Copilot** | GitHub / Microsoft ecosystem standard | Added Claude Sonnet 5.6 (Pro) & Opus 5.6 (Pro+) in Dec 2026 |
| **Grok Build (formerly Cursor)** | AI-native IDE + multiplayer cloud agents | Cursor announced rename to **Grok Build** on Nov 30, 2026 (acquired Continue); supports Claude 5.6 |
| **Devin Desktop (formerly Windsurf)** | AI IDE / engineering desktop | Windsurf relaunched as **Devin Desktop** on June 2, 2026 |

#### 3. 2026 Tool Renames & Retirements (Don't Install Dead Packages!)

| Legacy Name | What Happened in 2026 | What to Use Instead |
|-------------|----------------------|---------------------|
| **Roo Code** | Extension shut down & repo archived (May 15, 2026) | Active open-source agents like Qwen Code or Hermes |
| **Gemini CLI (Individual accounts)** | Google transitioned individual users to **Antigravity CLI** (May–June 2026; enterprise licenses remain separate) | Google Antigravity CLI or another active CLI |
| **Windsurf / Cursor / Continue / Cline** | Windsurf → Devin Desktop; Cursor → Grok Build (acquired Continue); Cline joined Replit (Dec 16, 2026) | Follow the updated official names & downloads |

#### 4. Open Protocols: Skills + MCP Converge

- **Agent Skills (`SKILL.md`)** is now hosted by the neutral **Agentic AI Foundation (AAIF)**.
- **Skills over MCP (SEP-2640)** was finalized in September 2026 so Skills can be served and verified directly over MCP.
- **MCP (tools/data) + A2A (agent-to-agent)** form the standard interoperability stack.

---

> Ready to install your first local agent? Follow the exact order in Part 2: **API Key → Git / Node.js / Python → Agent.**

## Part 2: Installation & Setup

### Chapter 4: Preparation — API Keys & the Local Setup Trio

> Difficulty: Beginner | Updated: 2026-12-31
>
> **Core idea**: An API Key is your keycard, a Base URL is the server address, and Git + Node.js + Python are the foundation on your computer. Get those three installed cleanly and every agent afterwards is smooth sailing.

#### Step 1: Get an API Key (Updated Dec 2026)

> **Beginner Note**: An **API Key** is a long secret string tied to your account balance—**never paste it into screenshots, group chats, or public code**. To create one: sign up on the platform → open "API Keys" → click "Create" → copy and save it safely (many platforms only show it once).

| Provider | Website | Late-2026 Notes |
|----------|---------|-----------------|
| DeepSeek | https://platform.deepseek.com/ | Offers `deepseek-flash` (V4.1-Flash) and `deepseek-v4-pro`; **legacy `deepseek-chat`/`deepseek-reasoner` are retired**; supports both OpenAI and Anthropic formats |
| Zhipu GLM | https://open.bigmodel.cn/ | Flagship **GLM-5.4** (1M context), budget **GLM-5.3-Flash**, and free **GLM-4.7-Flash** for practice |
| Xiaomi MiMo | https://platform.xiaomimimo.com/console/balance | **V2.5 retired on 2026-10-21**—use `mimo-v2.6-pro` or `mimo-v2.6-flash` |
| Doubao (Volcengine Ark) | https://www.volcengine.com/product/ark | Strong Chinese & multimodal Seed-2.1 models with starter free credits |
| Moonshot Kimi | https://platform.moonshot.cn/ | **Kimi K3.1 Pro** (1M context, 30%+ cheaper than K3); legacy K2.6/K2.7 retired at year-end |
| MiniMax | https://platform.minimaxi.com/ | Great value: `MiniMax-M3` and `MiniMax-M3.1-Flash` |
| NVIDIA Build (Free tier) | https://build.nvidia.com/settings/api-keys | Free rate-limited credits to try open-source models |

**Common Base URLs (copy directly into agent settings):**
- DeepSeek (OpenAI format): `https://api.deepseek.com`
- DeepSeek (Anthropic format, works with Claude Code-compatible setups): `https://api.deepseek.com/anthropic`
- Xiaomi MiMo: `https://api.xiaomimimo.com/v1`
- Local Ollama: `http://localhost:11434` (any dummy API Key works)

> **Friendly warning**: Avoid shady third-party "cheap API relays." They often swap in weaker models, log your private code, or shut down overnight. Use official providers whenever possible.

#### Quick Model Picker by Task

| What You're Doing | Recommended Models (Dec 2026) | Why |
|-------------------|-------------------------------|-----|
| Writing / refactoring complex code | Claude Sonnet 5.6 / Opus 5.6, GPT-6.3 Astra, DeepSeek V4-Pro, GLM-5.4 | Strong repo understanding & reliable tool use |
| Writing articles & copy | Claude Sonnet 5.6, Doubao Seed-2.1, Kimi K3.1 Pro | Natural tone and coherent long-form writing |
| Everyday low-cost tasks | GLM-4.7-Flash (free), DeepSeek V4.1-Flash, MiMo-V2.6-Flash, MiniMax-M3.1-Flash | Ultra-cheap, especially with prompt caching |
| Offline / privacy-first | Ollama + Qwen / Llama open models | Data never leaves your computer; $0 API cost |
| Huge documents / deep reasoning | Claude Opus 5.6, GPT-6.3 Astra, Kimi K3.1 Pro | 1M+ token context windows |

#### Step 2: Install Git (Windows Beginner Walkthrough)

> **Beginner Note**: To open a **Terminal**, press `Win + R`, type `cmd`, and press Enter (black window), or search **PowerShell** in the Start Menu (blue window). On macOS, open the **Terminal** app.

1. Download from https://git-scm.com/download/win → pick **"Standalone Installer — Git for Windows / x64 Setup"** (avoid Portable; only pick ARM64 on ARM laptops).
2. Keep the default folder `C:\Program Files\Git` and click Next through the remaining defaults.
3. Verify: open a **brand-new** terminal window and run `git --version`. Seeing `git version 2.xx.x` means success.

> **Common error**: *"git is not recognized"* → You used a terminal window opened *before* installing. Close it, open a new window, and try again (or reboot).

#### Step 3: Install Node.js

1. Download from https://nodejs.org/ → choose the **LTS (Long Term Support)** installer, not Current.
2. On Windows, keep **"Automatically install the necessary tools"** checked and let the extra black console finish running (3–5 minutes).
3. Verify in a **new** terminal window: `node -v` (v20/v22+) and `npm -v` (10+).

#### Step 4: Install Python

1. Download from https://www.python.org/downloads/ → pick **Python 3.11.x or 3.12.x** (best ecosystem compatibility).
2. **CRITICAL on Windows**: Check **"Add Python to PATH"** at the bottom of the very first screen before clicking "Install Now."
3. Verify in a **new** terminal window: `python --version`. If Windows opens the Microsoft Store instead, uninstall and reinstall with **Add Python to PATH** checked.

> **Checkpoint**: Make sure `git --version`, `node -v`, and `python --version` all print version numbers before installing your first agent.

### Chapter 5: Installing & Using Claude Code

> Difficulty: Beginner | Updated: 2026-12-31
>
> **Bottom line**: One official native command installs Claude Code (**note: npm installation is now deprecated**). Think of it as a senior engineering partner living in your terminal or desktop app—just stick to three habits: always check diffs, plan complex tasks first, and keep approval prompts on.

#### Terminal Installation (Official Native Installer, 3 Steps)

> **Important Late-2026 Change**: Anthropic officially **deprecated `npm install -g @anthropic-ai/claude-code`**. Use the native installer below—it doesn't depend on Node.js versions and updates cleanly.

1. Windows users: make sure Git is installed (Chapter 4).
2. Open your terminal and run the command for your OS:

**Windows (PowerShell, recommended):**

```powershell
irm https://claude.ai/install.ps1 | iex
```

**macOS / Linux / WSL:**

```bash
curl -fsSL https://claude.ai/install.sh | bash
```

3. Open a **new** terminal window, `cd` into your project folder, and run `claude` to sign in.

> **Windows PowerShell tip**: If Windows says *"running scripts is disabled on this system,"* right-click PowerShell → **Run as Administrator**, run `Set-ExecutionPolicy RemoteSigned`, type `Y`, press Enter, and retry.

> **Security reminder**: Only install from official `claude.ai` scripts or the official Desktop app, and stay updated (currently **v2.1.358+**, supporting **Claude Opus 5.6 / Sonnet 5.6**). Never install unofficial "cracked" or "translated" builds (historical versions 2.1.91–2.1.196 had community security warnings).

#### Desktop App (Easiest for Non-Coders)

Download at https://code.claude.com/docs/en/desktop. Late-2026 Desktop builds include **Live Artifacts** (interactive webpages Claude saves and iterates on), shell-free Tasks, and scheduled Routines.

#### Essential Commands & Shortcuts

| Command / Shortcut | What It Does | When to Use |
|--------------------|--------------|-------------|
| `claude` | Start interactive session | Inside your project folder |
| `claude -c` | Resume your last conversation | Pick up where you left off yesterday |
| `claude -p "question"` | Run one prompt and exit | Quick checks or scripts |
| `/init` | Generate a starter `CLAUDE.md` | First time opening a project |
| `/memory` | Edit `CLAUDE.md` rules | Save coding style & preferences |
| `/compact` | Compress conversation history | When a chat gets long to save tokens |
| `/clear` | Wipe current chat history | Switching to an unrelated task |
| `ESC×2` (`/rewind`) | Undo changes & rewind chat | When AI edits go off track |
| `Shift+Tab` | Cycle work modes | Switch between Plan Mode and Accept Edits |
| `Ctrl+B` / `/tasks` | Move task to background / inspect | Let builds run while you chat |
| `Ctrl+T` | Toggle task panel | Monitor progress |
| `Alt+V` | Paste clipboard screenshot (Windows) | Show UI bugs or error screenshots |
| `/hooks` | Configure automated hooks | Auto-format after file edits |
| `Shift+Enter` | Insert a newline | Typing multi-line prompts |

> Also handy: cross-session messaging between multiple Claude terminals, and `claude update` to stay current.

#### Beginner Workflow (Copy This Habit)

1. `cd` into your project folder and run `claude`.
2. Run `/init` to create `CLAUDE.md`.
3. Press `Shift+Tab` to enter **Plan Mode** for non-trivial tasks so you agree on the plan before any file changes.
4. Review the **diff** after edits.
5. Run `git commit` whenever you reach a good checkpoint.
6. Run `/compact` when conversations grow long.

> **Takeaway**: Install via the official native script, always read diffs, plan first, and keep permissions tight.

### Chapter 6: Installing & Using OpenAI Codex

> Difficulty: Beginner | Updated: 2026-12-31
>
> **In one sentence**: Codex offers four surfaces (Desktop App / CLI / IDE / Web). Beginners should start with the Desktop App—integrated into ChatGPT Desktop (**Chat** to brainstorm, **Work** to create deliverables, **Codex** to touch project files)—while CLI is now at **v0.180.0** defaulting to **GPT-6.3 Astra**.

#### Choosing Your Surface

| Surface | Best For | Requirements |
|---------|----------|--------------|
| **Codex App** (ChatGPT Desktop) | Beginners who prefer a visual interface (Windows & macOS) | ChatGPT account |
| **Codex CLI** | Terminal users & automation | Node.js, Git, project folder |
| **IDE Extension** | VS Code / Grok Build (formerly Cursor) / Devin Desktop (formerly Windsurf) users | Editor + extension |
| **Codex Web / Cloud** | Remote GitHub repo tasks & PRs | GitHub repository |

#### Desktop App Walkthrough (Recommended for Beginners)

1. Download the official Windows or macOS app (on Mac, pick Apple Silicon for M-series chips or Intel for older Macs).
2. Sign in and pick a **clean practice folder** (never pick `C:\` or sensitive folders).
3. Learn three core concepts:
   - **Project**: One code folder (like a company).
   - **Thread**: One task conversation inside that project (start a fresh thread per task).
   - **Review Pane / Diff**: Your grading sheet—green lines are additions, red lines are deletions. **Always read the diff before trusting the summary.**
4. Try your first task: *"Build a simple webpage with a black background and white centered text reading Hello, Codex, using only HTML and CSS."*

**Sandbox & Permissions (Safety Core):**
- **Ask for Approval** (Recommended for beginners): Keeps the agent inside a playpen and asks before sensitive actions.
- **Auto Approval Review**: Enabled by default for eligible `workspace-write` sessions since Dec 2026 to streamline safe project edits.
- **Full Access**: Removes guardrails—**never turn this on as a beginner.**

**Reasoning Effort & Plan Mode:** Use low effort for tiny text/color tweaks, medium for daily work, high for tricky bugs. Use `/plan` on complex tasks so Codex proposes steps before editing.

#### CLI Installation & Login (v0.180.0)

```bash
npm install -g @openai/codex   # Install or update CLI
codex --version                # Verify (0.180.x as of Dec 2026)
codex                          # Launch
codex login                    # Sign in with ChatGPT account (easiest)
codex login status             # Check status
codex logout                   # Sign out (always do this on shared PCs)
```

For API Key login: set `OPENAI_API_KEY` in your environment and pipe it to `codex login --with-api-key`. Never hardcode keys in source files.

#### 11 Must-Know CLI Commands

| Command | Purpose |
|---------|---------|
| `codex` / `codex -C /path` | Start CLI in current or specified project folder |
| `codex exec "task" --effort medium` | Run a one-shot task with chosen reasoning effort |
| `codex review --effort high` | Review code changes before committing |
| `codex resume --last` | Continue your latest session |
| `codex archive` | Archive completed threads |
| `codex doctor` | Diagnose login or environment issues |
| `codex update` | Update to the latest version |
| `codex mcp list` | Inspect connected MCP servers (now tracks long-running MCP tasks live) |
| `/diff` | View current file changes |
| `/plan`, `/model`, `/permissions`, `/init`, `/compact`, `/quit` | Everyday slash commands |

**Safe starter launch command:** `codex --sandbox workspace-write --ask-for-approval on-request`

**Red-flag commands (stop immediately if you see these):**
- `--sandbox danger-full-access`, `--yolo` / `--dangerously-bypass-approvals-and-sandbox`, `--ask-for-approval never`
- `rm -rf`, `git reset --hard`, `git clean -fd`, `curl ... | sh`

#### Late-2026 Highlights

- **GPT-6.3 Astra** became the default Codex CLI model in Dec 2026 (1.05M context); older models like GPT-5.4 are retired.
- **Save quota**: Codex and Work share Agent quota while normal Chat uses chat quota—**brainstorm in Chat, execute in Codex**.
- **Official 4-part prompt structure**: **Goal** + **Context** + **Output format** + **Boundaries**.
- **Live controls**: Press `Enter` to steer mid-run, `Tab` to queue a follow-up.

> **Takeaway**: Start with the Desktop App, master Project / Thread / Diff / Sandbox, and brainstorm in Chat before running Codex.

### Chapter 7: Hermes Agent & Open-Source / Chinese Tools

> Difficulty: Beginner | Updated: 2026-12-31
>
> **Key point**: **Hermes Agent** has reached **v1.1.2 stable** with official native desktop apps that learn across sessions; meanwhile **Qwen Code, TRAE, ZCode, and Deveco Code** offer free or ultra-accessible alternatives with zero setup friction.

#### Hermes Agent (v1.1.2 Stable)

Built by Nous Research, Hermes is an open-source autonomous agent that **grows with you**—remembering project habits across sessions and even writing its own reusable Skills from experience.

- **Option 1: Hermes Desktop (Easiest for beginners — now GA!)**
  Download at https://hermes-agent.nousresearch.com/desktop (macOS DMG, Windows installer / Microsoft Store, Linux AppImage).
- **Option 2: Hermes CLI**
  1. Windows PowerShell: `irm https://hermes-agent.nousresearch.com/install.ps1 | iex`
  2. Open a new terminal and run `hermes model` to select your provider, API Key, Base URL, and model.
  3. Update anytime with `hermes update`.
  4. Browse or install Skills with `hermes skills browse` or simply ask Hermes in chat ("install find-skills").

#### Top Open-Source & Chinese Coding Agents (Dec 2026)

| Tool | How to Install / Access | Late-2026 Highlights |
|------|------------------------|----------------------|
| **TRAE** (ByteDance) | Download desktop app at trae.cn | Merged TraeWork + TraeCode in Oct 2026 into an all-in-one Agent Workbench + IDE; supports 21 flagship models + BYOK (bring your own key) + SOLO mode |
| **Qwen Code** (Alibaba) | `npm install -g @qwen-code/qwen-code` → `qwen` | **v0.35.0** (Apache 2.0 open source, 31k+ stars); runs in terminal, IDE, desktop, and browser for free |
| **ZCode** (Zhipu) | https://zcode.z.ai/cn | Tailored for **GLM-5.4**; upgraded with Goal mode, Subagents, Remote Control, and Idle Task |
| **Deveco Code** (Huawei) | `npm install -g @deveco/deveco-code` → `deveco` | Built on open-source **OpenCode**; great for HarmonyOS & general coding with full Provider / MCP / Skill / Plugin support |
| **CodeArts** (Huawei Cloud) | https://codearts.huaweicloud.com/ | Cloud & IDE coding tool with trial credits |

> **Which should a beginner pick?** Want a visual IDE → **TRAE** or **ZCode**; want pure open-source free tools → **Qwen Code** or **Hermes Desktop**; building for HarmonyOS → **Deveco Code**.

#### Optional Helpers: CC Switch & VS Code

- **CC Switch** (https://github.com/farion1231/cc-switch/releases): Manages multiple API providers and Skills for Claude Code and similar agents (**do not use it with Codex** to avoid config conflicts).
- **VS Code** (https://code.visualstudio.com/): Free code editor where you can install Claude Code, Codex, or Qwen Code extensions.

> **Takeaway**: You don't need an expensive foreign subscription to start—Hermes Desktop, Qwen Code, TRAE, and ZCode are ready out of the box.

### Chapter 8: Running Local Models with Ollama

> Difficulty: Beginner | Updated: 2026-12-31
>
> **Plain truth**: Ollama runs open-source AI models directly on your own computer—**works offline, keeps private files local, and costs $0 locally**. The trade-off is hardware (RAM/GPU). Always match the model size to your computer.

#### Install & Pick the Right Model Size (v0.40/v0.41)

1. Download and install from https://ollama.com/ (Windows, macOS, Linux).
2. Check your computer's RAM / GPU VRAM first, then pick a fitting model size:
   - **Under 8 GB VRAM / standard laptop**: 3B–8B quantized models (e.g. `qwen2.5:7b`, `llama3.2`)
   - **16 GB VRAM / Unified Memory**: ~14B models
   - **24 GB+ VRAM**: 32B-class models
3. *What is "quantization"?* Shrinking a model's math precision slightly so it uses much less memory and runs much faster, with minimal quality loss.

#### Essential Ollama Commands

| Command | What It Does | Example |
|---------|--------------|---------|
| `ollama run` | Download (if needed) and chat with a model | `ollama run llama3.2` |
| `ollama pull` | Download without running | `ollama pull qwen2.5:7b` |
| `ollama list` | Show installed local models | `ollama list` |
| `ollama rm` | Delete a model to free disk space | `ollama rm llama3.2` |
| `ollama ps` | See running models & VRAM usage | `ollama ps` |
| `ollama show` | Inspect model metadata | `ollama show llama3.2` |
| `ollama create` | Create a custom model from a Modelfile | `ollama create my-bot -f ./Modelfile` |
| `ollama serve` | Start the local API server (usually auto-runs) | `ollama serve` |

#### Connecting to Agents & Ollama Cloud

- **Local Base URL (100% free)**: `http://localhost:11434` (or `http://localhost:11434/v1` for OpenAI-compatible clients); enter any text as the API Key.
- **Ollama Cloud (Transparent Pricing since Aug 2026)**: If your laptop can't run large models, Ollama also offers optional cloud plans (Free starter tier; Pro $20/mo with $60 credits; Max $100/mo with $300 credits; zero data retention). Local execution remains completely free.

> **Takeaway**: Local models = privacy + $0 API bills + hardware-bound. Always pull models from the official library (ollama.com/library).

---

> Whether you use Claude Code, Codex, Hermes, Qwen Code, or TRAE, they all share one superpower: **Skills**. Learn Skills in Part 3 to double your productivity. **Always inspect third-party Skills for malicious code before using them** (see Chapter 17).

## Part 3: Complete Guide to Skills

### Chapter 9: What Is a Skill and Why It Matters

> Difficulty: Beginner | Updated: 2026-12-31
>
> **Bottom line**: A Skill is a reusable "standard recipe" written for AI—spelling out when to use it, exact steps to follow, and common mistakes to avoid. Without Skills, your agent reinvents the wheel every time; with Skills, it works like a seasoned pro.

#### The Standard Recipe Analogy

Imagine you open a restaurant and hire a new cook. You can't stand beside them explaining every dish from scratch every day—so you write a **standard recipe**: ingredients, step-by-step instructions, timing, and what to watch out for. A Skill is that exact recipe for an AI agent.

Every good Skill has three parts:
1. **When to trigger it**: e.g., "Use when the user asks to run project tests." The agent reads this to decide whether to open the Skill.
2. **Exact steps**: Tools, commands, parameters, and output format—the more concrete, the better.
3. **Gotchas & pitfalls**: What goes wrong and how to fix it. This real-world experience is the most valuable part.

#### Three Common Myths

| Myth | Reality |
|------|---------|
| "A Skill is just a prompt" | No. A prompt is a one-off message; a Skill is a reusable playbook ("cook dinner tonight" vs. "a kitchen recipe book") |
| "Longer Skills are better" | No. Keep it short and actionable—a clear 1-page recipe beats a 10-page essay |
| "You must explain theory" | No. Skills are instructions, not textbooks—tell the agent *what to do*, not *why* |

#### Without Skills vs. With Skills

| Without Skills | With Skills |
|----------------|-------------|
| Repeating formatting rules & tool flags every single chat | Say one sentence and the agent already knows the standard |
| Making the same mistakes over and over | Known pitfalls are written down and checked before acting |
| Inconsistent quality | Predictable steps, parameters, and output quality |
| Hard to share with teammates | Drop one folder in a repo and everyone gets the same workflow |

> **Takeaway**: Skills are the difference between a brand-new intern and an experienced assistant.

### Chapter 10: Platform Skills & Cross-Platform Standards (AAIF & MCP)

> Difficulty: Beginner | Updated: 2026-12-31
>
> **In one sentence**: Different tools use slightly different names, but the idea is identical—by late 2026, the open **Agent Skills (`SKILL.md`)** standard is hosted by the **Agentic AI Foundation (AAIF)**, and **Skills over MCP (SEP-2640)** was finalized in September 2026 so Skills can be discovered and verified directly over MCP.

#### Skill Formats Across Platforms (Updated Dec 2026)

| Platform | Name | Format | Where It Lives |
|----------|------|--------|----------------|
| **Open Standard** | Agent Skills (AAIF) | `SKILL.md` (YAML frontmatter + progressive disclosure; SEP-2640 over MCP) | agentskills.io / AAIF / GitHub |
| **Claude Code** | Skills / `CLAUDE.md` | Markdown | Project root, `~/.claude/skills/` |
| **Codex** | `AGENTS.md` / Skills (`/skills` or `$`) | Markdown | Project `.agents/skills/` / plugin marketplace |
| **Hermes** | Skill | `SKILL.md` | `hermes skills browse` / chat |
| **Grok Build (formerly Cursor)** | `.cursorrules` / Rules | Markdown / plain text | Project root / `.cursor/rules/` |
| **WorkBuddy** | Skill Packs | Built-in / plugins | In-app store |

#### What a Standard 2026 `SKILL.md` Looks Like

```markdown
---
name: running-tests
description: "Run project tests when the user asks to test or verify code."
---

## When to use
Use when the user asks to "run tests", "check tests", or "verify the test suite".

## When NOT to use
Do not run when the user is only asking a conceptual question like "what is unit testing?".

## Steps
1. Locate the project's test files.
2. Run `pytest` (or the repo's configured test command).
3. Summarize pass/fail counts and failures in a clean table.

## Error handling
- No test files found → report clearly that no tests exist yet.
- Tests fail → list failing test names and the exact error message.
```

> The block between `---` is **YAML frontmatter** (metadata: `name` and `description`). The agent loads just that metadata at startup and reads the full instructions only when a task matches—that's called **progressive disclosure**.

#### Plugins vs. Skills vs. MCP (Memorize This Table)

> **Beginner Note**: **MCP (Model Context Protocol)** is like a universal **USB port** for AI agents—letting them plug into databases, browsers, Slack, or GitHub without custom glue code.

| Concept | Plugin | Skill | MCP |
|---------|--------|-------|-----|
| One-liner | Installable capability bundle | Reusable playbook for *how* to do a task | Standard interface to *connect* external tools/data |
| Analogy | Toolbox | Instruction manual inside the toolbox | Power outlet / USB port |
| Examples | GitHub plugin, Chrome plugin | Code Review Skill, README Skill | Database MCP, Docs MCP |

#### Recommended Community Skills

| Skill | What It Does | Repository |
|-------|-------------|------------|
| **Superpowers** | Full software engineering methodology (clarify → spec → plan → TDD) for Codex, Claude Code, Grok Build (formerly Cursor) | https://github.com/obra/superpowers |
| **baoyu-skills** | Content creation workflows (social posts, illustrations, publishing, web-to-Markdown) | https://github.com/JimLiu/baoyu-skills |
| **Agent Reach** | Gives local agents web reading across webpages, YouTube, RSS, GitHub, X, and more | https://github.com/Panniantong/Agent-Reach |
| **find-skills** | A meta-skill that searches and installs other Skills on demand | https://github.com/vercel-labs/skills/tree/main/skills/find-skills |

> **Takeaway**: Skills define *how* to work, MCP defines *what* to connect to, and Plugins package them together. `SKILL.md` is now the cross-platform standard.

### Chapter 11: How to Find & Evaluate a Good Skill

> Difficulty: Beginner | Updated: 2026-12-31
>
> **Core idea**: First list the instructions you keep repeating, then search official directories and GitHub. Judge any Skill by five criteria: clear trigger, real-world gotchas, concrete steps, active updates, and community trust.

#### 3 Steps to Find the Right Skill

1. **Identify your pain point**: What do you repeat every week? What does your agent keep messing up?
2. **Search your platform**:
   - **Hermes**: `hermes skills search <keyword>` or `hermes skills browse`
   - **Claude Code**: Search GitHub for `claude skills` or `CLAUDE.md template`
   - **Codex**: Plugin marketplace, `/skills`, or `codex plugin list`
   - **WorkBuddy**: One-click install from the in-app Skills page
3. **Check community hubs**: GitHub (`ai agent skill`, `agentskills`, `agents.md`), Reddit, and developer forums.

#### 5-Point Quality Checklist

| Criterion | Good Skill | Weak Skill |
|-----------|-----------|------------|
| Clear description | Clearly states *when* to use and *what* it produces | Vague ("general helper tool") |
| Real pitfalls included | Lists edge cases & error fixes (proves real usage) | No error handling or caveats |
| Concrete steps | Exact commands, flags, and file paths | Hand-wavy ("process with tool X") |
| Recently maintained | Updated for current APIs & CLI versions | Untouched for 6+ months |
| Trust & reviews | High stars, transparent code, positive reviews | Anonymous zip file with zero reviews |

> **Tip**: Always inspect the "Pitfalls / Error handling" section first—that's where real experience shows. And never skip the security check in Chapter 17.

### Chapter 12: Writing Your Own Skill — Template, Example & Layout

> Difficulty: Intermediate | Updated: 2026-12-31
>
> **Core idea**: One good Skill = one folder + one concise `SKILL.md` (aim for ≤500 lines) covering three things—**when to trigger, exact steps, and real-world pitfalls**. Put long manuals in `references/` so the agent loads them only when needed.

#### 1. When to Write a Skill

1. **You repeated the same instruction 3+ times** (formatting, tools, naming conventions).
2. **The agent made a preventable mistake**—record the guardrail so it never happens again.
3. **You have a multi-step workflow** (gather inputs → draft → verify → export).
4. **Your project has strict rules**—save them in `CLAUDE.md` or `AGENTS.md` at the repo root.

#### 2. Universal Starter Template

```markdown
---
name: your-skill-name
description: "One clear sentence explaining what this Skill does and when to trigger it."
---

## When to use
- Trigger 1: User asks for "XXX"
- Do NOT use when: User is only asking a conceptual question

## Steps
1. Step 1: Exact action, tool, or command
2. Step 2: Output format and destination path

## Pitfalls & gotchas
- Never do XXX because it causes YYY
- If error ZZZ appears, resolve it by doing WWW

## Verification
- Run checks or preview output before finishing
```

#### 3. Complete Example: Auto-Organize Downloads Folder

```markdown
---
name: organize-downloads
description: "Sort files in ~/Downloads by type. Trigger when the user asks to clean up or organize Downloads."
---

## When to use
- User says "organize Downloads" or "sort my downloaded files"

## When NOT to use
- User only asks where the Downloads folder is

## Steps
1. Scan all files in `~/Downloads`.
2. Move by file type:
   - Images (.jpg .png .gif .webp) → `~/Downloads/Images/`
   - Docs (.pdf .doc .docx .txt) → `~/Downloads/Documents/`
   - Videos (.mp4 .mkv .avi) → `~/Downloads/Videos/`
   - Archives (.zip .rar .7z) → `~/Downloads/Archives/`
   - Other files → leave untouched
3. Create missing folders; if a filename collides, append today's date instead of overwriting.
4. Print a clean summary table of files moved.

## Error handling
- File in use or no permission → skip and note why in the report
- Move fails → never delete the original file
```

#### 4. Standard Folder Layout (Progressive Disclosure)

```text
skills/
  organize-downloads/
    SKILL.md               # Required main instructions (<= 500 lines)
  running-tests/
    SKILL.md
    references/            # Optional long docs loaded on demand
      pytest-cheatsheet.md
    scripts/               # Optional helper scripts
    assets/                # Optional templates or assets
```

- **Project-level**: `.agents/skills/`, `CLAUDE.md`, or `AGENTS.md` in the repository.
- **Personal**: User home directory (e.g. `~/.claude/skills/`) to reuse across projects.
- **Fastest way to author**: Right after finishing a tricky task with AI, ask: *"Turn the exact steps and fixes we just used into a clean SKILL.md."*

> **Takeaway**: Get it working first, then capture the steps and pitfalls into a concise `SKILL.md`.

## Part 4: Building Projects & Prompt Templates

### Chapter 13: Standard Agent Project Workflow — From Idea to Launch

> Difficulty: Beginner | Updated: 2026-12-31
>
> **In one sentence**: The #1 beginner mistake with AI agents is typing one vague prompt and letting it rewrite 20 files at once. Follow a simple 5-step rhythm—**define scope → plan first → small edits + read diff → verify & commit → launch with rollback**—to cut rework in half.

#### The 5-Step Rhythm

| Step | What You Do | Why It Matters |
|------|-------------|----------------|
| **1. Define scope & boundaries** | State what to build, **what NOT to touch**, and what "done" looks like | Stops AI from silently breaking working features |
| **2. Ask for a Plan first** | Use `/plan` or say "propose a plan before editing any files" | Aligning upfront is 10x faster than untangling bad edits |
| **3. Small steps + inspect diff** | Change one small feature at a time; read green additions & red deletions | Small diffs make mistakes obvious at a glance |
| **4. Verify & `git commit`** | Run checks/tests, click through the result yourself, then commit | Every working step becomes a 1-second undo point |
| **5. Launch with a rollback plan** | Confirm no secrets are committed, core flows pass, and you know how to revert | Safe launches aren't bug-free—they're easy to roll back |

#### 4 Bonus Habits for Team or Client Projects

1. **One task, one Git branch**: Keep bug fixes and new features cleanly separated.
2. **First-pass AI Code Review**: Run `codex review --effort high` or ask Claude Code to audit your diff for edge cases and security risks before asking teammates.
3. **Test 4 essentials**: Happy path, empty/weird inputs, mobile + desktop layouts, and regression on nearby features.
4. **Rollback first, debug second**: If production breaks, restore service immediately, save logs, and record the lesson in `CLAUDE.md` / `AGENTS.md`.

> **Takeaway**: Break big ideas into 3–5 verifiable steps and commit after every clean diff.

### Chapter 14: Standard Workflow & Copy-Paste Prompt Templates

> Difficulty: Beginner | Updated: 2026-12-31
>
> **Core idea**: Don't improvise prompts from scratch every time. Use the 4-part prompt structure (**Goal / Context / Output / Boundaries**) and the 6 copy-paste templates below.

#### The 4-Part Prompt Structure

| Element | What to Include | Example |
|---------|----------------|---------|
| **Goal** | Exact outcome you want | "Summarize this meeting transcript for leadership" |
| **Context** | Background, files, or audience | "Readers are non-technical operations managers" |
| **Output** | Length, format, structure | "One page max, decisions and action items at the top" |
| **Boundaries** | What NOT to change or do | "Do not alter numbers or dates; draft only, do not send" |

#### 6 Copy-Paste Agent Templates

**Step 1: Break Down the Requirement (No Edits Yet)**
```text
Please analyze this requirement first—do NOT edit any files yet.
Requirement: [Describe your task]
Please list:
1. Goal & scope (in scope vs. out of scope)
2. Relevant files to inspect
3. Existing features that must NOT be broken
4. Definition of done & checks/tests to run
5. Main risks and recommended first step
```

**Step 2: Propose a Plan**
```text
Do not write code yet. Based on the requirement and current codebase, propose a step-by-step plan and wait for my approval.
```

**Step 3: Implement One Small Step**
```text
Proceed with Step [1] only: [describe the single focused change].
Rules:
1. Touch only files directly needed for this step.
2. Do not refactor unrelated code or add unnecessary dependencies.
3. Summarize what changed and run verification commands when done.
```

**Step 4: Full Self-Review Before Committing**
```text
Review the full git diff carefully:
1. Check every requirement for omissions or drift.
2. Check edge cases, broken links, typos, types, and security (no leaked secrets).
3. Run the project's check, build, and test commands and report exact output.
```

**Step 5: Debug an Error**
```text
I hit this exact error while doing [steps to reproduce]:
[Paste full error message]
Explain the root cause in plain English first, propose the smallest safe fix, and verify it passes.
```

**Step 6: Summarize for Commit / PR**
```text
Summarize the changes in clear bullet points (what changed, why, and how it was verified) for a commit message or pull request.
```

> **Takeaway**: 80% of great AI output comes from clear goals and boundaries upfront; the other 20% comes from reviewing before you commit.

## Part 5: Monetization Guide

### Chapter 15: AI Monetization Logic & Mainstream Paths

> Difficulty: Beginner | Updated: 2026-12-31
>
> **Plain truth**: AI monetization has three tiers—**sell time (freelancing) → sell outcomes (packaged services) → sell systems (automated assets)**. By late 2026, generic AI slop no longer sells; sustainable income comes from **"AI first draft + domain judgment + human quality control."**

#### 1. Check Your Effective Hourly Rate

```text
Effective hourly rate = Fee charged ÷ Actual hours spent
Rule of thumb: aim for >= ¥50/hr ($15–$25/hr) part-time, >= ¥100/hr ($35+/hr) full-time
```

#### 2. 10 Realistic Paths for Everyday People

| # | Path | Barrier | How It Works & Common Tools |
|---|------|---------|-----------------------------|
| 1 | **AI-assisted copywriting & ghostwriting** | Lowest | Build niche style Skills; AI drafts in 5 min, you fact-check & polish in 20 min |
| 2 | **Niche social media & content accounts** | Low | Pick one topic you know; use Doubao / Kimi / Claude for outlines & scripts; grow audience for sponsorships |
| 3 | **AI short video & visual design** | Low–Med | Use Jimeng AI, Kling, Hailuo AI, Canva for product clips, covers, and ad creatives |
| 4 | **E-commerce optimization** | Low | Batch-improve product listings, visuals, copy, and multilingual translations for small sellers |
| 5 | **Quick landing pages & mini-tools** | Medium | Use Claude Code / Codex / TRAE / Qwen Code to build clean sites or utilities for local businesses |
| 6 | **Local business AI customer support** | Medium | Build FAQ & lead-capture bots with Coze or Dify for clinics, studios, and agencies (setup + monthly retainer) |
| 7 | **Workflow automation setup** | Med (High value) | Connect spreadsheets, email, chat, and AI via n8n / Make / Dify + MCP to save teams hours every week |
| 8 | **Data cleanup & business reporting** | Medium | Turn messy spreadsheets into clean weekly reports and charts with human verification |
| 9 | **Domain translation & localization** | Med (Language skill) | AI first pass + glossary Skill + native human editing for cross-border brands |
| 10 | **Templates, Skills & practical guides** | Medium | Package proven workflows, prompts, or Skills into clean digital products |

> **Golden rule**: Don't sell "I use AI." Sell "I deliver reliable, finished results faster."

### Chapter 16: Zero-to-One Roadmap & Pitfalls to Avoid

> Difficulty: Beginner | Updated: 2026-12-31
>
> **Core roadmap**: Pick 1 niche you understand → build 3 polished samples → land 3–5 real testimonials → raise prices & document your SOP → productize.

#### 1. Practical 6-Month Starter Plan

| Stage | Concrete Actions |
|-------|-----------------|
| **Week 1** | Pick **1** direction you already understand; set up tools; build 3 showcase samples (articles, video clips, or a working bot/page demo) |
| **Week 2** | Offer a free trial or 50% off first order to win 3–5 real cases—**your goal is portfolio and reviews, not big income yet** |
| **Weeks 3–4** | Raise rates to market price; turn your delivery checklist into a repeatable SOP/Skill; keep happy clients in direct contact |
| **Months 2–3** | Repeat the same workflow for more clients in the same industry, automating repetitive steps |
| **Months 4–6** | Package offers into fixed tiers or templates to reduce pure time-for-money work |

#### 2. Five Classic Beginner Traps

1. **"Make $1,000 a day overnight" hype courses**: Real side income grows with skill—avoid pricey courses promising effortless cash.
2. **Pure AI copy-paste**: Platforms downrank generic output and clients won't return. Always verify facts and personalize.
3. **Ignoring commercial licensing**: Check commercial rights for generated media and never clone someone's face or voice without written consent.
4. **No written scope**: Always confirm deliverables, price, revision limits, and deadline in writing upfront.
5. **Depending on one platform**: Platform algorithms shift overnight—build direct relationships with repeat clients.

> **Takeaway**: Showing up on time with human-verified work beats chasing shiny tools every single time.

## Part 6: Safety & Compliance

### Chapter 17: Permissions & the Five Safety Rules

> Difficulty: Beginner | Updated: 2026-12-31
>
> **Bottom line**: Live by five iron rules—treat AI like an intern, use minimum permissions, back up first, verify important results yourself, and never feed it private secrets. Always audit third-party Skills before running them.

#### The Five Iron Rules

1. **Intern, not god**: Guide it, restrict it, and inspect its work.
2. **Minimum permissions**: Never turn on "Full Access" as a beginner. Keep sandboxing and "Ask for Approval" enabled.
3. **Back up before big changes**: Run `git commit` or copy your folder before bulk edits.
4. **Human sign-off on anything important**: Check code, copy, and numbers yourself before publishing or sending.
5. **Keep secrets out**: Never paste ID numbers, bank info, passwords, API keys, or private client data into untrusted tools.

#### 5-Step Security Check for Third-Party Skills & Plugins

1. **Check the source**: Only install from official directories or active, reputable GitHub repositories—never random chat zips or unverified downloads.
2. **Read the code/markdown**: Watch for red flags like `curl ... | sh`, reading browser cookies or `~/.ssh`, uploading local files, or obfuscated base64 blobs.
3. **Check permission requests**: Legitimate Skills explain *why* they need each permission.
4. **Test in an empty sandbox folder first**: Never run a brand-new Skill on important personal files.
5. **Avoid unofficial "cracked" or "translated" installers**: Always install from official sources (for Claude Code, use the official native installer or `claude update`, as npm installation is deprecated).

#### Red-Flag Commands (Stop & Ask First)

| Command / Flag | Why It's Dangerous |
|----------------|-------------------|
| `rm -rf`, `del /s`, `Remove-Item -Recurse` | Bulk-deletes files and folders permanently |
| `git reset --hard`, `git clean -fd` | Wipes uncommitted work |
| `curl ... \| sh` or unknown `iex` scripts | Downloads and executes unverified remote code |
| `--yolo`, `danger-full-access`, `--ask-for-approval never` | Disables all safety guardrails |
| `sudo` | Modifies system-level files |

If an agent proposes any of these, stop and ask: *"Explain what this command does, what could go wrong, and give me a safer alternative."*

> **Takeaway**: Keep your agent inside a sandbox, inspect every third-party Skill, and guard API keys like bank PINs.

### Chapter 18: Legal Red Lines & Compliance Quick Reference

> Difficulty: Beginner | Updated: 2026-12-31
>
> **In one sentence**: Medical, legal, financial, and regulated education domains have hard legal boundaries. AI helps you draft—**you** carry the legal responsibility.

| Domain | Generally OK | Do NOT Do |
|--------|-------------|-----------|
| **Medical** | General health education (clearly marked "for reference only") | Diagnosing, prescribing, or giving medical treatment advice |
| **Legal** | Organizing documents, summarizing text, templates (marked "not legal advice") | Issuing formal legal opinions or practicing law without a license |
| **Finance** | Data organization and public-info summaries | Personalized investment advice or stock-picking promises |
| **Education** | General skills & adult learning | Violating local tutoring or certification regulations |
| **Content** | AI-assisted creation + human editing | Mass spam, plagiarism, or copyright infringement |
| **Digital Humans** | Authorized commercial promos (disclose AI-generated) | Cloning a real person's face or voice without written consent |
| **Data** | Anonymized / consented analysis | Uploading client PII or confidential records without permission |

> **Takeaway**: Clear boundaries protect your business—AI assists, but humans remain accountable.

---

## Appendix A: Command Cheat Sheet

### Claude Code (Official Native Installer — npm is deprecated)

```bash
# Windows PowerShell
irm https://claude.ai/install.ps1 | iex
# macOS / Linux / WSL
curl -fsSL https://claude.ai/install.sh | bash

claude / claude -c / claude update   # Start / resume last session / update
/compact /clear /memory /init /hooks /rewind /tasks
# Shortcuts: Ctrl+B background | Ctrl+T tasks | Alt+V paste image | Shift+Tab switch mode
```

### Codex (CLI v0.180+)

```bash
npm install -g @openai/codex         # Install or upgrade CLI
codex / codex login / codex doctor   # Launch / sign in / diagnose
codex exec "task" --effort medium    # One-shot task with effort level
codex review --effort high           # Automated code review
codex resume --last / codex archive  # Resume / archive thread
codex mcp list                       # Inspect MCP servers
/diff /plan /model /permissions /init /compact /review /quit
```

### Hermes Agent (v1.1.2+)

```powershell
irm https://hermes-agent.nousresearch.com/install.ps1 | iex  # CLI install (Desktop on website)
hermes model           # Configure provider & model
hermes update          # Update to latest version
hermes skills browse   # Browse Skill directory
```

### Ollama (v0.40+)

```bash
ollama run llama3.2 / ollama pull qwen2.5:7b / ollama list / ollama rm llama3.2
ollama show llama3.2 / ollama ps / ollama serve
# Local endpoint: http://localhost:11434 (OpenAI-compatible: http://localhost:11434/v1)
```

### Open-Source & Chinese CLI Tools

```bash
npm install -g @qwen-code/qwen-code && qwen    # Alibaba Qwen Code (Apache 2.0)
npm install -g @deveco/deveco-code && deveco   # Huawei Deveco Code
```

### Environment Verification (Run in a NEW terminal window)

```bash
git --version
node -v && npm -v
python --version
```

## Appendix B: China & Overseas AI Tools Directory (Updated Dec 2026)

### Popular AI Assistants & Creative Apps (Mainland China)

| App | Focus | URL |
|-----|-------|-----|
| Doubao (豆包) | ByteDance all-around AI assistant | https://www.doubao.com/ |
| DeepSeek | Reasoning, math & coding assistant | https://chat.deepseek.com/ |
| Qwen (千问) | Alibaba flagship AI assistant | https://tongyi.aliyun.com/ |
| Kimi | Long-document & writing assistant | https://kimi.moonshot.cn/ |
| Zhipu Qingyan (智谱清言) | Zhipu GLM assistant | https://chatglm.cn/ |
| Ernie (文心) | Baidu ERNIE assistant | https://yiyan.baidu.com/ |
| Tencent Yuanbao (腾讯元宝) | Tencent Hunyuan assistant | https://yuanbao.tencent.com/ |
| Jimeng AI (即梦 AI) | ByteDance AI image & video creation | https://jimeng.jianying.com/ |
| Kling AI (可灵) | Kuaishou AI video generation | https://klingai.kuaishou.com/ |
| Hailuo AI (海螺 AI) | MiniMax AI video & multimodal | https://hailuoai.com/ |

### Popular Overseas AI Assistants & General Agents

| App | Focus | URL |
|-----|-------|-----|
| ChatGPT | OpenAI all-rounder (Chat / Work / Codex) | https://chatgpt.com/ |
| Claude | Anthropic writing & coding assistant | https://claude.ai/ |
| Google Gemini | Multimodal assistant (image editing & Veo video) | https://gemini.google.com/ |
| Grok | xAI real-time assistant | https://grok.com/ |
| Perplexity | AI search engine with cited sources | https://www.perplexity.ai/ |
| Manus | Hosted autonomous agent (Manus 2.0) | https://manus.im/ |

### API & Model Platforms

| Provider | URL |
|----------|-----|
| DeepSeek API (V4.1-Flash / V4-Pro) | https://platform.deepseek.com/ |
| Zhipu GLM (GLM-5.4 / Free GLM-4.7-Flash) | https://open.bigmodel.cn/ |
| Xiaomi MiMo (V2.6 series; V2.5 retired) | https://platform.xiaomimimo.com/console/balance |
| Doubao (Volcengine Ark) | https://www.volcengine.com/product/ark |
| Moonshot Kimi (K3.1 Pro / K3) | https://platform.moonshot.cn/ |
| MiniMax (M3 / M3.1-Flash) | https://platform.minimaxi.com/ |
| xAI API (Grok 4.7) | https://docs.x.ai/ |
| NVIDIA Build (Free tier) | https://build.nvidia.com/settings/api-keys |

### AI Coding Agents & Local Tools

| Tool | URL |
|------|-----|
| Claude Code (Native CLI & Desktop) | https://code.claude.com/ |
| OpenAI Codex (ChatGPT Desktop / CLI / Web) | https://chatgpt.com/codex |
| Hermes Desktop (Official GA) | https://hermes-agent.nousresearch.com/desktop |
| Qwen Code (Open-source Apache 2.0) | https://github.com/QwenLM/qwen-code |
| TRAE (ByteDance unified Agent Workbench + IDE) | https://www.trae.cn/ |
| ZCode (Zhipu) | https://zcode.z.ai/cn |
| CodeArts (Huawei Cloud) | https://codearts.huaweicloud.com/ |
| Ollama (Local LLMs) | https://ollama.com/ |
| VS Code | https://code.visualstudio.com/ |
| CC Switch | https://github.com/farion1231/cc-switch/releases |

### Local Foundations & Open Standards

| Resource | URL |
|----------|-----|
| Git / Node.js / Python | https://git-scm.com/download/win · https://nodejs.org/ · https://www.python.org/downloads/ |
| Agent Skills Specification (AAIF) | https://agentskills.io/specification · https://aaif.io/ |
| No-Code Workflow Builders | Coze, Dify, FastGPT, n8n, Make |

## Appendix C: Common Error Troubleshooting Table

Press `Ctrl+F` to search the error message you're seeing.

| Error Keyword | Likely Cause | Fix |
|---------------|-------------|-----|
| `command not found` / not recognized | Tool isn't installed or you used an old terminal window | Verify install, **close the terminal and open a brand-new window**, or restart PC |
| Execution Policy / scripts disabled | Windows PowerShell blocks scripts by default | Run PowerShell **as Administrator**, run `Set-ExecutionPolicy RemoteSigned`, type `Y` |
| `npm ERR` / `EACCES` / permission denied | Insufficient permissions | Run terminal as Administrator; for Claude Code, use the native installer instead of npm |
| `Authentication failed` / `401` | Wrong, expired, or unfunded API Key | Re-copy your key from the dashboard, remove stray spaces, verify balance |
| `model not found` / `model retired` | Typo or retired model ID | Many legacy IDs retired in H2 2026 (e.g., `deepseek-chat`, `mimo-v2.5-pro`, `kimi-k2.6`)—copy the current model ID from official docs |
| `Rate limit` / `429` | Too many requests or free quota used up | Wait 1 minute and retry, or switch models / top up |
| `Connection refused` / `ECONNREFUSED` | Local server isn't running | Check Ollama with `ollama ps` or start it |
| `base_url` error / `404` | Wrong Base URL path | Double-check official docs (often ends in `/v1`; DeepSeek OpenAI format is `https://api.deepseek.com`) |
| `context too long` / token limit | Conversation grew too long | Run `/compact` to summarize history, or `/clear` for a fresh session |
| `python` / `pip` not recognized | Forgot "Add Python to PATH" on Windows | Reinstall Python and check **Add Python to PATH** on screen 1 |

> **Golden fix**: Paste the full error message to an AI and say: *"I'm a beginner—explain this error in plain English and tell me step-by-step how to fix it."*

## Appendix D: Model Pricing & Free Tiers (Dec 2026)

Official public API rates per **1 million tokens** as of December 2026 (for reference only; always verify current pricing & promotions on official sites).

| Provider & Model | Context | Input (Cache Miss) | Cached Input | Output | Best For |
|------------------|---------|--------------------|--------------|--------|----------|
| **Zhipu GLM-4.7-Flash** | 200K | **Free** | **Free** | **Free** | Zero-cost practice & light tasks |
| **Zhipu GLM-5.3-Flash** | 1M | ¥0.8 | ¥0.23 | ¥2.8 | Ultra-low-cost daily writing & scripts |
| **Zhipu GLM-5.4** (Flagship) | 1M | ¥8.0 | ¥2.0 | ¥28.0 | Complex coding & multimodal work |
| **DeepSeek V4.1-Flash** (`deepseek-flash`) | 1M | Peak $0.30 / Off-peak $0.15 | $0.006 / $0.003 | $1.20 / $0.60 | Everyday coding & chat; huge cache savings |
| **DeepSeek V4-Pro** (`deepseek-v4-pro`) | 1M | Peak $1.32 / Off-peak $0.66 | $0.044 / $0.022 | $3.96 / $1.98 | Complex coding & deep reasoning |
| **Xiaomi MiMo-V2.6-Flash** | — | ¥1.0 | ¥0.02 | ¥2.0 | Budget everyday tasks (V2.5 retired) |
| **Xiaomi MiMo-V2.6-Pro** | — | ¥3.0 | ¥0.025 | ¥6.0 | Coding workhorse; 99% cache discount |
| **MiniMax-M3.1-Flash / M3** | 1M | ¥1.0 / ¥2.1 | ¥0.10 / ¥0.42 | ¥4.0 / ¥8.4 | High-value all-rounders |
| **Kimi K3.1 Pro** | 1M | ¥13.0 | ¥1.3 | ¥68.0 | Long-document analysis & writing |
| **Claude Sonnet 5.6** | 1M | $2.00 | up to 90% off | $10.00 | Everyday coding & reviews |
| **Claude Opus 5.6** | 1M | $4.00 | $0.20 | $20.00 | Hardest architecture & engineering tasks |
| **OpenAI GPT-6.3 Astra** | 1.05M | $8.00 | $0.40 | $40.00 | Default Codex flagship & complex tasks |
| **xAI Grok 4.7** (≤200K input) | 500K | $2.00 | $0.50 | $6.00 | High-value reasoning & real-time info |
| **Ollama (Local)** | Hardware-bound | **$0 (Free)** | — | **$0** | Privacy & offline use (optional cloud plans available) |

> **Beginner budget check**: Why does **Cached Input** matter so much? Coding agents resend your project context on every turn. With Prompt Caching, repeated context costs just 1%–25% of list price—building a simple webpage typically costs pennies.

## Appendix E: Plain-English Beginner Glossary

> Press `Ctrl+F` whenever you hit an unfamiliar word.

| Term | Plain-English Meaning |
|------|-----------------------|
| **Agent** | An AI intern equipped with tools, memory, and instructions so it can complete tasks |
| **LLM** | Large Language Model—the AI's "brain" that reads and generates text |
| **Token** | The text unit AI bills by (~1 English word ≈ 1.3 tokens; 1 Chinese character ≈ 1–2 tokens) |
| **API Key** | Your personal account "keycard"—keep it secret like a password |
| **Base URL** | The server address where your agent sends model requests |
| **Terminal / CLI** | The text-based command window (CMD, PowerShell, or macOS Terminal) |
| **PowerShell** | Windows' modern blue command shell, more powerful than old CMD |
| **npm** | Node.js's package manager—like an app store for developer CLI tools |
| **PATH** | Your OS's address book; if a tool isn't in PATH, the terminal can't find it |
| **Diff** | A before-and-after view of code edits: green = added, red = removed |
| **Sandbox** | A safety fence preventing an agent from touching files outside your workspace |
| **Skill** | A reusable "recipe" (`SKILL.md`) teaching an agent how to handle a task |
| **MCP** | Model Context Protocol—the universal "USB port" connecting agents to tools/data |
| **Plugin** | A bundle packaging Skills and MCP connectors for one-click install |
| **CLAUDE.md / AGENTS.md** | A project's "employee handbook" that agents read before starting work |
| **Prompt** | The instructions you type to an AI |
| **Context Window** | How much conversation and file text the AI can keep in mind at once |
| **Open Source** | Software whose code is public and free to inspect or use |
| **Quantization** | Shrinking a local AI model so it runs faster on smaller hardware |
| **VRAM** | Graphics card memory—more VRAM lets you run larger local models |
| **Multimodal** | AI that understands text, images, audio, or video |
| **Hallucination** | When AI confidently invents false facts—always verify important claims |
| **PR (Pull Request)** | A formal change proposal for humans to review before merging code |
| **Commit** | A saved snapshot of your project in Git so you can undo mistakes anytime |
| **Environment Variable** | A safe system setting used to store secrets like API keys outside your code |
| **Prompt Cache** | Reusing repeated background text across turns to cut API costs by 70%–99% |
| **A2A** | Agent-to-Agent protocol enabling multiple agents to coordinate work |
| **BYOK** | Bring Your Own Key—plugging your own API key into a tool |
| **Subagent** | A helper agent spawned by the main agent to handle a focused subtask in parallel |

---

## Epilogue

Three sentences to take with you:

1. **Start hands-on, optimize later**—installing and running your first agent beats reading ten guides passively.
2. **Teach it like an intern**—write Skills, set clear rules, and verify every deliverable; you are the owner.
3. **Stay grounded**—AI is a lever, not a magic money printer. People who consistently deliver real value are the ones who win.

> This guide is continuously maintained with new practical updates.

**(See you out there!)**
