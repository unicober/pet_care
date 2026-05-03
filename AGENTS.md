# 项目说明

## 协作偏好

- 用户叫赵世杰，擅长 C++。
- 用户对 CSS 不熟，解释网页样式时要用大白话，不要只堆 CSS 术语。
- 修改样式时，最好说明“它会让页面哪里变大/变小/靠左/靠右/颜色更深/间距更宽”等直观效果。

## 项目定位

- 这是一个宠物洗护店单页网站，品牌名是 `PawSpa 萌爪洗护`。
- 页面内容围绕宠物洗浴、皮毛养护、精修造型、洗护流程、客户评价、在线预约和门店位置。
- 目标用户是宠物家长，所以页面文案偏温和、可信、服务细节清楚。

## 技术栈

- 使用 Next.js App Router。
- 主要依赖：`next`、`react`、`react-dom`。
- `package-lock.json` 当前锁定的大版本信息：
  - Next.js `16.2.4`
  - React `19.2.5`
  - React DOM `19.2.5`
- 没有 TypeScript，没有 Tailwind，没有额外 UI 组件库。

## 常用命令

- 本地开发：`npm run dev`
- 构建检查：`npm run build`
- 生产启动：`npm run start`

## 目录结构

- `app/layout.js`：全站根布局，设置中文页面语言和网页 metadata。
- `app/page.js`：主页面组件，包含所有业务内容和交互。
- `app/globals.css`：全站样式文件，页面所有 CSS 基本都在这里。
- `public/assets/`：Next.js 页面实际引用的静态图片资源。
- `assets/`：同名图片备份或来源目录，当前内容与 `public/assets/` 重复。
- `index.html`：一份静态 HTML 版本，和 Next.js 页面内容类似，但当前主要入口应看 `app/` 下的 Next.js 实现。
- `.next/`、`node_modules/`、`dev-server.log`：生成物或本地运行产物，不应手动维护。

## 页面结构

`app/page.js` 是客户端组件，开头有 `"use client"`，因为页面使用了 React state、effect 和表单交互。

主要模块：

- 顶部导航：品牌、锚点导航、预约按钮。
- 首屏 Hero：品牌大标题、核心服务说明、评分/响应时间/经验数据。
- 服务套餐：三张套餐卡片，分别是“清爽基础洗”“皮毛养护洗”“精修造型”。
- 洗护流程：左侧图片轮播，右侧 4 步流程说明。
- 客户评价：横向自动滚动评价列表。
- 在线预约：预约表单、门店电话、地址、营业时间和地图图片。
- 页脚：版权和服务承诺。

## 主要交互

- 洗护流程轮播：`activeProcessSlide` 每 `4200ms` 自动切换一次，也可以点击圆点手动切换。
- 套餐选择：点击“选择套餐”后会滚动到预约表单，并自动填入对应套餐。
- 表单提交：只在前端模拟提交，不会发请求到后端；提交后清空表单，并显示短暂提示。

## 样式说明

- 所有主要样式集中在 `app/globals.css`。
- 颜色变量在 `:root` 中定义，例如：
  - `--ink`：正文深色文字。
  - `--muted`：浅一些的说明文字。
  - `--cream`：浅奶油色背景。
  - `--mint`：浅绿色背景。
  - `--coral`：橙红色按钮和价格强调。
  - `--teal`：品牌绿色。
- 页面整体是暖色、清爽、宠物护理风格。
- 卡片圆角基本是 `8px`，符合当前设计风格，不要随便改成很大的圆角。
- 移动端适配在 `@media (max-width: 860px)` 和 `@media (max-width: 520px)` 中处理。

给用户解释 CSS 时，可以这样说：

- `padding`：盒子里面的留白。
- `margin`：盒子外面的距离。
- `grid-template-columns`：把一行切成几列。
- `gap`：卡片之间、行列之间的缝。
- `border-radius`：边角圆不圆。
- `box-shadow`：阴影，让卡片看起来浮起来一点。
- `background`：背景色或背景图。
- `object-fit: cover`：图片会铺满容器，多出来的边缘会被裁掉。

## 图片资源

Next.js 页面引用的是 `/assets/...` 路径，也就是 `public/assets/` 下的文件。

当前图片：

- `grooming-carousel-dog-bath.png`
- `grooming-carousel-cat-rinse.png`
- `grooming-carousel-dog-dry.png`
- `grooming-carousel-finished.png`
- `pawspa-qujiang-map.png`

如果新增页面里要直接通过 `/assets/xxx.png` 访问图片，应把图片放进 `public/assets/`。

## 修改注意事项

- 优先修改 `app/page.js` 和 `app/globals.css`。
- 不要把 `.next/`、`node_modules/`、`dev-server.log` 纳入人工维护。
- 如果改了页面内容，注意同步中文文案的语气：要像真实门店服务介绍，不要变成夸张广告。
- 如果改了预约表单，目前它没有后端；除非明确新增接口，否则不要假装已经真正提交预约。
- `app/layout.js` 里的 metadata 要保持中文正常编码。
- `index.html` 是静态版本，修改 Next.js 页面时不一定会自动同步它；除非用户明确要求静态 HTML 也更新。
