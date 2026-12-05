# BirdX 个人网站

一个**零构建**的纯静态网站：只有 HTML、一份 CSS、一个 JS 文件。没有 Node、没有 npm、没有编译步骤。

用浏览器打开 `index.html` 就能看到效果，改完保存刷新即可，不需要任何工具。

---

## 快速开始

| 想做什么 | 改哪里 |
| --- | --- |
| 改名字 / 一句话简介 | `index.html` 里的 `hero` 部分，以及 `about.html` |
| 换头像 | 用同名文件替换 `assets/img/avatar.jpg`（建议正方形，512×512 以上） |
| 添加/替换作品图 | 图片放进 `assets/img/`，再改 `works.html` 里的卡片 |
| 写新文章 | 复制 `posts/hello-world.html`，再在 `blog.html` 顶部加一条列表项 |
| 改「介绍」页 | `cv/index.html`（原来的 CV 页，内容已全部搬过来） |
| 换友链 | `links.html`，每个 `link-card` 是一张卡 |
| 改主色 | `assets/css/style.css` 开头的 `--accent` / `--accent-2` / `--accent-3` / `--grad-btn` |
| 改导航 / 页脚 | 每个页面顶部和底部的 `<header>` / `<footer>`（是的，是复制的，改就一起改） |

## 目录结构

```
.
├── index.html          首页
├── works.html          作品（筛选 + 点开看大图）
├── blog.html           文章列表
├── cv/
│   └── index.html      介绍（原 CV 页，含 Buriwors 宇宙设定）
├── about.html          关于
├── links.html          友链
├── 404.html            找不到页面
├── posts/              文章正文，一篇一个 .html 文件
├── assets/
│   ├── css/style.css   全部样式
│   ├── js/main.js      主题切换 / 筛选 / 灯箱 / 滚动动效
│   └── img/            头像、作品图、favicon
├── robots.txt
└── .nojekyll           告诉 GitHub Pages 不要跑 Jekyll
```

## 本地预览

直接双击 `index.html` 也可以，但为了路径和字体表现一致，建议起一个本地服务器：

```powershell
# 装了 Python 的话
python -m http.server 8000
# 然后访问 http://localhost:8000
```

```powershell
# 或者用 Node
npx serve .
```

## 关于图片

- 作品图：1200×900 的 JPG 最合适，压缩到 300KB 以内。
- 头像：正方形 PNG。
- 现在 `assets/img/work-1.jpg` ~ `work-6.jpg` 是**占位渐变图**，请替换成自己的画作。

## 深色模式

默认跟随系统的 `prefers-color-scheme`，用户点右上角的按钮后会记住选择（存在 `localStorage`，键名 `birdx-theme`）。
所有颜色都是 `style.css` 顶部的 CSS 变量，改一处即可全局生效。

## 部署

见随附的《重做与上线指南》，或简要版：

1. 在 GitHub 建仓库 `你的用户名.github.io`（或复用现有的）。
2. 把本文件夹里的**全部内容**（不是文件夹本身）上传到仓库根目录。
3. Settings → Pages → Source 选 `Deploy from a branch`，分支 `main`，目录 `/ (root)`。
4. 等一两分钟，访问 `https://你的用户名.github.io/`。

## 说明

站内的文字内容（包括三篇文章）是示例文案，请按自己的情况修改。

## 编辑手册

想加文章、加作品、换配色、改排版，或者遇到了 404 / 没样式之类的问题，请看 **[MANUAL.md](MANUAL.md)** —— 里面每一段代码都能直接复制。
