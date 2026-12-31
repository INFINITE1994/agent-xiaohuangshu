# Agent Yellow Book: From Complete Beginner to Monetization

> **V0.2 (Updated 2026-12-31)** | Organized as a step-by-step learning path: clear parts and chapters, one-sentence takeaways, everyday analogies, command cheat sheets, safety rules, copy-paste templates, and **bilingual Chinese / English reading**.
>
> Who this is for: complete beginners, office workers, parents, students, freelancers, and anyone who wants to start using AI Agents in real life.

---

## How to Use This Guide

This is a practical, plain-English handbook that demystifies **AI Agents**. It covers beginner setup, building Skills, engineering workflows, monetization, and safety & compliance—complete with quick takeaways, analogy tables, command cheat sheets, and ready-to-copy prompt templates.

**Three ways to read, depending on your goal:**

| Your Goal | Where to Start |
|---------|----------------|
| Total beginner—just want your first agent running | Read the "30-Minute Quick Start" → Part 1 → Part 2 in order |
| Already use AI a little—want 2x efficiency | Jump straight to Part 3 (Skills Guide) + Part 4 (Standard Workflows & Templates) |
| Want to earn money with AI | Read Part 5 (Monetization) + Part 6 (Safety & Compliance), and skim Parts 1–2 |

**Five core pillars of this book:**

1. Installing and setting up your first AI agent
2. Understanding and using Agent Skills
3. Writing your own Skills from scratch
4. Standard software development workflows with agents
5. Practical ways to monetize AI agents

> **Important Notice**: This guide is not financial, legal, or medical advice. Tools, pricing, free tiers, and platform policies change frequently—always verify on official websites. Always follow local laws and prefer official channels over unofficial resellers or workarounds.

---

## 30-Minute Quick Start: Run Your First AI Agent

> **Don't read the whole book before trying anything.** Follow these 5 steps to get your first AI agent running in 30 minutes. Treat the rest of the book like a reference manual.

| Step | What to Do | Where to Look | How You Know It Worked |
|------|-----------|---------------|------------------------|
| 1 | Get an API Key (start with a free or ultra-low-cost tier like Zhipu GLM, DeepSeek, Xiaomi MiMo, or Doubao) | Chapter 4, Step 1 | You can see and copy your new key on the platform's API Key page |
| 2 | Install the 3 foundations: Git, Node.js, and Python | Chapter 4, Steps 2–4 | All three version commands succeed (open a **new** terminal window first!) |
| 3 | Install one AI agent (beginners can start with Claude Code, Codex App, Hermes Desktop, Qwen Code, or TRAE) | Chapters 5–7 | You launch the agent and it replies to your greeting |
| 4 | Give it your first task: "Create a simple webpage with a black background and white centered text that says Hello" | Chapter 6 (App Walkthrough) | Double-click the generated HTML file and see it in your browser |
| 5 | Spend 10 minutes reading the Five Safety Rules | Chapter 23 | You can name all 5 rules and know which commands to stop immediately |

> **Stuck on an error?** Copy the exact error message, paste it to an AI, and ask: *"I'm a beginner. Explain this error in plain English and tell me step-by-step how to fix it."* That solves 90% of setup issues.

## Part 1: Understanding AI Agents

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

### Chapter 2: How AI Coding Tools Evolved & the Late-2026 Landscape

> **Beginner Tip**: This chapter is industry context. If you're in a hurry to install your first agent, feel free to skip it and come back later.

> Difficulty: Beginner | Updated: 2026-12-31
>
> **In plain English**: In five years, AI coding tools evolved through four stages—from "finishing your sentence" to "delivering a finished task." At the end of 2026, pick your tool by workflow: Claude Code is the deep terminal/desktop partner, Codex is OpenAI's multi-surface engineering agent, and open-source/Chinese tools (Hermes, Qwen Code, TRAE, Deveco Code, ZCode) make top-tier agent workflows accessible to everyone.

#### Four Eras of AI Coding

| Era | Years | Iconic Tool | What AI Did |
|-----|-------|-------------|-------------|
| Autocomplete Era | 2021 | GitHub Copilot | Smarter keyboard: you start a line, it finishes it |
| Chat Era | 2022 | ChatGPT | Q&A buddy: you copy-paste code and errors into a chat box |
| Editor Co-pilot Era | 2023–2024 | Cursor | Collaborator inside your editor: reads files and refactors across them |
| Engineering Agent Era | 2025–2026 | Claude Code, Codex, Hermes, Qwen Code, TRAE | Autonomous executor: reads repo → plans → edits → runs commands → opens PRs |

Remember this: **Copilot completes lines, ChatGPT discusses code, Cursor edits alongside you, and Engineering Agents execute whole tasks.**

#### How to Choose a Mainstream Tool (Updated Dec 2026)

| Tool | One-Line Positioning | Windows Support | Late-2026 Status |
|------|---------------------|-----------------|------------------|
| **Claude Code** | Long-term engineering partner in terminal & desktop | Native one-line installer | **v2.1.358**; **npm install deprecated in favor of native installer**; supports cross-session messaging, Routines, Live Artifacts, and new **Claude Opus 5.6 / Sonnet 5.6** |
| **Codex** | OpenAI's multi-surface engineering agent | Official Desktop App + CLI | **CLI v0.180.0**, **defaults to GPT-6.3 Astra**; integrated into ChatGPT Desktop App (Chat / Work / Codex), adds `--effort`, MCP long-task progress, auto approval review |
| **Hermes** | Open-source self-improving agent | Official Desktop App + CLI | **v1.1.2 stable**; **Hermes Desktop** (macOS / Windows / Linux & Microsoft Store) is now generally available |
| **TRAE** (ByteDance) | All-in-one Agent Workbench + IDE | Native desktop app | Merged TraeWork & TraeCode into unified **TRAE** in Oct 2026; supports 21 Chinese flagship models + BYOK (bring your own key) + SOLO mode |
| **Qwen Code** (Alibaba) | Open-source multi-surface coding agent | Terminal + Desktop + IDE | **v0.35.0** (Apache 2.0 open source, 31k+ GitHub stars); runs across terminal, editor, desktop, and browser for free |
| **Deveco Code** (Huawei) | HarmonyOS + general vibe coding | Native CLI | Built on open-source **OpenCode**, preserving Provider / MCP / Skill / Plugin architecture |
| **ZCode** (Zhipu) | Deeply integrated GLM coding workspace | Native desktop app | Upgraded with Goal mode, Subagents, Remote Control, and Idle Task for **GLM-5.4** |

#### Three Major Shifts in H2 2026

1. **Unified Workspaces**: OpenAI folded Codex into the ChatGPT desktop app (**Chat** to discuss, **Work** to deliver documents/outputs, **Codex** to touch project files); ByteDance merged TraeWork and TraeCode into **TRAE**.
2. **Next-Gen Flagship Models**: December 2026 brought **GPT-6.3 Astra** (default in Codex CLI) and **Claude Opus 5.6 / Sonnet 5.6** (Dec 21), alongside DeepSeek V4.1-Flash/V4-Pro, GLM-5.4, Xiaomi MiMo-V2.6, Kimi K3.1 Pro, and MiniMax-M3.
3. **Prompt Caching Changed the Economics**: Almost every major API now discounts repeated context by 70%–99% via **Prompt Cache**. Combine that with "plan in Chat, run small tasks on Flash models, save flagships for hard bugs," and heavy personal use costs just a few dollars a month.

> **Takeaway**: Pick the tool that matches your daily habit and budget. Open-source and free-tier options are now good enough for complete beginners to start immediately.

### Chapter 3: Late-2026 Snapshot — The AI Landscape on One Page

> **Beginner Tip**: This is a quick news roundup. You can skip it for now and jump straight to Chapter 4 to start installing.

> Difficulty: Beginner | Updated: 2026-12-31
>
> **In one sentence**: In late 2026, AI shifted from "who is smartest in chat" to "who gets real work done reliably and cheaply"—with Claude 5.6 and GPT-6.3 Astra leading flagships, 1M-context value models slashing costs, and Agent Skills + MCP converging into one open ecosystem.

#### Model Layer: Stronger Flagships, Rock-Bottom Cache Pricing

| Release / Model | Date | Key Facts (Verified Dec 2026) |
|----------------|------|-------------------------------|
| **Claude Opus 5.6 & Sonnet 5.6** | 2026-12-21 | Anthropic's latest generation: Opus 5.6 ($4/$20 per 1M tokens) deepens complex coding & interactive artifacts; Sonnet 5.6 ($2/$10) upgrades everyday coding & bug fixes |
| **GPT-6.3 Astra** | 2026-12-11 | OpenAI's new flagship and default Codex CLI model; 1.05M context, $8/$40 API pricing ($0.40 cached input) |
| **DeepSeek V4.1-Flash & V4-Pro** | 2026-08 / 09 | Legacy `deepseek-chat` / `deepseek-reasoner` retired in July; replaced by `deepseek-flash` (V4.1-Flash, off-peak $0.15/$0.60) and `deepseek-v4-pro` (off-peak $0.66/$1.98), with both OpenAI and Anthropic-compatible endpoints |
| **Zhipu GLM-5.4** | 2026-12 | Multimodal flagship with 1M context (¥8/¥28); GLM-5.3-Flash drops to ¥0.8/¥2.8, and GLM-4.7-Flash is free |
| **Xiaomi MiMo-V2.6** | 2026-10 | V2.5 retired on Oct 21, 2026; replaced by `mimo-v2.6-pro` (¥3/¥6, cached input ¥0.025) and `mimo-v2.6-flash` (¥1/¥2) |
| **Kimi K3.1 Pro** | H2 2026 | 1M context, over 30% cheaper than K3 (¥13/¥68); legacy K2.6/K2.7 retired at year-end |
| **MiniMax-M3 / M3.1-Flash** | H2 2026 | Value standout: M3 at ¥2.1/¥8.4 (1M context) and M3.1-Flash at ¥1/¥4 |

> **How beginners should read this**: Don't memorize model versions! Just remember two rules: (1) **Old model IDs get retired**—if an API returns "model not found," check the provider's docs for the current ID; (2) **Watch the "cached input" price**, because coding agents resend your project context on every turn.

#### Tool Layer: Native Installers, Open Source & Desktop Apps

- **Claude Code** reached v2.1.358, officially deprecated npm installation in favor of native scripts, and added Live Artifacts and shell-free Tasks on desktop.
- **Codex CLI** reached v0.180.0, switched default to GPT-6.3 Astra, and added `--effort`, MCP task progress tracking, and automatic approval review for `workspace-write`.
- **Hermes** hit **v1.1.2 stable**, with **Hermes Desktop** officially released for macOS, Windows (including Microsoft Store), and Linux.
- **Ollama** reached v0.40/v0.41—still 100% free locally, plus transparent per-token cloud plans if your computer lacks a strong GPU.
- **Open-source & Chinese tools surged**: Alibaba's **Qwen Code** (v0.35.0, Apache 2.0), ByteDance's unified **TRAE**, Zhipu's **ZCode** (Goal mode & Subagents), and Huawei's **Deveco Code** (built on OpenCode).

#### Protocol & Ecosystem Layer: Skills Meet MCP

- **Agent Skills under AAIF**: The cross-platform `SKILL.md` specification is now hosted by the **Agentic AI Foundation (AAIF)**.
- **Skills over MCP (SEP-2640)**: Finalized in September 2026, allowing agents to discover, serve, and verify Skills directly over MCP with per-file digests.
- **MCP + A2A**: MCP connects agents to tools and data; A2A lets multiple agents collaborate with each other.

> **Final thought**: Models get cheaper and faster every quarter, but the core habits—breaking down tasks, writing Skills, limiting permissions, and reviewing outputs—stay the same. Pick one tool and start building.

---

> Follow this order: **1. Get an API Key → 2. Install local foundations (Git / Node.js / Python) → 3. Install your agent.** 90% of setup headaches come from skipping step 2.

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
| **IDE Extension** | VS Code / Cursor / Windsurf users | Editor + extension |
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

> Whether you use Claude Code, Codex, Hermes, Qwen Code, or TRAE, they all share one superpower: **Skills**. Learn Skills in Part 3 to double your productivity. **Always inspect third-party Skills for malicious code before using them** (see Chapter 23).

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

### Chapter 10: Platform Skills & the 2026 Cross-Platform Standard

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
| **Cursor** | `.cursorrules` / Rules | Markdown / plain text | Project root / `.cursor/rules/` |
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
| **Superpowers** | Full software engineering methodology (clarify → spec → plan → TDD) for Codex, Claude Code, Cursor | https://github.com/obra/superpowers |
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

> **Tip**: Always inspect the "Pitfalls / Error handling" section first—that's where real experience shows. And never skip the security check in Chapter 23.

### Chapter 12: Writing Your Own Skill from Scratch

> Difficulty: Intermediate | Updated: 2026-12-31
>
> **Key principle**: A great Skill nails three things—clear trigger conditions, concrete commands/steps, and recorded pitfalls. Start small so it works end-to-end, then refine it over time.

#### When You Should Write a Skill

1. **You explained the same thing 3+ times** (formatting, tools, naming rules).
2. **The agent made a silly mistake**—record the fix in "Pitfalls" so it never happens again.
3. **You have a multi-step workflow** (e.g., draft copy → generate slides → export PDF).
4. **Your project has strict conventions**—put them in a project-level `CLAUDE.md` or `AGENTS.md`.

#### Universal Skill Template (Copy & Customize)

```markdown
## Title (What This Skill Does)

### When to use
- Trigger 1: User says "XXX"
- Trigger 2: User wants to do XXX
- Do NOT use when: XXX

### Requirements & tools
- Dependencies: XXX
- Permissions needed: XXX

### Steps
1. Step 1: Exact action and command
2. Step 2: Exact parameters and output path

### Pitfalls & gotchas
1. Never do XXX because it causes YYY
2. Always verify XXX before proceeding
3. If error ZZZ appears, fix it with WWW

### Verification
- Check that XXX succeeded
- Preview or test the final output
```

#### Real Example: Project Rules (`CLAUDE.md` / `AGENTS.md`)

```markdown
# Project Rules

## Tech Stack
- Python 3.11, FastAPI, SQLAlchemy, pytest

## Code Style
- Use clear camelCase / snake_case per language conventions
- Every public function must include a short docstring

## Git Commits
- Use Conventional Commits: feat: / fix: / docs: / test: / chore:

## Testing
- Add unit tests in tests/ for every new feature
- Run: pytest tests/ -v

## Guardrails
- Do NOT modify database migration files under alembic/
- Do NOT put business logic directly inside main.py
```

> **Takeaway**: The best way to write your first Skill is to take a task you just finished with AI and ask: *"Turn the exact steps and fixes we just used into a clean SKILL.md."*

### Chapter 13: Complete Skill Example & Folder Layout

> Difficulty: Intermediate | Updated: 2026-12-31
>
> **Rule of thumb**: One Skill = one folder + one `SKILL.md` (keep it under ~500 lines). Move long reference docs into `references/` so the agent only loads them when needed.

#### Full Example: Auto-Organize Downloads Folder

```markdown
---
name: organize-downloads
description: "Sort files in the Downloads folder by type. Trigger when the user asks to clean up or organize Downloads."
---

## When to use
- User asks to "organize Downloads" or "sort my downloaded files"

## When NOT to use
- User only asks where the Downloads folder is located

## Inputs
- Target folder path (default: ~/Downloads)

## Outputs
- Summary report showing total files moved and counts per category

## Steps
1. Scan all files in the target folder.
2. Group by extension:
   - Images (.jpg .png .gif .webp) → ~/Downloads/Images/
   - Docs (.pdf .doc .docx .txt) → ~/Downloads/Documents/
   - Videos (.mp4 .mkv .avi) → ~/Downloads/Videos/
   - Archives (.zip .rar .7z) → ~/Downloads/Archives/
   - Other files → leave untouched
3. Create destination folders if missing.
4. If a file with the same name already exists, append today's date instead of overwriting.
5. Print a clean summary table.

## Error handling
- File in use → skip and note "skipped (in use)"
- Permission denied → skip and note "skipped (no permission)"
- Move failed → never delete the original file; report the exact error
```

#### Standard Folder Layout

```text
skills/
  organize-downloads/
    SKILL.md              # Required main instructions (<= 500 lines)
  running-tests/
    SKILL.md
    references/           # Optional long docs (loaded on demand)
      pytest-cheatsheet.md
    scripts/              # Optional helper scripts
    assets/               # Optional templates or assets
```

- Keep `SKILL.md` concise and put bulky manuals in `references/` (**progressive disclosure**).
- Place project-specific Skills in `.agents/skills/` (or `.claude/skills/`) and personal Skills in your user home directory.

> **Takeaway**: Clean folders + clear trigger descriptions = reliable automatic Skill activation.

## Part 4: Development Process & Standard Workflows

### Chapter 14: Requirements & Planning

> Difficulty: Beginner | Updated: 2026-12-31
>
> **In plain English**: Real-world requirements are almost always messy. Two survival habits save you from overtime: ask about edge cases during review meetings, and always pad your time estimates with a buffer.

#### Rookie Illusions vs. Reality

| Illusion | Reality |
|----------|---------|
| "The PRD will have every detail" | Many specs are just three screenshots and two bullet points |
| "Once I finish coding, we ship" | Integration, QA testing, bug fixes, and re-testing take multiple loops |
| "QA will catch every bug" | Production bugs always exist—the goal is limiting blast radius |
| "Launching is just clicking deploy" | One bad deploy can mean an all-night rollback |

#### Two Goals in Every Requirement Review

1. **Estimate realistically**: When someone says "just add a button," count the database fields, APIs, states, and edge cases behind it.
2. **Spot missing edge cases**: Ask about empty states, error handling, mobile screens, and permissions *before* coding. If you don't ask now, you'll pay for it in rework later.

#### Handling Scope Changes

- **Tiny tweaks (copy/color)**: Agree quickly, but leave a written note in chat so there's a record.
- **New features mid-sprint**: Never just say "impossible." Say: *"We can add it, which adds X days—or we can swap out feature Y for this release."*

> **Takeaway**: Clarify edge cases before writing a single line of code, and always include buffer time.

### Chapter 15: Coding, Integration & Code Review

> Difficulty: Beginner | Updated: 2026-12-31
>
> **Core idea**: Work in small, reviewable steps. Whether you or an AI agent writes the code, treat every pull request as a quality gate—not a formality.

#### Healthy Development Rhythm

1. **One task, one Git branch**: Never pile unrelated changes into one huge branch.
2. **Small commits**: Commit after each working step so you can roll back cleanly if AI breaks something.
3. **Agree on API contracts early**: When frontend and backend integrate, lock down field names, types, and error codes first (use mock data if one side isn't ready).

#### Code Review Habits (Especially with AI-Generated Code)

- **Review your own diff first**: Never open a PR without reading every changed line yourself.
- **Check four things**: (1) Does it actually solve the requirement? (2) Are edge cases and errors handled? (3) Did it accidentally touch unrelated files or leak secrets? (4) Are tests included?
- **Use AI as a first-pass reviewer**: Run `codex review --effort high` or ask Claude Code to inspect your diff for bugs and security risks *before* asking teammates.

> **Takeaway**: Small branches, frequent commits, and strict diff reviews keep AI-assisted codebases healthy.

### Chapter 16: Testing & Launching

> Difficulty: Beginner | Updated: 2026-12-31
>
> **One-line summary**: Testing is your armor, and the most important part of any launch isn't the deploy button—it's the **rollback plan**.

#### Four Types of Testing

| Type | What It Checks |
|------|---------------|
| Functional testing | Every requirement works step-by-step |
| Boundary / edge testing | Empty inputs, huge text, rapid double-clicks—where most bugs hide |
| Compatibility testing | Different browsers, mobile screens, and operating systems |
| Regression testing | Fixing A didn't silently break B |

#### Pre-Launch Checklist

- [ ] Code merged cleanly into the release branch
- [ ] Environment variables, API keys, and feature flags verified
- [ ] Database migrations tested on staging first
- [ ] **Rollback plan tested and ready**
- [ ] Team notified and someone is on call to watch metrics

#### Three Release Strategies

| Strategy | Best For | How It Works |
|----------|----------|--------------|
| Direct deploy | Small, low-risk changes | Roll out to 100% of users immediately |
| Canary / gradual rollout | Standard features | Release to 1% → 5% → 10% first while watching error rates |
| Blue-green deploy | Mission-critical services | Keep old & new environments side by side; switch back in seconds if anything breaks |

**Launch night rule**: Watch error rates closely for 30–60 minutes. If a serious bug hits production, **roll back first, debug second**—never panic-patch live.

> **Takeaway**: Never launch anything you don't know how to roll back in under 5 minutes.

### Chapter 17: Firefighting & Postmortems

> Difficulty: Beginner | Updated: 2026-12-31
>
> **Key principle**: When production breaks, **restore service first and investigate root cause second**. After the fire is out, write a blameless postmortem so the same outage never happens twice.

#### 4-Step Incident Response

1. **Stop the bleeding**: Roll back the latest release, disable the failing feature flag, or switch traffic to backup.
2. **Communicate clearly**: Tell stakeholders what is broken, who is affected, and when the next update is coming.
3. **Preserve evidence**: Save logs, screenshots, and timestamps before restarting everything blindly.
4. **Verify recovery**: Confirm core user flows work again and error rates return to normal.

#### Blameless Postmortem Structure

- **Timeline**: When it started, when it was detected, when it was resolved.
- **Root cause**: Why it happened (process or technical gap—not "whose fault").
- **Action items**: Concrete fixes with owners and deadlines (e.g., add automated test, add alert, tighten permissions).

> **Takeaway**: Good engineers don't pretend bugs never happen—they recover fast and turn every incident into a permanent guardrail.

### Chapter 18: Six-Step Enterprise Agent Development Method

> Difficulty: Intermediate | Updated: 2026-12-31
>
> **Bottom line**: Building a reliable AI agent for real business use isn't just "write a big prompt"—it takes six structured steps from scoping to ongoing monitoring.

#### The Six Steps

| Step | Focus | Key Output |
|------|-------|------------|
| 1. Scope & KPIs | Define one narrow, measurable job (e.g., support triage, invoice extraction) | Clear success criteria & failure boundaries |
| 2. Model & Tool Selection | Match models (e.g., Claude 5.6 / GPT-6.3 / DeepSeek V4 / GLM-5.4 / Kimi K3.1) and MCP tools to budget & latency | Architecture & cost estimate |
| 3. Prompts & Skills | Write modular system prompts, Skills, and structured output schemas | Version-controlled Skill files |
| 4. Guardrails & Permissions | Enforce sandboxes, human-in-the-loop approvals, and PII redaction | Safety policy |
| 5. Evaluation (Evals) | Test on 20–50 real cases (including tricky edge cases) before shipping | Pass-rate scorecard |
| 6. Monitoring & Iteration | Track latency, token cost, cache hit rate, and user corrections in production | Continuous improvement loop |

> **Takeaway**: Start narrow, measure with real test cases, and never put an unmonitored agent in front of paying customers.

### Chapter 19: Standard Workflow & Copy-Paste Prompt Templates

> Difficulty: Beginner | Updated: 2026-12-31
>
> **Core idea**: Don't improvise prompts from scratch every time. Use the 4-part prompt framework (**Goal / Context / Output / Boundaries**) and the 6-step coding templates below to cut rework in half.

#### The 4-Part Prompt Framework

| Element | What to Specify | Example |
|---------|----------------|---------|
| **Goal** | Exact outcome you want | "Summarize this meeting transcript for executives" |
| **Context** | Background, files, or audience | "Audience is non-technical leadership" |
| **Output** | Format, length, structure | "One-page summary with decisions and next steps at the top" |
| **Boundaries** | What NOT to touch or do | "Do not change numbers or dates; draft only, do not send" |

#### 6-Step Agent Coding Templates (Copy & Paste)

**Step 1: Break Down the Requirement (No Edits Yet)**
```text
Please analyze this requirement first—do NOT edit any files yet.
Requirement: [Describe your task here]
Please list:
1. Goal & scope (what is in scope and out of scope)
2. Relevant files to inspect
3. Existing features that must NOT be broken
4. Clear definition of done & tests to run
5. Main risks and recommended first step
```

**Step 2: Create an Implementation Plan**
```text
Do not write code yet. Based on the requirement and current codebase, propose a step-by-step plan and wait for my approval.
```
*(Tip: Use `/plan` in Codex or `Shift+Tab` Plan Mode in Claude Code.)*

**Step 3: Implement in Small Steps**
```text
Proceed with Step [1] only: [describe the single small change].
Rules:
1. Touch only files directly needed for this step.
2. Do not refactor unrelated code or add unnecessary dependencies.
3. Show me a summary of changes and run relevant checks when done.
```

**Step 4: Self-Review & Verify**
```text
Review your own git diff carefully. Check for edge cases, broken types, security issues, and missing tests. Run the build/test commands and report the exact output.
```

**Step 5: Debug an Error**
```text
Here is the exact error message and steps to reproduce: [paste error].
Explain the root cause in plain language first, propose the smallest safe fix, and verify it passes.
```

**Step 6: Summarize for Commit / PR**
```text
Summarize the changes in bullet points (what changed, why, and how it was verified) so I can use it for a commit message or pull request.
```

> **Takeaway**: Plan before coding, move in small steps, and verify every step before moving on.

## Part 5: Monetization Guide

### Chapter 20: Core Logic of AI Monetization

> Difficulty: Beginner | Updated: 2026-12-31
>
> **Plain truth**: There are three levels of AI monetization—selling time (freelancing), selling outcomes (packaged products), and selling systems (automated assets). Judge every opportunity by one metric: your **effective hourly rate**.

#### Why Late 2026 Is Still a Great Window for Everyday People

1. **No-code & low-code tools matured**: Coze, Dify, and n8n let non-programmers assemble useful agents visually.
2. **Small businesses want results, not tools**: Local shop owners know AI can save money, but they don't have time to set it up—that's your opening.
3. **Open protocols expanded reach**: MCP + A2A let agents connect across business apps and collaborate together.

#### Three Levels of Monetization

| Level | Core Model | Typical Monthly Range |
|-------|-----------|----------------------|
| Level 1: Freelance (Sell Time) | Use AI to deliver client work faster | ¥1,000–10,000 ($150–$1,500) |
| Level 2: Productized Service (Sell Outcomes) | Package a repeatable AI workflow into a fixed-price offer | ¥5,000–30,000 ($700–$4,500) |
| Level 3: Automated Assets (Sell Systems) | Build recurring systems, SaaS, or media channels | ¥10,000–100,000+ ($1,500–$15,000+) |

Start at Level 1 to learn real customer pain points, then productize into Levels 2 and 3.

#### Simple Math Check

```text
Effective hourly rate = Project fee ÷ Actual hours you spend
Worth doing if: Hourly rate meets your target (e.g., >= ¥50/hr part-time or >= ¥100/hr full-time)
```

> **Takeaway**: AI is not a money printer—it is a lever that multiplies your judgment, speed, and delivery quality.

### Chapter 21: 14 Practical Monetization Paths

> Difficulty: Beginner | Updated: 2026-12-31
>
> **Bottom line**: Writing, design, and content accounts have the lowest barrier; AI digital-human short videos and business workflow automation are top-earning tracks. Every path shares one rule: **"AI first draft + human quality control."**

#### Overview of 14 Paths

| # | Path | Barrier | Heat |
|---|------|---------|------|
| 1 | AI-assisted copywriting & ghostwriting | Lowest | Steady |
| 2 | Niche content & social media matrix | Low | Steady |
| 3 | AI digital-human & short-video agency | Medium | Very hot |
| 4 | Local business AI customer-service setup | Medium | Underserved |
| 5 | AI-assisted e-commerce (product copy & images) | Low | Steady |
| 6 | AI graphic design (logos, thumbnails, assets) | Low | Steady |
| 7 | Practical tutorials, templates & paid guides | Low | Competitive |
| 8 | Business workflow automation (Coze / Dify / n8n) | Medium | High margin |
| 9 | Adult learning & skill tutoring support | Medium | Steady |
| 10 | AI-assisted translation & localization | Medium (domain skill) | Steady |
| 11 | Data cleanup & business report drafting | Medium | Steady |
| 12 | Resume & interview prep services | Low | Seasonal |
| 13 | Real-estate / local lead-gen assistants | Medium | Vertical niche |
| 14 | Contract / document triage support (non-legal-advice) | High (domain skill) | Strict compliance |

#### Key Execution Principles Across Paths

- **Writing / Content (#1–2)**: Build a custom style prompt or Skill → let AI draft in 5 minutes → spend 15–30 minutes fact-checking and adding human voice → turn one-off buyers into monthly retainers.
- **Digital Humans & Short Video (#3)**: Combine scriptwriting + avatar/voice tools (HeyGen, D-ID, CapCut/Jianying) with real industry knowledge; always disclose AI generation and respect portrait/voice rights.
- **Automation & Local Customer Support (#4, #8)**: Use Coze, Dify, or n8n to automate FAQs, appointment booking, or lead follow-ups for local businesses (clinics, salons, restaurants, agencies). Charge a setup fee + small monthly maintenance retainer.
- **Design, E-commerce & Reports (#5–6, #11–12)**: Sell *finished, ready-to-use outcomes* (clean decks, ready-to-upload product listings, polished resumes), not raw AI outputs.

> **Takeaway**: Pick ONE path that overlaps with something you already understand, and deliver human-checked results.

### Chapter 22: Zero-to-One Roadmap & Pitfalls to Avoid

> Difficulty: Beginner | Updated: 2026-12-31
>
> **Core roadmap**: Pick one niche → build 3 free sample pieces → win your first 3–5 paid testimonials → raise prices & build direct client relationships → standardize into repeatable systems.

#### 6-Month Starter Roadmap

| Phase | Concrete Actions |
|-------|-----------------|
| Week 1 | Pick 1 path you understand; set up tools; create 3 polished sample pieces (e.g., 3 articles, 3 logos, or 1 working bot demo) |
| Week 2 | Offer "free trial" or "50% off first order" to land 3–5 real cases—**your goal is portfolio & reviews, not big money yet** |
| Weeks 3–4 | Raise rates to market average; document a repeatable SOP (checklist); keep repeat clients in direct contact |
| Months 2–3 | Repeat the exact workflow for more clients in the same industry; turn common steps into Skills |
| Months 4–6 | Package services into fixed tiers or templates; hire part-time help if demand exceeds your hours |

#### Five Traps Beginners Fall Into

1. **"Make $1,000 a day overnight" scams**: Real AI side hustles start modest and grow with skill. Be skeptical of expensive "secret AI money courses."
2. **Pure AI copy-paste**: Platforms downrank generic AI slop and clients won't come back. Always edit and personalize.
3. **Ignoring copyright & licensing**: Check commercial usage terms before delivering generated images, voices, or code.
4. **No written scope**: Even for small gigs, write down deliverables, price, revision rounds, and deadline upfront.
5. **Relying on a single platform**: Platform rules change overnight—always build direct relationships with happy clients.

> **Takeaway**: Consistency and real delivery beat hype every single time.

## Part 6: Safety & Compliance

### Chapter 23: Permissions & the Five Safety Rules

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

### Chapter 24: Legal Red Lines & Compliance Quick Reference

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

## Appendix B: Tools & Resource Directory (Updated Dec 2026)

### API & Model Providers

| Provider | URL |
|----------|-----|
| DeepSeek (V4.1-Flash / V4-Pro) | https://platform.deepseek.com/ |
| Zhipu GLM (GLM-5.4 / Free GLM-4.7-Flash) | https://open.bigmodel.cn/ |
| Xiaomi MiMo (V2.6 series; V2.5 retired) | https://platform.xiaomimimo.com/console/balance |
| Doubao (Volcengine Ark) | https://www.volcengine.com/product/ark |
| Moonshot Kimi (K3.1 Pro / K3) | https://platform.moonshot.cn/ |
| MiniMax (M3 / M3.1-Flash) | https://platform.minimaxi.com/ |
| NVIDIA Build (Free tier) | https://build.nvidia.com/settings/api-keys |

### AI Agent Tools

| Tool | URL |
|------|-----|
| Claude Code (Native CLI & Desktop) | https://code.claude.com/ |
| OpenAI Codex (ChatGPT Desktop / CLI / Web) | https://chatgpt.com/codex |
| Hermes Desktop (Official GA) | https://hermes-agent.nousresearch.com/desktop |
| Qwen Code (Open-source Apache 2.0) | https://github.com/QwenLM/qwen-code |
| TRAE (ByteDance unified Agent Workbench + IDE) | https://www.trae.cn/ |
| ZCode (Zhipu) | https://zcode.z.ai/cn |
| CodeArts (Huawei Cloud) | https://codearts.huaweicloud.com/ |
| CC Switch | https://github.com/farion1231/cc-switch/releases |
| VS Code | https://code.visualstudio.com/ |
| Ollama (Local LLMs) | https://ollama.com/ |

### Local Foundations

| Software | URL |
|----------|-----|
| Git | https://git-scm.com/download/win |
| Node.js | https://nodejs.org/ |
| Python | https://www.python.org/downloads/ |

### Skills & Open Standards

| Resource | URL |
|----------|-----|
| Agent Skills Specification (AAIF) | https://agentskills.io/specification |
| Agentic AI Foundation (AAIF) | https://aaif.io/ |
| Hermes CLI Docs | https://hermesagent.org.cn/docs/reference/cli-commands |
| Community Skills (Superpowers, baoyu-skills, Agent-Reach, find-skills) | See Chapter 10 |

### Workflow & Creator Tools

- **Agent Builders**: Coze, Dify, FastGPT, n8n, Make, Zapier
- **Video & Avatars**: CapCut / Jianying, HeyGen, D-ID, ElevenLabs, ComfyUI (https://comfy.org/)
- **Design**: Canva, Uiverse.io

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
