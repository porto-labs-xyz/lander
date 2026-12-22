import home from './home.json'

const backgrounds = [
  { file: 'kiln-checkmate-bold.png', name: 'Bold', alt: 'Phone background: the word kiln across the full width, four times, alternating black and white.' },
  { file: 'kiln-checkmate.png', name: 'Checkmate', alt: 'Phone background: a black and white checkerboard of small kiln logos.' },
]

// The previews are the full-size files, so press-and-hold on a phone saves the real thing.
const items = backgrounds.map(({ file, name, alt }) => `<li><img src="/assets/phone/${file}" alt="${alt}" width="1320" height="2868"><a class="action" href="/assets/phone/${file}" download="${file}" aria-label="Download ${name}">Download <span aria-hidden="true">↓</span></a></li>`).join('')

const main = `<main id="main"><section class="section phone-page" aria-labelledby="phone-title"><h1 id="phone-title">Phone fun.</h1><p class="phone-intro">Two free Kiln backgrounds for your phone. On an iPhone, press and hold a picture to save it to Photos.</p><ul class="phone-list">${items}</ul><div class="phone-studio"><p>We put powerful creative tools in creators’ hands so they can create what they imagine.</p><a class="action primary" href="https://studio.letskiln.xyz/">Try Kiln Studio <span class="square" aria-hidden="true"></span></a></div></section></main>`

export default {
  title: 'Kiln | Phone fun.',
  description: 'Two free Kiln backgrounds for your phone.',
  path: '/phone/',
  // Header, menu, footer and contact dialog stay the home page's own.
  body: home.body.replace(/<main[\s\S]*<\/main>/, () => main),
}
