const { merge } = require('webpack-merge')
const common = require('./webpack.common.js')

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
              envName: 'production',
              presets: [
                ['@babel/preset-react', { runtime: 'automatic' }],
                ['@babel/preset-env', { bugfixes: true }],
              ],
              plugins: [
                ['@babel/plugin-transform-runtime'],
                [
                  'babel-plugin-polyfill-corejs3',
                  { method: 'usage-global', version: '3.51' },
                ],
              ],
            },
          },
        },
      ],
    },
  })
}
