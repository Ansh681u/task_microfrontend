const HtmlWebpackPlugin = require("html-webpack-plugin");
const path = require('path');
const { ModuleFederationPlugin } = require("webpack").container;

module.exports = {
  entry: "./src/index.tsx",
  mode: "development",
  devtool: "source-map",
devServer: {
  port: 3000,
  open: true,
  hot: true,
  headers: { "Access-Control-Allow-Origin": "*" },
  client: { webSocketURL: { pathname: '/ws' } } // optional
},
output: { publicPath: "auto", path: path.resolve(__dirname, 'dist'), clean: true },
  resolve: { 
    extensions: [".tsx", ".ts", ".jsx", ".js"],
    alias: {
      '@': path.resolve(__dirname, 'src'),
    }
  },
  module: {
    rules: [
      { 
        test: /\.tsx?$/, 
        use: { 
          loader: "ts-loader", 
          options: { 
            transpileOnly: true,
            compilerOptions: {
              sourceMap: true
            }
          } 
        }, 
        exclude: /node_modules/ 
      }
    ]
  },
  plugins: [
    new ModuleFederationPlugin({
      name: 'host',
      remotes: {
        chat: 'chat@http://localhost:3001/remoteEntry.js',
        email: 'email@http://localhost:3002/remoteEntry.js'
      },
      shared: {
        react: { singleton: true, eager: true },
        'react-dom': { singleton: true, eager: true }
      }
    }),
    new HtmlWebpackPlugin({
      template: "./public/index.html",
      filename: 'index.html'
    })
  ]
};