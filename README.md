# 个人空间 · 作品集与生活记录

一个简洁的个人网站，用于展示视频与图片作品集，并记录生活日常。

## 功能

- **首页**：简介 + 图片作品集、AI 视频作品集、代码、生活记录、简历
- **作品集**：可按「全部 / 图片作品集 / AI 视频作品集」筛选；支持 B 站/YouTube 嵌入或本地视频
- **生活记录**：日常随笔列表与文章详情
- **简历**：在线浏览 PDF 简历，支持新标签页打开与下载

## 技术栈

- React 18 + Vite 5
- React Router 6
- 纯 CSS（深色主题、响应式）

## 快速开始

```bash
# 安装依赖
npm install

# 本地开发
npm run dev
```

浏览器打开 http://localhost:5173 即可。

## 自定义内容

内容通过编辑 **JSON 文件** 完成，详见 **[更新指南.md](./更新指南.md)**。

- **作品集**：编辑 **`public/data/portfolio.json`**；`type` 为 `"video"` 的显示在 AI 视频作品集，`"image"` 的显示在图片作品集。
- **代码板块**：编辑 **`public/data/code.json`**，按 `id / title / description / link` 增删条目即可在首页「代码」区显示。
- **生活记录**：编辑 **`public/data/life.json`**。
- **简历**：将 PDF 放到 **`public/resume.pdf`**。

保存后刷新浏览器即可看到更新。

## 部署

执行 `npm run build` 后，将 `dist` 目录部署到任意静态托管（如 Vercel、Netlify、GitHub Pages）即可。
