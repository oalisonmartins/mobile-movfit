const path = require("node:path")
const { getDefaultConfig } = require("expo/metro-config")

const config = getDefaultConfig(__dirname)

const defaultResolveRequest = config.resolver.resolveRequest

// O ECharts/zrender fixam tslib@2.3.0, cuja entrada ESM ("./modules/index.js") faz `import tslib from "../tslib.js"`.
// Esse arquivo é UMD e marca `__esModule`, então o default import resolve para `undefined` no Metro.
// Apontamos direto para o build ESM pelo caminho do arquivo, já que o `exports` do pacote não expõe esse subpath.
config.resolver.resolveRequest = (context, moduleName, platform) => {
  if (moduleName === "tslib") {
    const tslibPath = require.resolve("tslib", { paths: [path.dirname(context.originModulePath)] })

    return { type: "sourceFile", filePath: path.join(path.dirname(tslibPath), "tslib.es6.js") }
  }

  return (defaultResolveRequest ?? context.resolveRequest)(context, moduleName, platform)
}

module.exports = config
