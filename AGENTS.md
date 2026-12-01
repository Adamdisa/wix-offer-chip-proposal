# Instructions for Claude (or any coding agent)

This repo is a clickable mock of one offer chip in a ChatGPT pane header. The UX team iterates on the look and the words here. It is plain HTML, CSS and JavaScript: no build step, no install.

## See what it looks like
- Live preview: https://adamdisa.github.io/wix-offer-chip-proposal/ (open it in a browser tool and take a screenshot; page text alone does not show the look).
- Locally: open `index.html`, or run `python3 -m http.server 8000` in this folder and open http://localhost:8000.
- Use the switches at the top: Harmony or Studio language, and Free domain only, Seasonal sale or Personal sale. Click the offer text to open the popover. The narrow-pane strip is under the screenshot.

## Where to change things
- Words (chip text, narrow text, button, popover title, bullets, terms, timer start): `copy.js`. Its header comment explains each field.
- Look (colours, sizes, popover, narrow strip): `chip.css`. Studio chip `.offerchip .oc-offer`, Harmony chip `.offerchip.harmony .oc-offer`.
- Behaviour (timer, popover, switches): `chip.js`.
- Keep the six versions in sync: when a rule changes in one, check the other five.

## Check your work
1. Open the page, click through all six combinations, and open the popover in each. No console errors.
2. Check the wide chip still clears the site name on the left and the Dashboard button on the right (README, "Measured"), and the narrow chip fits the 760 px strip.
3. Take a screenshot of what you changed and show it.

## Rules
- Do not hard-code "50%". The percentage varies by offer.
- Free domain only has no timer on purpose: there is no deadline.
- Keep the terms line with every offer; the free domain needs a yearly or multi-year plan.
- `context.jpg` is a screenshot with the chip drawn over the pane header. The chip sits at about x 1265, y 226 on a 2000 px stage. If you replace the image, keep its size or move `#slot` in `chip.css`.
- Do not claim an offer is live or eligible for any site type: the README lists what is not verified.

## Publish a change
Push to `main`. GitHub Pages redeploys the preview in about a minute. On a fork, turn on Pages for the `main` branch to get your own preview link.
