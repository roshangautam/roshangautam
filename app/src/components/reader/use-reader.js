import * as React from "react"
import { flushSync } from "react-dom"
import {
  reducedMotion,
  useShortcuts,
  useShortcutSetting,
} from "../../lib/keyboard"

// Short notes can have fewer than three headings. Their keys still provide
// useful jumps without requiring frontmatter or invented chapter headings.
function outline(blocks) {
  const sections = blocks.filter(block => block.type === "heading")
  if (!sections.length)
    return [
      { id: "story-title", title: "Title" },
      { id: "story-body", title: "Article" },
      { id: "more-writing", title: "More writing" },
    ]
  if (sections.length < 3)
    sections.unshift({ id: "story-body", title: "Introduction" })
  if (sections.length < 3)
    sections.push({ id: "more-writing", title: "More writing" })
  return sections
}

function jump(id) {
  const destination = document.getElementById(id)
  if (!destination) return
  if (window.location.hash !== "#" + encodeURIComponent(id)) {
    window.location.hash = id
  } else {
    destination.scrollIntoView({
      behavior: reducedMotion() ? "instant" : "smooth",
    })
  }
  destination.focus({ preventScroll: true })
}

export default function useReader(blocks, shortcuts) {
  const setting = useShortcutSetting()
  const sections = React.useMemo(() => outline(blocks), [blocks])
  const targets = React.useMemo(() => {
    const chosen = shortcuts?.map(n => sections[n - 1])
    if (
      chosen?.length === 3 &&
      chosen.every(Boolean) &&
      new Set(chosen).size === 3
    )
      return chosen
    return [
      sections[0],
      sections[Math.floor(sections.length / 2)],
      sections.at(-1),
    ]
  }, [shortcuts, sections])
  const [focus, setFocus] = React.useState(false)
  const [open, setOpen] = React.useState(false)
  // On a post without headings the title itself is the first outline entry.
  const coverIndex = sections[0].id === "story-title" ? 0 : -1
  const [current, setCurrent] = React.useState(coverIndex)
  const [started, setStarted] = React.useState(false)
  const [atTop, setAtTop] = React.useState(true)
  const progress = React.useRef(null)
  const body = React.useRef(null)
  const toggle = React.useRef(null)
  const exit = React.useRef(null)
  const menu = React.useRef(null)

  React.useEffect(() => {
    const headings = sections.map(section =>
      document.getElementById(section.id),
    )
    let frame
    function update() {
      frame = null
      const offset = window.innerWidth <= 990 ? 90 : 62
      const box = body.current.getBoundingClientRect()
      const distance = Math.max(1, box.height - window.innerHeight + offset)
      const fraction = Math.min(1, Math.max(0, (offset - box.top) / distance))
      progress.current.style.setProperty("--scroll", fraction.toFixed(5))
      let index = coverIndex
      const bottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 3
      headings.forEach((heading, i) => {
        const top = heading.getBoundingClientRect().top
        if (top <= offset + 20 || bottom) index = i
      })
      // Several short final sections can share the same scroll position.
      if (bottom) {
        const linked = headings.findIndex(
          el =>
            "#" + encodeURIComponent(el.id) === window.location.hash &&
            el.getBoundingClientRect().top >= 0,
        )
        if (linked >= 0) index = linked
      }
      setStarted(box.top < -8)
      setAtTop(window.scrollY <= 8)
      setCurrent(index)
    }
    function schedule() {
      if (!frame) frame = requestAnimationFrame(update)
    }
    update()
    const resize = new ResizeObserver(schedule)
    resize.observe(body.current)
    window.addEventListener("scroll", schedule)
    window.addEventListener("resize", schedule)
    window.addEventListener("hashchange", schedule)
    return () => {
      resize.disconnect()
      window.removeEventListener("scroll", schedule)
      window.removeEventListener("resize", schedule)
      window.removeEventListener("hashchange", schedule)
      cancelAnimationFrame(frame)
    }
  }, [sections, coverIndex])

  function toggleFocus() {
    // Anchor to actual prose, even when the outlines change the page height.
    const nearTop = window.scrollY < 30
    const anchor =
      Array.from(body.current.children).find(
        el => el.getBoundingClientRect().bottom >= window.innerHeight * 0.28,
      ) || body.current.lastElementChild
    const top = anchor.getBoundingClientRect().top
    flushSync(() => {
      setOpen(false)
      setFocus(!focus)
    })
    const target = window.scrollY + anchor.getBoundingClientRect().top - top
    window.scrollTo({
      top: nearTop ? 0 : Math.max(0, target),
      behavior: "instant",
    })
    const button = focus ? toggle.current : exit.current
    button.focus({ preventScroll: true })
  }

  function step(delta) {
    setOpen(false)
    if (current <= 0 && delta < 0) {
      if (!atTop) jump("story-title")
    } else if (sections[current + delta]) jump(sections[current + delta].id)
  }

  useShortcuts(event => {
    const key = event.key.toLowerCase()
    if (key === "escape" && open) {
      setOpen(false)
      menu.current.focus({ preventScroll: true })
    } else if (key === "f" || (key === "escape" && focus)) {
      toggleFocus()
    } else if (key === "j" || key === "k") {
      step(key === "j" ? 1 : -1)
    } else if (/^[1-3]$/.test(key)) {
      setOpen(false)
      jump(targets[Number(key) - 1].id)
    } else return
    event.preventDefault()
  }, setting.enabled)
  return {
    sections,
    targets,
    focus,
    open,
    setOpen,
    current,
    started,
    atTop,
    progress,
    body,
    toggle,
    exit,
    menu,
    step,
    toggleFocus,
    setting,
  }
}
