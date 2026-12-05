import React, { useEffect, useRef, useState } from 'react'
import Seo from '../components/Seo'
import { bindEnquiryForm, consentText, signupEndpoint } from '../lib/enquiry-form.mjs'
import '../styles/teaser.css'

const title = 'Kiln | One place to make an ad.'
const description = 'Kiln is building compliant agentic software for global advertising agencies to direct the shot, edit the cut and shape the music for short ads.'

export default function Page() {
  const dialog = useRef(null)
  const form = useRef(null)
  const opener = useRef(null)
  const [canRegister, setCanRegister] = useState(false)

  useEffect(() => {
    const cleanup = bindEnquiryForm(form.current, { idleLabel: 'Register interest' })
    setCanRegister(true)
    return cleanup
  }, [])

  function openRegistration(event) {
    if (!canRegister || !dialog.current?.showModal) return
    event.preventDefault()
    opener.current = event.currentTarget
    const status = dialog.current.querySelector('.form-status')
    form.current.hidden = false
    form.current.querySelector('.form-error').hidden = true
    status.hidden = true
    dialog.current.showModal()
    form.current.elements.email.focus()
  }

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
          <div className="teaser-actions" id="interest">
            <a href="mailto:richard@portolabs.xyz?subject=Kiln%20interest" onClick={openRegistration} className="teaser-primary">
              Register your interest <span aria-hidden="true">↗</span>
            </a>
            <a href="https://studio.letskiln.xyz/" className="teaser-secondary">Studio <span aria-hidden="true">↗</span></a>
            <a href="/book/" className="teaser-secondary">Book a call <span aria-hidden="true">↗</span></a>
          </div>
        </div>
        <img className="teaser-circle" src="/images/kiln-circle.webp" width="1050" height="890" alt="" />
      </main>
      <footer className="teaser-footer teaser-small">
        <span>Kiln / Porto Labs</span>
        <a href="/privacy/">Privacy</a>
      </footer>
      <dialog id="register-dialog" ref={dialog} className="teaser-dialog" aria-labelledby="register-title" onClose={() => opener.current?.focus()}>
        <button className="dialog-close" type="button" onClick={() => dialog.current.close()} aria-label="Close registration">×</button>
        <h2 id="register-title">Register your interest.</h2>
        <p>Get Kiln product and launch updates.</p>
        <form ref={form} action={signupEndpoint} method="POST" className="enquiry-form" data-enquiry-kind="interest">
          <div className="field">
            <label htmlFor="register-email">Email</label>
            <input id="register-email" name="email" type="email" maxLength="254" autoComplete="email" placeholder="you@studio.com" required />
          </div>
          <label className="consent"><input type="checkbox" name="consent" required /><span>{consentText}</span></label>
          <div className="form-trap" aria-hidden="true"><label>Leave this empty<input name="website" type="text" tabIndex="-1" autoComplete="off" /></label></div>
          <p className="form-error" role="alert" hidden />
          <button className="action primary" type="submit"><span data-submit-label>Register interest</span><span className="square" aria-hidden="true" /></button>
          <p className="form-note"><a href="/privacy/">Privacy details</a></p>
        </form>
        <div className="form-status" role="status" hidden>
          <h3>You’re on the list.</h3>
          <button type="button" className="text-link dialog-done" onClick={() => dialog.current.close()}>Back to Kiln</button>
        </div>
      </dialog>
    </div>
  )
}

export function Head() {
  return <Seo title={title} description={description} path="/" themeColor="#f1f0ec" shareImage={{ path: '/images/kiln-agency-teaser.png', alt: 'Kiln. One place to make an ad. AI software for creative agencies.' }} />
}
