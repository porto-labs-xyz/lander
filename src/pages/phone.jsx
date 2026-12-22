import React from 'react'
import MonumentPage from '../components/MonumentPage'
import Seo from '../components/Seo'
import content from '../content/phone.mjs'

export default function Page() {
  return <MonumentPage content={content} />
}

export function Head() {
  return <Seo title={content.title} description={content.description} path={content.path} />
}
