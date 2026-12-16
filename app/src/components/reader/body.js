import * as React from "react"
import Icon from "../icon"

const languages = {
  sh: "Terminal",
  bash: "Terminal",
  sbtshell: "Terminal",
  shell: "Terminal",
  yml: "YAML",
  yaml: "YAML",
  sql: "SQL",
  javascript: "JavaScript",
  php: "PHP",
}

function CodeBlock({ language, lines }) {
  const label = languages[language] || language || "Code"
  const code = React.useRef(null)
  const timer = React.useRef()
  const [status, setStatus] = React.useState("Copy")
  React.useEffect(() => () => clearTimeout(timer.current), [])

  async function copy() {
    const element = code.current
    try {
      await navigator.clipboard.writeText(element.textContent)
      setStatus("Copied")
    } catch {
      // Selection still works in browsers without clipboard permission.
      if (!element.isConnected) return
      window.getSelection()?.selectAllChildren(element)
      setStatus("Selected")
    }
    clearTimeout(timer.current)
    timer.current = setTimeout(() => setStatus("Copy"), 2200)
  }

  return (
    <div className={lines.length > 3 ? "snippet numbered" : "snippet"}>
      <div className="snippet-top">
        <span>
          <Icon name={label === "Terminal" ? "terminal" : "layers"} />
          {label}
        </span>
        <button
          className="copy"
          onClick={copy}
          data-done={status === "Copied" || undefined}
        >
          <Icon name={status === "Copied" ? "done" : "copy"} />
          <span aria-live="polite">{status}</span>
        </button>
      </div>
      <pre dir="ltr">
        <code ref={code}>
          {lines.map((html, i) => (
            <React.Fragment key={i}>
              {i > 0 && "\n"}
              <span
                className="code-row"
                dangerouslySetInnerHTML={{ __html: html }}
              />
            </React.Fragment>
          ))}
        </code>
      </pre>
    </div>
  )
}

function Screenshot({ src, alt, html }) {
  const modal = React.useRef(null)
  const [open, setOpen] = React.useState(false)
  const [actual, setActual] = React.useState(false)

  function enlarge(event) {
    if (
      event.altKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.metaKey ||
      !modal.current.showModal
    )
      return
    event.preventDefault()
    setOpen(true)
    setActual(false)
    modal.current.showModal()
  }

  return (
    <figure className="shot">
      <a
        href={src}
        className="zoom gatsby-resp-image-link"
        aria-label={"Enlarge " + alt}
        onClick={enlarge}
        aria-haspopup="dialog"
      >
        <span
          className="gatsby-resp-image-wrapper"
          dangerouslySetInnerHTML={{ __html: html }}
        />
        <span className="zoom-icon">
          <Icon name="zoom" />
        </span>
      </a>
      <figcaption>{alt}</figcaption>
      <dialog
        ref={modal}
        className="image-popup"
        aria-label={alt}
        onClose={() => setOpen(false)}
      >
        <div className="image-tools">
          <button
            className="view-size"
            onClick={() => setActual(!actual)}
            aria-pressed={actual}
          >
            <Icon name={actual ? "restore" : "zoom"} />
            {actual ? "Fit to screen" : "Actual size"}
          </button>
          <button
            className="close-image"
            onClick={() => modal.current.close()}
            aria-label="Close image"
          >
            <Icon name="close" />
          </button>
        </div>
        <div
          className={actual ? "image-viewport actual" : "image-viewport"}
          tabIndex={actual ? 0 : -1}
        >
          {open && <img src={src} alt={alt} />}
        </div>
        <p className="image-caption">{alt}</p>
      </dialog>
    </figure>
  )
}

export default function Body({ blocks, archiveYear }) {
  return (
    <>
      {archiveYear && (
        <aside className="archived">
          <b>From the archive · {archiveYear}</b>I wrote this in {archiveYear}.
          Tools, commands, and screenshots may have changed since then.
        </aside>
      )}
      {blocks.map((block, index) => {
        switch (block.type) {
          case "heading":
            return (
              <h2
                key={block.id}
                id={block.id}
                tabIndex="-1"
                dangerouslySetInnerHTML={{ __html: block.html }}
              />
            )
          case "code":
            return <CodeBlock key={index} {...block} />
          case "figure":
            return <Screenshot key={index} {...block} />
          default:
            return (
              <div
                key={index}
                className="prose-block"
                dangerouslySetInnerHTML={{ __html: block.html }}
              />
            )
        }
      })}
    </>
  )
}
