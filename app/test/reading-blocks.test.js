const assert = require("node:assert/strict")
const { test } = require("node:test")
const { parseFragment } = require("parse5")
const { readingBlocks, feedHtml } = require("../src/lib/reading-blocks")

test("article headings have readable, unique fragments and retain inline markup", () => {
  const blocks = readingBlocks(`
    <h2>What’s <em>next</em>?</h2>
    <p>Ordinary text &amp; a <a href="#end">link</a>.</p>
    <h2>What’s next</h2>
    <h2>What’s next 2</h2>
    <h2>Story body</h2>
    <h2>Déjà vu</h2>
    <h2>…</h2>
  `)
  assert.deepEqual(blocks[0], {
    type: "heading",
    title: "What’s next?",
    id: "whats-next",
    html: "What’s <em>next</em>?",
  })
  assert.equal(
    blocks[1].html,
    '<p>Ordinary text &amp; a <a href="#end">link</a>.</p>',
  )
  assert.deepEqual(
    blocks.slice(2).map(block => block.id),
    ["whats-next-2", "whats-next-2-2", "story-body-2", "déjà-vu", "section"],
  )
})

test("multi-line Prism tokens produce balanced lines with identical copy text", () => {
  const [block] =
    readingBlocks(`<div class="gatsby-highlight" data-language="js"><pre><code><span class="token comment">/* hello
<span class="token tag">a &lt; b
and b &gt; c</span> */

</span>  return 1;</code></pre></div>`)
  assert.equal(block.type, "code")
  assert.equal(block.language, "js")
  assert.equal(block.lines.length, 5)
  assert.equal(
    block.lines[1],
    '<span class="token comment"><span class="token tag">a &lt; b</span></span>',
  )
  const text = n => n.value ?? n.childNodes.map(text).join("")
  assert.equal(
    text(parseFragment(block.lines.join("\n"))),
    "/* hello\na < b\nand b > c */\n\n  return 1;",
  )
})

test("only standalone responsive images with an original file get a zoom control", () => {
  const image =
    '<span class="gatsby-resp-image-wrapper"><a class="gatsby-resp-image-link" href="/original.png"><span></span><img src="/tiny.png" alt="Chart &amp; table" srcset="/medium.png 800w"></a></span>'
  const [figure, inline, plain] = readingBlocks(
    `<p>${image}</p><p>Before ${image} after</p><p><img src="/tiny.png" alt="thumbnail"></p>`,
  )
  assert.equal(figure.type, "figure")
  assert.equal(figure.alt, "Chart & table")
  assert.equal(figure.src, "/original.png")
  assert.match(figure.html, /srcset="\/medium.png 800w"/)
  assert.doesNotMatch(figure.html, /<a /)
  assert.equal(inline.type, "html")
  assert.match(inline.html, /Before .* after/)
  assert.equal(plain.type, "html")

  const feed = feedHtml(image, "https://example.com/article/")
  assert.match(feed, /href="https:\/\/example.com\/original.png"/)
  assert.match(feed, /src="https:\/\/example.com\/tiny.png"/)
  assert.match(feed, /alt="Chart &amp; table"/)
  assert.doesNotMatch(feed, /srcset|<span/)
})

test("feed links work from another domain and examples stay literal", () => {
  const html =
    '<p><a href="part-two">More</a><code>&lt;img src="/sample"&gt;</code></p>'
  assert.equal(
    feedHtml(html, "https://example.com/post/"),
    html.replace('href="part-two"', 'href="https://example.com/post/part-two"'),
  )
})

test("posts with no sections or nonstandard markup keep their content", () => {
  assert.deepEqual(readingBlocks(""), [])
  const html = '<div class="gatsby-highlight"><pre>untagged</pre></div>'
  assert.deepEqual(readingBlocks(html), [{ type: "html", html }])
  assert.equal(
    readingBlocks("<blockquote><h2>A quotation</h2></blockquote>")[0].type,
    "html",
  )
})
