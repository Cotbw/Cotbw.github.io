> 这份手册同时存在于网站仓库里（`MANUAL.md`），可以随时在 GitHub 上查看。
> 它讲的是**怎么改这个网站**：加文章、加作品、换配色、改排版、排错、发布。

# BirdX 个人网站 · 添加与修改手册

> 适用于当前版本（纯 HTML / CSS / JS 静态站，托管于 GitHub Pages）。
> 这份手册里的每一段代码都可以直接复制粘贴，改完保存、推送、等 30 秒就是线上效果。

---

## 目录

0. [先搞清楚：文件在哪、怎么发布](#0-先搞清楚文件在哪怎么发布)
1. [文件地图](#1-文件地图)
2. [全站通用：导航 / 页脚 / 标题 / 图标](#2-全站通用)
3. [首页](#3-首页-indexhtml)
4. [作品页：新增一个作品](#4-作品页)
5. [文章系统：新增 / 修改文章](#5-文章系统)
6. [介绍页（原 CV）](#6-介绍页)
7. [关于页](#7-关于页)
8. [友链页](#8-友链页)
9. [图片规矩](#9-图片规矩)
10. [换配色与质感](#10-换配色与质感)
11. [排版微调](#11-排版微调)
12. [组件速查表](#12-组件速查表)
13. [出错急救表](#13-出错急救表)
14. [发布方式](#14-发布方式)
15. [一页速查](#15-一页速查)

---

## 0. 先搞清楚：文件在哪、怎么发布

### 0.1 你有两份文件

| 路径 | 是什么 | 要不要动 |
| --- | --- | --- |
| `...\default-workspace\repo\` | **真正的 Git 工作副本**，和 GitHub 上的仓库一一对应 | ✅ **以后就改这里** |
| `...\default-workspace\birdx-site\` | 我最初生成的那份母版（已经推上去了） | 只当备份，不用改 |
| `...\default-workspace\birdx-site.zip` | 同上，打包版 | 备份 |

> 记住一句话：**改 `repo\` 里的文件**，其它两个只是后备。

`repo\` 里的结构：

```
repo\
├── index.html          首页
├── works.html          作品页
├── blog.html           文章列表
├── about.html          关于
├── links.html          友链
├── cv\
│   └── index.html      介绍页（原 CV）
├── posts\              文章正文，一篇一个 .html
│   ├── hello-world.html
│   ├── why-i-draw.html
│   └── how-this-site-is-built.html
├── assets\
│   ├── css\style.css   全部样式（配色在文件最上面）
│   ├── js\main.js      主题切换 / 筛选 / 灯箱 / 动效
│   └── img\            头像、作品图、favicon
├── 404.html
├── robots.txt
├── README.md
└── .nojekyll           必须存在，别删（否则 GitHub 会去跑 Jekyll）
```

### 0.2 改完怎么上线（三种，任选）

**方式 A · 本地改 + 双击推送**（你现在这套，最快）

1. 用 VS Code 或记事本打开 `repo\` 里的文件改
2. 保存
3. 双击 `push-to-github.cmd`
4. 看到 `[OK] Pushed` 就好了，等 30～60 秒刷新网页

**方式 B · GitHub 网页上直接改**（改个错别字最方便）

1. 打开 <https://github.com/Cotbw/Cotbw.github.io>
2. 点进文件（比如 `posts\hello-world.html`）
3. 右上角铅笔图标 ✏️ → 改 → 拉到底 **Commit changes**
4. 等 30～60 秒

**方式 C · 在线编辑器**（要改多个文件、或上传图片）

把网址里的 `github.com` 换成 `github.dev`，拖拽上传图片、批量编辑都行，改完左侧 Source Control 提交。

### 0.3 本地预览（可选，但推荐）

在 `repo\` 文件夹里运行一次：

```powershell
python -m http.server 8000
```

浏览器开 <http://localhost:8000> 。这样文件路径、字体、跳转都和线上一致；双击 `index.html` 也能看，但地址是 `file:///`，个别行为会有差别。

### 0.4 三条铁律

1. **不要重命名 `assets`、`cv`、`posts` 这几个文件夹**，全站路径都按它们写的。
2. **文件名用英文小写 + 连字符**，别用中文和空格（否则链接容易 404）。
3. **`.nojekyll` 不能删**。

---

## 1. 文件地图

| 你想改的东西 | 去哪个文件 | 找什么 |
| --- | --- | --- |
| 首页大字、简介、按钮 | `index.html` | `class="hero"` |
| 首页「最近做的一些东西」三张卡 | `index.html` | 第一个 `class="grid grid-3"` |
| 首页「最近在写」列表 | `index.html` | `class="post-list"` |
| 作品画廊 | `works.html` | `id="work-grid"` |
| 文章列表 | `blog.html` | `class="post-list"` |
| 某一篇文章正文 | `posts\xxx.html` | `<article class="prose">` |
| 介绍 / 设定 / 外链 | `cv\index.html` | `.lore-list`、`.link-grid` |
| 关于我 / 时间线 | `about.html` | `.timeline` |
| 友链 | `links.html` | `class="link-card"` |
| 导航、页脚 | **每个 html 都有**，要一起改 | `.site-nav`、`.nav-panel`、`.footer-links` |
| 全站配色 | `assets\css\style.css` | 最上面的 `:root` |
| 深色模式配色 | `assets\css\style.css` | `html[data-theme="dark"]` |
| 头像 / 作品图 | `assets\img\` | `avatar.jpg`、`work-1..6.jpg` |

---

## 2. 全站通用

### 2.1 站点名（左上角）

每个页面都有这一段，改一次要改所有页面：

```html
<a class="brand" href="index.html">
  <span class="brand-name">BirdX <span>/ Cotbw</span></span>
</a>
```

- 主名：`BirdX`
- 斜杠后面的小字：`/ Cotbw`（不想要就删掉内层 `<span>`）
- 左侧原来的 `BX` 小方块已按你的要求去掉；想加回来就在 `<a class="brand">` 里放回一行
  `<span class="brand-mark" aria-hidden="true">BX</span>`（样式还留着），页脚同理。

### 2.2 加一个导航项

导航在**每个页面出现三次**：桌面导航、手机菜单、页脚。

1. **桌面导航**（每个 html 里搜 `class="site-nav"`）：

```html
<a href="cv/index.html">介绍</a>
```

2. **手机菜单**（每个 html 里搜 `data-nav-panel`），要点是带那个小箭头图标：

```html
<a href="cv/index.html">介绍 <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg></a>
```

3. **页脚**（搜 `class="footer-links"`）：

```html
<a href="cv/index.html">介绍</a>
```

> - 根目录的页面用 `works.html` 这种相对路径；`cv\` 和 `posts\` 里的页面要用 `../works.html`。
> - 「当前页高亮」靠 `aria-current="page"`，复制那行时记得把它加到你希望高亮的项上、并从别的项上删掉。
> - 现在一共 6 项，加第 7 项时手机上会有点挤，考虑合并或改短名字。

### 2.3 页脚

```html
<div class="footer-grid">
  <div>
    <div class="footer-brand"><span class="brand-mark" aria-hidden="true">BX</span> BirdX</div>
    <p class="footer-desc">一只热爱编程和绘画的鸟。写点代码，画点画，偶尔记录。</p>
  </div>
  <nav class="footer-links" aria-label="页面">…页面链接…</nav>
  <div class="footer-links">…GitHub / 邮箱 / 回到顶部…</div>
</div>
<div class="footer-note">
  <span>© <span data-year>2026</span> BirdX · 内容仅供学习交流</span>
  <span>手写 HTML / CSS / JS · 托管于 GitHub Pages</span>
</div>
```

- 年份是 `data-year`，由 JS 自动填当前年，**不用手改**。
- 想加备案号之类的，加在 `.footer-note` 里再塞一个 `<span>`。

### 2.4 浏览器标签标题 & 分享卡片

每个页面 `<head>` 里这几行，决定标签栏文字和发链接时的预览：

```html
<title>作品 · BirdX</title>
<meta name="description" content="BirdX 的绘画、界面设计与小项目。">
<meta property="og:title" content="作品 · BirdX">
<meta property="og:description" content="绘画、界面设计与小项目。">
```

改了标题别忘了顺手改 `og:title`。

### 2.5 标签页小图标（favicon）

`assets\img\favicon.svg`，是个手写的渐变方块 + BX。想换成自己的：

1. 准备一个正方形 PNG（512×512 以上）
2. 在线转成 SVG 或 ICO（<https://realfavicongenerator.net/> 一站搞定）
3. 覆盖 `assets\img\favicon.svg`，或改每个页面 `<head>` 里的：

```html
<link rel="icon" href="assets/img/favicon.svg" type="image/svg+xml">
```

---

## 3. 首页 `index.html`

首页从上到下 4 块：hero（大头）→ 作品精选 → 最近在写 → 关于我。

### 3.1 Hero 大字区

```html
<span class="eyebrow reveal"><span class="dot"></span> 一只热爱编程和绘画的鸟</span>

<h1 class="reveal">你好，我是<br><span class="grad">BirdX</span></h1>

<p class="hero-sub reveal">he / they · 编程 × 绘画</p>

<p class="hero-lede reveal">
  会写一点代码，也画一点画。这里存放我的<strong>作品</strong>、<strong>笔记</strong>，
  以及一些没头没尾的想法。不定期更新，随缘回复。
</p>
```

- `<br>` 控制换行，`<span class="grad">` 是渐变大字。
- `<strong>` 会加粗并用亮一点的颜色。
- `class="reveal"` 是滚动淡入，删掉也没关系（只是没动效）。

**三个按钮**：

```html
<a class="btn btn-primary" href="works.html">看看作品 <svg …>→</svg></a>
<a class="btn btn-ghost" href="blog.html">读读文章 …</a>
<a class="btn btn-ghost" href="cv/index.html">我的介绍 …</a>
```

### 3.2 头像和右下角小标签

```html
<div class="hero-portrait reveal">
  <div class="avatar-frame">
    <img src="assets/img/avatar.jpg" alt="BirdX 的头像" width="512" height="512">
  </div>
  <span class="portrait-tag">BirdX · he/they</span>
</div>
```

换头像 = 覆盖 `assets\img\avatar.jpg`（正方形，512×512 以上）。

### 3.3 「作品精选」三张卡

三张卡结构一样，改文字 + 换图即可：

```html
<a class="card reveal" href="works.html">
  <div class="card-media">
    <img src="assets/img/work-1.jpg" alt="作品：紫色黄昏" width="1200" height="900" loading="lazy">
  </div>
  <div class="card-body">
    <h3 class="card-title">紫色黄昏 <svg …>↗</svg></h3>
    <p class="card-text">黄昏、机房和一点点走神的颜色。</p>
    <div class="card-meta"><span class="tag">绘画</span><span class="sep"></span><span>2026</span></div>
  </div>
</a>
```

### 3.4 「最近在写」列表

```html
<a class="post-row reveal" href="posts/how-this-site-is-built.html">
  <time datetime="2026-12-01">2026 年 12 月 1 日</time>
  <div>
    <h3>一个零构建的静态站是怎么搭起来的</h3>
    <p>不用框架、不用打包，只有 HTML / CSS / 一点点 JS 的取舍记录。</p>
  </div>
  <span class="tag">前端</span>
</a>
```

`datetime` 用 `年-月-日` 格式（给搜索引擎看），显示文字随便写。

### 3.5 「关于我」信息卡

```html
<div class="fact"><dt>名字</dt><dd>BirdX / Cotbw</dd></div>
```

一行一条，`dt` 是左边灰色小标签，`dd` 是右边内容。想加一行就复制一行改字。

---

## 4. 作品页

### 4.1 新增一个作品（最常用）

在 `works.html` 里搜 `id="work-grid"`，在**最后一张卡后面**粘贴这一整段，然后改 5 个地方：

```html
<a class="card reveal" href="assets/img/work-7.jpg" data-lightbox="assets/img/work-7.jpg" data-caption="作品名 · 绘画 · 2026" data-tags="绘画">
  <div class="card-media">
    <img src="assets/img/work-7.jpg" alt="作品名" width="1200" height="900" loading="lazy">
  </div>
  <div class="card-body">
    <h2 class="card-title">作品名</h2>
    <p class="card-text">一句话介绍，20 字左右最好看。</p>
    <div class="card-meta"><span class="tag">绘画</span><span class="sep"></span><span>2026</span></div>
  </div>
</a>
```

要改的 5 处：

| 属性 | 作用 | 注意 |
| --- | --- | --- |
| `href` | 没有 JS 时点开就是这张图 | 和图片路径一致 |
| `data-lightbox` | 灯箱里显示哪张图 | 同上 |
| `data-caption` | 灯箱底部的说明 | 随便写 |
| `<img src>` | 卡片缩略图 | 建议 1200×900 的 JPG |
| `data-tags` + `.tag` | 分类筛选 / 角标 | 两个要一致 |

> `data-tags` 可以有多个，用空格分开：`data-tags="绘画 设计"`。

### 4.2 筛选按钮

```html
<div class="filters reveal" data-filters role="group" aria-label="按分类筛选">
  <button class="filter" type="button" data-filter="all" aria-pressed="true">全部</button>
  <button class="filter" type="button" data-filter="绘画" aria-pressed="false">绘画</button>
  <button class="filter" type="button" data-filter="项目" aria-pressed="false">项目</button>
  <button class="filter" type="button" data-filter="设计" aria-pressed="false">设计</button>
</div>
```

加一个分类 = 加一个 `<button>`，`data-filter` 的值必须和卡片的 `data-tags` **完全一样**（中文就都是中文）。

### 4.3 删作品

把那一整段 `<a class="card">…</a>` 删掉即可，图片文件可以留着也可以一起删。

---

## 5. 文章系统

### 5.1 新增一篇文章（完整 5 步）

**第 1 步**：把封面图放进 `assets\img\`，例如 `assets\img\post-rain.jpg`（1200×600 左右）。

**第 2 步**：复制 `posts\hello-world.html` → 重命名成 `posts\post-rain.html`（英文小写 + 连字符）。

**第 3 步**：打开新文件，改这几处（按顺序往下找）：

```html
<!-- ① <head> 里的标题和描述 -->
<title>文章标题 · BirdX</title>
<meta name="description" content="一句话摘要。">
<meta property="og:title" content="文章标题">
<meta property="og:description" content="一句话摘要。">

<!-- ② 正文头部 -->
<div class="mt-4"><span class="tag">随笔</span></div>
<h1>文章标题</h1>
<div class="article-meta">
  <time datetime="2026-12-20">2026 年 12 月 20 日</time>
  <span aria-hidden="true">·</span>
  <span>约 4 分钟</span>
  <span aria-hidden="true">·</span>
  <span>BirdX</span>
</div>

<!-- ③ 封面 -->
<div class="article-cover">
  <img src="../assets/img/post-rain.jpg" alt="封面说明" width="1200" height="600">
</div>

<!-- ④ 正文（后面详述） -->
<article class="prose"> …你的内容… </article>

<!-- ⑤ 底部上一篇 / 下一篇 -->
<div class="article-foot">
  <a class="link-more" href="../blog.html">← 全部文章</a>
  <a class="link-more" href="hello-world.html">← 上一篇</a>
</div>
```

**第 4 步**：在 `blog.html` 里，找到 `class="post-list"`，把新文章的一条**加到最上面**：

```html
<a class="post-row reveal" href="posts/post-rain.html">
  <time datetime="2026-12-20">2026 年 12 月 20 日</time>
  <div>
    <h3>文章标题</h3>
    <p>一句话摘要，会显示在标题下面。</p>
  </div>
  <span class="tag">随笔</span>
</a>
```

**第 5 步（可选）**：首页 `index.html` 的「最近在写」里也加一条（格式同上，就在 `.post-list` 里），并删掉最旧的一条。

> 上一篇/下一篇的顺序：**新→旧**。新文章是「最新」，它的「上一篇」指向原来最新的那篇；同时记得去那篇的 `article-foot` 里把「下一篇 →」指向你的新文章。

### 5.2 文章正文能用的排版（直接复制）

```html
<!-- 二级标题 -->
<h2>这里是小标题</h2>

<!-- 三级标题 -->
<h3>更小的标题</h3>

<!-- 段落 -->
<p>一段普通的文字，可以用 <strong>加粗</strong>、<em>斜体</em>、<del>删除线</del>、<code>行内代码</code>。</p>

<!-- 链接 -->
<p>这是 <a href="https://example.com" target="_blank" rel="noopener">外部链接</a>。</p>

<!-- 无序列表 -->
<ul>
  <li>第一条</li>
  <li>第二条</li>
</ul>

<!-- 有序列表 -->
<ol>
  <li>第一步</li>
  <li>第二步</li>
</ol>

<!-- 引用 -->
<blockquote>
  <p>一句想让人记住的话。</p>
</blockquote>

<!-- 代码块（注意 &lt; 要写成 &amp;lt;） -->
<pre><code>const hello = "world";
console.log(hello);</code></pre>

<!-- 图片（会自动圆角、上下留白） -->
<img src="../assets/img/inline-1.jpg" alt="图片说明" width="1200" height="800" loading="lazy">

<!-- 分隔线 -->
<hr>

<!-- 表格 -->
<table>
  <thead><tr><th>项目</th><th>说明</th></tr></thead>
  <tbody>
    <tr><td>颜色</td><td>靛蓝 + 青</td></tr>
    <tr><td>字体</td><td>系统字体</td></tr>
  </tbody>
</table>
```

> ⚠️ 在 HTML 里写 `&`、`<`、`>` 要转义：`&amp;`、`&lt;`、`&gt;`。代码块里尤其要注意。

### 5.3 修改已有文章

直接打开 `posts\xxx.html` 改 `<article class="prose">` 里的内容。标题、日期、摘要三处（`<title>`、`<h1>`、`<time>`）如果改了，记得同步 `blog.html` 里那一条的文字。

### 5.4 删一篇文章

1. 删掉 `posts\xxx.html`
2. 删掉 `blog.html` 里那条 `post-row`
3. 删掉首页 `index.html` 里那条（如果加了）
4. 检查其它文章的「上一篇/下一篇」有没有指向它

---

## 6. 介绍页

文件：`cv\index.html`。分四块：个人介绍（左边正文 + 右边信息卡）、Buriwors 世界观卡片、交流群、外链。

### 6.1 改个人介绍

正文就是普通段落，小标题用：

```html
<h2 class="subhead">主要爱好方面</h2>
<p>这里写正文。</p>
```

右边的信息卡：

```html
<div class="fact"><dt>别名</dt><dd>莺小作 / 子规啼</dd></div>
```

### 6.2 新增一个世界观 / 作品

在 `class="lore-list"` 里复制一段：

```html
<article class="lore reveal">
  <h3>作品名<span class="jp">副标题 / 原名</span></h3>
  <p>第一段介绍。</p>
  <p>第二段。</p>
  <div class="quote">
    <p>这里放「备注」类的补充，比如群号、p.s.、额外的设定。</p>
  </div>
</article>
```

- `<span class="jp">` 是大标题后面的灰色小字，不需要就删掉。
- `.quote` 是左边带竖线的补充块，可以不放。

### 6.3 加一条外链

在 `class="link-grid"` 里：

```html
<a class="ext" href="https://example.com" target="_blank" rel="noopener">链接名<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17L17 7M9 7h8v8"/></svg></a>
```

格子会自动排版，一行放几个由屏幕宽度决定。

---

## 7. 关于页

`about.html`，四块：简介 + 信息卡 → 技能标签 → 时间线 → 联系方式。

**技能标签**（`.chips` 里一行一个）：

```html
<span class="tag">TypeScript</span>
```

**时间线**（复制一段改字）：

```html
<div class="timeline-item reveal">
  <span class="when">2026 — 现在</span>
  <h3>在读 · Gensoukyou University</h3>
  <p>一句话说明。</p>
</div>
```

**联系方式卡**：

```html
<a class="link-card reveal" href="mailto:xxx@xx.com">
  <span class="link-avatar" data-tone="1" aria-hidden="true">✉</span>
  <div>
    <div class="name">电子邮件</div>
    <div class="desc">xxx@xx.com</div>
  </div>
  <svg class="arrow" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17L17 7M9 7h8v8"/></svg>
</a>
```

`data-tone` 是方块底色，可选 `1`～`6`（靛蓝 / 青绿 / 琥珀 / 天蓝 / 紫青 / 石墨）。

---

## 8. 友链页

`links.html`，两种内容：「朋友们」的卡片 + 「本站信息」卡。

加一个友链：

```html
<a class="link-card reveal" href="https://朋友的网址" target="_blank" rel="noopener">
  <span class="link-avatar" data-tone="3" aria-hidden="true">友</span>
  <div>
    <div class="name">站点名</div>
    <div class="desc">一句话介绍。</div>
  </div>
  <svg class="arrow" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17L17 7M9 7h8v8"/></svg>
</a>
```

`link-avatar` 里的字建议 1～2 个（一个字最好看），`data-tone` 换个数字就换个颜色。

---

## 9. 图片规矩

| 用途 | 建议尺寸 | 格式 | 大小 |
| --- | --- | --- | --- |
| 头像 | 512×512 正方形 | JPG | < 100 KB |
| 作品图 | 1200×900（4:3） | JPG | < 300 KB |
| 文章封面 | 1200×600（2:1） | JPG | < 200 KB |
| 正文插图 | 宽 1200 以内 | JPG / PNG | < 300 KB |

- **命名**：`work-7.jpg`、`post-rain.jpg` 这种，全小写、无空格、无中文。
- **压缩**：<https://squoosh.app> 拖进去，质量 80～85，右边能看压缩后的大小。
- **写 alt**：`alt="紫色黄昏"`，描述画面内容，对无障碍和 SEO 都有好处。
- **懒加载**：列表里的图加 `loading="lazy"`（封面大图可以不加）。

---

## 10. 换配色与质感

所有颜色都在 `assets\css\style.css` **最上面**，一共两份：`:root`（浅色）和 `html[data-theme="dark"]`（深色）。**两边都改，深浅色才一致。**

### 10.1 主色变量

```css
:root {
  --accent: #4f46e5;      /* 主色：靛蓝 */
  --accent-2: #06b6d4;    /* 副色：青 */
  --accent-3: #7c3aed;    /* 第三色：紫（渐变中间那段） */
  --grad-btn: linear-gradient(115deg, #4f46e5, #6d28d9 55%, #0e7490); /* 按钮渐变 */
}
```

改「整体气质」其实只改这几行。举例：

**想更偏青绿（清爽）**

```css
--accent: #0d9488;
--accent-2: #22d3ee;
--accent-3: #14b8a6;
--grad-btn: linear-gradient(115deg, #0f766e, #0d9488 55%, #06b6d4);
```

**想更偏暗红 / 酒红（危险感）**

```css
--accent: #be123c;
--accent-2: #f59e0b;
--accent-3: #7f1d1d;
--grad-btn: linear-gradient(115deg, #9f1239, #7f1d1d 55%, #b45309);
```

**想偏金色（复古）**

```css
--accent: #b45309;
--accent-2: #eab308;
--accent-3: #92400e;
--grad-btn: linear-gradient(115deg, #92400e, #b45309 55%, #a16207);
```

### 10.2 背景与文字

```css
--bg: #f1f4fa;        /* 页面底色 */
--surface: #ffffff;   /* 卡片底色 */
--text: #0f1420;      /* 主文字 */
--muted: #667085;     /* 次要文字（灰） */
--line: rgba(15, 20, 32, 0.1);   /* 描边 */
--grid: rgba(79, 70, 229, 0.055); /* 背景网格线，想关掉就设成 transparent */
```

深色模式那份同理，只是数值更深/更亮。

### 10.3 关掉背景网格

```css
--grid: transparent;
```

### 10.4 换字体

```css
--font: "Inter", -apple-system, "Segoe UI", "PingFang SC", "Microsoft YaHei", sans-serif;
```

想用思源黑体 / 更圆的字体，把字体名加到最前面即可（前提是本机装了）；想全站用等宽字体，把 `--font` 指向 `--mono` 那串。

### 10.5 想加背景图

在 `body::after` 那条规则里，把 `background` 换成你的图：

```css
body::after {
  background: url("../img/bg.jpg") center/cover no-repeat;
  opacity: 0.18;   /* 压低透明度，别挡住文字 */
}
```

---

## 11. 排版微调

都在 `style.css` 里，常用的几个：

| 想改什么 | 找哪条规则 | 示例 |
| --- | --- | --- |
| 页面最大宽度 | `--max: 1120px` | 改 `1280px` 更宽，`960px` 更窄 |
| 卡片圆角 | `--radius: 12px` | `4px` 硬朗 / `20px` 柔和 |
| 正文字号 | `.prose { font-size: 1.03rem }` | `1.1rem` 更大 |
| 文章栏宽 | `--narrow: 760px` | `680px` 更利于阅读 |
| 标题大小 | `.hero h1 { font-size: clamp(...) }` | 改中间那个 `6.5vw` |
| 卡片图比例 | `.card-media { aspect-ratio: 16 / 11 }` | `4 / 3` 或 `1 / 1` |
| 区块上下留白 | `.section { padding-block: clamp(2.4rem, 6vw, 4.2rem) }` | 数字越大越空 |
| 作品页列数 | `.grid-3 { grid-template-columns: repeat(3, ...) }` | 改 `2` 变两列 |

> 改 CSS 时**只改数值**，别动 `{}`、`;`、`:` 这些符号，否则整段样式会失效。改完强刷 `Ctrl + F5` 看效果。

---

## 12. 组件速查表

直接抄进 HTML 就能用：

| 效果 | 写法 |
| --- | --- |
| 小圆角标签 | `<span class="tag">绘画</span>` |
| 主按钮 | `<a class="btn btn-primary" href="…">文字</a>` |
| 次要按钮 | `<a class="btn btn-ghost" href="…">文字</a>` |
| 「查看全部 →」小胶囊 | `<a class="link-more" href="…">全部作品 →</a>` |
| 卡片 | `<div class="card">…</div>`，配 `.card-body` / `.card-title` / `.card-text` |
| 两列 / 三列网格 | `<div class="grid grid-2">` / `grid-3` |
| 提示条 | `<div class="callout"><span class="emoji">💡</span><div>说明文字</div></div>` |
| 小标题 | `<h2 class="subhead">小标题</h2>` |
| 药丸标签组 | `<div class="chips"><span class="tag">A</span>…</div>` |
| 空行 | `<div class="mt-4"></div>` 或直接 `<br>` |
| 顶部间距工具 | `mt-1` / `mt-2` / `mt-3` / `mt-4` |
| 内边距更大的卡 | `class="card p-lg"` |
| 窄一点的卡 | `class="card card--narrow"` |
| 滚动淡入 | 给元素加 `class="reveal"` |
| 无序要点列表 | `<ul class="cv-list"><li>…</li></ul>` |

---

## 13. 出错急救表

| 现象 | 最可能的原因 | 怎么修 |
| --- | --- | --- |
| 改了线上没变 | 浏览器缓存 / Pages 还没部署 | `Ctrl + F5` 强刷；等 1～2 分钟；看仓库 Actions 是否成功 |
| 页面 404 | 文件名大小写不一致，或路径写错 | GitHub 区分大小写；检查 `href` 和真实文件名 |
| 全站没样式 | `assets/css/style.css` 路径错 / 文件没传 | 确认 `assets` 与 `index.html` 同级 |
| 图片不显示 | 文件名含中文/空格，或大小写不符 | 重命名成英文小写，更新 `src` |
| 中文乱码 | 文件存成了 GBK | 用 VS Code 打开 → 右下角编码 → 选 `UTF-8` → 另存 |
| 点图片没反应 | 少了 `data-lightbox` | 卡片上的 `href` 和 `data-lightbox` 都要有 |
| 筛选点了没反应 | `data-filter` 和 `data-tags` 不一致 | 两边文字必须完全相同 |
| 深色模式下看不清 | 只改了浅色那份变量 | `html[data-theme="dark"]` 里也改一遍 |
| 导航项换页后没高亮 | 少 `aria-current="page"` | 给对应页面的那个链接加上 |
| 整站变成 404 | 上传时多套了一层文件夹 | `index.html` 必须在仓库根目录 |

---

## 14. 发布方式

| 场景 | 用什么 |
| --- | --- |
| 改错别字、改一句话 | GitHub 网页 → 点文件 → ✏️ → Commit |
| 换图片 / 加文章（多个文件） | `github.dev`（网址把 `github.com` 改成 `github.dev`），拖拽上传后提交 |
| 你已经有一套本地文件 | 改 `repo\` → 双击 `push-to-github.cmd` |
| 想用命令行 | `git add -A` → `git commit -m "说明"` → `git push origin master` |

发布后自检：

1. <https://cotbw.github.io/> 打开正常
2. 点进你改的那页看看
3. 手机宽度（F12 → 切设备模拟）没有横向滚动条
4. 深浅色都看一眼

---

## 15. 一页速查

```
改首页文案          → index.html 的 <section class="wrap hero">
加作品              → works.html 里复制一整张 <a class="card">，改 5 处
加文章              → 复制 posts/hello-world.html + blog.html 顶部加一条 + 首页加一条
改文章正文          → posts/xxx.html 的 <article class="prose">
改介绍页            → cv/index.html（.lore-list / .link-grid）
改关于              → about.html
换头像              → 覆盖 assets/img/avatar.jpg
换作品图            → 覆盖 assets/img/work-N.jpg
换配色              → assets/css/style.css 顶部 :root 和 html[data-theme="dark"] 两份
换主色              → --accent / --accent-2 / --accent-3 / --grad-btn
发布                → 双击 push-to-github.cmd，或网页 ✏️，或 github.dev
生效时间            → 30～60 秒，强刷 Ctrl + F5
```

有任何一处拿不准，就先把那段代码原样留着，改完先本地刷新看，别一次动太多地方 (๑•̀ㅂ•́)و✧
