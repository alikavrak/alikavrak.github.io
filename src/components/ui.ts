const paths = {
  arrow: '<path d="M4 12h15m-6-6 6 6-6 6"/>',
  outward: '<path d="M6 18 18 6M8 6h10v10"/>',
  down: '<path d="M12 4v15m-6-6 6 6 6-6"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M19 5l-1.5 1.5m-11 11L5 19"/>',
  moon: '<path d="M20.4 15.2A8.6 8.6 0 0 1 8.8 3.6a9 9 0 1 0 11.6 11.6Z"/>',
  menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
  close: '<path d="m6 6 12 12M18 6 6 18"/>',
  pin: '<path d="M19 10c0 4-7 9-7 9s-7-5-7-9a7 7 0 1 1 14 0Z"/><circle cx="12" cy="10" r="2"/>',
  github: '<path d="M9 19c-4 1.5-4-2-6-2m12 5v-3.9a3.4 3.4 0 0 0-.9-2.6c3-.3 6.2-1.5 6.2-6.8a5.2 5.2 0 0 0-1.4-3.6 4.8 4.8 0 0 0-.1-3.6S17.7 1 15 3a12 12 0 0 0-6 0C6.3 1 5.2 1.5 5.2 1.5a4.8 4.8 0 0 0-.1 3.6 5.2 5.2 0 0 0-1.4 3.6c0 5.3 3.2 6.5 6.2 6.8a3.4 3.4 0 0 0-.9 2.6V22"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m4 7 8 6 8-6"/>',
  code: '<path d="m8 6-6 6 6 6m8-12 6 6-6 6m-2-15-4 18"/>',
  window: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 9h18m-14-2h.1m3 0h.1"/>',
  nodes: '<rect x="9" y="3" width="6" height="5" rx="1"/><rect x="3" y="16" width="6" height="5" rx="1"/><rect x="15" y="16" width="6" height="5" rx="1"/><path d="M12 8v4H6v4m6-4h6v4"/>',
  tools: '<circle cx="6" cy="6" r="2"/><circle cx="6" cy="18" r="2"/><circle cx="18" cy="8" r="2"/><path d="M6 8v8m12-6c0 5-5 6-10 6"/>',
} as const;

export function icon(name: keyof typeof paths): string {
  return `<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.55" stroke-linecap="round" stroke-linejoin="round">${paths[name]}</svg>`;
}

export function escapeHtml(value: string): string {
  return value.replace(/[&<>"']/g, (character) => {
    switch (character) {
      case "&": return "&amp;";
      case "<": return "&lt;";
      case ">": return "&gt;";
      case '"': return "&quot;";
      default: return "&#39;";
    }
  });
}

export function externalLink(href: string, html: string, className: string): string {
  return `<a class="${className}" href="${escapeHtml(href)}">${html}</a>`;
}

export function sectionHeading(id: string, label: string, title: string): string {
  return `<header class="section-heading"><p class="eyebrow"><span></span>${escapeHtml(label)}</p><h2 id="${id}-title">${escapeHtml(title)}</h2></header>`;
}
