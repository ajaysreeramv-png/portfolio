# Ajay Sreeram V. — Personal Developer Portfolio

A dark, high-contrast personal developer portfolio built with **React**, **TypeScript**, **Vite**, **Tailwind CSS**, **Framer Motion**, and **GSAP**.

## Quick Start

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```

## Editing Your Information

All personal information, social links, email, education, achievements, experience, skills, and project slots are centralized in three files:

- `src/data/profile.ts` — Name, headline, bio, email, social URLs, education timeline, achievements, and experience.
  - Note: `achievements` and `experience` start empty so no unverified details are shown. Add entries to either array and both the section and navbar link will appear automatically.
- `src/data/skills.ts` — Categorized technical skills verified from original public GitHub repositories.
- `src/data/projects.ts` — Exactly four project slots showcasing original non-fork repositories (`ResumeIQ`, `RouteMind`, `ScaleIn Growth`, and `NeoBank`).
- `src/assets/images/ajay-profile.jpg` — Your hero and about photograph.

## Structure

```
src/
  assets/images/     # Profile photograph
  components/        # Modular UI & animation components
  data/              # Centralized configuration & content
  styles/            # Global styles, Tailwind layers, motion utilities
```

## Contact Form

The contact form performs client-side validation and opens Gmail compose with the visitor's name, email, subject, and message prefilled (`ajaysreeramv@gmail.com`). No fake backend is used.
