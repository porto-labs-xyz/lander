# Founding Makers page

`https://letskiln.xyz/founding-makers/`, from `src/content/founding-makers.mjs` and `src/styles/founding-makers.css`. Richard asked for it on 28 December 2026: people were answering the launch reel with "How to become a Founding Maker?" and "What are the benefits?", and needed one page that explains the offer and a form to fill in. It is separate from the public Help guide in Studio.

## Where each line comes from

| On the page | Source |
| --- | --- |
| The first 25 keep 100% for 3 months, no fees; only ever 25 places; discounts, events and private gatherings, always; "a special seat at the table" | Richard's caption for the launch reel, 27 December 2026 |
| 80% after that, 20% to Kiln | Richard, 24 December 2026; `kilnCutBps` in kiln-studio |
| "Get paid every time someone uses them in their video." | Richard's line for the Bring a character screen, 28 December 2026 |
| One or two pictures, what is allowed and what is not, "stays yours" | `makerFlowWords.door` in kiln-studio |
| 18 or over | The Kiln Shop seller agreement |
| Kiln Shop isn't open yet | The shop is closed in production while it is stocked |
| Payouts to UK bank accounts so far | `market.cashOutCountries` in kiln-studio's `shared/pricing.json`, which is `GB` only |

The pictures are Mara, from Kiln's own @third.floor.left account: [her room](../static/assets/founding/mara-room.webp) and [the lip ring](../static/assets/founding/mara-ring.webp). Richard chose her on 28 December in place of the Courier from the launch reel, who was on the page when it first went live. The [sharing card](../static/images/kiln-share-founding-makers-mara.png) uses the first, under a new filename to sidestep cached previews.

## The form

It posts to the site's existing Formspree endpoint as `kind: founding-maker`, with the subject "Founding Maker: name (handle)", through `src/lib/enquiry-form.mjs`. It never opts anyone in to marketing. No real application was sent while building it, so delivery to an inbox is unverified.

## Not settled

- When the 3 months start. The page says "3 months" and nothing more.
- Studio does not apply the offer yet. It takes 20% from everyone and `freeListings.places` is 0, so a Founding Maker would be charged both today.
- Change the page when the 25 places are gone, when Kiln Shop opens and when payouts reach more countries.
