import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const outputDirectory = path.resolve("dist/public");

function resolveSiteUrl() {
  const explicitUrl = process.env.SITE_URL?.trim();
  if (explicitUrl) return new URL(explicitUrl.endsWith("/") ? explicitUrl : `${explicitUrl}/`).href;

  const [owner, repository] = (process.env.GITHUB_REPOSITORY ?? "").split("/");
  if (!owner || !repository) return null;

  const isUserSite = repository.toLowerCase() === `${owner}.github.io`.toLowerCase();
  const suffix = isUserSite ? "/" : `/${repository}/`;
  return `https://${owner}.github.io${suffix}`;
}

function escapeXml(value) {
  return value.replace(/[&<>'"]/g, (character) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    "'": "&apos;",
    '"': "&quot;",
  }[character]));
}

const siteUrl = resolveSiteUrl();
if (!siteUrl) {
  console.warn("未检测到 GitHub 仓库信息；保留 SEO 占位文件。手动发布时请设置 SITE_URL。");
  process.exit(0);
}

const enSiteUrl = `${siteUrl}?lang=en`;
const [indexHtml, today] = [
  await readFile(path.join(outputDirectory, "index.html"), "utf8"),
  new Date().toISOString().slice(0, 10),
];
const heroImageUrl = new URL("offline-assets/agent-book-hero.webp", siteUrl).href;
const canonicalTags = [
  `<link rel="canonical" href="${siteUrl}" />`,
  `<link rel="alternate" hreflang="zh-CN" href="${siteUrl}" />`,
  `<link rel="alternate" hreflang="en" href="${enSiteUrl}" />`,
  `<link rel="alternate" hreflang="x-default" href="${siteUrl}" />`,
  `<meta property="og:url" content="${siteUrl}" />`,
].join("\n    ");
const enrichedIndexHtml = indexHtml
  .replace('meta property="og:image" content="./offline-assets/agent-book-hero.webp"', `meta property="og:image" content="${heroImageUrl}"`)
  .replace("</head>", `    ${canonicalTags}\n  </head>`);

const robots = `User-agent: *\nAllow: /\nSitemap: ${siteUrl}sitemap.xml\n`;
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
  <url>
    <loc>${escapeXml(siteUrl)}</loc>
    <xhtml:link rel="alternate" hreflang="zh-CN" href="${escapeXml(siteUrl)}" />
    <xhtml:link rel="alternate" hreflang="en" href="${escapeXml(enSiteUrl)}" />
    <lastmod>${today}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>1.0</priority>
    <image:image>
      <image:loc>${escapeXml(heroImageUrl)}</image:loc>
      <image:title>Agent小黄书：AI 智能体实践指南</image:title>
    </image:image>
  </url>
  <url>
    <loc>${escapeXml(enSiteUrl)}</loc>
    <xhtml:link rel="alternate" hreflang="zh-CN" href="${escapeXml(siteUrl)}" />
    <xhtml:link rel="alternate" hreflang="en" href="${escapeXml(enSiteUrl)}" />
    <lastmod>${today}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.9</priority>
  </url>
</urlset>
`;
const staticRouteFallback = `<!doctype html><html lang="zh-CN"><head><meta charset="UTF-8" /><meta name="robots" content="noindex" /><title>正在打开 Agent小黄书</title></head><body><script>
  (function () {
    var siteBase = ${JSON.stringify(new URL(siteUrl).pathname)};
    var path = window.location.pathname;
    var route = path.indexOf(siteBase) === 0 ? path.slice(siteBase.length) : path.replace(/^\\//, "");
    var suffix = route + window.location.search + window.location.hash;
    window.location.replace(${JSON.stringify(siteUrl)} + "?route=" + encodeURIComponent(suffix));
  }());
</script></body></html>`;

await Promise.all([
  writeFile(path.join(outputDirectory, "index.html"), enrichedIndexHtml),
  writeFile(path.join(outputDirectory, "404.html"), staticRouteFallback),
  writeFile(path.join(outputDirectory, "robots.txt"), robots),
  writeFile(path.join(outputDirectory, "sitemap.xml"), sitemap),
]);

console.log(`已生成 GitHub Pages SEO 地址：${siteUrl}`);
