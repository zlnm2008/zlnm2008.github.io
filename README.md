# 个人主页 · 瑞士风格（Astro）

一个为大学生准备的**作品集型个人主页**模板：单页、纯静态、无后端，使用 Astro 构建，一键部署到 GitHub Pages。

- **定位**：个人名片 + 作品集 —— 介绍我是谁、做过什么、正在学什么，以及怎么联系我。
- **风格**：瑞士国际主义（Swiss / International Typographic Style）—— 纸色 `#f2efe8`、墨色 `#111110`、正红 `#cb2117`；12 列网格、大字号无衬线标题、大量留白、细分隔线、编号区块。
- **包含模块**：Hero 头图 → 关于我 → 项目与作品 → 学习轨迹与技能 → 联系方式 → 留言板（Giscus）→ 友链 → 页脚。
- **响应式**：手机 / 平板 / 桌面都已适配；支持键盘操作和「减少动态效果」设置。
- **自动部署**：已写好 GitHub Actions，推送到 `main` 即自动构建并发布。

> 页面里的姓名、学院、项目、时间线、联系方式、友链目前都是**占位示例**，发布前请按第 1 步替换成你自己的内容。

---

## 环境要求

- [Node.js](https://nodejs.org/) **22.23.4 或更高版本**（推荐装 24 LTS，Astro 7 的硬性要求）
- Git（推送到 GitHub 时用；也可以改用 GitHub Desktop 图形界面）
- 一个 GitHub 账号

## 本地预览

在项目目录里打开终端（PowerShell / 终端 / Git Bash 均可）：

```bash
npm install      # 第一次需要，安装依赖（几分钟）
npm run dev      # 启动本地开发服务器
```

打开 http://localhost:4321 就能看到页面。修改 `src/data/site.ts` 或样式文件保存后，浏览器会自动刷新。

其他命令：

```bash
npm run build    # 构建生产版本，输出到 dist/ 目录
npm run preview  # 预览构建结果
```

> 如果 `npm install` 报网络错误，多半是网络问题：重试，或先设置国内镜像 `npm config set registry https://registry.npmmirror.com`。

---

## 第一步：把占位内容换成你自己的

**所有文字内容都集中在 `src/data/site.ts` 这一个文件里**，改完保存即可。常用字段：

| 想改什么 | 字段 | 说明 |
| --- | --- | --- |
| 中文名 / 英文名 | `name` / `nameEn` | 首页大标题、导航、页脚都会用到 |
| 学校 / 学院专业 / 年级 | `school` / `major` / `grade` | 首页信息卡 |
| 当前状态 | `status` | 如「开放交流」「实习中」 |
| 一句话简介 | `tagline` | 首页大字标语，建议 20 字以内 |
| 分享描述 | `description` | 浏览器标签和分享预览里的简介 |
| 邮箱 | `email` | 首页、联系区、页脚都会用到 |
| 联系区小字 | `contactNote` | 如「看到消息后会尽快回复」 |
| 社交账号 | `socials` | 见下方说明 |
| 关于我 | `about` | `lead` 一句话开场 + `paragraphs` 段落 + `facts` 右侧信息栏 |
| 项目与作品 | `projects` | 见下方说明 |
| 学习轨迹 | `timeline` | 每项 `date` 时间、`title` 标题、`description` 描述 |
| 技能清单 | `skills` | 每个 `label` 分类对应一组 `items` |
| 友链 | `friends` | `name` 名字、`url` 链接、`note` 一句话介绍 |
| 留言板 | `giscus` | 见第三步 |

### `socials` 联系方式怎么填

```ts
{ label: 'GitHub', value: 'github.com/your-username', href: 'https://github.com/your-username' },
{ label: '微信', value: 'your-wechat-id', copy: true },
```

- 有网页的（GitHub、知乎、B 站等）：`value` 是显示的文字，`href` 填完整链接，整行可点。
- 没有网页的（微信号、QQ 号）：不填 `href`，加 `copy: true`，访客可以一键复制。
- 不想公开的账号：整行删掉即可。

### `projects` 项目怎么填

```ts
{
  no: '01',
  title: '项目名称',
  description: '一两句话讲清楚：做了什么、解决了什么问题、你用了什么。',
  tags: ['HTML', 'CSS', 'JavaScript'],
  year: '2026',
  link: 'https://github.com/你的用户名/项目仓库', // 留空字符串 '' 则不显示链接
  sample: true, // 占位示例才需要；换成真实项目后删掉这一行
},
```

- `link` 填了链接后，卡片标题旁边会出现 `↗`，**整张卡片都能点击**并强制在新标签页打开。
- `sample: true` 会在卡片右上角显示「示例 SAMPLE」角标；换成真实项目后删掉这个字段，角标就消失。
- `no` 是左上角的编号，建议保持 `01`、`02`、`03`……

### 关于隐私

GitHub Pages 上的一切都是公开的、能被搜索引擎收录的。**不要放**真实手机号、学号、宿舍地址、身份证号、课表等敏感信息；邮箱和公开的社交账号一般没问题。写「苏州大学大一学生」这类介绍没问题，但不要写可被冒用的信息。

---

## 可选：改配色、字体和细节

全部样式在 `src/styles/global.css`，开头 `:root` 里就是主要变量：

```css
:root {
  --paper: #f2efe8;   /* 纸色背景 */
  --ink: #111110;     /* 墨色文字 */
  --ink-soft: #57544e; /* 次要文字 */
  --red: #cb2117;     /* 正红点缀 */
  --red-bright: #ff4b3f; /* 深色背景上的红色 */
  --font-sans: ...;   /* 字体 */
  --max-width: 1440px; /* 版心宽度 */
}
```

- 只改 `--paper` / `--ink` / `--red` 三个变量，整站配色就换了一套。
- 想加粗标题、缩小留白：改 `.hero__name` 的 `font-size` 或 `--section-gap`。
- 换图标：替换 `public/favicon.svg`。
- 加区块：参考 `src/components/About.astro` 的结构，新建组件后在 `src/pages/index.astro` 里按顺序引入；区块编号在 `SectionHead` 的 `no` 参数里。

---

## 第二步：部署到 GitHub Pages（详细步骤）

整个流程：**建仓库 → 改地址配置 → 推代码 → 开 Pages → 等 Actions → 访问**。全程在浏览器 + 终端里完成，不需要买服务器。

> **当前状态**：这个项目已经部署上线，地址是 <https://zlnm2008.github.io/>，对应仓库 `zlnm2008/zlnm2008.github.io`。`astro.config.mjs` 已按这个仓库填好，远程仓库 `origin` 也已关联。下面的步骤保留作为说明：**以后改内容只需要按「7. 以后怎么更新」提交并 push**，其余步骤只有换账号/换仓库名时才需要重做。如果 Actions 里出现 `pages build and deployment` 失败而 `Deploy to GitHub Pages` 成功，按「4. 开启 Pages」把 Source 改成 **GitHub Actions** 即可（见常见问题）。

### 1. 新建仓库

登录 [github.com](https://github.com)，点右上角 **+ → New repository**。

- **Repository name** 二选一：
  - **方案 A（推荐，网址最短）**：`你的用户名.github.io`，比如 `xiaoming.github.io`。
    最终网址：`https://xiaoming.github.io/`
  - **方案 B**：任意名字，比如 `personal-homepage`。
    最终网址：`https://xiaoming.github.io/personal-homepage/`
- **Public / Private**：选 **Public**。GitHub 免费账号的 Pages 只对公开仓库开放。
- 下面的「Add a README file」等选项**都不要勾**（仓库里已经有 README 了）。
- 点 **Create repository**。

### 2. 修改 `astro.config.mjs`（只有方案 B 需要）

打开项目根目录的 `astro.config.mjs`：

```js
export default defineConfig({
  // 方案 A：仓库名是 xiaoming.github.io 时，保持这样：
  site: 'https://your-username.github.io',
  base: '/',

  // 方案 B：仓库名是 personal-homepage 时，改成：
  // site: 'https://your-username.github.io',
  // base: '/personal-homepage',
});
```

- 把 `your-username` 换成你的 GitHub 用户名。
- 方案 B 的 `base` 必须写成 `/仓库名`（前面有斜杠、末尾没有斜杠）。
- **`base` 和仓库名对不上，页面会没有样式、链接全 404。** 改完保存。

### 3. 把代码推送到 GitHub

项目目录已经初始化好 Git 仓库并做好了初始提交，提交作者是 `zlnm2008`，远程仓库 `origin` 也已关联到 `https://github.com/zlnm2008/zlnm2008.github.io.git`。**本仓库不需要重复执行下面的 2)、3)**；这里保留完整命令，方便你在换电脑、换仓库名或重新开始时对照使用。在项目目录里打开终端，依次执行（每行回车一次）：

```bash
# 1) 设置提交身份（只需一次；换成你自己的名字和注册 GitHub 用的邮箱）
git config --global user.name "你的名字"
git config --global user.email "你注册GitHub用的邮箱"

# 2) 关联远程仓库（把用户名和仓库名换成你的）
git remote add origin https://github.com/你的用户名/仓库名.git

# 3) 推送到 GitHub
git push -u origin main
```

- 第 2 步如果提示 `remote origin already exists`，说明之前关联过：改用 `git remote set-url origin https://github.com/你的用户名/仓库名.git`，再执行第 3 步。
- 想把初始提交的作者也改成自己：设置好身份后执行一次 `git commit --amend --reset-author --no-edit`（只是改作者记录，不会改代码）。
- 如果文件夹里没有 `.git`（比如你是重新下载的代码压缩包），先执行 `git init -b main`、`git add .`、`git commit -m "init: 我的个人主页"`，再执行上面三步。
- 第一次 `git push` 会弹出浏览器要求登录 GitHub，按提示授权即可。如果终端要求输入密码，**不要输入 GitHub 登录密码**：去 GitHub → 右上角头像 → **Settings → Developer settings → Personal access tokens → Fine-grained tokens → Generate new token**，只勾选这个仓库的 **Contents: Read and write**，生成后复制 token 当密码粘贴。
- 推送成功后刷新仓库页面，应该能看到 `src/`、`public/`、`.github/` 等文件。`node_modules/` 不应出现在仓库里（`.gitignore` 已排除，**不要把 `node_modules` 拖进网页上传**）。

> 不想用命令行？可以装 [GitHub Desktop](https://desktop.github.com/)：File → Add local repository → 选 `personal-homepage` 文件夹 → Publish repository（取消勾选 Keep this code private，仓库名按方案 A/B 规则起）。发布后同样会推送到 GitHub。

### 4. 开启 Pages

进入仓库页面 → **Settings** → 左侧 **Pages** → **Build and deployment**：

- **Source** 选 **GitHub Actions**（不要选 Deploy from a branch，也不要选 Jekyll 模板）。

保存后不需要其他操作。

> 本仓库目前是通过首次推送时 GitHub 自动开启的 Pages（Source 还是 Deploy from a branch），站点已经能正常访问；但这样每次推送都会多跑一个会失败的 `pages build and deployment`。**请到 Settings → Pages 把 Source 改成 GitHub Actions**，以后 Actions 里就只剩 `Deploy to GitHub Pages` 一个工作流。

### 5. 等待自动部署

点仓库顶部 **Actions** 标签，会看到名为 **Deploy to GitHub Pages** 的工作流：

- 黄色圆点 = 构建中（第一次约 1–3 分钟）
- 绿色勾 = 成功
- 红色叉 = 失败，点进去看哪一步红了；常见原因见下面的「常见问题」

也可以在 Actions 页面左侧点该工作流 → 右侧 **Run workflow → Run workflow** 手动触发一次。

### 6. 访问你的主页

部署成功后，在 **Settings → Pages** 页面顶部会显示 `Your site is live at ...`，就是你的网址：

- 方案 A：`https://你的用户名.github.io/`
- 方案 B：`https://你的用户名.github.io/仓库名/`

（方案 B 的地址**结尾要带斜杠**。）

### 7. 以后怎么更新

每次改完内容（比如换了项目、更新了学习轨迹）：

```bash
git add .
git commit -m "update: 更新项目部分"
git push
```

等 Actions 再次变绿，刷新网页（`Ctrl + F5` 强制刷新）即可，大约 1 分钟。

### 常见问题

- **404 / 页面打不开**
  1. 确认第 4 步的 Source 选的是 **GitHub Actions**；
  2. 确认 Actions 里最后一次构建是绿色；
  3. 方案 B 确认访问地址是 `https://用户名.github.io/仓库名/`（结尾带 `/`）；
  4. 确认仓库名和 `astro.config.mjs` 的 `base` 对应。
- **页面能打开但完全没样式 / 字体不对**：`base` 没配对。方案 A 用 `'/'`，方案 B 用 `'/仓库名'`，改完 push。
- **Actions 在 `npm ci` 一步失败**：通常是 `package-lock.json` 没被提交。确认 `package-lock.json` 在仓库里（`.gitignore` 不要忽略它）；实在不行把工作流里的 `npm ci` 临时改成 `npm install`。
- **Actions 在 `setup-node` 或构建时报 Node 版本错误**：工作流已用 Node 24；Astro 7 需要 Node 22.23.4 以上，本地开发也请装 24 LTS。
- **仓库是 Private 导致 Pages 不可用**：免费账号请把仓库改成 Public（Settings → 最下方 Danger Zone → Change visibility）。
- **`git push` 被拒绝（rejected / non-fast-forward）**：先 `git pull --rebase origin main`，再 `git push`。
- **`git push` 报 SSL / schannel / `SEC_E_NO_CREDENTIALS` 之类的错误**：多半是代理、加速器（如 Watt Toolkit / GitHub 加速工具）或系统证书造成的。先关掉这类工具后重试；还不行再检查系统时间是否准确。部署本项目时本机开着加速器，是临时用 `git -c http.sslBackend=openssl` + 系统里该工具的根证书完成的，普通用户一般不需要这样做。
- **Actions 里 `pages build and deployment` 红叉、但 `Deploy to GitHub Pages` 是绿勾**：页面其实已经正常上线。按第 4 步把 Pages 的 Source 改成 **GitHub Actions**，这个多余的工作流以后就不会再跑。
- **本地 `npm run dev` 打开 404**：如果用了方案 B（`base` 不为 `/`），本地地址是 `http://localhost:4321/仓库名/`。

---

## 第三步（可选）：接通留言板 Giscus

留言板用 [Giscus](https://giscus.app/zh-CN)：访客用 GitHub 账号登录后就能留言，留言存在你仓库的 Discussions（讨论区）里，**免费、不需要服务器、不需要数据库**。没接通前，页面会显示「留言板还没接通」的占位说明，不影响其他功能；接通后评论区才会出现。

留言板不需要先部署完成，但需要一个**公开的 GitHub 仓库**和仓库的 Discussions 功能。

### 1. 开启 Discussions

仓库 → **Settings** → **General** → **Features** → 勾选 **Discussions**。

然后到仓库顶部的 **Discussions** 标签，确认左侧分类里有 **Announcements**（没有就点分类旁的编辑图标新建一个，名字叫 `Announcements`）。Giscus 默认把每条页面留言挂在一个讨论里，Announcements 分类只允许管理员发起新讨论、所有人都能评论，正是 Giscus 推荐的用法。

### 2. 安装 Giscus 并拿到两个 ID

1. 打开 [giscus.app](https://giscus.app/zh-CN)。
2. 在 **Repository** 输入框里填 `你的用户名/仓库名`，点右侧按钮，按提示把 **Giscus App** 授权安装到你的仓库（选 **Only select repositories** → 只选这一个仓库）。
3. 授权后回到 giscus.app，页面会显示仓库已启用。往下滚动到「启用 giscus」区域，记下：
   - **repository ID**（`repoId`，一串字母数字，如 `R_kgDO...`）
   - **category ID**（`categoryId`，如 `DIC_kwDO...`），分类选 **Announcements**
4. 页面底部的嵌入代码 `data-repo-id="..."`、`data-category-id="..."` 就是这两个值；`data-category` 是分类名。

### 3. 填入配置

打开 `src/data/site.ts`，把 `giscus` 改成：

```ts
giscus: {
  repo: '你的用户名/仓库名',
  repoId: '上一步的 repository ID',
  category: 'Announcements',
  categoryId: '上一步的 category ID',
},
```

保存后：

```bash
git add .
git commit -m "feat: 接通留言板"
git push
```

等 Actions 变绿，刷新网页，留言板区域就会出现真正的评论区。用 GitHub 登录后发一条测试留言，同时到仓库的 Discussions 标签确认讨论已创建。

### 留言板常见问题

- **评论框没出现 / 提示未配置**：逐项检查 `repo`（`用户名/仓库名`）、`repoId`、`categoryId` 是否与 giscus.app 显示的一致；Discussions 是否开启；Announcements 分类是否已创建；Giscus App 是否授权给了这个仓库；仓库是否公开。
- **评论框加载不出来或很慢**：giscus 依赖 GitHub 的域名，国内部分网络环境有时加载不稳定，换网络（如手机流量）试试；加载本身是懒加载，等几秒。
- **想改主题**：在 `src/components/Guestbook.astro` 的脚本里把 `data-theme` 从 `light` 改成 `preferred_color_scheme`、`dark`、`noborder_light` 等（可选值见 giscus 文档）。

---

## 目录结构

```text
personal-homepage/
├── .github/workflows/deploy.yml   # GitHub Actions：自动构建并部署到 Pages（不用改）
├── preview/                       # 成品截图：desktop.png（桌面端）、mobile.png（手机端）
├── public/                        # 原样复制到网站根目录
│   ├── favicon.svg                # 网站图标
│   ├── robots.txt
│   └── .nojekyll
├── src/
│   ├── components/                # 页面各区块（Header / Hero / About / Projects / Learning / Contact / Guestbook / Friends / Footer / SectionHead）
│   ├── data/site.ts               # ★ 全部文字内容都在这里（改内容只改它）
│   ├── layouts/Layout.astro       # HTML 骨架、SEO、字体与全局样式引入
│   ├── pages/index.astro          # 首页：按顺序拼装各组件
│   └── styles/global.css          # ★ 全部样式与配色变量
├── astro.config.mjs               # ★ 部署地址 site / base
├── package.json                   # 依赖与命令
├── package-lock.json              # 锁定依赖版本（要提交到仓库）
├── tsconfig.json
└── README.md
```

---

## 设计说明（瑞士风格）

- **网格**：12 列栅格，内容以 `01`–`06` 编号分节，每节顶部一条 2px 横线 + 红色编号 + 中文标题 + 英文小标（如 `Selected Works`）。
- **字体**：英文与数字用 `Inter Variable`（已打包进站点，不请求外部字体）；中文回退到系统无衬线（苹方 / 微软雅黑 / HarmonyOS Sans 等），加载快。
- **色彩**：纸色 `#f2efe8` 作底（比纯白更像纸张、不刺眼），墨色 `#111110` 作字，正红 `#cb2117` 只做点睛——编号、方块、箭头、悬停态。
- **交互**：项目卡片悬停整卡反转为黑底纸字；导航下划线从左侧展开；链接悬停变红；复制邮箱 / 微信号有「已复制 ✓」反馈；卡片整卡可点。
- **无障碍**：跳过导航链接、`:focus-visible` 红色轮廓、语义化标签、`aria-label`、尊重 `prefers-reduced-motion`。

## 可选的下一步

- 换/加项目：整理课程作业、比赛、社团作品，替换 `projects` 里的示例。
- 换一张自己的插画或照片作 Hero 右侧视觉（目前靠排版建立风格，无需图片）。
- 加第二页（如「现在 / Now」或博客）：Astro 支持多页面，新建 `src/pages/xxx.astro` 并在导航里加链接。
- 绑定自己的域名：仓库 Settings → Pages → Custom domain；同时更新 `astro.config.mjs` 的 `site`，并在 `public/` 放 `CNAME` 文件。
- 换配色：改 `global.css` 里的三个变量，就能得到完全不同气质但仍是瑞士风格的页面。

## 许可

模板代码可自由修改、使用和分享。Inter 字体由 Rasmus Andersson 制作，以 SIL Open Font License 1.1 授权（经 `@fontsource-variable/inter` 打包）。示例文案仅作占位。
