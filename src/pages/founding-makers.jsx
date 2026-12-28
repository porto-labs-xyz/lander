import React from 'react'
import MonumentPage from '../components/MonumentPage'
import Seo from '../components/Seo'
import content from '../content/founding-makers.mjs'
import '../styles/founding-makers.css'

export default function Page() {
  return <MonumentPage content={content} />
}

export function Head() {
  return (
    <Seo
      title={content.title}
      description={content.description}
      path={content.path}
      shareImage={{ path: '/images/kiln-share-founding-table.png', alt: '“Earn from your characters. An AI-native creator marketplace.” beside a spilled red cocktail and a martini.' }}
    />
  )
}
