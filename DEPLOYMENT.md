# Deploy the portfolio

The production build is a self-contained static site in `dist/`. Build with Node.js 22 or newer and npm.

## Vercel

1. Put the source in a repository you control, then import the project in Vercel when ready to make it available.
2. Use the **Other** framework preset, `npm ci` as the install command, `npm run build` as the build command and `dist` as the output directory.
3. Set `SITE_URL` in the production environment to the exact public HTTPS origin, such as your assigned Vercel project URL after it exists. Rebuild to include the canonical URL, Open Graph and Twitter card images and sitemap.
4. Check the home page, `/robots.txt`, `/sitemap.xml` and `/og.png` over HTTPS. Verify the links in the Contact section.

## Cloudflare Pages

Connect a Git repository to Cloudflare Pages. Use `npm run build`, set the output directory to `dist` and use the same production environment variable. You can also build locally with the chosen origin and upload the contents of `dist` as a static direct upload.

## Custom domain

Add the domain in the hosting provider's project settings and apply its DNS instructions at your registrar. Once it resolves over HTTPS, update `SITE_URL`, rebuild and test the new canonical and social preview URLs. Configure your provider to redirect the old hostname to the primary domain if you want one shareable address.

## Verify a production build locally

```sh
npm ci
SITE_URL=https://example.com npm run build
npm run check:links
npm run preview
```

Use the actual production origin for hosting. With no `SITE_URL`, the preview build emits a `noindex` meta tag and omits absolute metadata and the sitemap. The sharing artwork is in `public/og.png` with an editable SVG reference in `scripts/og-card.svg`.
