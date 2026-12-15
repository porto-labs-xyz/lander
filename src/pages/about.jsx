import React, { useEffect } from 'react'
import { navigate } from 'gatsby'
import Seo from '../components/Seo'
import content from '../content/home.json'

// The about page now lives at the root. Keep the old path working for anyone holding a link.
export default function Page() {
  useEffect(() => { navigate('/', { replace: true }) }, [])
  return (
    <main style={{ padding: '96px 24px', font: '400 15px/1.6 system-ui, sans-serif' }}>
      <p>This page has moved. <a href="/">Continue to letskiln.xyz</a>.</p>
    </main>
  )
}

export function Head() {
  return (
    <>
      <Seo title={content.title} description={content.description} path="/" hero={false} />
      <meta httpEquiv="refresh" content="0; url=/" />
    </>
  )
}
