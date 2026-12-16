import * as React from "react"
import { reducedMotion } from "../../lib/keyboard"

export const notes = ["C", "E", "G", "A"]
const frequencies = [261.63, 329.63, 392, 440]
export const capacity = 8

// A short bell-like note, made from a fundamental and two quiet overtones.
function chime(context, key) {
  const time = context.currentTime
  const envelope = context.createGain()
  envelope.gain.setValueAtTime(0.0001, time)
  envelope.gain.exponentialRampToValueAtTime(0.129, time + 0.009)
  envelope.gain.exponentialRampToValueAtTime(0.052, time + 0.085)
  envelope.gain.exponentialRampToValueAtTime(0.0001, time + 0.59)
  envelope.connect(context.destination)
  for (const [multiple, volume] of [
    [1, 1],
    [2, 0.22],
    [3.005, 0.08],
  ]) {
    const oscillator = context.createOscillator()
    const level = context.createGain()
    oscillator.frequency.value = frequencies[key - 1] * multiple
    level.gain.value = volume
    oscillator.connect(level).connect(envelope)
    oscillator.start(time)
    oscillator.stop(time + 0.61)
  }
}

export default function useInstrument() {
  const audio = React.useRef(null)
  const release = React.useRef()
  const timer = React.useRef()
  const muted = React.useRef(false)
  const [sound, setSound] = React.useState("on")
  const [sequence, setSequence] = React.useState([])
  const [beat, setBeat] = React.useState(-1)
  const [pressed, setPressed] = React.useState(0)

  const stop = React.useCallback(() => {
    clearInterval(timer.current)
    setBeat(-1)
  }, [])

  React.useEffect(() => {
    function onHide() {
      if (document.hidden) stop()
    }
    document.addEventListener("visibilitychange", onHide)
    window.addEventListener("pagehide", stop)
    window.addEventListener("hashchange", stop)
    return () => {
      document.removeEventListener("visibilitychange", onHide)
      window.removeEventListener("pagehide", stop)
      window.removeEventListener("hashchange", stop)
      clearInterval(timer.current)
      clearTimeout(release.current)
      audio.current?.close().catch(() => {})
      audio.current = null
    }
  }, [stop])

  function hit(key) {
    if (reducedMotion()) return
    clearTimeout(release.current)
    setPressed(key)
    release.current = setTimeout(() => setPressed(0), 180)
  }

  function unavailable() {
    muted.current = true
    setSound("unavailable")
  }

  function play(key) {
    hit(key)
    if (muted.current || document.hidden) return
    try {
      // Only create the audio graph after a user plays a note.
      const Engine = window.AudioContext || window.webkitAudioContext
      audio.current ??= new Engine()
      const context = audio.current
      if (context.state === "suspended") context.resume().catch(unavailable)
      chime(context, key)
    } catch {
      unavailable()
    }
  }

  function record(key) {
    stop()
    play(key)
    setSequence(previous => [...previous, key].slice(-capacity))
  }

  function toggleLoop() {
    if (beat >= 0) return stop()
    if (!sequence.length) return
    let position = 0
    function tick() {
      if (document.hidden) return stop()
      setBeat(position)
      play(sequence[position])
      position = (position + 1) % sequence.length
    }
    tick()
    timer.current = setInterval(tick, 375)
  }

  function undo() {
    stop()
    setSequence(previous => previous.slice(0, -1))
  }

  function toggleSound() {
    muted.current = !muted.current
    setSound(muted.current ? "off" : "on")
    if (muted.current) {
      // Closing discards any unfinished note instead of replaying it on unmute.
      audio.current?.close().catch(() => {})
      audio.current = null
    }
  }

  return {
    sequence,
    beat,
    pressed,
    sound,
    record,
    hit,
    stop,
    undo,
    toggleLoop,
    toggleSound,
  }
}
