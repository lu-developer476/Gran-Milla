import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const distDirectory = path.resolve("dist");
const manifest = JSON.parse(await readFile("scripts/seo-pages.json", "utf8"));
const baseHtml = await readFile(path.join(distDirectory, "index.html"), "utf8");

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function escapeRegExp(value) {
  return value.replace(/[.*+?^{}()|[\]\\]/g, "\\$&");
}

function upsertMeta(html, attribute, key, value) {
  const pattern = new RegExp(`<meta\\s+(?:name|property)=["']${escapeRegExp(key)}["'][^>]*>`, "i");
  const replacement = `<meta ${attribute}="${key}" content="${escapeHtml(value)}" />`;
  return pattern.test(html) ? html.replace(pattern, replacement) : html.replace("</head>", `  ${replacement}\\n</head>`);
}

function renderPage(page) {
  const canonicalUrl = manifest.baseUrl.replace(/\\/$/, "") + page.path;
  let html = baseHtml.replace(/<title>[\\s\\S]*?<\\/title>/i, `<title>${escapeHtml(page.title)}</title>`);
  html = upsertMeta(html, "name", "description", page.description);
  html = upsertMeta(html, "name", "robots", page.noIndex ? "noindex,follow" : "index,follow");
  html = upsertMeta(html, "property", "og:type", "website");
  html = upsertMeta(html, "property", "og:site_name", "Gran Milla");
  html = upsertMeta(html, "property", "og:locale", "es_AR");
  html = upsertMeta(html, "property", "og:title", page.title);
  html = upsertMeta(html, "property", "og:description", page.description);
  html = upsertMeta(html, "property", "og:url", canonicalUrl);
  html = html.replace(/<link\\s+rel=["']canonical["'][^>]*>/i, "");
  html = html.replace("</head>", `  <link rel="canonical" href="${escapeHtml(canonicalUrl)}" />\\n</head>`);
  return html;
}

for (const page of manifest.pages) {
  const html = renderPage(page);
  const relativeDirectory = page.path === "/" ? "" : page.path.replace(/^\\/+/, "");
  const outputPath = path.join(distDirectory, relativeDirectory, "index.html");
  await mkdir(path.dirname(outputPath), { recursive: true });
  await writeFile(outputPath, html, "utf8");
}

const sitemapEntries = manifest.pages
  .filter((page) => page.sitemap)
  .map((page) => {
    const url = manifest.baseUrl.replace(/\\/$/, "") + page.path;
    return `  <url><loc>${escapeHtml(url)}</loc></url>`;
  });

const sitemap = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  ...sitemapEntries,
  '</urlset>',
  ''
].join("\\n");

await writeFile(path.join(distDirectory, "sitemap.xml"), sitemap, "utf8");
console.log(`SEO: ${manifest.pages.length} páginas preparadas y ${sitemapEntries.length} URLs incluidas en sitemap.xml`);
