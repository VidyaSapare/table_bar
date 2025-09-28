# Axiom Trade — Token Trading Table (Updated Scaffold)

This updated scaffold adds popovers, tooltips, improved modal accessibility, responsive behavior, and a richer README with deploy & demo instructions.

## What I updated
- Tooltip and Popover components (`src/components/Tooltip.tsx`, `src/components/Popover.tsx`)
- Improved accessible Modal (ESC to close, focus on open)
- TokenRow now uses Tooltip + Popover
- Table wrapped for horizontal scrolling on small screens, and mobile tweaks for 320px
- README extended with deployment & demo guidance

## Run locally
```bash
npm install
npm run dev
# Open http://localhost:3000
```

## Create a clean git history (suggested)
If you want a clean commit history for evaluation, you can:
```bash
git init
git add .
git commit -m "chore: scaffold project for token-table assignment"
git checkout -b feature/token-table
# make focused commits as you implement features:
git add .
git commit -m "feat: add tooltip and popover components"
git commit -m "feat: add mock websocket and token table"
# push to GitHub and connect to Vercel
```

## Deploy to Vercel
1. Create a GitHub repo and push this project.
2. On Vercel, import the GitHub repository. Vercel will detect Next.js automatically.
3. Set build command `npm run build` and output directory left blank (Next.js).
4. For environment variables, none are required for the scaffold.

## Demo video script (1 min)
- 0:00–0:10: Show the landing page and describe the task (pixel-perfect token discovery table).
- 0:11–0:30: Click through sorting and category chips, show tooltip on 'Details' and popover on 'More'.
- 0:31–0:45: Show live price updates (mock) and the flash color transitions.
- 0:46–1:00: Open modal, close it; mention remaining work (Radix UI, pixel-perfection, Vercel deploy).

## Next improvements I can make (pick one)
1. Replace lightweight tooltip/popover with Radix UI + shadcn/ui components and full accessibility testing.
2. Implement visual regression tests (per-pixel diff) and a CI job.
3. Generate a git bundle / simulated commit history for direct push to GitHub.
4. Prepare a Vercel deployment YAML and auto-deploy steps.
5. Produce the 1–2 minute screencast for you (I can create a script and record if you provide permission).

Tell me which of the numbered next improvements you'd like me to implement now; I'll update the project immediately.


## Radix UI / shadcn-style components (Tooltip, Popover, Dialog)

I replaced the lightweight tooltip/popover/modal with Radix UI primitives for robust accessibility.  
Please install the new dependencies:

```bash
npm install @radix-ui/react-tooltip @radix-ui/react-popover @radix-ui/react-dialog
```

## Accessibility testing

A simple axe-core + puppeteer script has been added at `tools/a11y-check.js`.  
Run your dev server, then:

```bash
npm run accessibility:check
```

This will scan `http://localhost:3000` by default; set `A11Y_URL` to change the target.

### Notes on testing
- The script uses axe-core to report accessibility violations found on the live page.
- For integration into CI, run the dev server in the background (or use `next build && next start`) and then run the script.
- For manual checks, combine with Lighthouse and keyboard-only navigation testing.



## shadcn/ui setup

This project is prepared for **shadcn/ui** components.  
Run these commands after installing dependencies:

```bash
npx shadcn-ui@latest init
npx shadcn-ui@latest add button card table dialog tooltip popover
```

After running the above, the imports like `@/components/ui/button` or `@/components/ui/card` will resolve correctly.

### Notes
- The scaffold references `Card`, `Table`, `Dialog`, `Tooltip`, and `Popover` from shadcn/ui.
- By default, these components live in `src/components/ui/` after you run the CLI. 
- You can customize their theme, radius, colors, etc. using Tailwind config and shadcn's theming system.
