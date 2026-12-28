# Founding Makers page

`https://letskiln.xyz/founding-makers/`, from `src/content/founding-makers.mjs` and `src/styles/founding-makers.css`. Richard asked for it on 28 December 2026: people were answering the launch reel with "How to become a Founding Maker?" and "What are the benefits?", and needed one page that explains the offer and a form to fill in. It is separate from the public Help guide in Studio.

## Tone

Richard sends this link to close friends who make AI characters. On 28 December he asked for it not to read as cheap marketing, and for people to see at once that they can earn on an AI-native creator marketplace. So the opening, the page title and the link preview say what Kiln is and how a creator earns. The Founding Maker terms come after How it works, as plain sentences. No percentages, countdowns or "no fees" in the opening.

## Where each line comes from

| On the page | Source |
| --- | --- |
| The headline, "Earn from your AI characters and looks." | Richard, 28 December 2026. It replaced "Earn from your character and pieces." |
| The invitation heading, "AI creator economy for early adopters.", with the tag "You built it, now earn from it." in bold beneath | Richard, 28 December 2026: Makers have already imagined and created their characters, so the tag starts from there. Earlier the same day the heading was "You built it. Now earn from it.", "Imagine. Create. Earn." and "Create. Imagine. Build. Found it with me." The picture bands still read Create., Build. and Make it with me. |
| The first 25; the whole fee for 3 months; listing is free; discounts, events and private gatherings, for good; "a seat at the table" | Richard's caption for the launch reel, 27 December 2026 |
| Benefits: NVIDIA Inception private networking events; the founder collaborates on code and feature ideas; 24/7 support, on Telegram; parties and dinners in London at the likes of Kensington Roof Gardens and The Mandrake Hotel, where Richard says Kiln is a member of both; no Kiln fee on sold items to begin with, then 80/20; listing in the shop, training characters and listing packs always free for a Founding Maker; Kiln social media assets and accolades, should they want to talk about it | Richard, 28 December 2026, after someone asked what the benefits are. He wrote "a limited time"; the page keeps the 3 months from the reel |
| 80% after that, 20% to Kiln | Richard, 24 December 2026; `kilnCutBps` in kiln-studio |
| "Get paid every time someone uses them in their video." | Richard's line for the Bring a character screen, 28 December 2026 |
| One or two pictures, what is allowed and what is not, "stays yours" | `makerFlowWords.door` in kiln-studio |
| 18 or over | The Kiln Shop seller agreement |
| Selling starts after an onboarding call; the shop and its training are live | Richard, 28 December 2026. Earlier that day production still had `STUDIO_SHOP_CLOSED` set, so check it before a Maker is told to list |
| Payouts to UK bank accounts so far | `market.cashOutCountries` in kiln-studio's `shared/pricing.json`, which is `GB` only |

## Training, licences and fairness

Richard asked on 28 December for more on how training works, written for AI creators and not developers, plus the licence, the benefits, the ethics and how Kiln polices the shop, with links to the Terms of Service and Privacy Policy. His rule: mention Amazon Rekognition, and reveal no other technical detail. The page never names a model, a training provider, a file type, a threshold or a matching method. Keep it that way.

| On the page | Source in kiln-studio |
| --- | --- |
| Your pictures train only your character; not used for Kiln's own AI | `makerFlowWords`; Terms of Service section 3; Privacy Policy |
| About 20 minutes | `oneFlow.trainingMinutes` |
| Personal, inside Kiln only, never a file, 5, 10, 20 or 50 pictures | The generation pack addendum, 22 December |
| Off-limits uses; ending a licence | Licence Terms, sections 3 and 4 |
| Rekognition checks for unsafe content and is not used to recognise people | Privacy Policy; `shop_store/ops/assets` |
| Camera photos turned away; removed pictures can't return; a pause after repeat takedowns; report link | `docs/MARKET.md` |
| Identity check before a first payout | `docs/MARKET.md`, Cash-out |
| Automatic checks miss things; no person sees every character first | Seller agreement, section 5 |

If the public figure check is switched on, change "We don't use it to recognise people" here and in the Privacy Policy first: that check uses Rekognition to look for well-known faces.

The opening is a real pottery kiln at full heat, looking down on a bowl inside it. Richard asked on 28 December for "something kiln" there, after trying Mara and then a cocktail picture. Beside How it works is a mirror ball at XOYO in London, in place of Mara, who is no longer on the page. Both photographs are free under the Unsplash License, which allows commercial use and asks for no credit. They are cropped, with light film grain added.

| Picture | Photographer | Source |
| --- | --- | --- |
| [Kiln, desktop](../static/assets/founding/kiln.webp) and [phone](../static/assets/founding/kiln-phone.webp) | Viviane Okubo | https://unsplash.com/photos/round-gray-steel-container-o1cQD9qbPbk |
| [Mirror ball](../static/assets/founding/disco.webp) | Ramin Talebi | https://unsplash.com/photos/disco-ball-with-red-light-trails-hs4L9RTKq1w |

| [Film camera](../static/assets/founding/camera.webp) | Levi Stute | https://unsplash.com/photos/a-red-light-shines-on-a-camera-in-a-dark-room-TmNiKKhopR0 |
| [Cups on kiln bricks](../static/assets/founding/cups.webp) | Viviane Okubo | https://unsplash.com/photos/assorted-pottery-2ZnkIsutb4g |
| [Embers](../static/assets/founding/embers.webp) | Alican Leblebici | https://unsplash.com/photos/glowing-hot-embers-and-coals-in-a-fire-5w2hjEJ06b0 |

Richard had the Celebrate spread removed on 28 December, picture and heading. Richard's brief for pictures, 28 December: creative art, filmmaking, nightlife, counterculture and fire. For the layout: a brochure that sells an experience, "to create to imagine to build to found with me", not a corporate page. So the page runs as spreads, each opened by a full-width picture and one word, and the rules sit in the same paper style as everything else under "House rules."

The page says Kiln takes created characters only, so don't put a photograph of a real person where it could be taken for one. The [sharing card](../static/images/kiln-share-founding-kiln.png) uses the kiln too, under a new filename to sidestep cached previews.

## Protecting a character, and fan videos

Added on 28 December from Richard's note: protecting character IP and piracy, verified channel collabs, fan videos made with a character pack shared on the Kiln Feed and Kiln's social accounts, and Founding Makers encouraged, never required, to share a fan's video that worked for them.

- Copying, reselling and training another AI are banned by the Licence Terms, section 3. Suspension is section 7 of the Terms of Service.
- "With the fan's OK" is there because section 13 of the Terms of Service says Kiln won't use a person's outputs in marketing without separate permission. Neither the terms nor the licence has that permission yet. Kiln needs it before posting a fan's video on its own accounts.
- Screenshots, added the same day from Richard's second note: the trained version is tied to the licence sold to a fan in packs and the training file can't be exchanged; a screenshot has no training behind it, and training is expensive to run; a stolen character can only go out on an unverified channel. "Only a pack buyer's video can appear on Kiln's accounts or the Maker's" is written as fan videos, because Makers and Kiln post their own videos too. It is a rule about what we share, and nothing in Studio enforces it.
- A verified channel collab is a way of posting, from the Maker's channel and Kiln's together. Nothing in Studio marks a video as verified.

## Packs and pricing

Added on 28 December. Richard asked for the packs and pricing to be loud and clear, and for it to be unmistakable that a used-up pack ends generation with that character.

- The heading is "How you get paid." with "Packs and pricing" small beneath it. Richard asked for that on 28 December.
- Sizes 5, 10, 20, 50 and discounts 0, 5%, 10%, 20%: `generationPacks` in kiln-studio's `shared/pricing.json`.
- Fee from $1 to $500, paid when the pack is bought, 7-day return of an unused pack, the painting charge: the seller agreement and the pack addendum.
- The example uses a $2 fee. A Maker's share is fee x pictures x (1 - discount), then 80% after the first 3 months.
- A generation is one new picture, so the page says pictures, not films.
- Richard also asked to say the limit is "guaranteed, verifiable, and built in at the AI model level". The page does not say that. In kiln-studio the count is kept by the shop's server, and nothing lets a Maker verify it. Add those words only once they are true and can be shown. He then mentioned a public GraphQL API for licences and usage, due within two weeks, and first decided the page should not commit to it. Minutes later he asked for it to go in, in the present tense: the limit is guaranteed and verifiable through a public GraphQL API, which he said would be live within the hour. The page says the API "is opening" and gives no date or address. Change it to say the API is live, with its address, once it is.

## NVIDIA Inception

Added on 28 December at Richard's request. He then asked for it much bigger and next to the headline, as the hook, so it is a white card right above "Earn from your characters." It is the home page's approved badge, words and link. CONTENT-SOURCES.md has its source.

## About Porto Labs and the founder

On 28 December Richard moved both sections up the page, in place of the Imagine picture and heading. They sit after Why bring them here? and before How training works. The LinkedIn link is the one on richardmelkonian.com. His Instagram is @richard_melkonian, which he gave on 28 December. He also asked for icons; the official icon files are still to come.

Added on 28 December at Richard's request. The founding date, the founder and the company type are his words. The mission is the home page's own sentence. The portrait is [his headshot](../static/assets/founding/richard-melkonian.webp), supplied that day, resized and converted to sRGB with no other change. The bio lines come from his own account and are public: Slamdance 2025 and the Grand Jury nomination, his roles at Movement Labs, Parity Technologies, Fuel Labs and Dapper Labs, and CTO of a crypto music start-up. Older notes in CONTENT-SOURCES.md credit a co-founder; this page follows the 28 December instruction.

## The form

On 28 December Richard moved the form up to sit right after Why bring them here?, ahead of About Porto Labs. The rest of the page keeps its order.

It posts to the site's existing Formspree endpoint as `kind: founding-maker`, with the subject "Founding Maker: name (handle)", through `src/lib/enquiry-form.mjs`. It never opts anyone in to marketing. No real application was sent while building it, so delivery to an inbox is unverified.

## Not settled

- The Terms of Service at studio.letskiln.xyz/terms are the 5 December version, which says nothing about training, selling or licences. The 21 December version covers them and is not live.
- The shop agreements in use still give older shares: 70% in the seller agreement and 65% in the pack addendum. The page says 80%. [kiln-studio #1208](https://github.com/porto-labs-xyz/kiln-studio/pull/1208) has 80/20 versions waiting for Richard's approval. The Licence Terms are still marked as a draft for counsel.
- When the 3 months start. The page says "3 months" and nothing more.
- Studio does not apply the offer yet. It takes 20% from everyone, and an ordinary account pays a training fee before it can list (`freeListings.places` is 0), so a Founding Maker would be charged both today.
- Whether NVIDIA Inception lets a member bring guests to its private events, The Telegram contact is never published on the page (Richard, 28 December). It is shared privately with each Founding Maker.
- Change the page when the 25 places are gone, when Kiln Shop opens and when payouts reach more countries.
