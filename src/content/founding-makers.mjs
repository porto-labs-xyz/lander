import home from './home.json'
import { foundingMakerConfirmation, signupEndpoint } from '../lib/enquiry-form.mjs'

// The offer is Richard's: docs/FOUNDING-MAKERS.md has where each line comes from.
const offer = [
  ['100%', 'Your whole fee is yours for 3 months. After that you keep 80%, like every Maker.'],
  ['No fees', 'Listing your character is free.'],
  ['25 places', 'There will only ever be 25 Founding Makers.'],
  ['Always', 'Discounts, events and private gatherings. These don’t stop after 3 months.'],
]

const steps = [
  ['Bring your character.', 'An AI character you created, wherever you made it. One or two pictures are enough to start.'],
  ['Set your fee.', 'Other creators pay it to put your character in their films.'],
  ['Get paid every time someone uses them in their video.', 'Your character stays yours. Only people who buy it can use it.'],
]

const questions = [
  ['I already commented or sent a DM.', 'Thank you. Please fill in the form too, so we have everyone in one place.'],
  ['When can I start selling?', 'Kiln Shop isn’t open yet. Founding Makers go in first, and we’ll email you when it’s ready for your character.'],
  ['What happens after 3 months?', 'You keep 80% of your fee and Kiln takes 20%, the same as every other Maker. The discounts, events and private gatherings carry on.'],
  ['Can I apply from outside the UK?', 'Yes. Payouts only go to UK bank accounts so far, so tell us where you’re based and we’ll let you know where things stand.'],
]

const row = ([name, line]) => `<li><strong>${name}</strong><span>${line}</span></li>`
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
<section class="fm-hero" aria-labelledby="fm-title"><img src="/assets/founding/courier-street.webp" width="1080" height="1080" alt="The Courier, a character made in Kiln: a man with a scarred cheek and a leather jacket beside his motorbike, on a wet street at night." fetchpriority="high"><div class="fm-hero-words"><h1 id="fm-title">Become a Founding Maker.</h1><p>The first 25 creators on Kiln keep 100% for 3 months. No fees.</p><a class="fm-action" href="#apply">Apply <span class="square" aria-hidden="true"></span></a></div></section>
<section class="fm-section" aria-labelledby="fm-offer"><h2 id="fm-offer">A special seat at the table.</h2><ul class="fm-sheet fm-offer">${offer.map(row).join('')}</ul></section>
<section class="fm-section fm-how" aria-labelledby="fm-how"><div><h2 id="fm-how">How it works.</h2><ol class="fm-sheet fm-steps">${steps.map(row).join('')}</ol></div><img src="/assets/founding/courier-ride.webp" width="720" height="1280" alt="The same character riding towards you through a tunnel, the city lights behind him." loading="lazy" decoding="async"></section>
<section class="fm-section fm-apply" id="apply" aria-labelledby="fm-apply"><div class="fm-apply-words"><h2 id="fm-apply">Apply.</h2><p>Tell us who you are and show us your character.</p><ul class="fm-sheet fm-allowed"><li><strong>Yes</strong><span>AI characters you created</span></li><li><strong>No</strong><span>Camera photos, public figures, someone else’s character</span></li></ul></div>
<div class="fm-form"><form class="fm-sheet" action="${signupEndpoint}" method="POST" data-enquiry-kind="founding-maker" data-idle-label="Apply">${inputs}<div class="fm-field">${name('about', 'About your character', true)}<textarea id="fm-about" name="about" rows="3" maxlength="2000" placeholder="Who are they? What’s their world?"></textarea></div><label class="fm-confirm"><input type="checkbox" name="confirmed" required><span>${foundingMakerConfirmation}</span></label><div class="form-trap" aria-hidden="true"><label>leave this empty<input name="website" type="text" tabindex="-1" autocomplete="off"></label></div><p class="form-error" role="alert" hidden></p><button class="fm-action" type="submit"><span data-submit-label>Apply</span><span class="square" aria-hidden="true"></span></button><p class="fm-note">Applying doesn’t hold a place. We’ll email you about it. We use your details only for this, and the form reaches us through Formspree. <a href="https://studio.letskiln.xyz/privacy.html">Privacy</a></p></form><div class="form-status" role="status" tabindex="-1" hidden><h3>Got it. Thank you.</h3><p>We’ll be in touch by email.</p></div></div></section>
<section class="fm-section" aria-labelledby="fm-questions"><h2 id="fm-questions">Questions.</h2><div class="fm-questions">${questions.map(([question, answer]) => `<details><summary>${question}</summary><p>${answer}</p></details>`).join('')}</div></section>
</main>`

export default {
  title: 'Become a Founding Maker | Kiln',
  description: 'The first 25 creators on Kiln keep 100% for 3 months. No fees. Bring an AI character you created and apply for a place.',
  path: '/founding-makers/',
  // Header, menu, footer and contact dialog stay the home page's own.
  body: home.body.replace(/<main[\s\S]*<\/main>/, () => main),
}
