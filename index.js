#!/usr/bin/env node

var program = require('commander');
var fs = require('fs');
var path = require('path');
var mkdirp = require('mkdirp');
var ejs = require('ejs');

var version = require('./package.json').version;

program
  .version(version)
  .usage('[options] [dir]')
  .option('-e, --ejs', 'add ejs engine support')
  .option('--hbs', 'add handlebars engine support')
  .option('--pug', 'add pug engine support')
  .option('-H, --hogan', 'add hogan.js engine support')
  .option('--no-view', 'generate without view engine')
  .option('-v, --view <engine>', 'add view <engine> support (ejs|hbs|hjs|jade|pug|twig|vash) (defaults to jade)')
  .option('-c, --css <engine>', 'add stylesheet <engine> support (less|stylus|compass|sass) (defaults to plain css)')
  .option('--git', 'add .gitignore')
  .option('-f, --force', 'force on non-empty directory')
  .parse(process.argv);

var appPath = program.args[0] || '.';
var force = program.force || false;
var viewEngine = program.view || (program.ejs ? 'ejs' : program.hbs ? 'hbs' : program.hogan ? 'hjs' : program.pug ? 'pug' : 'jade');
var cssEngine = program.css || 'css';
var hasView = program.view !== false;
var addGit = program.git || false;

if (!force && fs.existsSync(appPath) && fs.readdirSync(appPath).length > 0) {
  console.error('Error: directory is not empty. Use --force to force creation.');
  process.exit(1);
}

var templates = {
  'package.json': fs.readFileSync(path.join(__dirname, 'templates', 'package.json'), 'utf8'),
  'app.js': fs.readFileSync(path.join(__dirname, 'templates', 'app.js'), 'utf8'),
  'bin/www': fs.readFileSync(path.join(__dirname, 'templates', 'bin', 'www'), 'utf8'),
  'routes/index.js': fs.readFileSync(path.join(__dirname, 'templates', 'routes', 'index.js'), 'utf8'),
  'routes/users.js': fs.readFileSync(path.join(__dirname, 'templates', 'routes', 'users.js'), 'utf8'),
  'public/stylesheets/style.css': fs.readFileSync(path.join(__dirname, 'templates', 'public', 'stylesheets', 'style.css'), 'utf8')
};

if (hasView) {
  templates['views/index.' + viewEngine] = fs.readFileSync(path.join(__dirname, 'templates', 'views', 'index.' + viewEngine), 'utf8');
  templates['views/layout.' + viewEngine] = fs.readFileSync(path.join(__dirname, 'templates', 'views', 'layout.' + viewEngine), 'utf8');
  templates['views/error.' + viewEngine] = fs.readFileSync(path.join(__dirname, 'templates', 'views', 'error.' + viewEngine), 'utf8');
}

if (addGit) {
  templates['.gitignore'] = fs.readFileSync(path.join(__dirname, 'templates', 'gitignore'), 'utf8');
}

Object.keys(templates).forEach(function(file) {
  var filePath = path.join(appPath, file);
  var dir = path.dirname(filePath);
  
  mkdirp.sync(dir);
  
  var content = ejs.render(templates[file], {
    viewEngine: viewEngine,
    cssEngine: cssEngine,
    hasView: hasView,
    path: path,
    appPath: appPath
  });
  
  fs.writeFileSync(filePath, content);
  console.log('create : ' + path.relative(process.cwd(), filePath));
});

console.log('\nInstall dependencies:');
console.log('  cd ' + appPath + ' && npm install');

console.log('\nRun the app:');
console.log('  DEBUG=' + path.basename(appPath) + ':* npm start');
