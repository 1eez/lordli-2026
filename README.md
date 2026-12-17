# lord Li 个人官网 · 首页预览

Node.js 24.16.0，Astro 静态输出。当前版本用于设计评审，尚未替换线上站点。

发布到服务器：[网站发布流程](1.文档中心/03-网站发布流程.md)（构建、压缩、上传、解压）。

```sh
npm ci
npm run build
npm run preview -- --port 4321
```

打开 http://127.0.0.1:4321/ 。构建时会生成全文搜索索引；`npm run dev` 可实时开发，但首次搜索需要先构建索引并使用 preview。

当前 Astro 的预览命令会启动后台服务，可使用 `npx astro preview status` 查看状态、`npx astro preview stop` 停止服务。

## 已实现

- 艺术展陈式首页、响应式样式、章节标题错峰显现及减少动态效果支持。
- `lord Li` 原创 SVG 字标；精简版洛伦兹轨迹在进入页面时描绘一次，作品展板支持轻微悬停与键盘聚焦反馈。
- 洛伦兹标题链接到维基百科；σ、ρ、β 滑块实时重绘，支持重置经典参数。收敛时显示稳定点，关闭 JavaScript 时仍保留静态图形和百科链接。
- 七大栏目入口、首页精选与独立 `/work/` 作品集；10 件作品按小游戏、小程序、公众号排列，支持二维码放大、保存和查看原图。
- 首页、作品集、公众号列表、个人简介和技能页支持中英文切换。公众号备份在首页展示最新 3 篇，完整列表见 `/wechat/`。
- 乐理文章阅读页、首页目录与数量、搜索索引均由 `/data/v1/music-theory/` 的 JSON 数据在构建时生成。
- Pagefind 全文搜索、`⌘K / Ctrl+K`、移动端导航。
- 正式文章位于 `src/content/articles/`，发布产物仅位于 `dist/`。

构建后每页 HTML 内联全部页面 CSS，减少弱网下额外样式请求；图片、字体、脚本及搜索索引保留独立文件与缓存。部署时仍需上传完整 `dist/`，不能只上传首页 HTML。

SEO 已按生产域名 `https://lordli.com` 开放收录，提供页面独立标题与摘要、canonical、Open Graph、首页 Person 结构化数据，以及自动包含所有阅读页的 `/sitemap.xml` 和 `/robots.txt`。首页及履历侧重 AI 应用、金融科技、产品经理与项目经理的岗位搜索意图。正式上线后向百度搜索资源平台、Google Search Console 提交站点地图，并检查服务器无 `X-Robots-Tag: noindex`。完整双语文章、正式语言 URL 和旧链接重定向仍待后续实施。

## 主要文件

- `src/pages/index.astro`：首页内容与布局。
- `src/pages/work.astro`：完整作品集页面，分类及数量随作品清单更新。
- `src/data/works.ts`：作品清单、类别、顺序、首页精选及可选的中英文简介。
- `src/components/WorkCard.astro`：首页和作品页共用的二维码作品展板。
- `src/styles/portfolio.css`：作品区、作品集页面和宽幅二维码弹窗样式。
- `src/styles/global.css`：视觉变量、版式、响应式和动效。
- `src/lib/interactions.ts`：搜索、二维码、语言切换与菜单。
- `src/lib/content.ts`：原始 Markdown 的构建时读取与渲染。
- `src/content/articles/`：个人简介、技能页及各栏目文章的 Markdown 源文件，公众号文章位于 `wechat/` 子目录。
- `src/components/Wordmark.astro`：原创小写 SVG 字标。
- `scripts/generate-lorenz.mjs`：使用 RK4 积分生成精简版洛伦兹吸引子，运行 `node scripts/generate-lorenz.mjs` 可重新生成 `src/assets/lorenz-attractor.svg`。
- `src/lib/lorenz.mjs`：构建与浏览器共用的 RK4 求解、轨迹投影及稳定点判断。
- `src/lib/lorenz-controls.ts`：参数滑块、数值显示、限频重绘与重置。
- `public/data/v1/music-theory/index.json`：乐理文章清单与展示顺序；同目录的 `*.zh.json` 提供文章正文。
- `public/fonts/`：本地托管字体与 OFL 授权说明。

维护乐理文章时，将正文 JSON 放入 `public/data/v1/music-theory/`，并在该目录的 `index.json` 中添加对应条目（`id`、`title`、`description`、`locale`、`url`）。网页按索引顺序展示，标题与正文读取文章 JSON。无需修改首页 section 或手动填写篇数；执行 `npm run build` 后上传完整 `dist/`，即可同步更新目录、数量、阅读页、站点地图和全文搜索。仅上传 JSON 不会更新已生成的静态网页。

原站文章来源：`1eez/2023_SouceCode_Backup` 的 `MkDocs/lordsite/docs`，提交 `cabc9683df6aa3365068cf0b45c6d4f049a4ea43`。所需文章与图片均已迁入正式内容和素材目录；临时下载目录已清理。
