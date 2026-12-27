import { createServer } from "vite";
import { readFile, writeFile } from "node:fs/promises";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";

const vite = await createServer({ server: { middlewareMode: true }, appType: "custom" });
try {
  const { default: Header } = await vite.ssrLoadModule("/src/components/layout/Header.tsx");
  const { default: Footer } = await vite.ssrLoadModule("/src/components/layout/Footer.tsx");
  const header = renderToStaticMarkup(createElement(Header, { base: "../" }));
  const footer = renderToStaticMarkup(createElement(Footer, { base: "../" }));
  const homeHtml = await readFile("dist/index.html", "utf8");
  const builtCss = homeHtml.match(/<link[^>]+href="(\.\/assets\/[^"]+\.css)"[^>]*>/i)?.[1];
  if (!builtCss) throw new Error("Could not find the production CSS bundle in dist/index.html.");
  const pageCss = builtCss.replace(/^\.\//, "../");
  for (const page of ["about", "contact", "privacy", "terms"]) {
    const path = `dist/${page}/index.html`;
    const html = await readFile(path, "utf8");
    if (!html.includes("<!-- shared-header -->") || !html.includes("<!-- shared-footer -->")) {
      throw new Error(`Missing layout markers in ${path}`);
    }
    const withLayout = html
      .replace("<!-- shared-header -->", () => header)
      .replace("<!-- shared-footer -->", () => footer)
      .replace("</head>", `  <link rel="stylesheet" href="${pageCss}" />\n</head>`);
    await writeFile(path, withLayout);
  }
} finally {
  await vite.close();
}
