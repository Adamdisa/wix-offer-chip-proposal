# Offer banner proposal

A clickable mock of the offer banner under the header of a ChatGPT side pane, shown right after a Wix site is created. Built so the UX team can iterate on the UI and the words. It follows the final design: a full-width periwinkle banner under the header, with the domain message kept in the header.

**Preview:** https://adamdisa.github.io/wix-offer-chip-proposal/ (states side by side: https://adamdisa.github.io/wix-offer-chip-proposal/states.html)

## What it shows
- **Header:** site name, domain with a swap icon ("Suggest another name" tooltip on hover), "is available!", a "Connect domain" link, a Dashboard button and a "..." menu.
- **Banner:** the offer text, a running timer, a button, a close button, a 1 px border.
- **Compact pane (424 px):** name hidden, domain and "Connect domain" on the left, "..." then Dashboard on the right, banner button reads "Upgrade".
- **Six versions:** Harmony or Studio wording, each for a free-domain-only offer, a seasonal sale or a personal sale. Switch them at the top.

| | Banner text | Button | Timer |
|---|---|---|---|
| Harmony, free domain only | Get a free custom domain for 1 year and accept payments when you upgrade | Upgrade Now | none |
| Harmony, seasonal | 50% OFF Premium plan + free domain | Upgrade Now | counts to the sale end date (2d 04:10:27, then hh:mm:ss in the last day) |
| Harmony, personal | Welcome gift: 50% OFF Premium plan + free domain | Upgrade Now | 24 hours |
| Studio, free domain only | Get a free custom domain for 1 year and accept payments on a Studio plan | Upgrade Now | none |
| Studio, seasonal | 50% OFF Studio plan + free domain | Upgrade Now | as Harmony |
| Studio, personal | Welcome gift: 50% OFF Studio plan + free domain | Upgrade Now | 24 hours |

Clicking the offer text opens the terms popover. The close button removes the banner and leaves the header.

## Header changes in this version
Review feedback was: collapse the buttons next to Dashboard, drop the Dashboard icon, add a border to the box.
- Refresh and Open in new tab moved into a "..." menu (the compact pane already works this way). The menu opens on click and on keyboard, Esc closes it and returns focus to the "..." button.
- Dashboard is a plain text button with no icon.
- The banner has a 1 px navy border (45% opacity, clearly visible on the gradient). "The box" was read as the banner.
- Dashboard is **not** hidden behind hover: hover does not exist on touch and is easy to miss, and Dashboard is the main way back to the site.

## Run it locally
Open `index.html`. No install and no server (fonts load from Google Fonts when online).

## Files
| File | What to change |
|---|---|
| `copy.js` | **All the copy**: banner text, buttons, popover title and bullets, terms, timer start. The header comment explains each field. |
| `chip.css` | Look. Sizes scale with `--u` (1.19 on the large pane, 1 on the compact pane). Banner `.bnr`, header `.hdr`, menu `.menu`, popover `.pop`. Colours: gradient `#e5def8` to `#a9baff`, navy `#101585`, link `#282d94` (hover `#6469c9`), button gradient white to `#ceff7e`. |
| `chip.js` | Rendering, timer, popover, menu, switches. |
| `index.html` | The interactive page. |
| `states.html` | Every state laid out for review (also used for the Figma capture). |
| `context.jpg` | A ChatGPT screenshot behind the banner (browser bar covered). The pane header is drawn over it at x 641, y 201 on a 2000 px stage. |

## Measured
Large pane (1,342 px wide): banner 52 px high, header 61 px. Compact pane (424 px): the Harmony seasonal text fits on one line next to the button; the longer free-domain texts wrap to two lines.

## Open questions
1. Personal offer length: 24 hours is used here; confirm the real number.
2. Whether sites created in ChatGPT or Claude qualify for the free domain and for the Studio sale.
3. The timer's end time must come from the real offer. If it restarts on reload, it is false urgency.
4. What the button opens (assumed: plan picker with the offer applied).
5. Domain in the header: the chat card offers three domains and the header names the first. Should it follow the user's pick?
6. The percentage varies by offer; do not hard-code 50%.
7. "Upgrade Now" is used for every version, as in the design. An earlier review preferred "Get 50% OFF" for Harmony sales.

## Accessibility notes
Targets are 26 px or more (banner buttons) and 32 px (menu button). Keyboard order: domain controls, Dashboard, menu, offer text, banner button, close; Enter opens the popover and menu, Esc closes them and returns focus. The offer button's spoken name includes the time left, so it must update as the timer runs. The tooltip shows on hover and keyboard focus. The "..." menu items are reached with Tab; arrow-key navigation inside the menu is not built. No screen reader test was done.

## Working with Claude
Clone the repo, open it in Claude Code and say: "Open the preview in a browser, show me how it looks, then help me change <what you want>." `AGENTS.md` tells it where things are and how to check its work.
