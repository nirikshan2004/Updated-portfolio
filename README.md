# Nirikshan Shesam — Portfolio

Personal portfolio site built with React 19, TypeScript, Vite, and Tailwind CSS v4.
Animations are handled with Framer Motion and icons with lucide-react.

**Live:** https://nirikshan-portfolio.vercel.app/

## Tech stack

- **Framework:** React 19 + TypeScript
- **Build:** Vite 8
- **Styling:** Tailwind CSS v4 + custom CSS (`src/index.css`)
- **Animation:** Framer Motion
- **Icons:** lucide-react
- **Lint:** oxlint

## Getting started

```bash
npm install     # install dependencies
npm run dev     # start the dev server (Vite)
npm run build   # type-check + production build
npm run preview # preview the production build
npm run lint    # run oxlint
```

## Project structure

```
src/
  components/   UI sections (Hero, About, Experience, Projects, Skills, Contact, Navbar, …)
  data/         Site content: personal info, projects, skills, experience
  assets/       Images
  index.css     Global styles + design tokens
  App.tsx       Section composition
public/         Static files (favicon, icons, resume PDF)
```

To update content (projects, skills, experience, contact details), edit `src/data/index.ts`.
