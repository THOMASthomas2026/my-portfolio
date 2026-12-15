# Thomas Tadege Eshibel Portfolio

This is a personal portfolio website for Thomas Tadege Eshibel, an aspiring full-stack developer and Space Science student. The site is designed to represent his current interests, learning journey, academic work, and real-world problem-solving motivation without inventing professional experience or outcomes.

## Technology used

- React
- Vite
- CSS
- Static site deployment

## Features

- Responsive landing page and navigation
- Real profile image integration
- About, skills, projects, academic work, journey, vision, and contact sections
- Accessible form validation and keyboard-friendly interactions
- SEO metadata and favicon
- Cloudflare Pages-ready build configuration
- Centralized personal content in [src/data/site.js](src/data/site.js)

## Folder structure

- [src/App.jsx](src/App.jsx)
- [src/App.css](src/App.css)
- [src/index.css](src/index.css)
- [src/data/site.js](src/data/site.js)
- [public/images/thomas-profile.jpg](public/images/thomas-profile.jpg)
- [public/favicon.svg](public/favicon.svg)
- [public/robots.txt](public/robots.txt)
- [.env.example](.env.example)

## Local setup

```bash
npm install
npm run dev
```

## Production build

```bash
npm run build
npm run preview
```

## Environment variables

Optional LinkedIn configuration:

```bash
VITE_LINKEDIN_URL=https://linkedin.com/in/your-profile
```

Optional Web3Forms contact form configuration:

```bash
VITE_WEB3FORMS_ACCESS_KEY=your-web3forms-access-key-here
```

This variable is **required** for the contact form to work. Without it, form submissions will fail and visitors will be directed to email you directly.

If this is missing or invalid, the LinkedIn link stays disabled until a valid URL is provided.

## Deployment

This portfolio is prepared for deployment on Cloudflare Pages with a standard static site setup.

Recommended settings:

- Build command: npm run build
- Output directory: dist
- Node version: 18 or newer

### Cloudflare Pages environment variables

For the contact form to work in production, add the following variable in your Cloudflare Pages dashboard:

**Settings → Environment variables → Production**

| Variable | Value |
|----------|-------|
| `VITE_WEB3FORMS_ACCESS_KEY` | Your Web3Forms access key (from Web3Forms dashboard) |

Do not commit real keys to the repository. Use `.env.example` as a template for local development.

## How to update portfolio content

Edit [src/data/site.js](src/data/site.js) to change the following:

- personal name and title
- school and email
- GitHub link
- project data
- skills
- academic projects
- timeline milestones
- vision content

## How to replace profile image

Place the new file at [public/images/thomas-profile.jpg](public/images/thomas-profile.jpg) and keep the same filename.

## GitHub workflow

1. Edit the project files.
2. Run the build locally.
3. Commit changes.
4. Push to GitHub.
5. Connect the repository to Cloudflare Pages for automatic deployment.

