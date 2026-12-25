const commonPaths = require('./common-paths');
const MiniCssExtractPlugin = require('mini-css-extract-plugin');

const config = {
  mode: 'production',
  entry: {
    app: [`${commonPaths.appEntry}/index.tsx`],
  },
  output: {
    filename: '[name].[chunkhash].js',
    path: commonPaths.outputPath,
    publicPath: '/',
  },
  devtool: false,
  module: {
    rules: [
      {
        test: /\.(png|jpe?g|git)$/,
        loader: 'file-loader',
        options: {
          name: `assets/[contenthash].[ext]`,
        },
      },
      {
        test: /\.module\.css$/,
        use: [
          {
            loader: MiniCssExtractPlugin.loader,
            options: {
              publicPath: 'assets/css/',
            },
          },
          {
            loader: 'css-loader',
            options: {
              modules: { namedExport: false },
            },
          },
          'postcss-loader',
        ],
      },
      {
        test: /\.css$/,
        exclude: /\.module\.css$/,
        use: [
          {
            loader: MiniCssExtractPlugin.loader,
            options: {
              publicPath: 'assets/css/',
            },
          },
          {
            loader: 'css-loader',
            options: {
              modules: false,
            },
          },
          'postcss-loader',
        ],
      },
    ],
  },
  optimization: {
    minimize: true,
    splitChunks: {
      cacheGroups: {
        vendor: {
          chunks: 'initial',
          test: 'vendor',
          name: 'vendor',
          enforce: true,
        },
      },
    },
  },
  plugins: [
    new MiniCssExtractPlugin({
      filename: 'css/styles.[fullhash].css',
    }),
  ],
};

module.exports = config;
