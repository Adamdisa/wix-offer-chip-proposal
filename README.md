# Offer banner proposal

A clickable mock of the offer banner under the header of a ChatGPT side pane, shown right after a Wix site is created. Built so the UX team can iterate on the UI and the words. It follows the final design: a full-width periwinkle banner under the header, with the domain message kept in the header.

**Preview:** https://adamdisa.github.io/wix-offer-chip-proposal/ (states side by side: https://adamdisa.github.io/wix-offer-chip-proposal/states.html)

## What it shows
- **Two places:** inside a chat as a widget card (the default view) and in the ChatGPT side pane. Switch at the top.
- **Header:** site name, domain with a swap icon ("Suggest another name" tooltip on hover), "is available!", a "Connect domain" link, a black Dashboard button, and the secondary buttons (refresh, open in new tab).
- **Banner:** the offer text, a running timer, a button, a close button.
- **Six versions:** Harmony or Studio wording, each for a free-domain-only offer, a seasonal sale or a personal sale.

| | Banner text | Button | Timer |
|---|---|---|---|
| Harmony, free domain only | Get a free custom domain for 1 year and accept payments when you upgrade | Upgrade Now | none |
| Harmony, seasonal | 50% OFF Premium plan + free domain | Upgrade Now | counts to the sale end date (2d 04:10:27, then hh:mm:ss in the last day) |
| Harmony, personal | Welcome gift: 50% OFF Premium plan + free domain | Upgrade Now | 24 hours |
| Studio, free domain only | Get a free custom domain for 1 year and accept payments on a Studio plan | Upgrade Now | none |
| Studio, seasonal | 50% OFF Studio plan + free domain | Upgrade Now | as Harmony |
| Studio, personal | Welcome gift: 50% OFF Studio plan + free domain | Upgrade Now | 24 hours |

Clicking the offer text opens the terms popover. The close button removes the banner and leaves the header.

## Header buttons
Decisions from design review:
- The secondary buttons and the "..." button sit on the **left** of Dashboard; Dashboard (black) is always the rightmost button.
- The secondary buttons are **not always collapsed**. They collapse for responsiveness only:
  - container 720 px or wider: Refresh preview + Open in new tab + Dashboard, all exposed;
  - 520 to 719 px: the two icon buttons go into the "..." menu (Refresh preview, Open in new tab), still left of Dashboard;
  - below 520 px (compact): the name, swap icon and "is available!" also go, and the banner button reads "Upgrade".
- Dashboard is the black button from the new Harmony theme (`#151414`, 6 px radius, 30 px high). It is never hidden behind hover: there is no hover on touch.
- The "..." menu opens on click or keyboard. Esc, a click outside, picking an item or clicking "..." again closes it. Hover-out does not.

The **Header** switch at the top forces a state for review (Collapsed, Menu open, All buttons); **Header: responsive** is the real behaviour. In chat, the **Widget width** slider shows the collapse happening. `states.html` lays out every state.

## The box
In the chat, the widget card has a 1 px `#dedede` border with a 13 px radius (from the design). The banner itself follows the original design: no extra border.

## Run it locally
Open `index.html`. No install and no server (fonts load from Google Fonts when online).

## Files
| File | What to change |
|---|---|
| `copy.js` | **All the copy**: banner text, buttons, popover title and bullets, terms, timer start. The header comment explains each field. |
| `chip.css` | Look. Sizes scale with `--u` (1.19 on the large pane, 1 on the compact pane). Banner `.bnr`, header `.hdr`, menu `.menu`, popover `.pop`. Colours: gradient `#e5def8` to `#a9baff`, navy `#101585`, link `#282d94` (hover `#6469c9`), button gradient white to `#ceff7e`. |
| `chip.js` | Rendering, timer, popover, menu, switches. |
| `index.html` | The interactive page (chat and side-pane views). |
| `states.html` | Every state laid out for review (also used for the Figma capture). |
| `context.jpg` | A ChatGPT screenshot behind the banner in the side-pane view (browser bar covered). The pane header is drawn over it at x 641, y 201 on a 2000 px stage. |
| `site.jpg` | The site preview shown inside the chat widget. |

## Measured
In the chat widget at 787 px the header fits all three buttons with the name and domain text, no overflow; the banner is 44 px high and the header 38 px. The compact pane (424 px) fits the Harmony seasonal text on one line next to the button; the longer free-domain texts wrap to two lines. The 720 px and 520 px breakpoints are my choice, based on when the header runs out of room; they are not from the design.

## Open questions
1. Personal offer length: 24 hours is used here; confirm the real number.
2. Whether sites created in ChatGPT or Claude qualify for the free domain and for the Studio sale.
3. The timer's end time must come from the real offer. If it restarts on reload, it is false urgency.
4. What the button opens (assumed: plan picker with the offer applied).
5. Domain in the header: the chat card offers three domains and the header names the first. Should it follow the user's pick?
6. The percentage varies by offer; do not hard-code 50%.
7. "Upgrade Now" is used for every version, as in the design. An earlier review preferred "Get 50% OFF" for Harmony sales.
8. The 720 px and 520 px collapse breakpoints (see Header buttons) need design confirmation.
9. The black Dashboard button is used in both views, including the side pane; confirm that is wanted there.

## Accessibility notes
Targets are 26 px or more (banner buttons) and 32 px (menu button). Keyboard order: domain controls, Dashboard, menu, offer text, banner button, close; Enter opens the popover and menu, Esc closes them and returns focus. The offer button's spoken name includes the time left, so it must update as the timer runs. The tooltips (swap icon, refresh, open in new tab, "...") show on hover and keyboard focus. The "..." menu items are reached with Tab; arrow-key navigation inside the menu is not built. No screen reader test was done.

## Working with Claude
Clone the repo, open it in Claude Code and say: "Open the preview in a browser, show me how it looks, then help me change <what you want>." `AGENTS.md` tells it where things are and how to check its work.
