import React from 'react'
import MonumentPage from '../components/MonumentPage'
import Seo from '../components/Seo'
import content from '../content/home.json'

export default function Page() {
  return <MonumentPage content={content} />
}

export function Head() {
  return (
    <Seo
      title={content.title}
      description={content.description}
      path="/"
      hero={false}
      shareImage={{ path: '/images/kiln-share-independent-minds-v2.png', alt: '“Independent minds.” beside the Kiln wordmark on white.' }}
    />
  )
}
