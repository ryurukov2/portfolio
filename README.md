# Portfolio

The source of my personal site, [ryurukov.dev](https://ryurukov.dev): a single page with a bit about me, the projects I've built and a contact form.

This repository is here to show how the site is made. It isn't a template meant to be cloned or hosted.

## Tech

- **React + Vite**, styled with **Tailwind CSS**. No UI framework and no router: it's one page.
- **Projects as data**: the project list (`public/projects.json`) and screenshots (`public/images/`) are fetched when the page loads instead of being bundled, so adding a project or swapping a screenshot doesn't need a rebuild.
- **Project details** open in a modal with an extended description and example output, and the technology badges map to icons in `src/config/techIcons.js`.
- **Scroll reveal** uses a small `IntersectionObserver` hook (`src/hooks/useReveal.js`) rather than an animation library.
- **Contact form** sends email from the browser through EmailJS, so the site stays fully static with no backend.
- Served as static files by Nginx.
