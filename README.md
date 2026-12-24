# piara-bio

This repo contains the source code for the landing page of Piara: Rawat Temanku, an Android pet care app that helps you log recurring care such as baths and vaccines, estimate when the food will run out, and see it all reflected in your virtual pet's mood. This landing page serves as the app's introduction page ahead of its Play Store release.

The public site for **Piara**, served through GitHub Pages at `https://piara.fandipres.my.id`.

| Part | Contents |
|---|---|
| `index.html` | Home page |
| `privacy-policy/`, `terms-conditions/`, `disclaimer/` | Legal pages |
| `assets/` | Styles, script, the local font, logo and icons, app screenshots, and the social preview image |
| `404.html` | Not found page |
| `tailwind.config.js`, `tailwind.src.css` | Source for `assets/tailwind.css` |
| `sitemap.xml`, `robots.txt`, `CNAME` | SEO and custom domain |

A plain static site (HTML, compiled Tailwind CSS, and a little JavaScript). After changing Tailwind classes, rebuild the stylesheet with `npx tailwindcss@3.4.17 -i tailwind.src.css -o assets/tailwind.css --minify`. The Nunito font is served locally, under the SIL Open Font License (`assets/fonts/OFL.txt`).
