// Gatsby 5 and its plugins still call glob(pattern, [options], callback).
const { callbackify } = require("node:util")
const { glob } = require("glob")

module.exports = Object.assign(callbackify(glob), glob)
