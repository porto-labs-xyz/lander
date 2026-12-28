import React from 'react'
import { graphql, useStaticQuery } from 'gatsby'

export default function Seo({ title, description, path, hero = false, themeColor = "#ffffff", shareImage }) {
  const { site } = useStaticQuery(graphql`
    query KilnSharingMetadata {
      site {
        siteMetadata { siteUrl sharingOrigin }
      }
    }
  `)
  const { siteUrl, sharingOrigin } = site.siteMetadata
  const url = `${siteUrl}${path}`
  const image = `${sharingOrigin}${shareImage?.path ?? "/images/kiln-share-spy-hole.png"}`
  const imageAlt = shareImage?.alt ?? '“Independent minds.” beside the Kiln logo, with a red dot on the i, on white.'
  return <>
    <html lang="en" />
    <title>{title}</title>
    <meta name="description" content={description} />
    <meta name="robots" content="index, follow" />
    <meta name="theme-color" content={themeColor} />
    <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
    <link rel="canonical" href={url} />
    <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
    <link rel="icon" href="/favicon.png" type="image/png" sizes="512x512" />
    <link rel="preload" href="/assets/fonts/ABCMonumentGrotesk-Regular.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
    <link rel="preload" href="/assets/fonts/InterTight-ExtraBold.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
    {hero && <link rel="preload" as="image" href="/assets/kiln/finishes/charcoal-hero-1600.webp" imageSrcSet="/assets/kiln/finishes/charcoal-hero-1600.webp 1600w, /assets/kiln/finishes/charcoal-hero-3200.webp 3200w" imageSizes="100vw" fetchPriority="high" />}
    <meta property="og:type" content="website" />
    <meta property="og:url" content={`${sharingOrigin}${path}`} />
    <meta property="og:title" content={title} />
    <meta property="og:description" content={description} />
    <meta property="og:site_name" content="Kiln by Porto Labs" />
    <meta property="og:locale" content="en_GB" />
    <meta property="og:image" content={image} />
    <meta property="og:image:type" content="image/png" />
    <meta property="og:image:width" content="1200" />
    <meta property="og:image:height" content="630" />
    <meta property="og:image:alt" content={imageAlt} />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content={title} />
    <meta name="twitter:description" content={description} />
    <meta name="twitter:image" content={image} />
    <meta name="twitter:image:alt" content={imageAlt} />
  </>
}
