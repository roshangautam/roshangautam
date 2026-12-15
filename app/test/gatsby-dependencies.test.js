const assert = require("node:assert/strict")
const { readFile } = require("node:fs/promises")
const { createRequire } = require("node:module")
const { test } = require("node:test")
const { promisify } = require("node:util")

// Resolve from each consumer so a nested install cannot bypass a compatibility layer.
const fromGatsby = createRequire(require.resolve("gatsby"))

test("Gatsby can match files synchronously and by callback", async () => {
  const glob = fromGatsby("glob")
  const match = promisify(glob)
  assert.ok(glob.hasMagic("*.png"))
  assert.ok(
    (await match("src/images/*.png")).includes("src/images/gatsby-icon.png"),
  )

  const pattern = "{gatsby-icon.png,profile-pic.jpeg}"
  const options = { cwd: "src/images", ignore: "*.jpeg" }
  assert.deepEqual(glob.sync(pattern, options), ["gatsby-icon.png"])
  assert.deepEqual(await match(pattern, options), ["gatsby-icon.png"])
})

test("Gatsby can identify images from disk and from a buffer", async () => {
  const fromCore = createRequire(fromGatsby.resolve("gatsby-core-utils"))
  const fromFilesystem = createRequire(
    require.resolve("gatsby-source-filesystem"),
  )
  const icon = "src/images/gatsby-icon.png"
  const png = { ext: "png", mime: "image/png" }
  assert.deepEqual(await fromCore("file-type").fromFile(icon), png)
  assert.deepEqual(
    await fromFilesystem("file-type").fromBuffer(await readFile(icon)),
    png,
  )
})

test("image query parameters preserve escaped plus signs and decode spaces", () => {
  const fromImages = createRequire(require.resolve("gatsby-remark-images"))
  const queryString = fromImages("query-string")
  const params = queryString.parse("alt=C%2B%2B+%26+Gatsby&width=630")
  assert.equal(params.alt, "C++ & Gatsby")
  assert.equal(params.width, "630")
})

test("Gatsby's GraphQL loaders can extract the home page query", async () => {
  const { loadDocuments } = fromGatsby("@graphql-tools/load")
  const { CodeFileLoader } = fromGatsby("@graphql-tools/code-file-loader")
  const documents = await loadDocuments("src/pages/index.js", {
    loaders: [
      new CodeFileLoader({
        noRequire: true,
        pluckConfig: { modules: [{ name: "gatsby", identifier: "graphql" }] },
      }),
    ],
  })
  assert.equal(documents[0].document.definitions[0].operation, "query")
})
