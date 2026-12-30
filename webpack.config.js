const path = require('path');

// The modified copy of quicktype-core that the original build shipped is committed
// under vendor/quicktype-core and imported by relative path, so no npm package or
// module replacement is needed for it.
const projectDir = __dirname;

module.exports = {
  target: 'node',
  entry: './src/extension.js',
  output: {
    path: path.resolve(projectDir, 'dist'),
    filename: 'extension.js',
    libraryTarget: 'commonjs2'
  },
  externals: {
    vscode: 'commonjs vscode'
  },
  resolve: {
    extensions: ['.js', '.json'],
    alias: {
      textextensions$: path.join(
        projectDir,
        'node_modules',
        'textextensions',
        'edition-es2022',
        'index.js'
      ),
      // the Node build reads data.trie from disk at start-up, the original bundle
      // embedded the browser build with the trie data inlined
      'unicode-properties$': path.join(
        projectDir,
        'node_modules',
        'unicode-properties',
        'unicode-properties.browser.cjs.js'
      )
    }
  },
  node: {
    __dirname: false,
    __filename: false
  },
  devtool: 'source-map',
  performance: {
    hints: false
  },
  stats: {
    errorDetails: true
  }
};
