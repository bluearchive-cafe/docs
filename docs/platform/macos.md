# macOS 安装 <span id="macos-installation"></span> {#macos-平台安装文档}

在 Mac 上游玩的是 iOS 汉化客户端，需要搭载 **Apple Silicon（M 系列芯片）** 的 Mac；Intel Mac 不支持 PlayCover，建议使用 Boot Camp 安装 Windows 后参考 [Windows 安装](/platform/windows)。

> [!NOTE]
> 本页介绍在 macOS 上游玩游戏的方案。另有一个用于管理游戏文件的 [Cafe Launcher macOS 实验性构建](/cafe-launcher/installation#macos)，但它目前**不能启动游戏**。

## 安装 <span id="installation"></span> {#一、安装}

### 1. PlayCover 安装（推荐） <span id="playcover"></span> {#_1-playcover-安装}

<div class="doc-actions">
  <a class="doc-btn brand" href="https://download.bluearchive.cafe/playcover/latest">下载修改版 PlayCover</a>
  <a class="doc-btn alt" href="https://bluearchive.cafe/playcover">添加应用源地址</a>
</div>

1. 下载并安装**修改版 PlayCover**（当前为 4.0.0 版本分支），解压或挂载 `.dmg` 后按其中的说明操作。
2. 在 PlayCover 中添加应用源 `https://bluearchive.cafe/playcover`（修改版磁盘映像内附添加方法与使用说明），从应用源下载安装并自动更新客户端。
3. 应用包 Bundle ID 为 `cafe.YostarJP.BlueArchive`，不会覆盖官方版。

> [!WARNING]
> **推荐使用本站提供的修改版 PlayCover**：该版本在 PlayCover 源码基础上针对汉化包做了兼容处理（并内置了跳过包完整性误报的补丁），且**与官方版 PlayCover 的配置/应用不兼容，也不支持 PlayCover Nightly**。请勿混用两个版本安装同一应用。

### 2. 手动安装 <span id="manual-installation"></span> {#_2-手动安装}

<div class="doc-actions">
  <a class="doc-btn brand" href="https://download.bluearchive.cafe/macos/latest">下载 macOS 应用包（IPA）</a>
</div>

下载 IPA 后导入 PlayCover 安装（注意：仍建议使用修改版 PlayCover，否则可能闪退），或使用 Impactor 等工具自签安装。手动方式**不支持自动更新**，且自签方式受 7 天有效期限制需要续签。

### 3. 备用方案：替换文本资源包 <span id="fallback-method"></span> {#_3-备用方案}

仅含**文本汉化**且**字体显示异常**，不支持控制面板、配音、图像视频与自动更新，仅建议应急使用。

从 [Releases](https://github.com/bluearchive-cafe/bluearchive-cafe/releases) 下载最新 `TableBundles.zip`，解压到 `~/Library/Containers/ブルアカ/Data/Documents/TableBundles/`（若目录因应用容器 UUID 不同而不一致，请在 `~/Library/Containers/` 下找到对应 `ブルアカ` 容器内的 `Data/Documents/TableBundles/`）。

## 常见问题 <span id="faq"></span> {#二、常见问题}

### 无法启动 PlayCover <span id="playcover-does-not-start"></span> {#_1-无法启动-playcover}

- 确认你的 Mac 是 **Apple Silicon（M1/M2/M3/M4 等）**，Intel（x86）Mac 无法运行 PlayCover。
- 如果 macOS 提示「已损坏，无法打开」或无法验证开发者，请确认从上述官方链接下载，并在「系统设置 → 隐私与安全性」中允许打开，或参考 PlayCover 官方安装说明处理隔离属性。

### 提示 `Use of unauthorized apps` 并闪退 <span id="use-of-unauthorized-apps-appears-and-the-game-closes"></span> {#_2-启动后弹窗提示-use-of-unauthorized-apps-并闪退}

多见于使用了 **PlayCover Nightly**、官方版与修改版混用，或手动修改了应用包。请卸载当前安装的应用，改用本站**修改版 PlayCover**重新从应用源安装，且不要对应用包做二次修改。
