import { cp, mkdir, rm, writeFile, access } from "node:fs/promises";
import { homePage } from "../.build/home.js";
import { layout } from "../.build/components/layout.js";
import { escapeHtml as e } from "../.build/components/ui.js";
import { profile } from "../.build/content/portfolio.js";

const configuredUrl = process.env.SITE_URL?.trim();
let origin;
if (configuredUrl) {
  const url = new URL(configuredUrl);
  if (!["http:", "https:"].includes(url.protocol) || url.username || url.password ||
      url.search || url.hash || url.pathname !== "/") {
    throw new Error("SITE_URL must be an HTTP(S) origin without a path, credentials, query or fragment.");
  }
  origin = url.origin;
}

const homeUrl = origin ? origin + "/" : undefined;
const title = `${profile.name} | Software Developer`;
const image = origin ? origin + "/og.png" : undefined;
const homeHead = `<meta name="description" content="${e(profile.description)}">
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="${e(profile.name)}">
  <meta property="og:locale" content="en_GB">
  <meta property="og:title" content="${e(title)}">
  <meta property="og:description" content="${e(profile.description)}">
  <meta name="twitter:card" content="${image ? "summary_large_image" : "summary"}">
  <meta name="twitter:title" content="${e(title)}">
  <meta name="twitter:description" content="${e(profile.description)}">
  ${homeUrl ? `<link rel="canonical" href="${e(homeUrl)}">
  <meta property="og:url" content="${e(homeUrl)}">
  <meta property="og:image" content="${e(image)}">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta property="og:image:alt" content="Ali Ismet Kavrak, software developer">
  <meta name="twitter:image" content="${e(image)}">
  <meta name="twitter:image:alt" content="Ali Ismet Kavrak, software developer">` : '<meta name="robots" content="noindex">'}
  <script type="application/ld+json">${JSON.stringify({
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile.name,
    url: homeUrl,
    jobTitle: "Software Developer",
    sameAs: [profile.github, profile.linkedin],
  }).replace(/</g, "\\u003c")}</script>`;

const pages = [
  { file: "index.html", route: "/", html: layout({ body: homePage(), head: homeHead, title, homepage: true }) },
  {
    file: "404.html",
    html: layout({
      title: `Page not found | ${profile.name}`,
      head: '<meta name="robots" content="noindex">',
      body: '<main id="main" tabindex="-1" class="frame section"><p class="eyebrow">404</p><h1>Page not found</h1><p><a class="text-link" href="/">Return home</a></p></main>',
    }),
  },
];

await access("public/og.png");
await rm("dist", { recursive: true, force: true });
await mkdir("dist");
await cp("public", "dist", { recursive: true });
await cp("src/styles/site.css", "dist/site.css");
await cp(".build/interactions.js", "dist/interactions.js");
for (const page of pages) {
  await writeFile(`dist/${page.file}`, page.html);
}
await writeFile("dist/robots.txt", homeUrl ? `User-agent: *\nAllow: /\nSitemap: ${origin}/sitemap.xml\n` : "User-agent: *\nAllow: /\n");
if (homeUrl) {
  const urls = pages.flatMap(page => page.route ? [`<url><loc>${e(origin + page.route)}</loc></url>`] : []);
  await writeFile("dist/sitemap.xml", `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls.join("")}</urlset>\n`);
}
console.log(`Built ${pages.length} static pages in dist/.`);
