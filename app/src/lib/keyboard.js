import { useEffect, useState } from "react"

const preference = "rg-character-shortcuts"

// Speech input and assistive software can generate unmodified keystrokes.
// Allow opting out without losing Escape, arrow keys or pointer controls.
export function useShortcutSetting() {
  const [enabled, setEnabled] = useState(true)
  useEffect(() => {
    try {
      setEnabled(localStorage.getItem(preference) !== "off")
    } catch {
      // Storage is optional in private browsing.
    }
  }, [])

  function toggle() {
    setEnabled(!enabled)
    try {
      localStorage.setItem(preference, enabled ? "off" : "on")
    } catch {
      // The setting still applies to this page.
    }
  }

  return { enabled, toggle }
}

// Keep native shortcuts, keyboard navigation and text input available.
export function useShortcuts(handler, enabled = true) {
  useEffect(() => {
    const keydown = event => {
      if (
        event.defaultPrevented ||
        event.repeat ||
        event.altKey ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.isComposing ||
        (!enabled && event.key.length === 1) ||
        event.target.closest?.(
          "textarea, input, select, [contenteditable], dialog[open]",
        )
      )
        return
      handler(event)
    }
    document.addEventListener("keydown", keydown)
    return () => document.removeEventListener("keydown", keydown)
  }, [handler, enabled])
}

export function reducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches
}
