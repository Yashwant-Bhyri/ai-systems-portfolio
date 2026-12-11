# Redesign brief — same portfolio, properly branched (2026-12-12)

Branch `redesign/lean-portfolio`.

## Direction (user's words, distilled)

The visuals, the hero and the motion are right. The problem is that the home page shows everything
at once: every project's architecture, results page, microscope and research ran on one scroll.
Keep the portfolio alive; encapsulate it. The front page shows what a first-time visitor needs;
each project's depth lives behind its own door. A first attempt that replaced the site with a flat,
static page was rejected: richness is not the thing to remove.

## Home page (`/`)

Hero (unchanged) → What I'm built for (rebuilt) → Project index → four architecture chapters
(post-training, inference, medical AI, interview AI) → research → contact.

- Each chapter keeps its live architecture film; its handoff button opens the project's own page.
- Results pages (`*-second`), microscopes and laboratories are no longer on the home page.
- The hero's last statement now names the current Wondershare Filmora internship.
- Contact carries a QR code (GitHub Pages URL, which loads in mainland China) for booth visitors.

## Project pages

- `/post-training`, `/inference`: architecture → results page → laboratory → microscope.
- `/antigravity`, `/mindscape`: architecture → microscope (previously only on the home page).
- `/tour` removed: the home page is the tour, just branched.

## What I'm built for

Three roles as a lens. Pick one (nothing rotates by itself); it wires to each requirement a job
description would list, and each requirement shows the work that answers it with typed evidence:
Shipped · Internship · Research · R&D prototype · Simulated study. Evidence links to its chapter
(or the résumé for the internship). Replaces the self-scored 1–3 "draw" weights.

## Memory and rendering

Every page section is observed; sections away from the screen get `data-offscreen="true"`, which
pauses all their CSS animation, and `content-visibility: auto` stops the browser from painting them.

Measured at 1440×900, mid-page: infinite animations running 186 → 48, DOM ~4,900 → ~3,200,
JS heap 11.9 → 7.1 MB.
