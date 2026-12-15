// Gatsby's filesystem and remote file helpers still use the v16 method names.
const { fileTypeFromBuffer, fileTypeFromFile } = require("file-type")

exports.fromBuffer = fileTypeFromBuffer
exports.fromFile = fileTypeFromFile
