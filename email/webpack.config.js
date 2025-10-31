const HtmlWebpackPlugin = require("html-webpack-plugin");
const { ModuleFederationPlugin } = require("webpack").container;
const path = require('path');

module.exports = {
  entry: "./src/index.tsx",
  mode: "development",
  devtool: "source-map",
 devServer: {
  port: 3002,
  open: true,
  hot: true,
  historyApiFallback: true,
  static: { directory: path.join(__dirname, 'public') },
  headers: { "Access-Control-Allow-Origin": "*" },
  client: {
    overlay: false, // disable overlay injection into remoteEntry
    webSocketURL: { pathname: '/ws', hostname: 'localhost', port: 3002, protocol: 'ws' }
  }
},
output: {
  path: path.resolve(__dirname, 'dist'),
  publicPath: "auto",
  clean: true
},
  resolve: { 
    extensions: [".tsx", ".ts", ".jsx", ".js"] 
  },
  module: { 
    rules: [
      { 
        test: /\.tsx?$/, 
        use: "ts-loader",
        exclude: /node_modules/ 
      }
    ]
  },
  plugins: [
    new ModuleFederationPlugin({
      name: "email",
      filename: "remoteEntry.js",
      exposes: {
        "./App": "./src/App"
      },
      shared: [
        {
          react: { 
            singleton: true,
            requiredVersion: false,
            eager: true
          },
          "react-dom": { 
            singleton: true,
            requiredVersion: false,
            eager: true
          }
        }
      ]
    }),
    new HtmlWebpackPlugin({ 
      template: "./public/index.html" 
    })
  ]
};