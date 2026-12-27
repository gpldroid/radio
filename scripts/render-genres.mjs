import { createServer } from "vite";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { mkdir, readFile, writeFile } from "node:fs/promises";

const SITE_URL = "https://gpldroid.github.io/radio";
const vite = await createServer({ server: { middlewareMode: true }, appType: "custom" });

function escapeAttribute(value) {
  return String(value).replaceAll("&", "&amp;").replaceAll('"', "&quot;").replaceAll("<", "&lt;");
}

function replaceMeta(html, expression, replacement) {
  if (expression.test(html)) return html.replace(expression, replacement);
  return html.replace("</head>", `  ${replacement}\n  </head>`);
}

function createPage(template, markup, { title, description, canonical, assetPrefix, type = "website" }) {
  let html = template.replace(
    /<div id="root">[\\s\\S]*<\\/div>(\\s*<script type="module")/,
    `<div id="root">${markup}</div>$1`
  );

  html = html.replace(/<title>[\\s\\S]*?<\\/title>/i, `<title>${escapeAttribute(title)}</title>`);
  html = replaceMeta(html, /<meta name="description"[^>]*>/i, `<meta name="description" content="${escapeAttribute(description)}" />`);
  html = replaceMeta(html, /<link rel="canonical"[^>]*>/i, `<link rel="canonical" href="${escapeAttribute(canonical)}" />`);
  html = replaceMeta(html, /<meta property="og:type"[^>]*>/i, `<meta property="og:type" content="${type}" />`);
  html = replaceMeta(html, /<meta property="og:title"[^>]*>/i, `<meta property="og:title" content="${escapeAttribute(title)}" />`);
  html = replaceMeta(html, /<meta property="og:description"[^>]*>/i, `<meta property="og:description" content="${escapeAttribute(description)}" />`);
  html = replaceMeta(html, /<meta property="og:url"[^>]*>/i, `<meta property="og:url" content="${escapeAttribute(canonical)}" />`);
  html = html.replace(/href="\\.\\//g, `href="${assetPrefix}`).replace(/src="\\.\\//g, `src="${assetPrefix}`);
  return html;
}

try {
  const [{ GENRES }, { GenrePage, GenresIndexPage }] = await Promise.all([
    vite.ssrLoadModule("/src/data/genres.ts"),
    vite.ssrLoadModule("/src/pages/Genres.tsx"),
  ]);
  const template = await readFile("dist/index.html", "utf8");
  const indexMarkup = renderToStaticMarkup(createElement(GenresIndexPage, { base: "../" }));
  const indexHtml = createPage(template, indexMarkup, {
    title: "Music Genres – Explore Styles and Live Radio Stations | Radio Wave",
    description: "Explore music genres, learn how different styles developed, and discover online radio stations playing the music you love.",
    canonical: SITE_URL + "/genres/",
    assetPrefix: "../",
  });
  await mkdir("dist/genres", { recursive: true });
  await writeFile("dist/genres/index.html", indexHtml, "utf8");

  for (const genre of GENRES) {
    const markup = renderToStaticMarkup(createElement(GenrePage, { genre, base: "../../" }));
    const html = createPage(template, markup, {
      title: genre.metaTitle,
      description: genre.metaDescription,
      canonical: SITE_URL + "/genres/" + genre.slug + "/",
      assetPrefix: "../../",
      type: "article",
    });
    const outputDirectory = "dist/genres/" + genre.slug;
    await mkdir(outputDirectory, { recursive: true });
    await writeFile(outputDirectory + "/index.html", html, "utf8");
  }

  const staticPages = ["", "about/", "contact/", "privacy/", "terms/", "genres/"];
  const genrePages = GENRES.map(genre => "genres/" + genre.slug + "/");
  const urls = [...staticPages, ...genrePages].map(path => `  <url><loc>${SITE_URL}/${path}</loc></url>`).join("\n");
  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
  await writeFile("dist/sitemap.xml", sitemap, "utf8");
  console.log(`Rendered ${GENRES.length + 1} music genre pages and updated the sitemap.`);
} finally {
  await vite.close();
}
