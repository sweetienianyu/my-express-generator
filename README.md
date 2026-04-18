# Express Generator

Express 应用生成器 - 快速创建 Express.js 项目的脚手架工具。

## 安装

```bash
npm install express-generator
```

## 使用方法

### 基本用法

```bash
npx express-generator [options] [dir]
```

### 命令行选项

```
-h, --help          输出使用说明
-V, --version       输出版本号
-e, --ejs           添加 ejs 引擎支持
--hbs               添加 handlebars 引擎支持
--pug               添加 pug 引擎支持
-H, --hogan         添加 hogan.js 引擎支持
--no-view           生成不带视图引擎的项目
-v, --view <engine> 添加视图引擎支持 (ejs|hbs|hjs|jade|pug|twig|vash) (默认: jade)
-c, --css <engine>  添加样式表引擎支持 (less|stylus|compass|sass) (默认: plain css)
--git               添加 .gitignore 文件
-f, --force         强制在非空目录创建
```

## 示例

### 创建默认项目（使用 jade 视图引擎）

```bash
npx express-generator myapp
cd myapp
npm install
npm start
```

### 创建使用 pug 视图引擎的项目

```bash
npx express-generator --view=pug myapp
cd myapp
npm install
npm start
```

### 创建使用 ejs 视图引擎的项目

```bash
npx express-generator --ejs myapp
cd myapp
npm install
npm start
```

### 创建不带视图引擎的项目

```bash
npx express-generator --no-view myapp
cd myapp
npm install
npm start
```

### 创建包含 gitignore 的项目

```bash
npx express-generator --git myapp
cd myapp
npm install
npm start
```

## 生成的项目结构

```
myapp/
├── package.json
├── app.js
├── bin/
│   └── www
├── public/
│   ├── images/
│   ├── javascripts/
│   └── stylesheets/
│       └── style.css
├── routes/
│   ├── index.js
│   └── users.js
└── views/
    ├── error.pug
    ├── index.pug
    └── layout.pug
```

## 启动应用

```bash
cd myapp
npm install
npm start
```

然后在浏览器中访问 http://localhost:3000

## 调试

使用 debug 模块进行调试：

```bash
DEBUG=myapp:* npm start
```

## License

MIT
