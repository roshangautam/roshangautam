import * as React from "react"
import Icon from "../icon"
import { capacity, notes } from "./use-instrument"

export default function Player({ instrument }) {
  const { sequence, beat, sound, undo, toggleLoop, toggleSound } = instrument
  const count = sequence.length
  const looping = beat >= 0
  const label = count
    ? "Notes " + sequence.map(key => notes[key - 1]).join(", ")
    : "Eight empty notes"
  let status = count + " of " + capacity + " notes"
  if (looping) status = "Playing on repeat"
  else if (!count) status = "Tap a key to start"
  else if (count === capacity) status = "8 of 8 · New notes replace the oldest"

  return (
    <>
      <p>Use the four keys to make a tune. I’ll keep the last eight notes.</p>
      <div className="tape" role="img" aria-label={label}>
        {Array.from({ length: capacity }, (_, i) => (
          <span
            key={i}
            data-n={sequence[i]}
            className={i === beat ? "beat" : undefined}
          >
            {notes[sequence[i] - 1] || "·"}
          </span>
        ))}
      </div>
      <div className="playback">
        <button className="loop" onClick={toggleLoop} disabled={!count}>
          <Icon name={looping ? "stop" : "play"} /> {looping ? "Stop" : "Loop"}
        </button>
        <button
          className="undo"
          onClick={undo}
          disabled={!count}
          aria-label="Undo last note"
        >
          <Icon name="undo" /> Undo
        </button>
        <button
          className="mute"
          onClick={toggleSound}
          disabled={sound === "unavailable"}
          aria-pressed={sound === "on"}
        >
          Sound {sound}
        </button>
      </div>
      <span className="note-count" role="status">
        {status}
      </span>
    </>
  )
}
