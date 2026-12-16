import * as React from "react"
import { Link } from "gatsby"

import Icon from "./icon"
import { useShortcuts, reducedMotion } from "../lib/keyboard"

const places = [
  {
    name: "Kathmandu",
    years: "2005 – 2009",
    image: "ktm",
    alt: "Kathmandu rooftops, a stupa and prayer flags against snowy mountains",
    intro:
      "I wrote tools in C and shell to keep telecom services running for five million people.",
    letter: (
      <>
        <p>
          Before I managed a team, I worked on keeping a telecom network running
          in Kathmandu. Five million subscribers relied on the services we
          looked after at ZTE.
        </p>
        <p>
          Some of my favorite things to build were small tools in C and shell.
          Years later, I was still{" "}
          <Link to="/automation-curl-bash/">
            writing about automating repetitive tasks
          </Link>
          .
        </p>
      </>
    ),
  },
  {
    name: "Arkansas",
    years: "2010 – 2017",
    image: "ar",
    alt: "An Arkansas campus with autumn trees, ducks and a clock tower",
    intro:
      "I built mobile apps for Arkansas State University and mentored graduate students.",
    letter: (
      <>
        <p>
          At Arkansas State University, I worked on both sides of the screen. I
          built Smart Campus apps for iOS and Android and the API that served
          them.
        </p>
        <p>
          I also mentored graduate students. Years before my first management
          role, I was already making room in my day to help other people build
          software.
        </p>
      </>
    ),
  },
  {
    name: "Bay Area",
    years: "2017 – Present",
    image: "sf",
    alt: "The Golden Gate Bridge over sailboats and the San Francisco skyline at sunset",
    intro:
      "I lead engineering teams at LinkedIn. I still write code to make the tools I wish I had.",
    letter: (
      <>
        <p>
          In 2017 I joined LinkedIn as an engineer working on customer support.
          Two years later I started managing engineers. Today my teams build the
          tools that help a support request find the right person.
        </p>
        <p>
          I still like seeing how far I can get with an hour and a blank editor.
          One of those experiments became{" "}
          <Link to="/building-ai-powered-app/">Life Manager</Link>.
        </p>
      </>
    ),
  },
]

function View({ place, stamp = false }) {
  const src = "/postcards/" + place.image
  return (
    <img
      width="2560"
      height="1078"
      src={src + ".webp"}
      alt={stamp ? "" : place.alt}
      srcSet={src + "-small.webp 1280w, " + src + ".webp 2560w"}
      sizes="(max-width: 650px) 150vw, 100vw"
      fetchPriority={stamp ? "auto" : "high"}
    />
  )
}

function Postmark({ place, index }) {
  return (
    <div className="card-right" aria-hidden="true">
      <div className="postage">
        <div className="postage-art">
          <View place={place} stamp />
        </div>
        <span>RG / 0{index + 1}</span>
      </div>
      <svg viewBox="0 0 180 100" className="postmark">
        <defs>
          <path id="ring" d="M50 50m-34 0a34 34 0 1 1 68 0a34 34 0 1 1-68 0" />
        </defs>
        <circle
          cx="50"
          cy="50"
          r="44"
          stroke="currentColor"
          strokeWidth="1.9"
          fill="none"
        />
        <circle cx="50" cy="50" r="27" stroke="currentColor" fill="none" />
        <text fill="currentColor" fontSize="10" letterSpacing="2.5">
          <textPath href="#ring">R. GAUTAM * REVERIES *</textPath>
        </text>
        <text
          fill="currentColor"
          textAnchor="middle"
          x="50"
          y="55"
          fontSize="15"
        >
          {place.years.slice(0, 4)}
        </text>
        <path
          stroke="currentColor"
          fill="none"
          strokeWidth="2"
          d="M98 33q15 8 39 0t44 0M98 44q15 8 39 0t44 0M98 55q15 8 39 0t44 0M98 66q15 8 39 0t44 0"
        />
      </svg>
      <p>To the curious reader</p>
      <i />
      <i />
    </div>
  )
}

export default function Postcards() {
  const [index, setIndex] = React.useState(places.length - 1)
  const [back, setBack] = React.useState(false)
  const card = React.useRef(null)
  const greeting = React.useRef(null)
  const read = React.useRef(null)
  const route = React.useRef(null)
  const start = React.useRef(null)
  const place = places[index]
  const from = place.name === "Bay Area" ? "the Bay Area" : place.name

  function reveal() {
    if (card.current.getBoundingClientRect().top < -40) {
      window.scrollTo({
        top: 0,
        behavior: reducedMotion() ? "instant" : "smooth",
      })
    }
  }

  function turn() {
    setBack(!back)
    requestAnimationFrame(() => {
      const target = back ? read : greeting
      target.current?.focus({ preventScroll: true })
    })
    reveal()
  }

  function choose(i, keepSide, focus = false) {
    const next = (i + places.length) % places.length
    setIndex(next)
    if (!keepSide) setBack(false)
    if (focus) route.current.children[next].focus({ preventScroll: true })
    reveal()
  }

  useShortcuts(event => {
    if (card.current.getBoundingClientRect().bottom < 30) return
    if (event.key === "Escape" && back) turn()
    if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
      event.preventDefault()
      choose(
        index + (event.key === "ArrowRight" ? 1 : -1),
        true,
        route.current.contains(event.target),
      )
    }
  })

  function swipe(event) {
    if (!start.current || !event.changedTouches.length) return
    const dx = event.changedTouches[0].clientX - start.current.clientX
    const dy = event.changedTouches[0].clientY - start.current.clientY
    if (Math.abs(dx) > 55 && Math.abs(dx) > 1.8 * Math.abs(dy))
      choose(index + (dx > 0 ? -1 : 1), true)
    start.current = null
  }

  return (
    <section className="pc-top" aria-label="My journey">
      <div
        className="postcard"
        ref={card}
        onTouchStart={event => {
          start.current = event.touches.length === 1 ? event.touches[0] : null
        }}
        onTouchEnd={swipe}
        onTouchCancel={() => {
          start.current = null
        }}
      >
        <div className="pc-front" hidden={back}>
          <div className="pc-words pc-wrap">
            <h1>
              Roshan <em>Gautam</em>
              <span>.</span>
            </h1>
            <p aria-live="polite">{place.intro}</p>
            <button
              className="turn"
              onClick={turn}
              ref={read}
              aria-label={"Read the postcard from " + from}
            >
              <Icon name="mail" /> <span>Read the postcard</span>
            </button>
          </div>
          <div className="pc-pictures" key={index}>
            <View place={place} />
          </div>
        </div>
        {back && (
          <div className="pc-reverse">
            <div className="card-stock">
              <div className="card-left">
                <div className="pc-date">{place.years}</div>
                <h1 ref={greeting} tabIndex="-1" aria-live="polite">
                  Hello from {from}.
                </h1>
                {place.letter}
                <em>Roshan</em>
              </div>
              <Postmark place={place} index={index} />
              <button
                className="turn return-card"
                onClick={turn}
                aria-keyshortcuts="Escape"
              >
                <Icon name="back" /> <span>See the view</span>
              </button>
            </div>
          </div>
        )}
      </div>
      <div className="pc-route">
        <div className="pc-wrap route-inner">
          <h2>My journey</h2>
          <div
            className="route-buttons"
            ref={route}
            role="group"
            aria-label="Choose a place to change the postcard"
          >
            {places.map((p, i) => (
              <button
                key={p.image}
                onClick={() => choose(i, false)}
                aria-pressed={i === index}
              >
                <i />
                <span>
                  {p.name}
                  <small>{p.years}</small>
                </span>
              </button>
            ))}
          </div>
          <div className="pc-arrows">
            <button
              onClick={() => choose(index - 1, true)}
              aria-label="Previous place"
              aria-keyshortcuts="ArrowLeft"
            >
              <Icon name="back" />
            </button>
            <button
              onClick={() => choose(index + 1, true)}
              aria-label="Next place"
              aria-keyshortcuts="ArrowRight"
            >
              <Icon name="arrow" />
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
