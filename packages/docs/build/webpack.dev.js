const commonPaths = require('./common-paths');
const webpack = require('webpack');
const port = process.env.PORT || 38888;

const config = {
  mode: 'development',
  entry: {
    app: `${commonPaths.appEntry}/index.tsx`,
  },
  output: {
    filename: '[name].[fullhash].js',
    publicPath: '/',
  },
  devtool: 'eval',
  module: {
    rules: [
      {
        test: /\.(png|jpe?g|git)$/,
        loader: 'file-loader',
        options: {
          name: `[contenthash].[ext]`,
        },
      },
      {
        test: /\.module\.css$/,
        use: [
          'style-loader',
          {
            loader: 'css-loader',
            options: {
              modules: { namedExport: false },
              sourceMap: true,
            },
          },
        ],
      },
      {
        test: /\.css$/,
        exclude: /\.module\.css$/,
        use: [
          'style-loader',
          {
            loader: 'css-loader',
            options: {
              modules: false,
              sourceMap: true,
            },
          },
        ],
      },
    ],
  },
  plugins: [new webpack.HotModuleReplacementPlugin()],
  devServer: {
    // 웹팩서버
    host: 'localhost',
    port: port,
    historyApiFallback: { rewrites: [{ from: /^\/(?:blocks|ai-command)\/?$/, to: '/index.html' }] },
    open: true,
    hot: true,
    static: require('path').resolve(__dirname, '../public'),
  },
};

module.exports = config;
