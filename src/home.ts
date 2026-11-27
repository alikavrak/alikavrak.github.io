import { profile, projects, experience, skills } from "./content/portfolio.js";
import { projectCard } from "./components/project-card.js";
import { escapeHtml as e, externalLink, icon, sectionHeading } from "./components/ui.js";

export function homePage(): string {
  return `<main id="main" tabindex="-1">
    <section class="hero frame" id="home" aria-labelledby="home-title">
      <div class="hero-copy">
        <p class="eyebrow location"><span></span>${icon("pin")} ${e(profile.location)}</p>
        <h1 id="home-title">Ali Ismet<br>Kavrak<span>.</span></h1>
        <p class="hero-role">${e(profile.role)}</p>
        <p class="hero-description">${e(profile.summary)}</p>
        <div class="hero-actions">
          <a class="button primary" href="#projects">View my work ${icon("down")}</a>
          ${externalLink(profile.github, `${icon("github")} GitHub`, "button secondary")}
          <a class="text-link hero-contact" href="#contact">Contact me ${icon("outward")}</a>
        </div>
      </div>
      <div class="hero-art" aria-hidden="true"><img src="/visuals/monogram.svg" width="512" height="512" alt="" fetchpriority="high"></div>
    </section>
    <section class="section frame about" id="about" aria-labelledby="about-title">
      ${sectionHeading("about", "About", "A bit about me")}
      <div class="about-text">
        <p>I like building software I can put to use, from a bilingual business website to a document assistant that runs on my laptop. I’m especially interested in how web applications are built end to end and how AI can make everyday tools more useful.</p>
        <p>I’m finishing my Computer Science degree in London. For my final-year project I’m exploring how statistical and machine learning methods can be used to forecast stock prices.</p>
      </div>
      <dl class="education">
        <div><dt>Education</dt><dd><strong>${e(profile.university)}</strong><span>${e(profile.degree)} · ${e(profile.studyPeriod)}</span></dd></div>
        <div><dt>Expected graduation</dt><dd>${e(profile.graduation)}</dd></div>
      </dl>
    </section>
    <section class="section frame" id="projects" aria-labelledby="projects-title">
      <div class="section-top">${sectionHeading("projects", "Projects", "Selected work")}
        ${externalLink(profile.github + "?tab=repositories", `View on GitHub ${icon("outward")}`, "text-link")}
      </div>
      <div class="project-grid">${projects.map(projectCard).join("")}</div>
    </section>
    <section class="section frame" id="experience" aria-labelledby="experience-title">
      ${sectionHeading("experience", "Experience", "Where I’ve worked")}
      <ol class="experience-list">${experience.map(entry => `<li>
        <p class="date">${e(entry.date)}</p>
        <div><h3>${e(entry.organisation)}</h3><p class="experience-role">${e(entry.role)}</p><p class="experience-description">${e(entry.description)}</p></div>
      </li>`).join("")}</ol>
    </section>
    <section class="section frame" id="skills" aria-labelledby="skills-title">
      ${sectionHeading("skills", "Skills", "Tools I work with")}
      <div class="skill-grid">${skills.map(group => `<article class="skill">
        ${icon(group.icon)}<h3>${e(group.title)}</h3><ul class="tags">${group.items.map(item => `<li>${e(item)}</li>`).join("")}</ul>
      </article>`).join("")}</div>
    </section>
    <section class="section frame contact" id="contact" aria-labelledby="contact-title">
      <div class="contact-panel">
        ${sectionHeading("contact", "Contact", "Let’s get in touch.")}
        <p>${e(profile.availability)}</p>
        <div class="contact-actions">
          ${externalLink("mailto:" + profile.email, `${icon("mail")} Email me`, "button primary")}
          ${externalLink(profile.linkedin, `LinkedIn ${icon("outward")}`, "button secondary")}
          ${externalLink(profile.github, `GitHub ${icon("outward")}`, "button secondary")}
          ${profile.cv ? `<a class="button secondary" href="${e(profile.cv)}" download>Download CV ${icon("down")}</a>` : ""}
        </div>
      </div>
    </section>
  </main>`;
}
