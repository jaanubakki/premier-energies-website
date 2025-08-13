# Premier Energies Website

Cinematic, storytelling website for Premier Energies, built with Next.js, TypeScript, TailwindCSS, and Framer Motion.

## Local Development
1. Install dependencies: `npm install`
2. Run dev server: `npm run dev`
3. Open http://localhost:3000

## Build & Deploy
- Build: `npm run build`
- Start: `npm run start`
- Deploy to Vercel: Push to GitHub and connect repo to Vercel. Use provided vercel.json if needed.

## Accessibility & Reduced Motion
- Animations respect `prefers-reduced-motion` (fades instead of complex motion).
- Semantic HTML, ARIA labels on interactives.
- Keyboard navigable (focus states on links/buttons).

## Notes
- Replace placeholder media in /public/images.
- For production, add real form submission (e.g., via API).
- Custom cursor disabled on touch devices.
- Lightbox is code-split; import dynamically where used (e.g., for galleries).