import * as React from "react"
import { Link, graphql } from "gatsby"

import Layout, { ExternalLink, linkedin } from "../components/layout"
import Seo from "../components/seo"
import Icon from "../components/icon"
import KeyArt from "../components/key-art"
import Work, { QuickLinks } from "../components/home/work"
import Player from "../components/home/player"
import useInstrument, { notes } from "../components/home/use-instrument"
import { projects } from "../lib/projects"
import { useShortcuts, useShortcutSetting } from "../lib/keyboard"
import "../styles/home.css"

const modes = ["Home", "Lead", "Build", "Write", "Play"]

function Intro({ select, enabled }) {
  return (
    <>
      <p>
        I lead engineering teams at LinkedIn.
        <br className="wide" /> I also build things for fun. Like this keyboard.
      </p>
      <div className="hk-hint">
        <span>
          Tap a key {enabled && <span className="hk-or">or press</span>}
        </span>
        <div className="key-hints">
          {modes.slice(1).map((name, index) => (
            <button
              key={name}
              onClick={() => select(index + 1)}
              aria-label={index + 1 + " " + name}
            >
              {index + 1}
            </button>
          ))}
        </div>
      </div>
    </>
  )
}

function Lead() {
  return (
    <>
      <p>
        I’m a senior software engineering manager at LinkedIn. My teams build
        the systems that route customer requests to the people who can help.
      </p>
      <p>
        At Arkansas State University, I mentored graduate students while
        building mobile apps for the campus.
      </p>
      <div className="hk-twins">
        <Link to="/about/">
          My background <Icon name="arrow" />
        </Link>
        <ExternalLink href={linkedin}>LinkedIn</ExternalLink>
      </div>
    </>
  )
}

function Keyboard({ posts, enabled }) {
  const [mode, setMode] = React.useState(0)
  const playing = mode === 4
  const hero = React.useRef(null)
  const title = React.useRef(null)
  const instrument = useInstrument()

  function select(key) {
    if (key && playing) {
      instrument.record(key)
      return
    }

    if (key) instrument.hit(key)
    else instrument.stop()
    setMode(key)
    if (hero.current.getBoundingClientRect().top < 0) window.scrollTo(0, 0)
    requestAnimationFrame(() => title.current?.focus({ preventScroll: true }))
  }

  useShortcuts(event => {
    if (event.key === "Escape" && mode) select(0)
    else if (/^[1-4]$/.test(event.key)) {
      event.preventDefault()
      if (hero.current.getBoundingClientRect().bottom < 150)
        window.scrollTo(0, 0)
      select(Number(event.key))
    }
  }, enabled)

  const panel = ["intro", "story", "build", "write", "play"][mode]
  return (
    <div className="hk-wrap hk-hero" data-mode={mode} ref={hero}>
      <div className="hk-display">
        <section className={"hk-panel hk-" + panel} key={mode}>
          {mode !== 0 && (
            <button
              className="hk-back"
              onClick={() => select(0)}
              aria-keyshortcuts="Escape"
            >
              <Icon name="back" /> Home <kbd>esc</kbd>
            </button>
          )}
          <h1 tabIndex="-1" ref={title}>
            {mode ? (
              modes[mode]
            ) : (
              <>
                Roshan
                <br />
                Gautam
              </>
            )}
            <span>.</span>
          </h1>
          {mode === 0 && <Intro select={select} enabled={enabled} />}
          {mode === 1 && <Lead />}
          {mode === 2 && (
            <>
              <p>
                A few things I’ve made, from a code generator to a rendering
                engine.
              </p>
              <QuickLinks items={projects} section="projects" />
            </>
          )}
          {mode === 3 && (
            <>
              <p>Notes from building, breaking, and fixing software.</p>
              <QuickLinks items={posts} section="writing" />
            </>
          )}
          {playing && <Player instrument={instrument} />}
        </section>
      </div>
      <div className={playing ? "hk-object is-playing" : "hk-object"}>
        <KeyArt
          model="pad"
          active={instrument.pressed}
          label={
            playing
              ? "Play a note with each key. Escape returns home."
              : "Four interactive keys"
          }
        >
          {(style, key) => {
            const label =
              modes[key] + (playing ? ", play note " + notes[key - 1] : "")
            return (
              <button
                key={key}
                style={style}
                data-key={key}
                className={
                  "physical" + (instrument.pressed === key ? " hit" : "")
                }
                aria-label={label}
                aria-keyshortcuts={enabled ? String(key) : undefined}
                title={enabled ? label + " (" + key + ")" : label}
                onPointerDown={event => {
                  if (event.button === 0) instrument.hit(key)
                }}
                onClick={() => select(key)}
              >
                <span />
              </button>
            )
          }}
        </KeyArt>
      </div>
    </div>
  )
}

export default function Home({ data, location }) {
  const posts = data.allMarkdownRemark.nodes
  const shortcuts = useShortcutSetting()
  return (
    <Layout page="home" key={location.key} shortcuts={shortcuts}>
      <Keyboard posts={posts} enabled={shortcuts.enabled} />
      <Work posts={posts} />
    </Layout>
  )
}

export const Head = () => <Seo path="/" />

export const pageQuery = graphql`
  query HomePosts {
    allMarkdownRemark(sort: { frontmatter: { date: DESC } }) {
      nodes {
        fields {
          slug
        }
        frontmatter {
          date(formatString: "MMM D, YYYY")
          iso: date(formatString: "YYYY-MM-DD")
          title
          displayTitle
        }
      }
    }
  }
`
