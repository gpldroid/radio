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
  for (const page of ["about", "contact", "privacy", "terms"]) {
    const path = `dist/${page}/index.html`;
    const html = await readFile(path, "utf8");
    if (!html.includes("<!-- shared-header -->") || !html.includes("<!-- shared-footer -->")) {
      throw new Error(`Missing layout markers in ${path}`);
    }
    await writeFile(path, html.replace("<!-- shared-header -->", () => header).replace("<!-- shared-footer -->", () => footer));
  }
} finally {
  await vite.close();
}
