const { parseFragment, serialize, serializeOuter } = require("parse5")

const attribute = (node, name) =>
  node.attrs?.find(attr => attr.name === name)?.value

const hasClass = (node, name) =>
  attribute(node, "class")?.split(/\s+/).includes(name)

const textContent = node =>
  node.value ?? (node.childNodes || []).map(textContent).join("")

// A single Prism token (a comment or string, for example) may span several
// lines. Reopen its ancestors on each line so wrapping doesn't break colors.
function splitLines(node) {
  if (node.nodeName === "#text") {
    return node.value.split("\n").map(value => ({ ...node, value }))
  }
  const lines = [{ ...node, childNodes: [] }]
  for (const child of node.childNodes || []) {
    splitLines(child).forEach((part, i) => {
      if (i) lines.push({ ...node, childNodes: [] })
      lines.at(-1).childNodes.push(part)
    })
  }
  return lines
}

function screenshot(node) {
  if (node.tagName !== "p") return
  // Only a standalone Gatsby image should become a figure. Preserve the
  // original link as a functional fallback when JavaScript is unavailable.
  const children = node.childNodes.filter(
    n => n.nodeName !== "#text" || n.value.trim(),
  )
  if (children.length !== 1) return
  const wrapper = children[0]
  if (!hasClass(wrapper, "gatsby-resp-image-wrapper")) return
  const link = wrapper.childNodes.find(n =>
    hasClass(n, "gatsby-resp-image-link"),
  )
  if (!link || !attribute(link, "href")) return
  const img = link.childNodes.find(n => n.tagName === "img")
  if (!img) return
  return {
    type: "figure",
    html: serialize(link),
    src: attribute(link, "href"),
    alt: attribute(img, "alt") || "Article image",
  }
}

function readingBlocks(markup) {
  const ids = new Set([
    "main",
    "story-body",
    "story-title",
    "more-writing",
    "contents-list",
  ])
  const blocks = []
  for (const node of parseFragment(markup).childNodes) {
    if (node.nodeName === "#text" && !node.value.trim()) continue
    if (node.tagName === "h2") {
      const title = textContent(node).trim()
      const base =
        title
          .toLowerCase()
          .replace(/['’]/g, "")
          .replace(/[^\p{L}\p{N}]+/gu, "-")
          .replace(/^-|-$/g, "") || "section"
      let id = base
      for (let count = 2; ids.has(id); count++) id = base + "-" + count
      ids.add(id)
      blocks.push({ type: "heading", id, title, html: serialize(node) })
      continue
    }
    if (hasClass(node, "gatsby-highlight")) {
      const pre = node.childNodes.find(n => n.tagName === "pre")
      const code = pre?.childNodes.find(n => n.tagName === "code")
      if (code) {
        blocks.push({
          type: "code",
          language: attribute(node, "data-language"),
          lines: splitLines(code).map(line => serialize(line)),
        })
        continue
      }
    }
    blocks.push(
      screenshot(node) || { type: "html", html: serializeOuter(node) },
    )
  }
  return blocks
}

// Feed readers often strip CSS, so use an ordinary linked image in place of
// Gatsby's positioned image and placeholder. Resolve links against the post.
function feedHtml(markup, url) {
  const fragment = parseFragment(markup)
  function visit(node) {
    if (hasClass(node, "gatsby-resp-image-wrapper")) {
      const link = node.childNodes.find(n =>
        hasClass(n, "gatsby-resp-image-link"),
      )
      const image = link?.childNodes.find(n => n.tagName === "img")
      if (image) {
        node = link
        link.childNodes = [image]
        image.attrs = image.attrs.filter(attr =>
          ["alt", "src", "title"].includes(attr.name),
        )
      }
    }
    for (const attr of node.attrs || []) {
      if (attr.name === "href" || attr.name === "src")
        attr.value = new URL(attr.value, url).href
    }
    if (node.childNodes) node.childNodes = node.childNodes.map(visit)
    return node
  }
  return serialize(visit(fragment))
}

module.exports = { readingBlocks, feedHtml }
