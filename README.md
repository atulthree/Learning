# Java Learning Hub (React)

A ReactJS website for learning Java programming language with:
- Detailed Java tutorial modules (beginner to advanced).
- Multiple explained subtopics in each module.
- Code examples for every subtopic.
- MCQ quiz after each module.
- Java interview Q&A section (Theory, Coding, DSA).

## Prerequisites
- Node.js 18+
- npm 9+

## Run locally (development)
1. Install dependencies:
   ```bash
   npm install
   ```
2. Start development server:
   ```bash
   npm run dev
   ```
3. Open the URL shown in terminal (typically `http://localhost:5173`).

## Local production test
1. Create production build:
   ```bash
   npm run build
   ```
2. Preview production build locally:
   ```bash
   npm run preview
   ```

## Development environment guide
Use this flow while actively building features:
```bash
npm install
npm run dev
```
- Fast refresh is enabled via Vite + React plugin.
- Main editable files are `src/App.jsx` and `src/styles.css`.

## Production deployment guide
1. Build optimized assets:
   ```bash
   npm run build
   ```
2. Deploy generated `dist/` folder to any static host (Nginx, Netlify, Vercel, S3+CloudFront, etc.).
3. Configure server to serve `index.html` for client-side routes (SPA fallback) if routes are added later.

## Scripts
- `npm run dev`: start dev server.
- `npm run build`: create production build in `dist/`.
- `npm run preview`: preview production build locally.
