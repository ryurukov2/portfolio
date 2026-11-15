# Portfolio

My personal site, live at [ryurukov.dev](https://ryurukov.dev). It's a single page with a bit about me, the projects I've built and a contact form. Built with React, Vite and Tailwind.

## Running it

```bash
npm install
npm run dev
```

The contact form sends email through [EmailJS](https://www.emailjs.com/). It needs a `.env` file in the project root:

```
VITE_EMAILJS_SERVICE_ID=...
VITE_EMAILJS_TEMPLATE_ID=...
VITE_EMAILJS_USER_ID=...
```

## Projects

The project list lives in `public/projects.json`, and the screenshots in `public/images/`. The site loads them when the page opens, so on the server I can edit `projects.json` or swap an image without rebuilding.

When replacing a screenshot, use a new filename. Browsers can hold on to the old one for a while.

## Deploying

`npm run build` and copy `dist/` to the server. Nginx serves it as static files.
