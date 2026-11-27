import { navigation, profile } from "../content/portfolio.js";
import { escapeHtml as e, externalLink, icon } from "./ui.js";

function header(homepage: boolean): string {
  const prefix = homepage ? "" : "/";
  return `<a class="skip-link" href="#main">Skip to content</a>
  <header class="site-header">
    <div class="frame header-inner">
      <a class="brand" href="${prefix}#home" aria-label="${e(profile.name)} home"><span class="brand-mark" aria-hidden="true">AK<span>.</span></span><span class="brand-name">Ali Kavrak</span></a>
      <nav id="site-nav" aria-label="Main navigation">
        ${navigation.map(({ id, label }) => `<a href="${prefix}#${id}"${homepage && id === "home" ? ' aria-current="location"' : ""}>${label}</a>`).join("")}
      </nav>
      <div class="header-actions">
        <button class="icon-button theme-button" type="button" aria-label="Light theme" aria-pressed="false" hidden>${icon("sun")}${icon("moon")}</button>
        <button class="icon-button menu-button" type="button" aria-label="Open menu" aria-expanded="false" aria-controls="site-nav" hidden>${icon("menu")}${icon("close")}</button>
      </div>
    </div>
  </header>`;
}

function footer(homepage: boolean): string {
  return `<footer class="site-footer"><div class="frame footer-inner">
    <p><span class="footer-mark" aria-hidden="true">✳</span> © ${new Date().getUTCFullYear()} ${e(profile.name)}</p>
    <div>${externalLink(profile.github, "GitHub", "text-link")}${externalLink(profile.linkedin, "LinkedIn", "text-link")}<a class="text-link" href="${homepage ? "" : "/"}#home">Back to top ${icon("outward")}</a></div>
  </div></footer>`;
}

export function layout({ body, head, title, homepage = false }: {
  body: string;
  head: string;
  title: string;
  homepage?: boolean;
}): string {
  return `<!doctype html>
<html lang="en-GB">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${e(title)}</title>
  <meta name="color-scheme" content="dark light">
  <script src="/theme-init.js"></script>
  <link rel="icon" type="image/svg+xml" href="/favicon.svg">
  <link rel="stylesheet" href="/site.css">
  ${head}
  <script type="module" src="/interactions.js"></script>
</head>
<body>
  ${header(homepage)}
  ${body}
  ${footer(homepage)}
</body>
</html>\n`;
}
