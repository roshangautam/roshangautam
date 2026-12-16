import * as React from "react"

const paths = {
  arrow: "M4 12h15m-6-6 6 6-6 6",
  back: "M20 12H5m6-6-6 6 6 6",
  down: "M12 4v16m-6-6 6 6 6-6",
  external: "M5 19 19 5M6 5h13v13",
  close: "m5 5 14 14M5 19 19 5",
  play: "M6 4v16l14-8z",
  stop: "M5 5h14v14H5z",
  undo: "M9 4 3 10l6 6M3 10h11a6 6 0 0 1 6 6v4",
  mail: "M3 5h18v14H3zM3 6l9 7 9-7",
  focus: "M3 9V4h5m8 0h5v5m0 6v5h-5m-8 0H3v-5M8 10h8M8 14h8",
  restore: "M2 9h6V3m8 0v6h6m0 6h-6v6m-8 0v-6H2",
  copy: "M8 8h13v13H8zM15 5V3H3v12h2",
  done: "m4 12 5 5L21 5",
  zoom: "M17.5 10.5a7 7 0 1 1-14 0 7 7 0 1 1 14 0M16 16l5 5M10.5 7v7M7 10.5h7",
  contents: "M8 5h13M8 12h9M8 19h13M3 5h.3M3 12h.3M3 19h.3",
  chevron: "m5 9 7 7 7-7",
  top: "M12 20V4m-7 7 7-7 7 7",
  terminal: "m4 5 7 7-7 7m9-1h7",
  layers: "M2 7l10-5 10 5-10 5zM2 12l10 5 10-5M2 17l10 5 10-5",
}

export default function Icon({ name }) {
  return (
    <svg
      className="icon"
      viewBox="0 0 24 24"
      aria-hidden="true"
      fill={name === "play" || name === "stop" ? "currentColor" : "none"}
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d={paths[name]} />
    </svg>
  )
}
