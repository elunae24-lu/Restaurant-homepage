// webpack.config.js
const path = require('path');

const HtmlWebpackPlugin = require('html-webpack-plugin')

module.exports = {
  mode: 'development',
  module: {
    rules: [
        {
          test: /\.html$/i,
         loader: "html-loader",
        },
        {
          test: /\.js$/,
          exclude: /node_modules/,
          use: "babel-loader"
        },
    ],
  },
  // Options: 'development', 'production', or 'none'
  entry: './src/index.js', // Where Webpack starts building the graph
  output: {
    path: path.resolve(__dirname, 'dist'), // The absolute path for the bundle
    filename: 'main.js',
    
  },

  devServer: {
        static: {
            directory: path.join(__dirname, 'dist')
        },
        compress: true,
        port: 9000,
    },

    plugins: [
    new HtmlWebpackPlugin({
        template: './src/template.html'
    })
  ]
   
};
   
