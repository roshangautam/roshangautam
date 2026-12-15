// query-string 6 expects a callable CommonJS export and decodes "+" as a space.
const decode = require("decode-uri-component").default

module.exports = value => decode(value.replace(/\+/g, " "))
