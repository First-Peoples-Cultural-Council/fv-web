const { merge } = require('webpack-merge')
const common = require('./webpack.common.js')
const corejsPackage = require('core-js/package.json')

module.exports = (env) => {
  return merge(common(env), {
    mode: 'production',
    devtool: 'source-map',
    optimization: {
      minimize: true,
    },
    module: {
      rules: [
        {
          test: /\.js?$/,
          exclude: /node_modules/,
          use: {
            loader: 'babel-loader',
            options: {
              presets: ['@babel/preset-react', '@babel/preset-env'],
              plugins: [
                [
                  'babel-plugin-polyfill-corejs3',
                  {
                    method: 'usage-global',
                    version: corejsPackage.version,
                  },
                ],
              ],
            },
          },
        },
      ],
    },
  })
}
