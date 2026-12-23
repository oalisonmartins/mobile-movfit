const path = require("node:path")
const { getDefaultConfig } = require("expo/metro-config")

const config = getDefaultConfig(__dirname)

const defaultResolveRequest = config.resolver.resolveRequest

function resolveRequest(context, moduleName, platform) {
  if (moduleName === "tslib") {
    const tslibPath = require.resolve("tslib", { paths: [path.dirname(context.originModulePath)] })

    return { type: "sourceFile", filePath: path.join(path.dirname(tslibPath), "tslib.es6.js") }
  }

  return (defaultResolveRequest ?? context.resolveRequest)(context, moduleName, platform)
}

config.resolver.resolveRequest = resolveRequest

module.exports = config
