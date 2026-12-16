import * as React from "react"
import { Link, graphql } from "gatsby"

import Layout from "../components/layout"
import Seo from "../components/seo"
import Icon from "../components/icon"
import Body from "../components/reader/body"
import useReader from "../components/reader/use-reader"
import {
  Cover,
  Outline,
  ReadingControls,
} from "../components/reader/navigation"
import "../styles/reader.css"

function Article({ post, previous, next }) {
  const { frontmatter, readingBlocks } = post
  const reader = useReader(readingBlocks, frontmatter.shortcuts)
  const follow = previous || next
  return (
    <Layout page="is-reader" focus={reader.focus} shortcuts={reader.setting}>
      <ReadingControls reader={reader} />
      <article
        className="reader-story hk-wrap"
        aria-labelledby="story-title"
        data-model={frontmatter.keycaps}
        itemScope
        itemType="https://schema.org/Article"
      >
        <Cover post={post} reader={reader} />
        <div className="page-grid">
          <Outline reader={reader} />
          <div
            className="prose"
            tabIndex="-1"
            id="story-body"
            ref={reader.body}
            itemProp="articleBody"
          >
            <Body
              blocks={readingBlocks}
              archiveYear={frontmatter.archived && frontmatter.iso.slice(0, 4)}
            />
            <div className="end-stamp" aria-hidden="true" />
            <div className="post-links" id="more-writing" tabIndex="-1">
              <a href="/#writing">
                <Icon name="back" />
                All writing
              </a>
              <a href="#story-title">
                Back to top <Icon name="top" />
              </a>
            </div>
          </div>
        </div>
      </article>
      {follow && (
        <nav className="continue hk-wrap" aria-label="Continue reading">
          <Link
            className="read-next"
            to={follow.fields.slug}
            rel={previous ? "prev" : "next"}
          >
            <span>{previous ? "Older post" : "Newer post"}</span>
            <strong>
              {follow.frontmatter.displayTitle || follow.frontmatter.title}
              <i>.</i>
            </strong>
            <Icon name="arrow" />
          </Link>
          {next && previous && (
            <Link className="read-newer" to={next.fields.slug} rel="next">
              <Icon name="back" />
              Newer post
              <span>
                {next.frontmatter.displayTitle || next.frontmatter.title}
              </span>
            </Link>
          )}
        </nav>
      )}
    </Layout>
  )
}

export default function Post({ data }) {
  return <Article key={data.post.fields.slug} {...data} />
}

export const Head = ({ data: { post } }) => (
  <Seo
    path={post.fields.slug}
    title={post.frontmatter.title}
    description={post.frontmatter.description || post.excerpt}
    date={post.frontmatter.iso}
  />
)

export const pageQuery = graphql`
  query BlogPostBySlug(
    $id: String!
    $previousPostId: String
    $nextPostId: String
  ) {
    post: markdownRemark(id: { eq: $id }) {
      fields {
        slug
      }
      excerpt(pruneLength: 165)
      timeToRead
      readingBlocks
      frontmatter {
        title
        displayTitle
        keycaps
        shortcuts
        archived
        description
        date(formatString: "MMM D, YYYY")
        iso: date(formatString: "YYYY-MM-DD")
      }
    }
    previous: markdownRemark(id: { eq: $previousPostId }) {
      ...AdjacentArticle
    }
    next: markdownRemark(id: { eq: $nextPostId }) {
      ...AdjacentArticle
    }
  }

  fragment AdjacentArticle on MarkdownRemark {
    fields {
      slug
    }
    frontmatter {
      title
      displayTitle
    }
  }
`
