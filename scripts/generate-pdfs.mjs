import { chromium } from "@playwright/test";
import { existsSync } from "node:fs";
import { mkdtemp, readFile, rm, stat, writeFile } from "node:fs/promises";
import http from "node:http";
import { tmpdir } from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { build } from "vite";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const editions = [
  {
    lang: "zh",
    documentLang: "zh-CN",
    button: "导出整本 PDF",
    output: "Agent小黄书PDF.pdf",
    data: "client/src/data/tutorial.ts",
    name: "tutorialSections",
  },
  {
    lang: "en",
    documentLang: "en",
    button: "Export Full PDF",
    output: "Agent-Yellow-Book-PDF.pdf",
    data: "client/src/data/tutorial-en.ts",
    name: "tutorialSectionsEn",
  },
];
const mime = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".webp": "image/webp",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".svg": "image/svg+xml",
  ".woff2": "font/woff2",
};

async function readSections(edition) {
  const source = await readFile(path.join(root, edition.data), "utf8");
  const marker = source.indexOf("export const " + edition.name);
  const start = source.indexOf("= [", marker) + 2;
  const end = source.indexOf("\n];", start) + 2;
  return JSON.parse(source.slice(start, end));
}

function findBrowser() {
  if (process.env.PDF_BROWSER_PATH) return process.env.PDF_BROWSER_PATH;
  if (existsSync(chromium.executablePath())) return undefined;
  const candidates = [
    "/usr/bin/chromium",
    "/usr/bin/chromium-browser",
    "/usr/bin/google-chrome",
    "/usr/bin/google-chrome-stable",
  ];
  return candidates.find(candidate => existsSync(candidate));
}

const temporary = await mkdtemp(path.join(tmpdir(), "agent-tutorial-pdf-"));
let server;
let browser;

try {
  // 仅使用仓库内置教程构建，避免云端已发布内容影响离线 PDF。
  process.env.VITE_CONTENT_API_URL = "";
  await build({
    configFile: path.join(root, "vite.config.ts"),
    base: "./",
    logLevel: "error",
    define: { "import.meta.env.VITE_CONTENT_API_URL": JSON.stringify("") },
    build: { outDir: path.join(temporary, "site"), emptyOutDir: true },
  });
  const site = path.join(temporary, "site");

  server = http.createServer(async (request, response) => {
    try {
      const pathname = decodeURIComponent(
        new URL(request.url ?? "/", "http://127.0.0.1").pathname
      );
      const file = path.resolve(
        site,
        "." + (pathname === "/" ? "/index.html" : pathname)
      );
      if (!file.startsWith(site + path.sep) || !(await stat(file)).isFile())
        throw new Error("Not found");
      response.writeHead(200, {
        "Content-Type": mime[path.extname(file)] ?? "application/octet-stream",
      });
      response.end(await readFile(file));
    } catch {
      response.writeHead(404);
      response.end("Not found");
    }
  });
  await new Promise(resolve => server.listen(0, "127.0.0.1", resolve));
  const address = server.address();
  const baseUrl = "http://127.0.0.1:" + address.port + "/";

  browser = await chromium.launch({
    headless: true,
    executablePath: findBrowser(),
  });
  const generated = [];

  for (const edition of editions) {
    const sections = await readSections(edition);
    const context = await browser.newContext({
      viewport: { width: 1280, height: 900 },
      locale: edition.lang === "en" ? "en-US" : "zh-CN",
    });
    try {
      const page = await context.newPage();
      const errors = [];
      page.on("pageerror", error => errors.push(String(error)));
      await page.goto(baseUrl + "?lang=" + edition.lang, {
        waitUntil: "networkidle",
      });
      await page.evaluate(() => {
        const originalOpen = window.open.bind(window);
        window.open = (...args) => {
          const popup = originalOpen(...args);
          if (popup) {
            const overridePrint = () => {
              popup.print = () => {
                popup.__tutorialPrintReady = true;
              };
            };
            overridePrint();
            const closeDocument = popup.document.close.bind(popup.document);
            popup.document.close = () => {
              closeDocument();
              overridePrint();
            };
          }
          return popup;
        };
      });

      const popupPromise = page.waitForEvent("popup", { timeout: 15000 });
      await page
        .getByRole("button", { name: edition.button, exact: true })
        .click();
      const popup = await popupPromise;
      popup.on("pageerror", error => errors.push(String(error)));
      await popup.waitForFunction(
        () => window.__tutorialPrintReady === true,
        null,
        { timeout: 60000 }
      );

      const exported = await popup.evaluate(() => ({
        lang: document.documentElement.lang,
        titles: Array.from(
          document.querySelectorAll(".pdf-chapter-head h2"),
          node => node.textContent.trim()
        ),
        chapters: Array.from(
          document.querySelectorAll(".pdf-chapter .markdown-body"),
          node => node.textContent.trim()
        ),
        hasCover: Boolean(document.querySelector(".pdf-cover")),
        directoryCount: document.querySelectorAll(".pdf-directory li").length,
      }));
      if (exported.lang !== edition.documentLang)
        throw new Error(edition.output + " 语言不正确：" + exported.lang);
      if (
        !exported.hasCover ||
        exported.directoryCount !== sections.length ||
        exported.titles.length !== sections.length
      ) {
        throw new Error(edition.output + " 缺少封面、目录或章节");
      }
      for (const [index, section] of sections.entries()) {
        if (
          exported.titles[index] !== section.title.trim() ||
          !exported.chapters[index]
        ) {
          throw new Error(
            edition.output + " 第 " + (index + 1) + " 节内容不正确"
          );
        }
      }
      if (errors.length)
        throw new Error(
          edition.output + " 导出时出现页面错误：" + errors.join("; ")
        );

      await popup.emulateMedia({ media: "print" });
      const pdf = await popup.pdf({
        preferCSSPageSize: true,
        printBackground: true,
        displayHeaderFooter: true,
        headerTemplate:
          '<div style="width:100%;padding:0 10mm;font-size:8px;color:#444;display:flex;justify-content:space-between;"><span class="date"></span><span class="title"></span><span></span></div>',
        footerTemplate:
          '<div style="width:100%;padding:0 10mm;font-size:8px;color:#444;display:flex;justify-content:space-between;"><span></span><span><span class="pageNumber"></span>/<span class="totalPages"></span></span></div>',
        tagged: true,
        outline: true,
      });
      if (pdf.subarray(0, 5).toString() !== "%PDF-")
        throw new Error(edition.output + " 未生成有效 PDF");
      generated.push({ edition, pdf, count: sections.length });
    } finally {
      await context.close();
    }
  }

  // 两种语言都成功生成后再覆盖仓库中的 PDF。
  for (const { edition, pdf, count } of generated) {
    await writeFile(path.join(root, edition.output), pdf);
    console.log(
      edition.output + "：" + count + " 个内容单元，" + pdf.length + " 字节"
    );
  }
} finally {
  if (browser) await browser.close();
  if (server) await new Promise(resolve => server.close(resolve));
  await rm(temporary, { recursive: true, force: true });
}
