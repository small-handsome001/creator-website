# creator-website

**[打开幽林的个人网站](https://small-handsome001.github.io/creator-website/)**

A reusable personal website template for creators.

这是一个适合个人主页、作品集和创作者展示页的静态网站模板。当前示例内容保留了幽林原个人网站中的项目、音乐和笔记信息，后续交付客户时可以只修改配置文件，不需要重写页面结构。

## 项目结构

```text
creator-website/
├─ dist/
│  ├─ index.html          页面结构
│  ├─ styles.css          布局、颜色、响应式样式
│  ├─ site-config.js      客户内容配置，交付时优先修改这里
│  ├─ script.js           内容渲染、主题切换和导航交互
│  └─ assets/
│     └─ avatar-web.jpg   示例头像
├─ .openai/
│  └─ hosting.json        ChatGPT Sites 的托管配置
└─ README.md
```

## 修改客户内容

优先编辑 `dist/site-config.js`，页面会根据配置自动渲染。

可以修改以下内容：

- `brand`：网站标题、姓名、站点描述
- `hero`：首页简介、头像、标签和当前状态
- `entries`：首页的三个入口卡片
- `projects.items`：项目卡片，可以增删
- `music`：音乐区作品信息和链接
- `notes.items`：笔记列表，可以增删
- `about.skills`：技能名称、说明和进度
- `about.contacts`：GitHub、社交平台或联系方式
- `footer`：页脚文字

### 替换头像

把客户图片放进 `dist/assets/`，然后在 `dist/site-config.js` 中写相对路径，例如 `./assets/client-avatar.jpg`。当前示例头像已经迁移为本地文件，不再依赖旧站图片地址。

### 修改颜色

主要颜色变量位于 `dist/styles.css` 文件顶部，包括 `--accent`、`--accent-soft`、`--pink`、`--yellow`、`--text` 和 `--bg`。

## 本地运行

在项目根目录执行：

```bash
python -m http.server 8000 --directory dist
```

然后打开 `http://127.0.0.1:8000/`。

直接双击 `dist/index.html` 也可以查看静态页面，但使用 HTTP 服务器更接近正式部署环境。

## GitHub Pages 部署

本项目的可部署文件位于 `dist/`，页面内部只使用相对路径：

- `./styles.css`
- `./site-config.js`
- `./script.js`
- `./assets/avatar-web.jpg`

因此站点部署在仓库子目录、项目域名或自定义域名下都不会因为资源路径以 `/` 开头而丢失资源。

推荐使用 GitHub Pages 的 GitHub Actions 部署方式，把 `dist/` 作为发布目录。若使用 GitHub Pages 的分支根目录方式，需要将 `dist/` 内的文件发布到 Pages 根目录，而不是让访问者进入一个额外的 `dist` 子目录。

## 交付范围

包含响应式布局、明暗主题切换、项目卡片、音乐区、笔记列表、技能进度、头像资源和外部链接。

不包含账号系统、后台管理、数据库、在线支付和复杂动画。客户需要提供文字、图片、项目链接和社交链接。

## 交付前检查

1. 修改 `dist/site-config.js`
2. 替换 `dist/assets/` 中的示例图片
3. 使用本地 HTTP 服务器打开页面
4. 检查手机宽度下的排版
5. 检查所有外部链接
6. 确认 GitHub Pages 发布目录指向 `dist` 的构建结果
