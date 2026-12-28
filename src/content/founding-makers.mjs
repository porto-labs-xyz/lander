import home from './home.json'
import { foundingMakerConfirmation, signupEndpoint } from '../lib/enquiry-form.mjs'

// The offer is Richard's: docs/FOUNDING-MAKERS.md has where each line comes from.
const offer = [
  ['You keep everything you sell for, to begin with.', 'Kiln takes no fee for 3 months. After that you keep 80% and Kiln keeps 20%.'],
  ['Listing is always free for you.', 'So is training your characters and listing your packs. That doesn’t change after 3 months.'],
  ['You work with the founder.', 'Richard will collaborate with you on code, and on feature ideas made just for you.'],
  ['Parties and dinners in London.', 'You’re invited to private evenings at places like Kensington Roof Gardens and The Mandrake Hotel, where we’re members. It’s our time to get together, talk and celebrate what we’ve achieved.'],
  ['NVIDIA Inception events.', 'You’re invited to private networking events.'],
  ['24/7 support on Telegram.', 'Message us at any time, day or night. We share the contact privately once you’re in.'],
  ['Something to post, if you want.', 'Kiln social media assets and accolades, should you ever want to talk about it.'],
  ['You go in first.', 'Founding Makers bring their characters into the shop before everyone else.'],
  ['Discounts, for good.', 'They don’t stop after 3 months.'],
]

// Sizes and discounts are kiln-studio's generationPacks; the example fee is $2 a picture.
const packs = [
  ['5', 'No discount', '$10.00', '$8.00'],
  ['10', '5% off', '$19.00', '$15.20'],
  ['20', '10% off', '$36.00', '$28.80'],
  ['50', '20% off', '$80.00', '$64.00'],
]
const packRules = [
  ['You set the fee.', 'Choose a fee for each new picture, from $1 to $500. You can change it for future packs whenever you like.'],
  ['Buyers pay once, up front.', 'They pay your fee for every picture in the pack, plus a small Kiln charge for making each picture.'],
  ['You’re paid when the pack is bought.', 'Not as it’s used. An unused pack can be returned within 7 days.'],
]

const steps = [
  ['Bring your character.', 'An AI character you created, wherever you made it.'],
  ['Set your fee.', 'Other creators pay it to put your character in their films.'],
  ['Get paid every time someone uses them in their video.', 'Your character stays yours. Only people who buy it can use it.'],
]

const reasons = [
  ['Nothing new to make.', 'Bring a character you already have. Other creators make the films.'],
  ['They stay yours.', 'You keep your rights, and you can still use your character anywhere else.'],
  ['You’re in charge.', 'Change your fee or take them off sale whenever you like. People who already bought keep what they paid for.'],
  ['You can use them too.', 'Put your trained character in your own films.'],
]

// Plain on purpose: what training does for a creator, never how it is built or which tools run it.
const training = [
  ['You show Kiln your character.', 'One or two pictures are enough. Kiln draws more from yours, so it knows them from every side.'],
  ['Kiln learns them.', 'Their face, their hair, their look. It takes about 20 minutes, and we tell you when it’s done.'],
  ['They keep their look.', 'Put them in a new place, a new pose or a new light, and they still look like your character.'],
  ['Your pictures are only for them.', 'They train your character and nothing else. We don’t use them to train Kiln’s own AI.'],
  ['Nobody can download it.', 'Your trained character is kept in private storage. Buyers never get a file. Delete your character and the trained version goes too.'],
]

const licence = [
  ['No licence, no character.', 'Only an account with a Kiln licence can make new pictures with them.'],
  ['It’s personal.', 'One licence, one account. It can’t be shared, sold on or used outside Kiln.'],
  ['It runs out.', 'A licence covers 5, 10, 20 or 50 new pictures. To make more, they buy again and you get paid again.'],
  ['Some things are off limits.', 'No sexual content, political campaigns or fake endorsements with your character. If someone breaks that, we can end their licence.'],
]

const protection = [
  ['There’s no file to pirate.', 'A fan buys a licence, sold in packs. They never receive the trained version, and the training file can’t be sent, swapped or sold on.'],
  ['Copying is against the rules.', 'The licence bans copying your character, reselling it or training another AI on it. If someone breaks the rules, we can suspend their account.'],
  ['Copies come down.', 'If someone lists a copy of your character on Kiln, report it. We take it down, and the same pictures can’t be uploaded again.'],
]

const screenshots = [
  ['They don’t have the training.', 'A screenshot is one flat picture. Keeping a character the same in shot after shot takes training, and that’s expensive to run.'],
  ['They have nowhere official to post.', 'A stolen character can only go out on an unverified channel. The only fan videos on Kiln’s accounts, or on yours, are made with a pack.'],
]

const fans = [
  ['Fans make videos.', 'They buy a character pack and put your character in their own stories.'],
  ['We share them.', 'With the fan’s OK, videos made with a character pack go on the Kiln Feed and our social media accounts.'],
  ['Verified channel collabs.', 'Official videos can go out as a collab between your verified channel and ours, so people know they’re the real thing.'],
  ['You share the ones you love.', 'When a fan’s video really works for you, we’d love you to share it now and then. It’s encouraged, with zero requirement to.'],
]

const fairness = [
  ['Created characters only.', 'No real people, no public figures, and nobody else’s characters.'],
  ['You give your word.', 'Each time you list, you confirm that you made the character and have the right to sell it. We keep a record.'],
  ['Pictures are checked.', 'Amazon Rekognition, a service from AWS, checks pictures for unsafe content, such as explicit images, gore, self-harm and hate symbols. We don’t use it to recognise people. We also look for signs of a camera photo, and turn those away.'],
  ['Anyone can report a character.', 'There’s a report link on every character’s page, and you don’t need an account to use it. A person looks at each report.'],
  ['We take things down.', 'If a character turns out to be a real person or someone else’s work, it comes off sale and we delete the trained version. A picture we’ve taken down can’t be uploaded again. If it keeps happening, that account can’t train anyone new.'],
  ['We check who gets paid.', 'Stripe checks a seller’s identity before their first payout.'],
  ['No check is perfect.', 'Automatic checks miss things, and a person doesn’t see every character before it goes on sale. If something looks wrong, please report it.'],
]

const terms = '<a href="https://studio.letskiln.xyz/terms">Terms of Service</a>'
const privacy = '<a href="https://studio.letskiln.xyz/privacy.html">Privacy Policy</a>'

const questions = [
  ['I already commented or sent a DM.', 'Thank you. Please fill in the form too, so we have everyone in one place.'],
  ['When can I start selling?', 'After we do an onboarding call together. The shop and its training are live.'],
  ['What happens after 3 months?', 'You keep 80% of your fee and Kiln takes 20%, the same as every other Maker. Listing, training and packs stay free for you, and the discounts, events and private gatherings carry on.'],
  ['Can I bring fan art?', 'No. Bring a character you created yourself, not one from a show, a game or another artist, even if you drew the picture.'],
  ['What if someone copies my character?', 'Use the report link on the character’s page. If it copies your work, we take it down.'],
  ['Can I apply from outside the UK?', 'Yes. Payouts only go to UK bank accounts so far, so tell us where you’re based and we’ll let you know where things stand.'],
]

const founder = [
  ['Film', 'His first feature, Universe25, premiered at Slamdance in Los Angeles in 2025 and was nominated for the Grand Jury Prize. He wrote it, directed it and composed the music.'],
  ['Music and opera', 'He earned a BMus in classical composition and a master’s in opera making at the Guildhall School of Music &amp; Drama, the latter in association with the Royal Opera House.'],
  ['Theatre and performance', 'Selected for The Old Vic 12 in 2019, he composed for the world premiere of Arthur Miller’s No Villain and was commissioned by Mahogany Opera for a new work at London’s Institute of Contemporary Arts.'],
  ['Music production', 'He has arranged strings for Jordan Rakei and collaborated with him on the duo project Kwalia.'],
  ['Technology', 'A Rust and TypeScript engineer, he led the protocol team at Movement Labs and worked on decentralised systems at Parity Technologies, Fuel Labs and Dapper Labs.'],
  ['Creator economies', 'He has worked on creator economies and digital marketplaces, including as CTO of a crypto music start-up in London.'],
  ['Founder development', 'His approach to building Kiln has been informed by <a href="https://altalab.ai/">Alta Labs Accelerator</a>, the founder programme by <a href="https://altair.vc/">AltaIR Capital</a>.'],
]

const band = (file, word, alt) => `<figure class="fm-band"><img src="/assets/founding/${file}.webp" width="2000" height="900" alt="${alt}" loading="lazy" decoding="async"><figcaption aria-hidden="true">${word}</figcaption></figure>`
const row = ([name, line]) => `<li><strong>${name}</strong><span>${line}</span></li>`
const topic = (id, title, lead, rows, after = '') => `<section class="fm-section fm-topic" id="${id}" aria-labelledby="fm-${id}"><div class="fm-topic-words"><h2 id="fm-${id}">${title}</h2><p>${lead}</p></div><div><ul class="fm-sheet fm-rows">${rows.map(row).join('')}</ul>${after}</div></section>`
const name = (id, label, optional) => `<label for="fm-${id}">${label}${optional ? '<small>Optional</small>' : ''}</label>`
const input = ([id, label, attributes, optional]) => `<div class="fm-field">${name(id, label, optional)}<input id="fm-${id}" name="${id}" ${attributes}></div>`

const plain = 'autocapitalize="none" autocorrect="off" spellcheck="false"'
const inputs = [
  ['name', 'Name', 'type="text" maxlength="100" autocomplete="name" required'],
  ['email', 'Email', 'type="email" maxlength="254" autocomplete="email" required'],
  ['handle', 'Instagram or TikTok', `type="text" maxlength="100" ${plain} placeholder="@yourname" required`],
  ['country', 'Country', 'type="text" maxlength="80" autocomplete="country-name" required'],
  ['link', 'Link to your character', `type="text" inputmode="url" maxlength="500" ${plain} placeholder="If it’s not on your page"`, true],
].map(input).join('')

const main = `<main id="main" class="fm">
<section class="fm-hero" aria-labelledby="fm-title"><picture><source media="(max-width: 760px)" srcset="/assets/founding/kiln-phone.webp" width="900" height="1700"><img src="/assets/founding/kiln.webp" width="1400" height="1400" alt="Looking down into a pottery kiln at full heat, with a bowl glowing red inside." fetchpriority="high"></picture><div class="fm-hero-words"><p class="fm-inception"><a class="inception-membership" href="https://www.nvidia.com/en-gb/startups/"><img src="/assets/kiln/nvidia-inception.png" width="1168" height="404" alt="" decoding="async"><span>Proud to be part of NVIDIA Inception.</span></a></p><h1 id="fm-title">Earn from your characters.</h1><p>Kiln is an AI-native creator marketplace. You set the fee, and other creators pay it to put your character in their films.</p><a class="fm-action" href="#apply">Become a Founding Maker <span class="square" aria-hidden="true"></span></a></div></section>
<section class="fm-section fm-invite" aria-labelledby="fm-invite"><h2 id="fm-invite">Create. Imagine. Build. Found it with me.</h2><div><p>Kiln is new, and its first 25 Makers will shape it. Bring the characters you’ve imagined. We’ll build the place where AI creators get paid, and we’ll do it together.</p><p class="fm-signed">Richard Melkonian, founder</p></div></section>
${band('camera', 'Create.', 'A cinema camera in a dark film studio, lit by a red tube light.')}
<section class="fm-section fm-how" aria-labelledby="fm-how"><div><h2 id="fm-how">How it works.</h2><ol class="fm-sheet fm-steps">${steps.map(row).join('')}</ol></div><img src="/assets/founding/disco.webp" width="1218" height="1120" alt="A mirror ball throwing red and gold light across a dark club." loading="lazy" decoding="async"></section>
<section class="fm-section fm-packs" id="packs" aria-labelledby="fm-packs"><h2 id="fm-packs">Packs and pricing.</h2><p class="fm-packs-lead">Your character is sold in packs. One pack is a fixed number of new pictures with your character, for one account.</p>
<table class="fm-pack-table"><caption>Example: you set a fee of $2 a picture.</caption><thead><tr><th scope="col">Pack</th><th scope="col">Buyer’s discount</th><th scope="col">You earn as a Founding Maker</th><th scope="col">You earn after 3 months</th></tr></thead><tbody>${packs.map(([size, off, all, share]) => `<tr><th scope="row"><b>${size}</b> pictures</th><td>${off}</td><td><b>${all}</b></td><td>${share}</td></tr>`).join('')}</tbody></table>
<ul class="fm-sheet fm-rows">${packRules.map(row).join('')}</ul>
<div class="fm-limit"><h3>When a pack is used up, that’s it.</h3><p>A pack of 10 makes 10 new pictures with your character. After the 10th, Kiln stops. That account can’t make one more picture with your character until it buys another pack, and you’re paid again.</p><p>Kiln counts every picture itself, on its own technology. A buyer can’t reset the count, skip it or get around it. The limit is guaranteed.</p><p>And it’s built to be verified. Kiln is opening a public GraphQL API, so anyone can look up every licence and how much of it has been used.</p></div></section>
${topic('benefits', 'Your benefits.', 'What you get as a Founding Maker. It’s a seat at the table, for the first 25 creators on Kiln.', offer)}
<section class="fm-section" aria-labelledby="fm-why"><h2 id="fm-why">Why bring them here?</h2><ul class="fm-reasons">${reasons.map(row).join('')}</ul></section>
<section class="fm-section fm-about" id="about" aria-labelledby="fm-about-title"><h2 id="fm-about-title">About Porto Labs.</h2><div><p class="fm-mission">We put powerful creative tools in creators’ hands so they can create what they imagine, keep control of their work, and earn when others draw on it.</p><p class="fm-company">Porto Labs Ltd makes Kiln. Founded on 11 September 2026 by Richard Melkonian, it is registered in England and Wales under company number <a href="https://find-and-update.company-information.service.gov.uk/company/17452681">17452681</a>.</p><p class="fm-company"><strong>Company banking</strong><br>Revolut Business<br>30 South Colonnade, London E14 5HX, United Kingdom.</p></div></section>
<section class="fm-section fm-founder" aria-labelledby="fm-founder"><img src="/assets/founding/richard-melkonian.webp" width="1200" height="1200" alt="Richard Melkonian, with dark curly hair and a beard, in a black jumper against a stone wall." loading="lazy" decoding="async"><div><h2 id="fm-founder">About our founder.</h2><p class="fm-company">Richard Melkonian is an award-winning filmmaker, composer and software engineer.</p><ul class="fm-sheet fm-rows">${founder.map(row).join('')}</ul><p class="fm-links"><a href="https://www.instagram.com/richard_melkonian/" rel="me">Instagram <span class="square" aria-hidden="true"></span></a><a href="https://www.linkedin.com/in/richard-melkonian-44a6181a8/" rel="me">LinkedIn <span class="square" aria-hidden="true"></span></a></p></div></section>
${topic('training', 'How training works.', 'Training is how Kiln learns your character, so they look like themselves in every shot. You bring the pictures and Kiln does the rest.', training)}
${topic('licence', 'Who can use them.', 'When someone buys your character, they get a Kiln licence. Think of it as casting an actor: they can put them in their films, but they don’t own them.', licence)}
${band('cups', 'Build.', 'Handmade cups standing on kiln bricks, with fire glowing between them.')}
${topic('protection', 'Protecting your character.', 'Your character is your IP. This is how we guard it against copying and piracy.', protection)}
${topic('screenshots', 'What about screenshots?', 'Anyone can take a screenshot of anything, and that includes your character. We can’t stop that, but there are two good reasons not to bother.', screenshots)}
<section class="fm-section" id="fans" aria-labelledby="fm-fans"><h2 id="fm-fans">Your fans, your channel.</h2><ul class="fm-reasons">${fans.map(row).join('')}</ul></section>
${topic('fair-play', 'House rules.', 'A good shop runs on trust. These rules keep it fair for you, and for the people who buy from you.', fairness, `<p class="fm-note">Read our ${terms} and ${privacy}. The Privacy Policy names the companies we work with.</p>`)}
${band('embers', 'Found it with me.', 'Glowing embers.')}
<section class="fm-section fm-apply" id="apply" aria-labelledby="fm-apply"><div class="fm-apply-words"><h2 id="fm-apply">Apply.</h2><p>Tell us who you are and show us your character.</p><ul class="fm-sheet fm-allowed"><li><strong>Yes</strong><span>AI characters you created</span></li><li><strong>No</strong><span>Camera photos, public figures, someone else’s character</span></li></ul></div>
<div class="fm-form"><form class="fm-sheet" action="${signupEndpoint}" method="POST" data-enquiry-kind="founding-maker" data-idle-label="Apply">${inputs}<div class="fm-field">${name('about', 'About your character', true)}<textarea id="fm-about" name="about" rows="3" maxlength="2000" placeholder="Who are they? What’s their world?"></textarea></div><label class="fm-confirm"><input type="checkbox" name="confirmed" required><span>${foundingMakerConfirmation}</span></label><div class="form-trap" aria-hidden="true"><label>leave this empty<input name="website" type="text" tabindex="-1" autocomplete="off"></label></div><p class="form-error" role="alert" hidden></p><button class="fm-action" type="submit"><span data-submit-label>Apply</span><span class="square" aria-hidden="true"></span></button><p class="fm-note">Applying doesn’t hold a place. We’ll email you about it. We use your details only for this, and the form reaches us through Formspree. See our ${terms} and ${privacy}.</p></form><div class="form-status" role="status" tabindex="-1" hidden><h3>Got it. Thank you.</h3><p>We’ll be in touch by email.</p></div></div></section>
<section class="fm-section" aria-labelledby="fm-questions"><h2 id="fm-questions">Questions.</h2><div class="fm-questions">${questions.map(([question, answer]) => `<details><summary>${question}</summary><p>${answer}</p></details>`).join('')}</div></section>
</main>`

export default {
  title: 'Earn from your characters | Kiln',
  description: 'Kiln is an AI-native creator marketplace. You set the fee, and other creators pay it to put your character in their films.',
  path: '/founding-makers/',
  // Header, menu, footer and contact dialog stay the home page's own.
  body: home.body.replace(/<main[\s\S]*<\/main>/, () => main),
}
