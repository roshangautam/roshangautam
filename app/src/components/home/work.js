import * as React from "react"
import { Link } from "gatsby"

import { ExternalLink } from "../layout"
import Icon from "../icon"
import { projects } from "../../lib/projects"

const filters = {
  selected: "Selected work",
  projects: "Projects",
  writing: "Writing",
}

function WorkLink({ item, quick = false }) {
  const project = Boolean(item.url)
  const title = project
    ? item.title
    : item.frontmatter.displayTitle || item.frontmatter.title
  const name = quick ? "item quick" : "item index"
  const content = quick ? (
    <>
      <b>{title}</b>
      {project && <small>{item.lang}</small>}
    </>
  ) : (
    <>
      <span className="ixcat">
        <i className={project ? "orange" : ""} />
        {project ? "Project" : "Writing"}
      </span>
      <strong>{title}</strong>
      <span className="ixnote">
        {project ? (
          item.lang
        ) : (
          <time dateTime={item.frontmatter.iso}>{item.frontmatter.date}</time>
        )}
      </span>
    </>
  )
  return project ? (
    <ExternalLink className={name} href={item.url} title={item.desc}>
      {content}
    </ExternalLink>
  ) : (
    <Link className={name} to={item.fields.slug}>
      {content}
      <Icon name="arrow" />
    </Link>
  )
}

export function QuickLinks({ items, section }) {
  return (
    <>
      {items.slice(0, 3).map(item => (
        <WorkLink key={item.url || item.fields.slug} item={item} quick />
      ))}
      <a href={"#" + section} className="hk-more">
        All {section} <Icon name="down" />
      </a>
    </>
  )
}

export default function Work({ posts }) {
  const [filter, setFilter] = React.useState(null)

  // Real fragments make filters shareable and keep Back/Forward native.
  React.useEffect(() => {
    const sync = () => {
      const key = window.location.hash.slice(1)
      setFilter(Object.hasOwn(filters, key) ? key : "selected")
    }
    sync()
    window.addEventListener("hashchange", sync)
    return () => window.removeEventListener("hashchange", sync)
  }, [])

  const selected = [
    posts[0],
    projects[0],
    projects[1],
    posts[1],
    projects[2],
    posts[2],
  ].filter(Boolean)
  const lists = { selected, projects, writing: posts }
  const active = filter || "selected"

  function rows(items) {
    return items.map(item => (
      <WorkLink key={item.url || item.fields.slug} item={item} />
    ))
  }

  return (
    <section className="hk-index hk-wrap" aria-labelledby="hk-index-title">
      <div className="hk-index-header">
        <h2 id="hk-index-title" aria-live="polite">
          {filters[active]}
          <span>.</span>
        </h2>
        <nav className="hk-filter" aria-label="Browse work">
          {Object.keys(filters).map(key => (
            <a
              key={key}
              href={"#" + key}
              id={key}
              aria-current={filter === key ? "true" : undefined}
            >
              {key === "selected" ? "Selected" : filters[key]}
            </a>
          ))}
        </nav>
      </div>
      <div className="work-list" key={active}>
        {rows(lists[active])}
        {!lists[active].length && <p>No posts yet.</p>}
      </div>
      <noscript>
        <section className="all-projects">
          <h2>
            Projects<span>.</span>
          </h2>
          {rows(projects)}
        </section>
        <section className="all-writing-list">
          <h2>
            Writing<span>.</span>
          </h2>
          {rows(posts)}
        </section>
      </noscript>
    </section>
  )
}
