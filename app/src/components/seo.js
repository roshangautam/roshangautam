import * as React from "react"
import { graphql, useStaticQuery } from "gatsby"

// Gatsby Head renders these tags on the server and replaces them on navigation.
export default function Seo({
  title,
  path,
  description,
  date,
  noIndex = false,
}) {
  const { site } = useStaticQuery(graphql`
    query SiteIdentity {
      site {
        siteMetadata {
          title
          siteUrl
          description
          image
          social {
            twitter
          }
        }
      }
    }
  `)
  const metadata = site.siteMetadata
  const name = title ? title + " | " + metadata.title : metadata.title
  const summary = description || metadata.description
  const url = new URL(path, metadata.siteUrl).href
  const image = new URL(metadata.image, metadata.siteUrl).href
  return (
    <>
      <html lang="en" />
      <title>{name}</title>
      <meta name="description" content={summary} />
      {noIndex ? (
        <meta name="robots" content="noindex" />
      ) : (
        <link rel="canonical" href={url} />
      )}
      <meta property="og:title" content={name} />
      <meta property="og:description" content={summary} />
      <meta property="og:type" content={date ? "article" : "website"} />
      {date && <meta property="article:published_time" content={date} />}
      <meta property="og:url" content={url} />
      <meta property="og:image" content={image} />
      <meta
        property="og:image:alt"
        content="Roshan Gautam’s four-key keyboard for Lead, Build, Write and Play"
      />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:creator" content={"@" + metadata.social.twitter} />
      <meta name="twitter:title" content={name} />
      <meta name="twitter:description" content={summary} />
      <meta name="twitter:image" content={image} />
    </>
  )
}
