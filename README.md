# Swarna Pavan — AI/ML Engineer Portfolio

Personal portfolio website for **Swarna Pavan** (`AI/ML Engineer | Generative AI | Agentic AI`), built with React, TypeScript, Vite, Tailwind CSS, Framer Motion, and Lucide Icons.

## Tech Stack

- **Framework:** React 18 + TypeScript + Vite
- **Styling:** Tailwind CSS (dark-first obsidian/navy theme with glassmorphism and neural grid styling)
- **Icons & Motion:** `lucide-react` + `framer-motion`
- **Deployment Target:** GitHub Pages (`base: './'` in `vite.config.ts` + `.github/workflows/deploy.yml`)

## Resume PDF Integration

Your resume PDF is stored at `public/Swarna_Pavan_AI_ML_Engineer_Resume.pdf` and is served directly by Vite (`./Swarna_Pavan_AI_ML_Engineer_Resume.pdf`) for one-click download from both the Hero and Resume sections.

## Local Setup & Running

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Type-check and create production build
npm run build

# Preview production build locally
npm run preview
```

## Deploying to GitHub Pages (Recommended: GitHub Actions)

This repository includes a pre-configured GitHub Actions workflow at `.github/workflows/deploy.yml` and uses `base: './'` in `vite.config.ts`, so it works for both `https://<username>.github.io/` and `https://<username>.github.io/<repo-name>/`.

1. Create a GitHub repository (e.g., `portfolio` or `Swaranapavan2003.github.io`) and push this project to the `main` branch:
   ```bash
   git init
   git add .
   git commit -m "Initial portfolio build"
   git branch -M main
   git remote add origin https://github.com/Swaranapavan2003/<your-repo-name>.git
   git push -u origin main
   ```
2. On GitHub, open **Settings → Pages**.
3. Under **Build and deployment → Source**, select **GitHub Actions**.
4. Every push to `main` will automatically build (`npm run build`) and deploy `dist/` to GitHub Pages.

## Alternative Free Deployment (Vercel / Netlify)

- **Vercel:** Import the GitHub repo, Framework Preset `Vite`, Build Command `npm run build`, Output Directory `dist`.
- **Netlify:** Connect the GitHub repo, Build Command `npm run build`, Publish Directory `dist`.
