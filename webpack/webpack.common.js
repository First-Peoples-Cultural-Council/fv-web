const webpack = require('webpack')
const HtmlWebpackPlugin = require('html-webpack-plugin')
const CompressionPlugin = require('compression-webpack-plugin')
const path = require('path')
const Dotenv = require('dotenv-webpack')
const corejsPackage = require('core-js/package.json')

module.exports = (env) => {
  return {
    cache: {
      compression: 'gzip',
      type: 'filesystem',
      cacheDirectory: path.resolve(__dirname, '.node-cache'),
      name: 'build-cache',
      maxAge: 43200000,
    },
    entry: './src/index',
    resolve: {
      alias: {
        favicons: path.resolve(__dirname, '..', 'src', 'assets', 'favicons'),
        images: path.resolve(__dirname, '..', 'src', 'assets', 'images'),
        assets: path.resolve(__dirname, '..', 'src', 'assets'),
        common: path.resolve(__dirname, '..', 'src', 'common'),
        components: path.resolve(__dirname, '..', 'src', 'components'),
        context: path.resolve(__dirname, '..', 'src', 'context'),
        services: path.resolve(__dirname, '..', 'src', 'services'),
        src: path.resolve(__dirname, '..', 'src'),
        // Build/Deploy
        distFonts: path.resolve(__dirname, '..', 'dist', 'assets', 'fonts'),
        distScripts: path.resolve(__dirname, '..', 'dist', 'assets', 'js'),
        distImages: path.resolve(__dirname, '..', 'dist', 'assets', 'images'),
        distFavicons: path.resolve(
          __dirname,
          '..',
          'dist',
          'assets',
          'favicons',
        ),
        distServer: path.resolve(__dirname, '..', 'dist', 'server.js'),
        dist: path.resolve(__dirname, '..', 'dist'),
      },
      extensions: ['.jsx', '.js', '.json'],
    },
    // https://webpack.js.org/configuration/performance/
    performance: {
      hints: 'warning',
    },
    output: {
      filename: '[name].[contenthash].js',
      path: path.resolve(__dirname, '..', 'dist'),
      module: true,
      clean: true,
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
                '@babel/transform-runtime',
                [
                  'babel-plugin-polyfill-corejs3',
                  {
                    method: 'usage-pure',
                    version: corejsPackage.version,
                  },
                ],
              ],
            },
          },
        },
        {
          test: /\.css$/i,
          use: ['style-loader', 'css-loader', 'postcss-loader'],
        },
        {
          test: /\.(png|svg|jpg|jpeg|gif|webp)$/i,
          type: 'asset/resource',
        },
        {
          test: /\.(ttf|eot|woff|woff2)$/,
          type: 'asset/resource',
        },
      ],
    },
    plugins: [
      new CompressionPlugin(),
      new Dotenv({
        path: path.resolve(__dirname, '../.env'),
      }),
      new webpack.DefinePlugin({
        'process.env.API_URL_OVERRIDE': JSON.stringify(env.API_URL || ''),
      }),
      new HtmlWebpackPlugin({
        template: './public/index.html',
        minify: {
          collapseWhitespace: true,
        },
      }),
    ],
  }
}
