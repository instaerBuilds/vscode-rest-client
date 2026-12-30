// Build the webview scripts of the panels from the sources in webview/ into dist/ (generated, do not edit).
//
// A bundle with modules is built from the require graph of its entry (webview/src/<bundle>/index.js): an array of
// module functions `(module, exports, require) => {...}` and a tiny loader with a per-bundle cache, the same shape as
// the published bundles. `require()` in the sources is the loader, so every module is loaded once and the load order
// is the require order in index.js. A bundle may declare a header file that is emitted verbatim in front of the
// modules (ace configuration) and a stylesheet that is copied next to the bundle.
// A plain bundle has no modules: its files are concatenated in order.
//
// usage: node webview/build.cjs
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const srcDir = path.join(__dirname, 'src');
const distDir = path.join(__dirname, '..', 'dist');
const REQUIRE = /require\(\s*(['"])([^'"]+)\1\s*\)/g;

// entry: module sources (index.js is the entry), header: emitted verbatim before the modules, css: copied to dist/,
// top: plain files concatenated in order, out: the file written to dist/
const bundles = {
  // request panel runtime, loaded together with dist/modes/ace.js
  main: { entry: 'main/index.js', header: 'ace/json-mode.js', css: 'main/main.css', out: 'main.bundle.js' },
  'add-to-collection': { entry: 'add-to-collection/index.js', out: 'jsbundles/add-to-collection.bundle.js' },
  'run-collection': { entry: 'run-collection/index.js', out: 'jsbundles/run-collection.bundle.js' },
  // the HTML run report is a standalone file: its script is inlined by src/reports/html-report-provider.js
  'html-report': { entry: 'html-report/index.js', out: 'jsbundles/html-report.bundle.js' },
  // sidebar (explorer view) page script: collections / environments / activity tabs, drag and drop
  sidebar: { entry: 'sidebar/index.js', out: 'jsbundles/sidebar.bundle.js' },
  'cookie-manager': { entry: 'cookie-manager/index.js', out: 'jsbundles/cookie-manager.bundle.js' },
  'environment': { entry: 'environment/index.js', out: 'jsbundles/environment.bundle.js' },
  // collection settings page script; the ace config lines in front of the modules are emitted verbatim
  'collection-settings': { entry: 'collection-settings/index.js', header: 'src/collection-settings/ace-config.js', out: 'jsbundles/collection-settings.bundle.js' },
  // request panel page scripts: tab switching, the Split.js library and the resizable request/response panes
  request: { top: ['request/tabs.js', 'request/split.js', 'request/panel-resize.js'], out: 'jsbundles/request.bundle.js' },
};

// The modules of the require graph of `file`, depth-first, in module-id order.
function collect(file = path.join(srcDir, bundles.main.entry), order = []) {
  if (order.includes(file)) return order;
  order.push(file);
  const src = fs.readFileSync(file, 'utf8');
  const specifiers = [];
  for (const m of src.matchAll(REQUIRE)) specifiers.push(m[2]);
  if (specifiers.length !== src.split('require(').length - 1) {
    throw new Error(`${path.relative(srcDir, file)}: every require() must take a single string literal`);
  }
  for (const spec of specifiers) {
    if (!spec.startsWith('./')) throw new Error(`${path.relative(srcDir, file)}: only relative requires are supported (${spec})`);
    const target = path.resolve(path.dirname(file), spec);
    if (!fs.existsSync(target)) throw new Error(`${path.relative(srcDir, file)}: cannot resolve ${spec}`);
    collect(target, order);
  }
  return order;
}

function read(file) {
  return fs.readFileSync(path.join(__dirname, file), 'utf8');
}

function buildModules(bundle) {
  const files = collect(path.join(srcDir, bundle.entry));
  const modules = files.map((file, id) => {
    const src = fs.readFileSync(file, 'utf8');
    new vm.Script(`(function (module, exports, require) {\n${src}\n})`, { filename: file }); // syntax check
    return `/* ${id}: ${path.relative(srcDir, file)} */\nfunction (module, exports, require) {\n${src.replace(REQUIRE, (whole, quote, spec) => `require(${files.indexOf(path.resolve(path.dirname(file), spec))})`).trim()}\n}`;
  });
  return `${bundle.header ? `${read(bundle.header).trim()}\n` : ''}var modules = [
${modules.join(',\n')}
];
var cache = {};
function loadModule(id) {
  var cached = cache[id];
  if (cached !== undefined) {
    return cached.exports;
  }
  var module = (cache[id] = { exports: {} });
  modules[id].call(module.exports, module, module.exports, loadModule);
  return module.exports;
}
loadModule(0);
`;
}

function buildTop(bundle) {
  return `${bundle.top.map((file) => read(path.join('src', file))).join('\n')}\n`;
}

function buildAll() {
  fs.mkdirSync(distDir, { recursive: true });
  fs.mkdirSync(path.join(distDir, 'jsbundles'), { recursive: true });
  for (const [name, bundle] of Object.entries(bundles)) {
    const code = bundle.entry ? buildModules(bundle) : buildTop(bundle);
    const out = path.join(distDir, bundle.out);
    new vm.Script(code, { filename: `dist/${bundle.out}` }); // syntax check
    fs.writeFileSync(out, `/* eslint-disable */\n// GENERATED from webview/src by webview/build.cjs - do not edit.\n${code}`);
    if (bundle.css) fs.copyFileSync(path.join(srcDir, bundle.css), path.join(distDir, path.basename(bundle.css)));
    console.log(`webview: dist/${bundle.out}${bundle.entry ? ` (${collect(path.join(srcDir, bundle.entry)).length} modules)` : ''}`);
  }
}

if (require.main === module) buildAll();
module.exports = { collect, bundles, buildAll };
