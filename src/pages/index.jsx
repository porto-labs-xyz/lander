import React from 'react'
import Seo from '../components/Seo'
import '../styles/teaser.css'

const title = 'Kiln | One place to make an ad.'
const description = 'Kiln is building compliant agentic software for global advertising agencies to direct the shot, edit the cut and shape the music for short ads.'

export default function Page() {
  return (
    <div className="kiln-teaser" id="top">
      <a className="skip" href="#main">Skip to content</a>
      <header className="teaser-masthead">
        <a className="teaser-brand" href="/" aria-label="Kiln home">
          <img src="/assets/kiln/kiln-crucible.svg" alt="" width="28" height="31" />
          <span>Kiln</span>
        </a>
        <span className="teaser-small">By Porto Labs</span>
      </header>
      <main className="teaser-main" id="main">
        <div className="teaser-copy">
          <h1>One place to<br />make an ad.</h1>
          <p>We’re building compliant agentic software for global advertising agencies to direct the shot, edit the cut and shape the music.</p>
          <div className="teaser-actions">
            <a href="https://studio.letskiln.xyz/" className="teaser-primary">Studio <span aria-hidden="true">↗</span></a>
            <a href="/book/" className="teaser-secondary">Book a call <span aria-hidden="true">↗</span></a>
          </div>
        </div>
        <img className="teaser-circle" src="/images/kiln-circle.webp" width="1050" height="890" alt="" />
      </main>
      <footer className="teaser-footer teaser-small">
        <span>Kiln / Porto Labs</span>
        <a href="/privacy/">Privacy</a>
      </footer>
    </div>
  )
}

export function Head() {
  return <Seo title={title} description={description} path="/" themeColor="#f1f0ec" shareImage={{ path: '/images/kiln-agency-teaser.png', alt: 'Kiln. One place to make an ad. AI software for creative agencies.' }} />
}
