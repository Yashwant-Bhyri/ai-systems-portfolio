# Redesign brief — calm surface, depth on demand (2026-12-12)

Branch `redesign/lean-portfolio`. Written after walking every live section, the build ledger,
PRODUCT.md and the résumé PDF. The content stays; its presentation is re-layered.

## What was wrong (measured on the old home page, 1440×900)

- 186 infinite animations running at once, 172 filtered elements, 8 backdrop blurs, ~4,900 DOM
  nodes, mandatory scroll-snap, 1.08 MB of JS and ~470 KB of CSS on the first page. RAM went to
  GPU compositing layers, not the JS heap.
- The hero is empty for ~20 s while statements type and backspace; scrolling back to the top
  restarts it. A recruiter at a table cannot learn who this is in five seconds.
- Everything self-advances (roles every 9.6 s, chapters every 3.6 s, research spotlight, ticker)
  and the page scrolls itself. Every label, chip, hashtag and maturity tag has the same weight.
- The résumé's strongest line — current AI Agent Development intern at Wondershare Filmora — is
  not on the site at all. HR cross-checks site against résumé.
- "Where I fit" scores the person against himself (draw weights 1–3). It never answers the
  recruiter's actual question: *does this person meet what my job description asks for?*
- vercel.app does not load from mainland China; GitHub Pages does. The fair QR must point there.

## Audiences and what each must get

| Reader | Time | Must leave knowing |
|---|---|---|
| HR / non-technical | 5–60 s | Who, which role, why credible (school, companies, real users), how to reach him |
| Technical interviewer | 2–5 min | What he built, how it works, which numbers are real vs. simulated |
| Explorer | as long as they like | The original films and laboratories, untouched |

## Layers

- **L0 — first screen.** Name, the role he wants, one sentence, credentials, companies, three CTAs.
  The stack graphic shows "end to end" as a picture rather than a claim.
- **L1 — scannable page.** Four case studies (plain-English what / what I did / outcome),
  experience timeline aligned to the résumé, role-fit, contact. Readable without clicking.
- **L2 — open in place.** Each case study has "How it works" (the existing 8–9 stage content as a
  stepper) and "What it achieved" (the existing conclusion/proof data). Nothing opens by itself.
- **L3 — deep dives.** `/post-training`, `/inference` (existing labs), `/interview-ai`,
  `/medical-ai` (existing chapters, now on their own pages), `/tour` (the original cinematic home).

## Narrative

"I build AI systems end to end" — the product people use (agents), the checks that keep it honest
(evaluation), the model underneath (post-training) and the machines that serve it (inference).
One stack diagram carries this in the hero and returns in "Where I fit": each role is a slice
of the same stack, and every claim links to a case study.

Order: Hero → Work (Interview AI, Post-training, Inference, Medical AI) → Experience → Where I fit
→ Contact. Interview AI leads because it has real users (250+ completed interviews).

## Honesty rules

- Post-training and inference figures come from a 96-task / 96-request simulated study. Every such
  number carries a "Simulated study" tag. Real numbers (250+, ~900 ms, 95%+, <10 ms, 31%, ~40%)
  carry none.
- Evidence in "Where I fit" is typed: Shipped · Internship · Research · Simulated study.

## Motion system

- Nothing moves on its own except one 2-second signal pass down the hero stack on load.
- Flow diagrams animate only while hovered/focused or while their explorer is open.
- Step changes cross-fade in 160 ms. Sections fade up once, 12 px, on first view.
- No scroll-snap, no auto-scroll, no typing effects, no backdrop blur, no infinite animation
  offscreen. `prefers-reduced-motion` removes all of it.

## Performance budget

Home page: ≤ 120 KB JS gzip-equivalent of app code, one small CSS file, no WebGL, no web fonts
(system stack incl. PingFang SC), < 2,500 DOM nodes, 0 backdrop-filter. Old global CSS
(globals.css + portfolio-v2.css, ~380 KB) loads only on the deep-dive routes.

## Bilingual

EN/中文 rendered server-side as paired spans and switched by `html[lang]` — instant, no text
rewriting observer. Same `portfolio-lang` storage key as the deep dives, so the choice carries.
