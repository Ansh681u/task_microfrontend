const HtmlWebpackPlugin = require("html-webpack-plugin");
const { ModuleFederationPlugin } = require("webpack").container;
const path = require('path');

module.exports = {
  entry: "./src/index.tsx",
  mode: "development",
  devtool: "source-map",
  devServer: {
    port: 3001,
    open: true,
    hot: true,
    historyApiFallback: true,
    static: { directory: path.join(__dirname, 'public') },
    headers: { "Access-Control-Allow-Origin": "*" },
    client: {
      overlay: false,
      webSocketURL: { pathname: '/ws', hostname: 'localhost', port: 3001, protocol: 'ws' }
    }
  },
  output: {
    path: path.resolve(__dirname, 'dist'),
    publicPath: "auto",
    clean: true
  },
  resolve: { extensions: [".tsx", ".ts", ".jsx", ".js"] },
  module: {
    rules: [
      {
        test: /\.tsx?$/,
        use: { loader: "ts-loader", options: { transpileOnly: true } },
        exclude: /node_modules/
      }
    ]
  },
  plugins: [
    new ModuleFederationPlugin({
      name: "chat",
      filename: "remoteEntry.js",
      exposes: {
        "./bootstrap": "./src/bootstrap"
      },
      shared: {
        react: { singleton: true, eager: true, requiredVersion: false },
        "react-dom": { singleton: true, eager: true, requiredVersion: false }
      }
    }),
    new HtmlWebpackPlugin({ template: "./public/index.html" })
  ]
};