const { defineConfig } = require('@vue/cli-service')
module.exports = defineConfig({
  transpileDependencies: true,
  productionSourceMap: true,
  configureWebpack: {
    devtool: 'source-map'
  },
  css: {
    loaderOptions: {
      css: {
        url: {
          filter: (url) => {
            // Enable URL resolving for assets
            return !url.startsWith('/');
          }
        }
      }
    }
  }
})