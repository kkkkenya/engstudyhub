# engstudyhub
engineeringhub.site, the Engineering Study Hub website. Static: Vercel publishes public/redesign/ as it is (vercel.json), no build step.
Plan and status: C:\Users\grego\Downloads\discord-sync-bot\fixplan.md (local only), Track S. Read §0–6 and the phase you're doing.

## What's served
- public/redesign/index.html: the home page (hash pages for projects, membership, starter kit; CSS and JS in /assets/)
- public/redesign/units/: 114 unit pages + index; sitemap.xml; google*.html (Search Console, keep)
- public/redesign/images/: photos. Pages use the <name>-480/960/1440.webp versions with srcset

## Commands
- Look at it: any static file server on public/redesign
- Images: cd tools && npm install && npm run images (after adding a photo; sharp, dev only)

## Rules
- Work on main; commit and push (Vercel deploys main). Tag before risky changes.
- The design (live since 2026-12-24): green, Manrope in fixed weights (400, 600, 800; variable files rendered thin in WebKit), no italics, little motion. The plans on the Southern Cross and the 3D Starter Kit are the only big moments. Text must stay readable on phones, and both light and dark have to work.
- index.html, units/index.html and crux/index.html are built. Edit design/new/, then: `cd design/new && sh _b.sh`, then `python design/new/ship.py` (bump V in it when CSS or JS changes). Don't edit the built files by hand: the next build overwrites them.
- Before pushing: `python design/serve.py live` (port 4191, only what ships) and `python design/new/check-live.py webkit|chromium phone|laptop`. check.py (readability) and check3.py (Membership, Starter Kit) take SITE=http://127.0.0.1:4191.
- Class names are shared across the site's bundled CSS, so scope new rules to their section: a bare `.stage` rule for the Starter Kit once hid the plans on the home page.
- /crux/ (owner's call, 2026-12-12) uses GSAP 3.13 + ScrollTrigger from cdnjs and Lenis (vendored in crux/vendor/),
  and honours prefers-reduced-motion. Keep its head tags, How to pay steps,
  download card (the data-crux fields), setup steps, footer and the ESO sky photo credit (CC BY 4.0 requires it).
  Earlier versions are tagged crux-page-before-redesign and site-before-green.
- Copy (fixplan Appendix E): plain and short, labels not slogans, no hype words, no unverifiable numbers.
  Run python ~/.claude/skills/slopmonster/tools/deslop.py <file> on changed copy.
- Images: WebP with width/height and srcset; hero fetchpriority="high", others loading="lazy".
- Cached files: /images/* is cached for a week. When a CSS/JS file moves to /assets/, version its name (site.v2.css)
  and bump the version on every change.
- Always link https://www.engineeringhub.site (the apex redirect costs ~1.6 s on mobile).
- Never commit .env*. No keys in browser code: the old React app shipped a RapidAPI key.
