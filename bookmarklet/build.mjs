// urls.js と同じ処理からブックマークレットを生成する。
// 使い方: node bookmarklet/build.mjs
import { writeFile, readFile } from "node:fs/promises";
import { doiUrl, openAthensUrl } from "../urls.js";

const root = new URL("../", import.meta.url);
const source = await readFile(new URL("urls.js", root), "utf8");
const redirector = source.match(/const redirector = "([^"]+)";/)[1];

const body = `
const redirector = ${JSON.stringify(redirector)};
${doiUrl.toString()}
${openAthensUrl.toString()}
const doi = doiUrl(String(window.getSelection() || ""));
const url = doi ? openAthensUrl(doi) : openAthensUrl(location.href);
if (url) {
  location.href = url;
} else {
  alert("UTokyo OA: HTTP または HTTPS の論文ページで使用してください");
}
`;

// 1 行にまとめる(各行の末尾が ; { } のいずれかなので改行を消しても動く)。
const oneLine = body
  .split("\n")
  .map((line) => line.trim())
  .filter(Boolean)
  .join("")
  .replace(/%/g, "%25");
const bookmarklet = `javascript:(()=>{${oneLine}})();`;

await writeFile(new URL("bookmarklet/bookmarklet.txt", root), bookmarklet + "\n");

const escapeHtml = (s) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

const template = await readFile(new URL("bookmarklet/template.html", root), "utf8");
const html = template
  .replaceAll("{{BOOKMARKLET_ATTR}}", escapeHtml(bookmarklet))
  .replaceAll("{{BOOKMARKLET_TEXT}}", escapeHtml(bookmarklet))
  .replace(
    "{{DOI_SCRIPT}}",
    `const redirector = ${JSON.stringify(redirector)};\n${doiUrl.toString()}\n${openAthensUrl.toString()}`,
  );
await writeFile(new URL("bookmarklet/index.html", root), html);

console.log(`bookmarklet: ${bookmarklet.length} 文字`);
