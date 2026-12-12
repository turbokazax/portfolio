/*
  Post-build smoke test. Runs against dist/ — no dev server, no browser.
  Guards the regressions that actually shipped to production once:
  drafts leaking into the build, a 404ing og:image, an untracked CV asset,
  and nav links that only worked on the homepage.

  Usage: npm run build && npm test
*/
import { readFileSync, existsSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";
import { html as htmlNames, parse } from "parse5";

const DIST = "dist";
const failures = [];

function check(name, condition, detail = "") {
  if (condition) {
    console.log(`  ok   ${name}`);
  } else {
    failures.push(`${name}${detail ? ` — ${detail}` : ""}`);
    console.log(`  FAIL ${name}${detail ? ` — ${detail}` : ""}`);
  }
}

if (!existsSync(DIST)) {
  console.error("dist/ not found. Run `npm run build` first.");
  process.exit(1);
}

const htmlFiles = [];
(function walk(dir) {
  for (const entry of readdirSync(dir)) {
    const p = join(dir, entry);
    if (statSync(p).isDirectory()) walk(p);
    else if (p.endsWith(".html")) htmlFiles.push(p);
  }
})(DIST);

const read = (p) => readFileSync(p, "utf8");
const home = read(join(DIST, "index.html"));

const attr = (node, name) => node?.attrs?.find((a) => a.name === name && !a.namespace)?.value;
const nonVisibleTags = new Set(["head", "script", "style", "noscript", "title", "desc"]);
function* descendants(node, visibleOnly = false) {
  for (const child of node.childNodes ?? []) {
    if (visibleOnly && (attr(child, "hidden") !== undefined || nonVisibleTags.has(child.tagName))) continue;
    yield child;
    yield* descendants(child, visibleOnly);
  }
}

const cvFile = "arnur-jumabekov-cv.pdf";
const homepageUrl = new URL("https://jubaportfolio.vercel.app/");
const document = parse(home);
const base = [...descendants(document)].find((node) =>
  node.namespaceURI === htmlNames.NS.HTML && node.tagName === "base" && attr(node, "href") !== undefined
);
const baseUrl = URL.parse(attr(base, "href") ?? "", homepageUrl);
const documentUrl = baseUrl && !["data:", "javascript:"].includes(baseUrl.protocol) ? baseUrl : homepageUrl;
function label(node) {
  return [...descendants(node, true)]
    .map((child) => child.tagName === "br" ? " " : child.value ?? "")
    .join("").replace(/\s+/g, " ").trim();
}

const elements = [...descendants(document, true)];
const anchors = elements.filter((node) => node.namespaceURI === htmlNames.NS.HTML && node.tagName === "a");
const cvLinks = anchors.filter((node) => label(node) === "Download CV");
const paper = anchors.find((node) => label(node) === "View paper");
const paperUrl = attr(paper, "href");
const bibtex = elements.find((node) => node.tagName === "code" && label(node).includes("@inproceedings"));
check(
  "View paper and BibTeX share a DOI",
  paperUrl?.startsWith("https://doi.org/10.") && bibtex &&
    label(bibtex).includes(paperUrl) && label(bibtex).includes(`{${paperUrl.slice("https://doi.org/".length)}}`)
);
const repositories = anchors.filter((node) => attr(node, "href")?.startsWith("https://github.com/turbokazax/"));
check(
  "each repository has a visible, project-specific action",
  repositories.length >= 6 && repositories.every((node) =>
    label(node) === "View code on GitHub" && attr(node, "aria-label")?.startsWith("View code on GitHub for ")
  )
);
const [cvLink] = cvLinks;
const cvHref = attr(cvLink, "href");
const cvUrl = cvHref === undefined ? null : URL.parse(cvHref, documentUrl);

const readCv = (dir) => {
  const path = join(dir, cvFile);
  return statSync(path, { throwIfNoEntry: false })?.isFile() ? readFileSync(path) : null;
};
const publicCv = readCv("public");
const builtCv = readCv(DIST);

console.log("\nassets");
check("CV PDF exists in public", publicCv !== null);
check("CV PDF is published", builtCv !== null);
if (builtCv) check("published CV has a PDF signature", builtCv.subarray(0, 5).toString() === "%PDF-");
if (publicCv && builtCv) check("published CV matches public CV byte-for-byte", builtCv.equals(publicCv));
check('homepage has one visible "Download CV" anchor', cvLinks.length === 1, `found ${cvLinks.length}`);
check('"Download CV" has a download attribute', attr(cvLink, "download") !== undefined);
check(
  '"Download CV" resolves to the same-origin CV PDF',
  cvUrl?.origin === homepageUrl.origin && cvUrl.pathname === `/${cvFile}`,
  cvUrl?.href ?? cvHref ?? "missing href"
);
check("og-image.png is published", existsSync(join(DIST, "og-image.png")));

console.log("\ndrafts stay unpublished");
const sitemap = existsSync(join(DIST, "sitemap-0.xml")) ? read(join(DIST, "sitemap-0.xml")) : "";
const rss = existsSync(join(DIST, "blog/rss.xml")) ? read(join(DIST, "blog/rss.xml")) : "";
for (const slug of ["why-vision-needs-embodiment", "notes-from-my-first-conference"]) {
  check(`${slug}: no page built`, !existsSync(join(DIST, "blog", slug)));
  check(`${slug}: absent from XML sitemap`, !sitemap.includes(slug));
  check(`${slug}: absent from RSS`, !rss.includes(slug));
}

console.log("\nhead is complete on every page");
for (const file of htmlFiles) {
  const html = read(file);
  const head = html.slice(html.indexOf("<head>"), html.indexOf("</head>"));
  check(`${file}: fonts stylesheet`, head.includes("fonts.googleapis.com/css2"));
  check(`${file}: theme init before paint`, head.includes('localStorage.getItem("theme")'));
  check(`${file}: absolute og:image`, head.includes('content="https://jubaportfolio.vercel.app/og-image.png"'));
  check(`${file}: RSS autodiscovery`, head.includes('type="application/rss+xml"'));
}

console.log("\nnav works away from the homepage");
for (const file of htmlFiles) {
  const html = read(file);
  const fragmentOnly = [...html.matchAll(/class="topbar-link[^"]*"[^>]*/g)].length > 0
    && /href="#[a-z]+"\s+class="topbar-link/.test(html);
  check(`${file}: no homepage-only fragment hrefs`, !fragmentOnly);
}
check("homepage renders every nav target", ["main", "publications", "projects", "cv", "blog"].every((id) => home.includes(`id="${id}"`)));
const cvNav = anchors.find((node) => attr(node, "data-nav") === "cv");
const cvSection = elements.find((node) => attr(node, "id") === "cv");
const cvHeading = cvSection?.childNodes.find((node) => node.tagName === "h2");
check(
  "CV navigation lands directly on the download section",
  attr(cvNav, "href") === "/#cv" && label(cvNav) === "CV" &&
    cvHeading && label(cvHeading) === "CV & Portfolio" &&
    [...descendants(cvSection)].includes(cvLink)
);

console.log("\nno placeholder or contradicted content");
const allHtml = htmlFiles.map(read).join("\n");
for (const bad of ["album-tile", "album-count", "Year – Year", "ICCIP", "Yashinti", "Resume-1.pdf"]) {
  check(`"${bad}" is gone`, !allHtml.includes(bad));
}

console.log("\nfont-loading skeleton is JS-only, never baked into markup");
check(
  '"fonts-loading" never appears as a class in static HTML',
  !/class="[^"]*\bfonts-loading\b[^"]*"/.test(allHtml)
);

const cssFiles = [];
(function walk(dir) {
  for (const entry of readdirSync(dir)) {
    const p = join(dir, entry);
    if (statSync(p).isDirectory()) walk(p);
    else if (p.endsWith(".css")) cssFiles.push(p);
  }
})(DIST);
const allCss = cssFiles.map(read).join("\n");
check("skeleton @keyframes shipped in built CSS", /@keyframes\s+skeleton-pulse/.test(allCss));
check(
  "reduced-motion override for the skeleton shipped in built CSS",
  // Bounded to a single @media block — a loose cross-block match would pass even
  // if these three tokens lived in unrelated rules.
  /@media\s*\(prefers-reduced-motion:\s*reduce\)\s*\{(?:[^@]|@(?!media))*?fonts-loading(?:[^@]|@(?!media))*?animation:\s*none\s*!important/.test(allCss)
);
check(
  "skeleton is wired to the real font faces, not document.fonts.ready",
  htmlFiles.every((f) => {
    const h = read(f);
    return h.includes('document.fonts.load("400 1em Inter")') && !/fonts\.ready\.then/.test(h);
  }),
  "at head time the FontFaceSet is empty, so fonts.ready resolves instantly and the skeleton never paints"
);

console.log("\ninternal links resolve");
const resolves = (url) => {
  const clean = url.split("#")[0].split("?")[0];
  if (!clean) return true;
  const p = join(DIST, clean.replace(/^\//, ""));
  return existsSync(p) || existsSync(join(p, "index.html")) || existsSync(`${p.replace(/\/$/, "")}.html`);
};
const broken = [];
for (const file of htmlFiles) {
  for (const [, url] of read(file).matchAll(/(?:href|src)="([^"]+)"/g)) {
    if (/^(https?:|mailto:|tel:|data:|#)/.test(url)) continue;
    if (!resolves(url)) broken.push(`${file} -> ${url}`);
  }
}
check(`all internal links resolve (${htmlFiles.length} pages)`, broken.length === 0, broken.join(", "));

console.log(
  failures.length === 0
    ? `\nPASS — ${htmlFiles.length} pages checked\n`
    : `\nFAIL — ${failures.length} problem(s):\n${failures.map((f) => `  - ${f}`).join("\n")}\n`
);
process.exit(failures.length === 0 ? 0 : 1);
