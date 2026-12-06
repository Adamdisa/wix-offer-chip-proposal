# Instructions for Claude (or any coding agent)

This repo is a clickable mock of the offer banner under a ChatGPT pane header (shown in a chat widget card and in the side pane, with the header's domain message, black Dashboard button, secondary buttons and "..." menu). The UX team iterates on the look and the words here. It is plain HTML, CSS and JavaScript: no build step, no install.

## See what it looks like
- Live preview: https://adamdisa.github.io/wix-offer-chip-proposal/ (open it in a browser tool and take a screenshot; page text alone does not show the look).
- Locally: open `index.html`, or run `python3 -m http.server 8000` in this folder and open http://localhost:8000.
- Use the switches at the top: Harmony or Studio language, and Free domain only, Seasonal sale or Personal sale. Click the offer text to open the popover. The narrow-pane strip is under the screenshot.

## Where to change things
- Words (banner text, button, popover title, bullets, terms, timer start): `copy.js`. Its header comment explains each field.
- Look (colours, sizes, header, banner, menu, popover, chat widget): `chip.css`. Sizes scale with `--u`; the responsive collapse uses container queries at the end of the file.
- Behaviour (timer, popover, "..." menu, switches): `chip.js`. `states.html` shows every state; update it when you add one.
- Keep the six versions in sync: when a rule changes in one, check the other five.

## Check your work
1. Open the page, click through all six combinations, and open the popover in each. No console errors.
2. Check the banner text still fits on one line next to its button on the compact 424 px pane, and open `states.html` to see all states.
3. Take a screenshot of what you changed and show it.

## Rules
- Do not hard-code "50%". The percentage varies by offer.
- Free domain only has no timer on purpose: there is no deadline.
- Dashboard stays visible and black: do not hide it behind hover (no hover on touch). The "..." button and the exposed icon buttons sit on the left of Dashboard, which is always the rightmost button. Refresh and Open in new tab are exposed when the pane is 720 px or wider and collapse into the "..." menu below that; they are not always collapsed.
- Keep the terms line with every offer; the free domain needs a yearly or multi-year plan.
- `site.jpg` is the site preview inside the chat widget. `context.jpg` is a screenshot with the pane header and banner drawn over it, at x 641, y 201 on a 2000 px stage. If you replace the image, keep its size or move `#pane-w` in `chip.css`.
- Do not claim an offer is live or eligible for any site type: the README lists what is not verified.

## Publish a change
After you edit `chip.css`, `chip.js` or `copy.js`, bump the `?v=` number on their links in `index.html` and `states.html`: GitHub Pages caches files for 10 minutes and a stale file next to a new one breaks the page.
Push to `main`. GitHub Pages redeploys the preview in about a minute. On a fork, turn on Pages for the `main` branch to get your own preview link.
