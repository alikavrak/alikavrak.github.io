import type { Project } from "../content/portfolio.js";
import { escapeHtml as e, externalLink, icon } from "./ui.js";

export function projectCard(project: Project): string {
  return `<article class="project${project.featured ? " featured" : ""}" aria-labelledby="${e(project.slug)}-title">
    <div class="project-visual">
      <img src="/visuals/${e(project.visual)}" alt="${e(project.alt)}" width="640" height="320" loading="lazy" decoding="async">
      ${project.status ? `<span class="project-status"><span></span>${e(project.status)}</span>` : ""}
    </div>
    <div class="project-copy">
      <p class="category">${e(project.category)}</p>
      <h3 id="${e(project.slug)}-title">${e(project.title)}</h3>
      <p>${e(project.summary)}</p>
      <p class="challenge">${e(project.challenge)}</p>
      <ul class="tags" aria-label="Technologies">${project.technologies.map(tag => `<li>${e(tag)}</li>`).join("")}</ul>
      ${project.links ? `<div class="project-links">${project.links.map(link => externalLink(link.href, `${link.kind === "code" ? icon("github") : ""}${e(link.label)}${icon("outward")}`, "text-link")).join("")}</div>` : ""}
    </div>
  </article>`;
}
