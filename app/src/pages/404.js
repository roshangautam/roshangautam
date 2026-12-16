import * as React from "react"
import { Link } from "gatsby"
import Layout from "../components/layout"
import Seo from "../components/seo"
import Icon from "../components/icon"
import "../styles/not-found.css"

export default function NotFoundPage() {
  return (
    <Layout page="not-found">
      <div className="hk-wrap missing">
        <div>
          <p>404 / Page not found</p>
          <h1>
            Wrong key<span>.</span>
          </h1>
          <nav aria-label="Find a page">
            <Link to="/">
              <Icon name="back" /> Home
            </Link>
            <a href="/#writing">
              All writing <Icon name="arrow" />
            </a>
          </nav>
        </div>
        <img width="1170" height="840" src="/hotkeys/caps-404.webp" alt="" />
      </div>
    </Layout>
  )
}

export const Head = () => <Seo title="Page not found" path="/404/" noIndex />
