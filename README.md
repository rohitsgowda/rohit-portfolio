# Rohit S Gowda — Developer Portfolio

A modern, production-ready developer portfolio built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS**, **Motion**, and **Lucide React**.

## Features

- **Dark Obsidian & Glassmorphic Design**: Translucent glass surfaces, subtle animated grid & radial glows, and smooth scroll choreography.
- **Centralized Data Layer**: Edit all personal info, skills, projects, experience, education, certifications, milestones, and contact channels in [`src/data/portfolio.ts`](src/data/portfolio.ts).
- **Featured Project Showcase (CODEZILLA)**: Highlights the Smart India Hackathon AI-based cyber threat detection team project, unified IP traffic architecture visual, and backend & streaming responsibilities (API design, model inference integration, and alert generation).
- **Interactive Filtering & Modals**: Category filters for skills, projects, and certifications, plus an accessible certificate preview lightbox modal and quick LinkedIn intro note composer.
- **Asset-Ready Slots**: Automatically displays your portrait photograph, downloadable résumé PDF, and certificate previews as soon as their files and paths are supplied in `src/data/portfolio.ts`.

## Local Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Verification Scripts

```bash
npm run typecheck
npm run lint
npm run build
npm run start
```

## Supplying Personal Assets

All optional assets live under `public/` and are wired in [`src/data/portfolio.ts`](src/data/portfolio.ts):

1. **Profile Photograph**: Place your photo at `public/images/profile.jpg` and set `hero.photoSrc: "/images/profile.jpg"`.
2. **Résumé PDF**: Place your résumé at `public/resume/rohit-s-gowda-resume.pdf` and set `hero.resumeUrl: "/resume/rohit-s-gowda-resume.pdf"`.
3. **Certificate Previews**: Place images in `public/certificates/` and set `previewImage` (and optional `credentialUrl`) on each item in `certifications.items`.
4. **Email / Personal GitHub / Internships**: Populate `contact.email`, `contact.githubUrl`, and `experience.items` when ready.

## Deploying to GitHub & Vercel

1. Initialize Git and push to GitHub:
   ```bash
   git init
   git add .
   git commit -m "Build Next.js developer portfolio"
   git branch -M main
   git remote add origin <YOUR_GITHUB_REPO_URL>
   git push -u origin main
   ```
2. Import the repository in [Vercel](https://vercel.com/new). Vercel automatically detects Next.js and uses [`vercel.json`](vercel.json) (`npm run build`).
