import * as React from "react"
import { Link } from "gatsby"
import Icon from "./icon"

export const github = "https://github.com/roshangautam"
export const linkedin = "https://www.linkedin.com/in/roshangautam/"

export function ExternalLink({ href, children, ...props }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" {...props}>
      {children} <Icon name="external" />
      <span className="sr"> (opens in a new tab)</span>
    </a>
  )
}

function Logo() {
  return (
    <Link className="hk-logo" to="/" aria-label="RG/04 · Roshan Gautam home">
      <svg aria-hidden="true" viewBox="0 0 41 41" fill="currentColor">
        <rect width="18.5" height="18.5" rx="4.5" />
        <rect x="22" width="18.5" height="18.5" rx="4.5" fill="#374cff" />
        <rect y="22" width="18.5" height="18.5" rx="4.5" fill="#a4a5a2" />
        <rect
          x="22"
          y="22"
          width="18.5"
          height="18.5"
          rx="4.5"
          fill="#ff5125"
        />
      </svg>
      <b>
        RG<span>/</span>04
      </b>
    </Link>
  )
}

export default function Layout({ children, page, focus = false, shortcuts }) {
  return (
    <div
      className={["site", page, focus && "minimal"].filter(Boolean).join(" ")}
    >
      <a className="skip" href={page === "is-reader" ? "#story-body" : "#main"}>
        Skip to content
      </a>
      <header className="hk-nav hk-wrap">
        <Logo />
        <nav aria-label="Primary">
          <Link to="/about/">About</Link>
          <a href="/#projects">Projects</a>
          <a
            href="/#writing"
            aria-current={page === "is-reader" ? "page" : undefined}
          >
            Writing
          </a>
          <ExternalLink href={github} className="hk-github">
            GitHub
          </ExternalLink>
        </nav>
      </header>
      <main id="main" tabIndex="-1">
        {children}
      </main>
      <footer className="hk-wrap hk-foot">
        <span>© Roshan Gautam</span>
        {shortcuts && (
          <label className="shortcut-setting">
            <input
              type="checkbox"
              checked={shortcuts.enabled}
              onChange={shortcuts.toggle}
            />
            Letter and number shortcuts
          </label>
        )}
        <nav aria-label="Social links">
          <ExternalLink href={linkedin}>LinkedIn</ExternalLink>
          <ExternalLink href={github}>GitHub</ExternalLink>
          <a href="/rss.xml">
            RSS <Icon name="external" />
          </a>
        </nav>
      </footer>
    </div>
  )
}
