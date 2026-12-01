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

function upsertMeta(html, attribute, key, value) {
  const prefix = '<meta ' + attribute + '="' + key + '"';
  const replacement = '<meta ' + attribute + '="' + key + '" content="' + escapeHtml(value) + '" />';
  const start = html.indexOf(prefix);
  if (start === -1) return html.replace("</head>", "  " + replacement + "\n</head>");
  const end = html.indexOf(">", start);
  return html.slice(0, start) + replacement + html.slice(end + 1);
}

function withoutCanonical(html) {
  const start = html.indexOf('<link rel="canonical"');
  if (start === -1) return html;
  const end = html.indexOf(">", start);
  return html.slice(0, start) + html.slice(end + 1);
}

function renderPage(page) {
  const baseUrl = manifest.baseUrl.endsWith("/")
    ? manifest.baseUrl.slice(0, -1)
    : manifest.baseUrl;
  const canonicalUrl = baseUrl + page.path;
  const titleStart = baseHtml.indexOf("<title>");
  const titleEnd = baseHtml.indexOf("</title>", titleStart);
  let html = baseHtml.slice(0, titleStart)
    + "<title>" + escapeHtml(page.title) + "</title>"
    + baseHtml.slice(titleEnd + "</title>".length);

  html = upsertMeta(html, "name", "description", page.description);
  html = upsertMeta(html, "name", "robots", page.noIndex ? "noindex,follow" : "index,follow");
  html = upsertMeta(html, "property", "og:type", "website");
  html = upsertMeta(html, "property", "og:site_name", "Gran Milla");
  html = upsertMeta(html, "property", "og:locale", "es_AR");
  html = upsertMeta(html, "property", "og:title", page.title);
  html = upsertMeta(html, "property", "og:description", page.description);
  html = upsertMeta(html, "property", "og:url", canonicalUrl);
  html = withoutCanonical(html);
  html = html.replace("</head>", '  <link rel="canonical" href="' + escapeHtml(canonicalUrl) + '" />\n</head>');
  return html;
}

for (const page of manifest.pages) {
  const html = renderPage(page);
  const relativeDirectory = page.path === "/" ? "" : page.path.slice(1);
  const outputPath = path.join(distDirectory, relativeDirectory, "index.html");
  await mkdir(path.dirname(outputPath), { recursive: true });
  await writeFile(outputPath, html, "utf8");
}

const baseUrl = manifest.baseUrl.endsWith("/")
  ? manifest.baseUrl.slice(0, -1)
  : manifest.baseUrl;
const sitemapEntries = manifest.pages
  .filter((page) => page.sitemap)
  .map((page) => {
    const url = baseUrl + page.path;
    return "  <url><loc>" + escapeHtml(url) + "</loc></url>";
  });

const sitemap = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  ...sitemapEntries,
  '</urlset>',
  ''
].join("\n");

await writeFile(path.join(distDirectory, "sitemap.xml"), sitemap, "utf8");
console.log("SEO: " + manifest.pages.length + " páginas preparadas y " + sitemapEntries.length + " URLs incluidas en sitemap.xml");
