## Spy-hole logo and Try Kiln, 27 December 2026

Richard asked for letskiln.xyz to use the spy-hole logo, with a more impactful button under it that reads "Try Kiln".

The spy-hole logo is the Inter Tight ExtraBold wordmark below with its outlines unchanged, except that the dot of the i is a round ember dot (`#e2301d`, centre 757.35 185.85, radius 83.25) in place of the cut-out. Richard chose it on 24 December; the masters are in Dropbox at `porto-executive/kiln-design/logo-rm/spy-hole`. [Ink plate](../static/assets/kiln/kiln-logo.svg) and [paper plate](../static/assets/kiln/kiln-logo-light.svg) keep their names and uses. The k favicon has no dot and is unchanged.

The home page keeps its layout. The logo now sits above the button, at the same width, in the hero's right-hand column, or under the paragraph on a phone. The button is larger, in the logo's black with an ember square. A bolder version, with the logo and an ember button filling the centre of the page, was tried first and Richard preferred the existing layout. The dot glows slowly and holds still for anyone who asks for reduced motion. Styles are in `src/styles/home.css`.

"Try Kiln Studio" becomes "Try Kiln" in the home menu and on `/phone/` too. All of them still open studio.letskiln.xyz.

The sharing card keeps its layout and takes the new logo, as [kiln-share-spy-hole.png](../static/images/kiln-share-spy-hole.png), under a new filename to sidestep cached previews.

## Phone backgrounds, 22 December 2026

Richard asked for a page where anyone can download the two Kiln phone backgrounds for fun, with a little promotion and a Kiln Studio button at the bottom. It lives at `/phone/`, from `src/content/phone.mjs`, and borrows the home page's header, menu, footer and contact dialog. Nothing links to it from the home page yet.

The files are [kiln-checkmate-bold.png](../static/assets/phone/kiln-checkmate-bold.png) and [kiln-checkmate.png](../static/assets/phone/kiln-checkmate.png), 1320x2868, copied unchanged from Dropbox at `porto-executive/kiln-design/Phone Fun`. The previews are the full-size files, so press-and-hold on a phone saves the original. The Studio line is shortened from the home page mission.

## Inter Tight logo and headlines, 22 December 2026

Richard asked for the Kiln logo everywhere, here and in Studio, to use the lettering on the cover of the Kiln Shop deck, and for the headline style under it to be used where it is needed.

The logo is now the lowercase word kiln in Inter Tight ExtraBold at -0.045em, where the k's arm and leg join the i's stem. The letters are drawn outlines, cut out of the same solid plate, with even margins on all four sides. [Ink plate](../static/assets/kiln/kiln-logo.svg) and [paper plate](../static/assets/kiln/kiln-logo-light.svg) keep their names and uses. The [SVG favicon](../static/favicon.svg) and its [painted fallback](../static/favicon.png) carry the k from the same face. Studio uses the same outlines.

Headlines take the same face, weight 800 at -0.035em, through `--display` in `panel-tokens.css`: "Independent minds.", "Book a call" and the contact dialog's "Let’s talk.". Running text stays in ABC Monument Grotesk and labels in IBM Plex Mono.

The sharing card is redrawn with both, as [kiln-share-independent-minds-v2.png](../static/images/kiln-share-independent-minds-v2.png). The new filename sidesteps cached previews.

[Inter Tight](https://github.com/rsms/inter-tight) is served from `/assets/fonts/InterTight-ExtraBold.woff2`, the Latin subset packaged by `@fontsource/inter-tight` 5.3.1, under the [SIL Open Font License 1.1](../static/assets/fonts/InterTight-LICENSE.txt). This supersedes the ABC Monument Grotesk wordmark of 14 December below.

## Independent minds becomes the site, 15 December 2026

The "Independent minds." page is now letskiln.xyz itself. The More Moments teaser is retired.

`src/content/about.json` is renamed `src/content/home.json`, its path becomes `/`, its title becomes "Kiln | Independent minds." and its description is the one the teaser used, which describes the company rather than the retired founders and hardware page. `src/pages/index.jsx` renders it through `MonumentPage`, keeping the colour artwork as the sharing image.

`/about/` stays as a redirect to `/` so existing links and anything already indexed keep working: a client-side `navigate` on mount, a `0; url=/` refresh for anyone without JavaScript, and a visible line with a plain link as the fallback. Its canonical and title point at `/`.

The menu loses its KilnOS and about entries, which now both lead to the page they are on, and keeps contact and Studio. `src/styles/teaser.css` is deleted with the teaser markup. `/images/kiln-circle.webp` stays as the sharing image.

The hero sentence reads "We’re building Kiln for creatives who want to shape their tools as carefully as they work.", changed from "studios that want ... as carefully as their work" on 15 December.

The page keeps the `about Kiln` eyebrow exactly as approved in the reference screenshot, even though the page is no longer a sub-page.

The sharing card becomes `kiln-share-independent-minds.png` (since replaced by v2), 1200x630, drawn from the page itself: the wordmark, "Independent" and the outlined "minds.", the sentence ("Kiln for creatives who want to shape their tools as carefully as they work.") and the domain, in Monument Grotesk on white. It replaces the colour artwork on the home page and the Kiln One photograph as the default in `Seo.jsx`.

The artwork was a WebP while `og:image:type` claimed `image/png`. WhatsApp does not render WebP cards, so the link preview fell back to no image. The card is now a real PNG at 32 KB, which satisfies WhatsApp, Slack, iMessage and X alike, and the declared type is finally true. WhatsApp caches previews by URL, so the new filename also sidesteps the stale cache.

## About reduced to one screen, 14 December 2026

Richard asked for the About page to be the hero and nothing else, with a Porto Labs copyright at the foot.

What remains: the header, the mobile menu, the `about Kiln` and `Built by Porto Labs.` line, the "Independent minds." hero with its sentence and the Studio action, and a quiet footer reading "© Porto Labs Ltd, United Kingdom". The page is one screen with no scroll at 1280x800.

Removed from `about.json`: the principles section ("Making is the point." and the three numbered articles), the `<!-- team section -->` placeholder that `MonumentPage` filled from `src/content/co-founders`, the closing Studio section, the full footer with its navigation, and the orphaned register and compare dialogs. The contact dialog stays because the mobile menu still opens it. `src/content/co-founders` is untouched and no longer reaches this page.

The footer gains a `quiet` variant in `monument.css`: paper ground and a hairline rule instead of the ink band, so a single line does not need a dark slab under it. The header logo's `width` and `height` attributes catch up with the 64px CSS width they were already being drawn at.

Richard then asked for `/hardware/`, `/products/one` and `/privacy` to go. Those pages and their content files are deleted, along with the Atelier and Rack redirects to Hardware, the `HardwareRedirect` component and the two unused content components that still pointed at them. The site is now three routes: the homepage teaser, `/about` and `/book/`. Every link on About resolves: `/`, `/about`, `/book/` and Studio.

The teaser footer's privacy link becomes the same copyright line, and the contact form's note drops its privacy link while keeping "Just a reply. No mailing list."

`index.json`, `finish-viewer.mjs` and `one-hardware.mjs` stay: no page uses them, but `hardware-reveal.test.mjs` reads them.

**Open compliance point.** The contact dialog still posts name, email and message to Formspree, and `/book/` still books calls, so the site still collects personal data with no privacy notice anywhere. This needs a decision before release: restore a minimal privacy page, or remove the contact form and booking route too.

## White ground and a single Studio action, 14 December 2026

Richard asked for the site on an Apple white ground, the green band removed, the About logo enlarged to fill the right of the hero, and one button per page: Studio.

The paper token moves from `#f6f6f2` to `#ffffff`, the teaser ground from `#f1f0ec` to `#ffffff`, and the eucalyptus and blush section grounds to the same white. Those two colours stay defined and are still used for small accents; only the section fields changed. Ink sections and footers stay dark. `theme-color` follows the ground.

Each live page now carries one action, a Studio link to `https://studio.letskiln.xyz/`. The header "register interest" button and the mobile dock are gone, and the mobile menu's primary action is Studio. Contact and privacy stay reachable from the footer on every page, and the privacy page keeps its own contact action because that is what the page is for. The register dialog and its Formspree endpoint stay in the markup; nothing triggers the dialog on About, Hardware or One any more.

Copy changed where it promised an inbox and would otherwise sit above a Studio button: the About pilot section ("03 / start in Studio", "Start in Studio.", "Direct the shot. Edit the cut. Shape the music."), the Hardware closing section ("Make it in Studio.") and the One reservation section ("Start. In Studio."). The One hero loses its register button and keeps its price.

The About hero's right half carries the Studio action rather than a mark, bottom aligned with the copy, and the header logo grows to 64px wide (52px on mobile). Studio therefore appears twice on About, in the hero and again in the closing section, both going to the same place.

Atelier, Rack and the old index content were left alone: Atelier and Rack are redirects to Hardware, and `index.json` only feeds a test.

## Kiln bordered wordmark, 14 December 2026

Richard chose the lowercase **kiln** wordmark as the Kiln logo, reversed out of a solid bordered plate, carrying over the treatment the k square had. The word is ABC Monument Grotesk Bold at the tracking the Studio top bar uses, where the k's arm and leg meet the i's stem; all four letters are one outline, so the join never shows a seam. The letters are transparent holes in the plate, so the page shows through them and the word is always the ground it sits on. The plate holds in close to the letters: Richard asked for no border around the edge, so the margin is just enough to keep the word off the cut.

Two painted versions carry it. [Ink plate](../static/assets/kiln/kiln-logo.svg) sits on paper grounds, [paper plate](../static/assets/kiln/kiln-logo-light.svg) on ink grounds. This is the only logo the site uses, in headers, footers and the About seal alike. The k on its own is reserved for the browser tab: the [SVG favicon](../static/favicon.svg) inverts with `prefers-color-scheme` and [favicon.png](../static/favicon.png) is the painted fallback and manifest icon. The earlier knocked-out block and the standalone k asset were removed with this change.

The crucible SVGs stay in the repository as provenance for the 26 November entry below, but no page uses them. Monument Grotesk is a Dinamo typeface; its licence should be confirmed to cover logotype use before print or merchandise. Social cards were not regenerated: the homepage card is the colour artwork and the default card is the hardware photograph, so neither carried the old mark.

## More Moments homepage, 5 December 2026

Richard requested “More Moments” as the homepage headline and Studio as its sole action. The earlier agency teaser copy is preserved below as historical context. The Studio link leads to `https://studio.letskiln.xyz/`.

## Homepage email signup removal, 5 December 2026

Richard requested removal of the homepage email updates or stay-in-touch action. Remove the “Register your interest” button, email fallback and signup dialog. The homepage now offers Studio as its primary button and Book a call as its secondary button. This proposal follows the merged Studio button change.

## Studio homepage button, 5 December 2026

Richard requested a button labelled “Studio” on letskiln.xyz. The homepage action row links directly to `https://studio.letskiln.xyz/`, using the existing responsive button styling and an ordinary anchor that works before JavaScript loads. The hosted Studio README confirms this canonical URL. The destination returned HTTP 200 during implementation. Website release requires the usual production merge and deployment.

## Kiln Studio privacy policy, 4 December 2026

The website privacy page includes the Kiln Studio Privacy Policy below the existing website notice. The in-page link is `/privacy/#kiln-studio-privacy`. The text matches the [published Studio policy](https://kiln-studio-mu.vercel.app/privacy.html), maintained as `privacy.html` in the Kiln Studio repository at revision `d012480`. Update the two copies together when Studio’s data handling changes.

## Agency teaser, 29 November 2026

The Kiln teaser uses “One place to make an ad.” from the founder-supplied pre-seed deck cover. One sentence introduces shot direction, editing and music for creative agencies. Use the original blurred three-colour circle from the Ki0.1 slide on warm paper (#F1F0EC), with ink (#101112), yellow (#FDCD45), ABC Monument Grotesk and IBM Plex Mono. The sharing card uses the deck cover. Richard supplied the positioning “compliant agentic software for global advertising agencies” as a description of what Kiln is building.

## Homepage image delivery, 29 November 2026

Richard requested faster loading of the main image on www.portolabs.xyz. The homepage now uses dedicated 1600 × 1920 and 3200 × 3840 WebP derivatives of the approved deep-charcoal master. They preserve its crop, transparency, casing, dark grille and leather handle. The original full-resolution finish masters remain available to the gallery and magnifier.

The image is eager and high priority, with a `100vw` responsive source list shared by its head preload. This oversamples the settled device to retain close-up detail while bounding initial transfer and decode cost. It replaces the fixed 6400 × 7680 homepage download. Very large displays and the initial 9× material close-up have less fine texture than the original master; the full-resolution gallery remains the detail view.

The headline, navigation and normal document flow remain visible while the image is pending or fails. The scroll close-up activates after a successful image load. Reduced motion retains the static composition.

Reproduce the derivatives with libwebp: `cwebp -q 78 -m 6 -resize WIDTH 0 static/assets/kiln/finishes/charcoal-device-6400.webp -o static/assets/kiln/finishes/charcoal-hero-WIDTH.webp`, for widths 1600 and 3200. These are compression and resize exports, with no newly generated hardware. The homepage image and preload are in `src/content/index.json` and `src/components/Seo.jsx`; load readiness is handled in `src/lib/monument-arrival.mjs`.

Validation: the production Gatsby build and 63 Node tests pass, including pending/failed image fallback and matching responsive preload checks. Local browser checks at 486 × 844 and 1440 × 1000 verified the close-up, skip-to-settled view, responsive source selection and matching preload. Physical iOS/Safari and throttled-network LCP are not measured. Release status is recorded in the PR. File sizes are transfer-payload measurements, not measured end-user load times. This change requires a production merge and release before it affects the public site.

## Keep the work close.

On 26 November 2026, Richard restored “Keep the work close.” and its [original homepage layout](https://github.com/porto-labs-xyz/lander/commit/90b022ed). “Keep the” sits above the outline, “work” sits inside it, and “close.” sits below it on the right. The page title and [sharing card](../static/images/kiln-keep-the-work-close.png) use the restored headline.

## Managed KilnOS cloud software package, 26 November 2026

The pricing sections on the homepage, hardware overview and Kiln One page identify Managed KilnOS as the “Cloud Software Package” and use the founder’s line “Unlimited with Priority Speed”. The proposed price is £99 per creator per month, billed annually, with a ten-creator minimum. Cloud usage is billed separately. [Kiln One pricing](../src/content/one.json)

## Sound. Picture. Power switch.

On 26 November 2026, Richard selected “Sound. Picture. Power switch.” for the Kiln homepage. The three lines sit beside the charcoal Kiln One. The page title and [social card](../static/images/kiln-sound-picture-power-switch.png) use the same wording.

## Kiln crucible logo, 26 November 2026

The founder selected the standalone crucible as the site logo. The two supplied SVGs are copied exactly from `output/kiln-brand/kiln-crucible.svg` and `output/kiln-brand/kiln-crucible-light.svg`, identified in the Porto design notes under “Kiln standalone crucible”. Both use the same floating square in Kiln red `#E42321`. The base is ink `#101112` on light surfaces and paper `#F6F6F2` in the footer. The animated homepage mark retains the original paths and moves only the red square during its spark animation. The favicon uses the ink artwork on paper. The social card replaces the previous lockup in its existing top-left position. [Ink artwork](../static/assets/kiln/kiln-crucible.svg) · [Paper artwork](../static/assets/kiln/kiln-crucible-light.svg) · [Social card](../static/images/kiln-make-it-here-crucible.png)

## Kiln One rear panel and two-GPU interior, 26 November 2026

The homepage and Kiln One page show the same complete interior and rear panels, including captions, connections, specifications and the five rear finishes. On the homepage they follow the finish gallery and hardware overview, before ownership and support. The deep charcoal interior and the rear appear as transparent cutouts at a common display height. [Shared panel copy and specifications](../src/content/one-hardware.mjs)

The outer casing takes the selected finish. The original deep charcoal Kiln One always uses its dark front grille. Use the original front renders for the homepage, product gallery and magnifier. The other four front grilles and all five perforated rear panels stay light grey. [Original charcoal front](../static/assets/kiln/finishes/charcoal-device-6400.webp) The rear caption reads “Kiln Rear as a front panel, for fast switching, aesthetic stays.” [Deep charcoal interior](../static/assets/kiln/one-interior-charcoal-cutout.webp) · [Deep charcoal rear](../static/assets/kiln/finishes/rear-charcoal.webp)

The Kiln One product page opens in deep charcoal. The homepage gallery opens in baby pink and both rear views open in deep charcoal. Selecting a finish in either gallery updates both the front and rear views on that page. The front gallery retains its 4× magnifier. On touchscreens, touching the image shows a 4× preview while the higher-resolution image loads. Drag sideways to explore, or tap to pin the lens and move it in any direction. A vertical swipe on the idle gallery scrolls the page. The 4× button toggles pinned magnification.

Richard requested three rear USB-C ports, multiple Ethernet connector types, a high-capacity power supply and a view of two NVIDIA RTX PRO 6000 Blackwell cards. The product page shows these Kiln One concept renders in two sections before “Choose your capacity.” The first heading, “In The Kiln.”, uses the same section typography as “Kiln Rear.” Port speeds, the 2.2 kW supply and the component layout are design proposals. Electrical integration, thermal performance and fit remain unverified.

Intel documents Thunderbolt 5 over USB-C and 10 GbE over RJ45. The NVIDIA ConnectX-8 C8240 uses two QSFP112 ports, each supporting up to 400 GbE. The supply target follows a commercially available 2.2 kW ATX unit. [Intel Thunderbolt 5 brief](https://www.intel.com/content/dam/www/central-libraries/us/en/documents/2023-09/thunderbolt-5-technology-brief.pdf) · [Intel X710-T2L](https://www.intel.com/content/www/us/en/products/sku/189463/intel-ethernet-network-adapter-x710t2l/specifications.html) · [NVIDIA ConnectX-8 adapter specifications](https://networking-docs.nvidia.com/connectx8hw/) · [Seasonic PRIME PX-2200](https://seasonic.com/atx3-1-prime-px/)

The “Massive Connectivity For Ambitious Studios” caption lists eight HDMI displays via DisplayPort adapters. The two cards shown have four native DisplayPort outputs each. [PNY Blackwell display and adapter guide](https://www.pny.com/file%20library/company/support/additional%20resources/blackwell-workstation-display-resolution-capabilities.pdf)

Below the interior image, the caption opens with “Keep it brief”, followed by “Superfast Generation Speed with Two NVIDIA RTX PRO 6000 Blackwell GPUs. No Wi-Fi involved.” It describes the proposed KilnOS workflow for parallel generation on the local machine. Its speed and offline operation await system testing. Each Workstation Edition card has 96 GB of ECC GDDR7 and a maximum power rating of 600 W. [NVIDIA RTX PRO 6000 Blackwell Workstation Edition](https://www.nvidia.com/en-us/products/workstations/professional-desktop-gpus/rtx-pro-6000/)

## Subtle co-founder names, 26 November 2026

Richard requested a names-only team section. The homepage, Kiln One and About share a visible Team heading, a co-founder label, and the names Richard Melkonian and Richard Osho. The approved NVIDIA Inception badge appears alongside the names with “Proud to be part of NVIDIA Inception.” This supersedes the portrait and biography treatment below.

## Kiln co-founder portraits, 26 November 2026

The homepage and About page share the founder credits approved for the Kiln team deck. Richard Melkonian is co-founder and CEO. Richard Osho, professionally known as Peter Xan, is co-founder and CMO. Each portrait has a one-sentence bio drawn from the founder-approved company bios and existing About copy. Richard’s portrait is a square crop from 01:18.26 of his local Entropy Labs recording, selected for his slight smile. Peter’s portrait comes from `static/images/peter-xan.jpg`. The website serves square WebP copies at 480 and 960 pixels.

## Make it here, 26 November 2026

Richard selected “Make it here” as the Kiln homepage headline. The charcoal Kiln One settles beside the framed word “here”. The homepage title pairs Kiln with the headline, and the search description identifies the workstation and its audience. The 1200 × 630 WhatsApp and social card uses the same headline, the existing ink lockup, ABC Monument Grotesk and the approved charcoal device photograph. The new image has a distinct URL for link previews.

## Kiln One deep charcoal opening, 26 November 2026

The founder selected the first all-dark charcoal render as the opening Kiln One. The front panel and side shell are charcoal, with a brown leather handle. The homepage, hardware catalogue and product page feature this version first. The hardware section has a single heading, “Kiln.” Its finish gallery opens on the complete baby-pink workstation against white. The swatches offer deep charcoal, pebble grey, baby pink, eucalyptus and powder blue. Selecting a finish shows the whole machine. The complete workstation stays in the wide shot while a circular lens follows the mouse. Inside the circle the active finish is shown at 4×, aligned to the material beneath the pointer. Leaving the photograph or pressing Escape dismisses the lens. Touch and keyboard users can toggle the lens with the 4× button, then tap the photograph or use the arrow keys to position it. Page scrolling passes through the gallery without changing the selected finish or its magnification.

The approved charcoal silhouette comes from `kiln-one-deep-charcoal.png` (1448 × 1086, SHA-256 `87e6e488a8c68b27a5e9e207eb8216fd8d8d802158b9850709ebffdeec8af3da`). All five finishes have transparent, full-device 6400 × 7680 masters. Twenty material views supply detail for the controls, leather belt, stippled shoulders, slotted grille, service-panel edges and feet. Nine views follow the charcoal geometry. Eleven follow the pebble-grey geometry shared by the three pastels. The pastel masters preserve their approved casing and button colours.

Richard specified a firm, rubberised charcoal casing like a car dashboard and a soft brown leather carry strap. A single image-generated view supplies the upper surface of the charcoal master. Grazing light catches the raised grain across the moulded shoulder. The handle has a smooth leather face, a gently burnished edge and compression creases where it meets the fasteners. The charcoal gallery and catalogue images use the same full-device master. [Material sources and archive register](https://github.com/porto-labs-xyz/kiln-industrial-design/pull/2)

The masters keep the complete machine within the same 810 × 972 crop starting at (338, 65) in the original 1448 × 1086 composition. The homepage preloads the 6400 × 7680 deep-charcoal master and uses it from the first 9× close-up through the settled view on every screen. The finish gallery selects among 800, 1600, 3200 and 6400 pixel widths for the projected size and display density. Its wide shot and 4× lens show the same finish. The catalogue and product photographs use 960 × 720 and 3840 × 2880 versions with the original white space.

[Deep charcoal](../static/assets/kiln/finishes/charcoal-device-6400.webp) · [Pebble grey](../static/assets/kiln/finishes/pebble-grey-device-6400.webp) · [Baby pink](../static/assets/kiln/finishes/baby-pink-device-6400.webp) · [Eucalyptus](../static/assets/kiln/finishes/eucalyptus-device-6400.webp) · [Powder blue](../static/assets/kiln/finishes/powder-blue-device-6400.webp)

The founder identified the original live “What stays / inside. / You set the boundary.” composition as the reference for headline weight. The poster headlines use ABC Monument Grotesk Bold at 700. Supporting headings use Medium at 500. Labels, controls and technical figures use IBM Plex Mono Regular at 400. The muted palette and official Kiln marks carry through.

## Kiln One panel typography study, 26 November 2026

This alternate lander carries the small lowercase “kiln” and “upgrade” markings on the machine into the website’s controls and labels. ABC Monument Grotesk sets the headings and body copy. The [dark](../static/assets/kiln-lockup-semibold-ink.svg) and [light](../static/assets/kiln-lockup-semibold-paper.svg) Kiln logos match the artwork from the header and footer of the [live site](https://www.portolabs.xyz/). The introduction uses the same lockup as an inline SVG so its spark can animate. IBM Plex Mono sets the small controls and labels, technical metadata and captions. The palette uses warm graphite and muted panels drawn from the lighter finishes. Product names, acronyms and body copy retain their usual capitalisation. See the [palette and type settings](../src/styles/panel-tokens.css).

The study builds on the [four-finish Kiln One lander](https://github.com/porto-labs-xyz/lander/pull/19). The hero leaves clear space around the final word “close.” as the device settles beside the headline. The structural square outlines use a 4 px stroke on larger screens and 3 px at widths up to 760 px. The animated and reduced-motion frames use the same stroke. Specification tables and fine separators retain their lighter rules. The original four finishes carry forward alongside the charcoal edition.

## Original four Kiln One finishes and scroll zoom, 26 November 2026

The founder selected the pebble-grey Kiln One and three colours for the lander: baby pink, eucalyptus and powder blue. Each finish has a matching power button, a right-side access panel and a standard USB-C port with the lowercase label “upgrade” directly above it. Earlier studio renders explored folded steel and a woven grip. The shell has a fine, stone-like grain in lightly stippled matte plastic. The belt-shaped handle is supple, muted brown leather with subtle tonal variation. Its matte surface curves softly between the mounts, with neatly finished edges. These are visual material studies.

Each device appears on white. All four finishes use the same 1448 × 1086 pebble-grey full-device render. The three colour variants match the earlier pink, green and blue finish references, preserving the handle across the set. The larger WebPs are upscaled to 3840 × 2880. The 960 × 720 versions serve smaller views.

The initial four-finish study opened at 9× where the leather handle meets the stippled shoulder of the pebble-grey machine. A separate 1448 × 1086 detail render covers the same region as a crop spanning 40% of the full frame on each axis. As the visitor scrolls, the view pulls back and the detail fades into the full-device render to reveal “Keep the work close.” An outline draws clockwise around “work”, as on the original lander. The original gallery pulled back from a 4× detail to each of the four devices. The later interlude retains “A place for your ideas.” The Kiln One configurations, prices, KilnOS narrative and enquiry destinations carry forward from the existing site. Atelier and Atelier Rack are retired from the active catalogue. Their former product URLs direct visitors to the hardware page.

## NVIDIA Inception membership, 23 November 2026

The founder requested the NVIDIA Inception programme badge in the homepage hero. The homepage hero and Team section say “Proud to be part of NVIDIA Inception.” and links to [NVIDIA Inception](https://www.nvidia.com/en-gb/startups/). The badge at `static/assets/kiln/nvidia-inception.png` is the embedded image from the earlier founder-approved investor cover. The website uses the original colours and proportions.

## Kiln One GPU specification, 21 November 2026

The proposed Kiln One configuration uses the NVIDIA RTX PRO 6000 Blackwell with 96 GB of memory per GPU. The homepage FAQ, Kiln One hardware page and hardware comparisons reflect the founder’s correction. Configurations remain in development. [NVIDIA RTX PRO 6000 Blackwell specifications](https://www.nvidia.com/en-us/products/workstations/professional-desktop-gpus/rtx-pro-6000-family/)

## Owned compute, 21 November 2026

The founder requested “Own the compute. No cloud credits.” as the Meet KilnOS headline. The claim applies to work running on the customer’s own hardware. The section retains its in-development label.

## Creative Process removal, 21 November 2026

The homepage moves directly from Meet KilnOS to the hardware. The desktop and mobile KilnOS links point to Meet KilnOS, and the product links to the former workflow are removed. The previous Creative Process showcase and its dedicated campaign assets are retired from the site.

## Social preview, 18 November 2026

The founder requested a stronger LinkedIn preview. The shared social card uses a 1200 × 630 dark composition with the approved kiln-lockup-paper.svg logo and a tight crop of the existing one-hero-led.webp website render. All hardware pixels come from that approved asset. No generated hardware is used. Copy reuses “Your imagination. A space of its own.” and “Private AI for creative studios.” Open Graph dimensions and PNG type are explicit. The dated asset URL allows a fresh crawler fetch. LinkedIn cache refresh and production appearance require verification after deployment.

# Current release, 14 November 2026

The active pages now follow approved Sites v48 (`3bcf6e7ce5d90ba2359f0310b34d636c9e497887`), including the founder's black Atelier section-break refinement. Monument Grotesk, the One close-up introduction, register-interest-only conversion and agent-native OS story supersede the older implementation described below. Formspree and Google Calendar remain the production connections. See [current release notes](RELEASE-2026-11-14.md) for implementation, provenance and verification limits.

# Historical Kiln website release, 13 November 2026

The founder approved launch of the full product website. This release ports the approved Sites v10 source (`da3d03133bd6534d9dddf102dadc2a8cff0262f6`) into the existing Gatsby project.

- Headline: “Private AI. Local production.”
- Home and About retain the approved editorial design, copy, self-hosted IBM Plex fonts, Crucible marks, static One hero, perspective-corrected interior and Atelier render.
- One target hardware price: £17,000. Specifications, privacy controls, model compatibility and availability remain development targets, not validated shipping claims.
- Hardware photos blend into the blue/red takeovers with CSS edge masks. Original image pixels, metallic highlights and cast shadows are preserved; masks follow the intrinsic image dimensions on mobile and desktop.
- Only assets used by these pages are added; historical videos and unused gallery images are not shipped in the new asset directory.
- Live registration preserves `https://formspree.io/f/xjgepgbg` and adds selected interest and optional company updates. Success appears only after an HTTP success; failures preserve the email for retry. Nothing is stored in browser storage.
- The `/book/` Google Calendar destination is unchanged. Footer contact and X destinations are preserved. Privacy copy describes the real form flow.
- The release is proposed by PR; Richard owns merge and production-domain publication.

## Mobile polish and comparison, 13 November 2026

- Native scroll-snap One/Atelier gallery supports swiping without intercepting vertical scrolling. Tabs, section colour, copy and selected product stay synchronized.
- Side-by-side comparison uses sticky product headers, larger values and separate shared foundations. It retains all proposed specifications and qualifications.
- The corrected One cutaway and red-background Atelier interior render are visible in the gallery and comparison. Renders illustrate concept component layout, not a final engineering build.
- Passive product and brand motion runs once per view, with brief transform/opacity animations, reduced-motion support and lifecycle cleanup. No video or animation library is added.

## Transition and typography refinement, 13 November 2026

- Desktop product tabs use a 180 ms opacity crossfade; mobile retains native scroll snapping. Mobile selection updates at the swipe midpoint with at most one callback per animation frame, without a delayed scroll-end timer.
- The large takeover colour is an opacity layer. Header colour comes from the selected section’s settled colour token, preventing intermediate colours from being cached. Both product images decode as the gallery approaches the viewport.
- CTA arrows become a small tilted square. A square also marks the active product and mobile position; the motion is a short press/hover response. The hardware caption rule is removed.
- Caption phrases stay intact at narrow widths, with balanced heading/caption wrapping and improved paragraph wrapping.
- `one-interior-v2.webp` corrects the frame perspective while retaining the open enclosure, components, blue grille, lighting and shadow. It is a concept render, not CAD or manufacturing evidence. The 1254px WebP is 195,192 bytes versus the previous 2,164,121-byte PNG.
- Ten controlled signup/gallery tests cover failure recovery, rapid desktop switching, native mobile synchronization, reduced motion, responsive alignment and cleanup.

## Studio interlude

A new front-facing four-unit Atelier studio render sits between the context and KilnOS chapters. It derives the rack design from the existing `studio-leather.jpg` reference, retaining the four coloured grilles and tilted-square lights. The requested setting is an empty open-plan warehouse studio with Mac-style displays and laptops showing creative work, wood desks, Herman Miller Aluminium Group-style leather chairs and a Baldessari-inspired architectural pop-art collage. Two WebP widths serve mobile and desktop; the square mobile crop keeps the entire rack visible. The rack sits against the rear wall near the golden-ratio focal line; the mobile crop is biased to 61.8% to retain it. The scene is a concept visualization.

## UI square colour system

Standalone tilted squares are reserved for controls and product selection. Yellow sections use blue; red and blue hardware sections use yellow; dark sections vary between yellow, blue and red. Header and mobile action markers follow the active section. The decorative workflow square and the floating square in the studio painting are removed. Established logo artwork and product status lights remain intact.

## Earlier source notes

# Kiln stealth landing page provenance

## Current direction, 10 November 2026

The founder requested alignment with the linked Kiln for Creative Studios Figma deck, removal of FREQ mentions, brief and mysterious Kiln copy, no computer imagery, and unchanged calls to action. This supersedes the historical FREQ direction below.

Reference: https://www.figma.com/deck/gGykvFL4L6tuTmfFiGkPZR/Kiln-%E2%80%94-For-Creative-Studios?node-id=3-2

The cover and workflow/next-step slides were inspected in the browser. The page adopts their paper, black, blue, monospaced headings and restrained editorial layout. The paper background (#F1F0EC) follows the Figma reference. A subsequent founder-supplied One & Atelier design and engineering PDF, Appendix E (page 27), supplies the exact digital palette: red #F12A1C, yellow #FFD400, blue #003BFF and black #171819. These supersede the initial approximate blue and black. The page uses blue for its abstract art panel, yellow for its aperture and hero waitlist button, red for the smaller fragment and signal, and black for text. Colours are used decoratively and do not encode product state. The private PDF and its hardware renders are not published. The lowercase live-text kiln wordmark is a typographic treatment; it does not claim to be an exact export of the deck logo. Abstract square artwork is original CSS, with a matching social preview. No hardware imagery, private slides, confidential slide copy or performance claims are published.

Headline: “Your imagination. A space of its own.” Supporting copy: “Private creative AI. Something new is taking shape at Kiln.” Retain the earlier invitation and stealth framing as narrative value. Product availability and launch dates remain unstated.

“Join the waitlist”, “Book a call”, “Stay close”, “Get in touch” and “Follow on X” keep their labels and destinations. Formspree submission logic and Google Calendar booking URL are unchanged. Consent, metadata, manifest and booking copy now name Kiln. Historical FREQ assets and the copy archive below remain available for reference and are not used by the live pages.

This change prepares a reviewable PR. Deployment remains manual and is not included.

---

# FREQ stealth landing page provenance

## Current stealth direction, 29 October 2026

The founder requested a sleek, minimal, premium landing page that hints at an AI creative and compute system without disclosing features, architecture or commercial positioning. This direction supersedes the October homepage requirements below for the current public page. The previous implementation is preserved at `entropy-acs/landing-before-freq-stealth-2026-10-29` (baseline `b3df6f0`). The refreshed working branch is `entropy-acs/freq-stealth-landing`.

Headline: “A new frequency for imagination.” Supporting copy: “We’re building a new kind of creative system. Where AI, imagination and personal computing meet.” These describe work in progress. They do not claim production capabilities, availability, a release date or hardware performance.

## Branding and conversion sources

- Brand correction supplied by the founder on 29 October: `FREQ-Brands-Agencies-27-10-2026-v5.pdf`. The founder approved the existing landing copy and requested visual alignment. The newer Afterimage identity supersedes the earlier chrome-and-bright-lime treatment for this page.
- Exact fluid wordmark extracted from the PDF's page 1 image object, including its existing alpha channel, retained as `static/images/freq/wordmark.png`. Abstract orbital/grain artwork extracted unchanged from the page 15 image object as `static/images/freq/afterimage-orbits.png`. Only these brand assets are used, not slide screenshots, device renders, commercial claims or the complete deck.
- The PDF uses oxblood #251820, bone #EEE9D8, lavender supporting type and restrained yellow-lime #D9E867. Arial regular/bold is the deck's body/display family, with IBM Plex Mono labels. The landing page uses the system Arial stack and the previously licensed local IBM Plex Mono font. Bone signup surfaces echo the deck's light slides.
- The approved headline, supporting copy and conversion labels remain unchanged. The earlier chrome artwork and Space Grotesk font stay in the repository as historical assets; they are no longer referenced by the active homepage.
- Porto's released corporate design system remains a separate reference. FREQ carries “by Porto Labs”; this page does not redefine the corporate identity.
- The existing Formspree form destination is retained, with native email validation, submitting, success, failure and timeout states. A normal form action remains available without JavaScript. Joining consents to FREQ updates from Porto Labs.
- `/book/` retains the existing Google Calendar appointment embed and direct fallback link. Its surrounding shell now uses FREQ branding.
- Public contact and Porto X links are retained. Prototype links, financial details, team biographies and product screenshots are omitted from the stealth homepage.

## Retained narrative and evidence boundary

“Co-create”, artist permission and source attribution remain useful narrative history. Preserve the following October mapping and archived assets for future work; they do not establish the current launch offer. The newer stealth direction does not amend the canonical whitepaper or protocol proposals. Local preview and controlled signup checks do not establish real mailing-list delivery or a completed appointment. No deployment is part of this change.

---

## Historical October homepage sources

# Landing page content sources

Reviewed 12 October 2026 against the founder's latest 15-page October Porto product presentation. Only public product concepts and selected concept graphics are included. The private deck, financial raise page and fundraising details are not published in this repository.

## Page and asset mapping

| Homepage content | October presentation page | Public asset / treatment |
| --- | --- | --- |
| Streaming + music generation | 1 | Accessible hero supporting copy |
| Co-create | Founder instruction, 12 October 2026 | Main slogan and social preview |
| Press play; familiar streaming | 3 | `static/images/october/listening.webp` |
| Voice/text requests; Same song. Your version. | 4 | `static/images/october/voice.webp` |
| User Variation Tracks; creator discovery and sharing | 5 | `static/images/october/creators.webp` |
| Stream, share, earn; illustrative royalty allocation | 6 | `static/images/october/ledger.webp` and HTML steps |
| What, who, how, when; daily Aptos/USDC payout target | 7 | Responsive HTML payout record |
| 10% / 30% Porto fees; 90% / 70% rights pools; proposed £10 cap | 8 | Accessible HTML figures and bars, with proposal qualifications |
| London first; prototype, pilot, expansion | 10–11 | HTML milestones |
| Co-founders and relevant experience | 12 | Existing approved portraits and updated roles |
| Amplify your catalogue; contact; AltaLab cohort | 15 | HTML artist invitation and signup |

The three app frames are extracted from page coordinates `(340, 98, 923, 463)` in a 960 × 540 presentation. The Ledger table uses `(53, 314, 649, 451)`. Renders are 2.5×, encoded as WebP. They contain fictional concept content and no fundraising information. The original-record image has not been used to imply a working financial service.

`porto-co-create-1200x630.png` is a new social preview composed from the listening screen, approved Porto mark and current headline. The old competitor-comparison social graphic is no longer referenced.

## Evidence boundaries

### Archived hero P cutout

The founder subsequently removed the standalone P above Co-create on 12 October 2026. The hero no longer references this asset. The retained `static/images/porto-mark-transparent.webp` was derived from the existing `porto-mark-dark-branded.webp` using the built-in image editing tool with transparent output. The RGBA output was resized to 432 × 432 and encoded as lossless WebP with its alpha preserved. The header and footer retain their existing artwork.

Final image-edit prompt:

> Use case: background-extraction. Edit target: the supplied Porto P brand mark. Remove ONLY the near-black background, including the background visible through the enclosed counter of the P. Deliver a genuine transparent RGBA PNG. Preserve the exact existing P silhouette, its paper-white pencil texture, coral-red left edge and round coral detail, subtle charcoal outlines, proportions, position and scale within the square canvas. This is a precise logo cutout, not a redesign or recreation. Keep all original foreground artwork intact, including the rough drawn edge. No added shadow, glow, background, text or other elements. The transparent result must work over a warm charcoal website without any rectangular halo.

### Product claims

- Current prototype URL supplied by the founder: https://porto-prototype.vercel.app/.
- Product concepts are labelled separately from currently available prototype interactions.
- Permissions, full music generation and production catalogue licensing are not demonstrated by these images.
- The illustrative Ledger is not a live statement, and no payment is represented as completed.
- Commercial shares are proposed allocations of track revenue to rights-holder pools. Individual receipts depend on contracts and registered splits.
- Generation pricing, launch terms and the economics of originals beyond the proposed cap remain under validation.
- The October website proposal does not amend older public whitepaper/PIP specifications. Those remain separately scoped sources.

## Omitted material

The previous homepage's ownership Venn diagram, 8p/70p comparison, node-operator flow, obsolete player image, dated city roadmap, £5 subscription and app-chain FAQ have been removed from the page. No market-size or competitor claims are introduced. Raise, valuation, runway and use of funds are excluded.
