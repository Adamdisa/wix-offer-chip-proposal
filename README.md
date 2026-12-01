# Offer chip proposal

A clickable mock of one chip in the header of a ChatGPT side pane, shown right after a Wix site is created. The chip joins the domain message ("flourandfold.us is available!") with a plan offer. Built so the UX team can iterate on the UI and the words.

**Preview:** https://adamdisa.github.io/wix-offer-chip-proposal/

## Working with Claude
Clone the repo, open it in Claude Code and say: "Open the preview in a browser, show me how it looks, then help me change <what you want>." `AGENTS.md` tells it where things are and how to check its work. To see the finished look first, give it the preview link above and ask for a screenshot. Pushing to `main` updates the preview; on a fork, turn on GitHub Pages for `main`.

## Six versions
Switch language and offer type at the top of the page.

| | Wide chip | Button | Timer |
|---|---|---|---|
| Harmony, free domain only | Free domain with a Premium plan | Upgrade | none |
| Harmony, seasonal | 50% OFF + free domain | Get 50% OFF | counts to the sale end date (2d 04:12:40, then hh:mm:ss in the last day) |
| Harmony, personal | Welcome gift: 50% OFF + free domain | Get 50% OFF | 24 hours |
| Studio, free domain only | Free custom domain for 1 year | Upgrade Now | none |
| Studio, seasonal | 50% off + free domain | Get 50% Off | as Harmony |
| Studio, personal | Welcome gift: 50% off + free domain | Get 50% Off | 24 hours |

Narrow pane: the chip drops "is available!" and the timer (the popover keeps the timer) and shortens its text. Clicking the offer text opens the terms popover. × removes the offer half and leaves the domain pill. Reset restarts the timer.

## Run it locally
Open `index.html`. No install and no server.

## Files
| File | What to change |
|---|---|
| `copy.js` | **All the copy**: chip text, narrow text, button, popover title and bullets, terms, timer start. The header comment explains each field. |
| `chip.css` | Look: Studio chip `.offerchip .oc-offer` (purple `#3b1d8f`), Harmony chip `.offerchip.harmony .oc-offer` (navy `#101585`), domain half `.oc-avail`, popover `.oc-pop`. |
| `chip.js` | Rendering, timer, popover, switches. |
| `index.html` | The page. |
| `context.jpg` | A ChatGPT screenshot behind the chip (browser bar covered). The chip is drawn over the pane header at about x 1265, y 226 on a 2000 px stage. |

## Measured
In a 1,343 px pane the wide chip is 711 to 860 px, with at least about 55 px free on each side. In a 760 px pane the narrow chip is 440 to 570 px, with 31 to 95 px free before the Dashboard button; Harmony seasonal narrow is the tightest (31 px). No breakpoint between wide and narrow is defined yet. By calculation the wide chip collides with the header below about 1,100 px (not tested).

## Open questions
1. Personal offer length: 24 hours is used here; confirm the real number.
2. Whether sites created in ChatGPT or Claude qualify for the free domain and for the Studio sale.
3. The timer's end time must come from the real offer. If it restarts on reload, it is false urgency.
4. What the button opens (assumed: plan picker with the offer applied).
5. The chip names one domain while the chat card offers three. Should the chip follow the user's pick?
6. Colour: Harmony navy and Studio purple here; confirm the premium action colour with design.
7. The percentage varies by offer; do not hard-code 50%.

## Accessibility notes
Targets are 36, 32 and 28 px (offer text, button, close). Contrast passes (white on purple 11.9:1). Keyboard order: offer text, button, close; Enter opens the terms and Esc closes them. In this mock Esc drops focus to the page because it re-renders; a real build should keep focus on the trigger. The popover is marked `role="dialog"` but focus is not moved into it; a plain disclosure region is better. The offer button's spoken name includes the time left, so it must update as the timer runs. No screen reader test was done.
