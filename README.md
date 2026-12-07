# WBO 白板（whitebophir）for Dopame OS

把 [lovasoa/whitebophir](https://github.com/lovasoa/whitebophir) 迁移为 Dopame OS 应用。
保留上游原来的页面、工具栏、Handlebars 模板和客户端交互；只做了在 Dopame
运行所必需的兼容性补丁。

- 上游版本：**whitebophir v2.18.48**（commit `73265cd`）
- 上游许可证：AGPL-3.0-or-later，见 `LICENSE`
- 应用 ID：`whitebophir`
- 后端：上游 WBO 服务（Node/Bun + Socket.IO + SVG 文件存储）
- 数据：每个白板保存为一个 SVG 文件，位于应用数据目录

## 功能

- 画笔（Pencil）、直线（Straight line）、矩形（Rectangle）、椭圆（Ellipse）、文字（Text）
- 橡皮擦（Eraser）
- 同一白板打开两个窗口，实时同步（Dopame 兼容入口；见“和上游的差异”）
- 关闭应用后重新打开，白板内容仍在
- 下载白板为 SVG 图片
- 另外保留上游的网格、手形选择、缩放、清空、颜色/粗细/透明度等工具

## 在 Dopame OS 上安装（验收）

在刚装好的 Dopame OS 上，安装本仓库构建出的应用包，然后从应用列表打开 WBO。运行时不需要 `bun install`、`acdev build`、改配置或手动补依赖；前端产物、后端和随包程序都在包内。

下面的“从源码构建”步骤只用于开发或复现构建。

## 从源码构建（开发）

需要 Bun 1.4+ 和 acdev 1.2.3。

```sh
git clone https://github.com/0x00-Migration/app-whitebophir-Pratricia.git
cd app-whitebophir-Pratricia
bun install
acdev check
acdev build
acdev install
```

然后在 Dopame 应用列表里打开 **WBO**。

开发模式：

```sh
bun install
acdev dev
```

Dopame 0.5.0 把每个应用窗口开成独立实例，`window.open` 也被拦截；为了让
“两个窗口实时同步”可用，本迁移在画板 HUD 加了一个 Dopame 兼容的 **New window**
入口（上游没有），并用共享 `private` 文件做跨实例中继。上游本身仍是用同一白板
URL 开两个浏览器窗口/标签页。

## 使用

1. 打开 WBO，在首页输入白板名，例如 `team-board`，点 **Go**。
2. 用工具栏选择画笔、直线、矩形、椭圆、文字或橡皮擦在白板上操作。
3. 点画板 HUD 的 **New window**（Dopame 兼容入口，上游没有）：第二个窗口会打开
   同一白板；在任一窗口画，另一个窗口实时更新（约 0.3–1 秒）。
   - 上游在浏览器里也可以直接用同一白板 URL 开第二个窗口/标签页。
4. 画完等待约 2–3 秒，让 WBO 把白板写入磁盘。
5. 点工具栏的 **Download**，当前白板会导出为 `<白板名>.svg`。

## 数据位置

WBO 后端使用 `ACDE_APP_DATA` 作为应用数据目录，白板保存在：

```text
$ACDE_APP_DATA/boards/board-<白板名>.svg
```

在 Linux（包括 Dopame OS 正式安装）上通常是：

```text
~/.local/share/acde/apps/whitebophir/boards/
```

如果设置了 `XDG_DATA_HOME`，就是：

```text
$XDG_DATA_HOME/acde/apps/whitebophir/boards/
```

在 Windows 的 `acdev dev` 会话中实际路径是：

```text
%USERPROFILE%\.local\share\acde\apps\whitebophir\boards\
```

例如本机验证生成了：

```text
C:\Users\17038\.local\share\acde\apps\whitebophir\boards\board-acceptance-test.svg
```

注意：`acde/storage/app-whitebophir/` 是浏览器的 localStorage/cookie 存储位置，
不是白板文件；白板只在上面的 `apps/whitebophir/boards/` 下。

应用包本身是只读的；不要往仓库目录里写数据。

下载的 SVG 通过 `acde:fs` 写入共享的 Downloads 文件夹：

- Dopame OS 正式安装：用户的系统 Downloads，通常是 `~/Downloads/`
- Windows 的 `acdev dev` 会话：实际是
  `%USERPROFILE%\.local\share\acdev\places\downloads\`
  （例如本机验证的 `C:\Users\17038\.local\share\acdev\places\downloads\acceptance-test.svg`）

若运行环境没有 `acde:fs`（普通浏览器），会退回上游的 Blob 下载。

## 服务与通信

- 随包带的服务：无（`vendor/wbo-server.js`、`client-data` 都在应用包内）。
- 现场安装：无。
- 后端：WBO 服务监听应用私有端口 5001，由 Dopame 改成私有 socket；页面同源访问。

## 使用的 AI 工具

迁移、代码修改、测试和文档由 OpenCode 编码代理（DeepSeek V4.1 Flash）协助完成；没有把未公开的上游开发文档提供给外部 AI 工具。

## 和上游的差异

只改了在 Dopame 中运行所需的兼容层，没有重画界面：

- **客户端改成 classic bundle**：Dopame 页面来自 `http://acde.local`，后端是
  另一个 host；原生 ES module 会被运行时拒绝（`module ... is not a local file`）。
  因此把 `board_boot.js`、`index.js` 和全部工具模块打成 IIFE classic 脚本，
  页面用普通 `<script>` 加载。上游的模板、DOM、工具栏和绘制逻辑不变。
- **Socket.IO 客户端打包**：`socket.io-client` 直接打进画板 bundle，不再依赖
  `/socket.io/socket.io.js` 的单独脚本请求；后端重启时页面不会因为脚本加载失败
  而永久停在 Loading。
- **工具注册表**：上游用动态 `import()` 加载工具；改为预生成的
  `client-data/js/tool_module_bundle.js`，打包时静态引入全部工具。
- **`import.meta`**：`board_full_runtime_modules.js` 和 `tool_icon_badge.js`
  改用 `location.origin` 计算资源地址。
- **`base href`**：`server/http/templating.mjs` 支持 `WBO_PUBLIC_ORIGIN`，
  固定为 `http://acde.local`，避免页面把资源指向代理的 `localhost`。
- **表单导航**：Dopame 窗口不执行表单默认 GET 跳转，`client-data/js/index.js`
  改为显式 `location.assign()`。
- **SVG 几何属性**：直线、矩形、椭圆工具把 `x1.baseVal.value` 等改成
  `setAttribute()`；Dopame 的 SVG 实现没有这些 animated property。
- **橡皮擦命中**：Dopame 的 `elementFromPoint` 不总能命中 SVG 子元素，
  橡皮擦增加按 `getBBox()` 的坐标命中回退。
- **SVG 导出**：Dopame 的 `XMLSerializer` 会生成 `<xmlns:g>` 这类无效前缀，
  导出改用 `outerHTML`；Download 优先写入 Downloads，失败才走 Blob 下载。
- **数据目录**：`WBO_HISTORY_DIR` 指向 `$ACDE_APP_DATA/boards`，保存间隔
  调为 500 ms，保证画完 2–3 秒后退出也能落盘。
- **Dopame 两窗口入口 + 中继**：Dopame 0.5.0 把每个窗口开成独立应用实例，
  `window.open` 被拦截；画板 HUD 增加 **New window** 按钮（上游没有），并用 app
  私有目录的 `wbo-live-*.json` 文件在实例间中继绘制消息，让两个独立实例实时同步。
  这是唯一新增的界面元素。

## 未暴露 / 禁用的上游功能

这个迁移是本地单机应用，不提供公网服务，因此以下功能没有配置或没有入口：

- JWT 登录（`AUTH_SECRET_KEY` 未设置）
- Cloudflare Turnstile 人机验证（没有密钥）
- 版主、举报、封禁、临时版主等在线社区管理功能（没有版主配置）
- OTLP/OpenTelemetry 导出（`OTEL_SDK_DISABLED=true`，不连外部服务）
- 通过公网 URL 分享白板：只能在同一个应用实例的窗口之间协作

白板的“公开板 / 随机板 / 命名板”页面仍然保留，但都只在本机应用内有效。

## 已知问题

- 不支持跨机器协作；没有配置公网地址和端口。
- **Dopame 两窗口是兼容实现**：每个窗口是独立应用实例，客户端通过 `private`
  目录的 `wbo-live-*.json` 文件中继绘制消息（约 0.3–1 秒延迟）；第二个实例的
  后端不持久化中继消息，权威数据仍由第一个后端写入 board 文件，新开实例会从
  文件读取最新内容。上游本身仍是用同一白板 URL 开两个浏览器窗口。
- Download 直接写入 Downloads，不弹保存对话框。
- 上游的 JWT/版主/举报 UI 代码仍在 bundle 中，但没有配置入口；README 不把它们
  算作可用功能。
- 手形工具对复杂 SVG transform 的选择行为取决于 Dopame 渲染器；核心的画笔、
  直线、矩形、椭圆、文字、橡皮擦、持久化和 SVG 下载已验证。

## 从源码重新生成 vendor bundle

`vendor/wbo-server.js`、`client-data/js/board.bundle.js` 和
`client-data/js/index.bundle.js` 已提交，正常安装不需要重新生成。修改上游源码后：

```sh
bun install --cwd server
bun run build:vendor
```

这会重新生成服务端 bundle、两个客户端 classic bundle 和
`client-data/js/tool_module_bundle.js`。

## 自动化测试

`e2e/wbo.e2e.ts` 使用 `acdev/test`：

```sh
acdev test --workers 1
```

host 单应用会话会跑核心流程：命名白板、画笔、橡皮擦、直线/矩形/文字、
重新加载后的持久化、SVG 下载；`New window` 用例在 host 上 skipped（单应用会话
不能开第二个应用窗口）。

在 Dopame OS 桌面/VM 会话里跑：

```sh
acdev test --vm --workers 1
```

同一个文件会额外启用 `New window` 用例：确认第二个窗口打开同一白板，并在第一
窗口画一笔后断言第二窗口的 `#drawingArea path` 数量增加；本机 VM **2/2**。
中继通过共享 `private` 文件，延迟约 0.3–1 秒；权威 board 文件仍由第一个后端写入。

## 核心功能验证步骤

1. **画笔/直线/矩形/文字**：进入命名白板，分别选择 Pencil、Straight line、Rectangle、Text，在白板区域绘制或点击输入，确认出现对应的 SVG 元素。
2. **橡皮擦**：选择 Eraser，在已画内容上拖动，确认内容被擦除或路径数量变化。
3. **两窗口实时同步**：点画板 HUD 的 **New window**（Dopame 兼容入口）；第二个
   窗口打开同一白板，在一个窗口画一笔，另一个窗口约 0.3–1 秒内出现。上游在
   浏览器里用同一白板 URL 开第二个窗口即可。
4. **持久化**：画完等待 2–3 秒，完全退出应用再打开，重新进入同名白板，确认内容还在。
5. **SVG 下载**：点 Download，确认 Downloads 中出现 `<白板名>.svg`，文件包含 `<svg>` 和绘制内容。

## 验证记录

在 `acdev dev` 的桌面会话中完成：

- 画笔、直线、矩形、椭圆、文字、橡皮擦均可用，控制台无错误
- 两窗口实时同步：VM e2e 通过（`New window` 打开同一白板，第二窗口的 path 数随
  第一窗口增加）；手工截图确认，约 0.3–1 秒中继延迟
- 画完等待 3 秒，完全退出应用/开发会话后重新打开，内容仍在
- Download 生成有效的 SVG（`<svg xmlns=...>`，包含 line/ellipse/text/path）

## 目录结构

```text
acde.config.jsonc          应用配置（entry "/", backend, capabilities）
src/server.ts              Dopame 后端入口，设置数据目录和 WBO 环境变量
wbo-entry.mjs              上游 server 的 bundle 入口
server/                    上游 WBO 服务端（含必要补丁）
client-data/               上游 WBO 客户端（含必要补丁和 classic bundle）
vendor/wbo-server.js       预打包的后端（含 npm 依赖）
vendor/translations.json   后端模板翻译
scripts/build-vendor.mjs   重新生成 vendor bundle 的脚本
icon.svg                   应用图标
```
