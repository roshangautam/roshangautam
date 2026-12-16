import * as React from "react"
import { reducedMotion } from "../lib/keyboard"
import hotspots from "./hotspots.json"

// The polygons come from the same camera as the rendered keys. Percentages
// keep their clickable areas aligned as the illustration scales.
export default function KeyArt({ model, active, children, label, caption }) {
  const pad = model === "pad"
  const path = "/hotkeys/" + (pad ? "pad" : "caps-" + model)
  const keys = hotspots[model]
  const [ready, setReady] = React.useState([])
  const rest = React.useRef(null)

  React.useEffect(() => {
    if (reducedMotion() || navigator.connection?.saveData) return
    const primary = rest.current
    let frames = []
    // Don't compete with the main image or flash an unloaded frame.
    function warm() {
      frames = keys.map((_, i) => {
        const image = new Image()
        image.fetchPriority = "low"
        const src = path + "-" + (i + 1) + ".webp"
        image.onload = () => setReady(loaded => [...loaded, src])
        image.src = src
        return image
      })
    }
    if (primary.complete) warm()
    else primary.addEventListener("load", warm, { once: true })
    return () => {
      primary.removeEventListener("load", warm)
      frames.forEach(image => {
        image.onload = null
      })
    }
  }, [path, keys])

  const frame = path + "-" + active + ".webp"
  return (
    <div
      className={pad ? "instrument" : "cover-art"}
      role="group"
      aria-label={label}
    >
      <img
        ref={rest}
        width={pad ? 1340 : 1170}
        height={pad ? 1206 : 840}
        alt=""
        fetchPriority="high"
        src={ready.includes(frame) ? frame : path + ".webp"}
        draggable="false"
      />
      {keys.map((style, index) => children(style, index + 1))}
      {caption && (
        <span className="hover-caption" aria-hidden="true">
          {caption}
        </span>
      )}
    </div>
  )
}
