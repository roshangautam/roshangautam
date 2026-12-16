import * as React from "react"
import { Link } from "gatsby"
import Icon from "../icon"
import KeyArt from "../key-art"
import hotspots from "../hotspots.json"

function ChapterKeys({ model, targets, enabled }) {
  const [active, setActive] = React.useState(0)
  const art =
    Object.hasOwn(hotspots, model) && model !== "pad" ? model : "shell"
  return (
    <KeyArt
      model={art}
      active={active}
      label={
        enabled
          ? "Tap a key or press 1, 2 or 3 to jump to a section."
          : "Tap a key to jump to a section."
      }
      caption={active ? active + " · " + targets[active - 1].title : ""}
    >
      {(style, key) => (
        <a
          key={key}
          href={"#" + targets[key - 1].id}
          data-cap={key}
          style={style}
          aria-keyshortcuts={enabled ? String(key) : undefined}
          aria-label={"Jump to " + targets[key - 1].title}
          onPointerEnter={() => setActive(key)}
          onPointerLeave={() => setActive(0)}
          onFocus={() => setActive(key)}
          onBlur={() => setActive(0)}
        >
          <span />
        </a>
      )}
    </KeyArt>
  )
}

export function Cover({ post, reader }) {
  const { date, iso, displayTitle, title, keycaps } = post.frontmatter
  return (
    <header className="cover">
      <a href="/#writing" className="all-writing">
        <Icon name="back" /> All writing
      </a>
      <h1 id="story-title" tabIndex="-1" itemProp="headline">
        {displayTitle || title}
        <span className="dot">.</span>
      </h1>
      <div className="story-info">
        <Link
          to="/about/"
          className="author"
          itemProp="author"
          itemScope
          itemType="https://schema.org/Person"
        >
          <img width="36" height="36" alt="" src="/hotkeys/byline.webp" />
          <b itemProp="name">Roshan Gautam</b>
        </Link>
        <span className="story-date">
          <time dateTime={iso} itemProp="datePublished">
            {date}
          </time>
          <span>{Math.max(1, post.timeToRead)} min read</span>
        </span>
      </div>
      <ChapterKeys
        model={keycaps}
        targets={reader.targets}
        enabled={reader.setting.enabled}
      />
    </header>
  )
}
export function Outline({ reader }) {
  const { open, setOpen, sections, current, menu, toggle, targets, step } =
    reader
  const { enabled } = reader.setting
  const rail = React.useRef(null)

  React.useEffect(() => {
    if (!open) return
    function close(event) {
      if (!rail.current.contains(event.target)) setOpen(false)
    }
    document.addEventListener("pointerdown", close)
    document.addEventListener("focusin", close)
    return () => {
      document.removeEventListener("pointerdown", close)
      document.removeEventListener("focusin", close)
    }
  }, [open, setOpen])

  return (
    <div className="side">
      <div className={"rail" + (open ? " open" : "")} ref={rail}>
        <div className="rail-head">
          <span className="rail-title">On this page</span>
          <button
            className="contents"
            ref={menu}
            aria-controls="contents-list"
            aria-expanded={open}
            onClick={() => setOpen(!open)}
          >
            <Icon name="contents" />
            <span>
              {reader.started && current >= 0
                ? sections[current].title
                : "On this page"}
            </span>
            <Icon name="chevron" />
          </button>
          <button
            className="focus-mode"
            ref={toggle}
            onClick={reader.toggleFocus}
            aria-keyshortcuts={enabled ? "f" : undefined}
          >
            <Icon name="focus" />
            Focus{enabled && <kbd aria-hidden="true">F</kbd>}
          </button>
        </div>
        <nav aria-label="On this page" id="contents-list">
          {sections.map((section, i) => {
            const key = targets.indexOf(section) + 1
            return (
              <a
                key={section.id}
                href={"#" + section.id}
                aria-current={current === i ? "location" : undefined}
                onClick={() => setOpen(false)}
              >
                <span>{section.title}</span>
                {enabled && key > 0 && <kbd aria-hidden="true">{key}</kbd>}
              </a>
            )
          })}
        </nav>
        <div className="rail-actions">
          <div className="skip-sections">
            <button
              aria-label="Previous section"
              aria-keyshortcuts={enabled ? "k" : undefined}
              disabled={current <= 0 && reader.atTop}
              onClick={() => step(-1)}
            >
              <kbd>{enabled ? "K" : "↑"}</kbd>
            </button>
            <button
              aria-label="Next section"
              aria-keyshortcuts={enabled ? "j" : undefined}
              disabled={current === sections.length - 1}
              onClick={() => step(1)}
            >
              <kbd>{enabled ? "J" : "↓"}</kbd>
            </button>
            <span>Move by section</span>
          </div>
          <a className="return-top" href="#story-title">
            <Icon name="top" /> Back to top
          </a>
        </div>
      </div>
    </div>
  )
}

export function ReadingControls({ reader }) {
  return (
    <>
      <div className="progress" aria-hidden="true" ref={reader.progress} />
      {reader.focus && (
        <button
          ref={reader.exit}
          className="exit-focus"
          onClick={reader.toggleFocus}
          aria-keyshortcuts={reader.setting.enabled ? "f Escape" : "Escape"}
        >
          <Icon name="restore" /> Exit focus <kbd aria-hidden="true">esc</kbd>
        </button>
      )}
    </>
  )
}
