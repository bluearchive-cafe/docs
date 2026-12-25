# iOS 安装 <span id="ios-installation"></span> {#ios-平台安装文档}

支持 iPhone 与 iPad。汉化客户端的 Bundle ID 为 `cafe.YostarJP.BlueArchive`，**可以与官方原版《蔚蓝档案》同时安装在同一台设备上**（数据相互独立）。

使用免费 Apple 开发者账号自签时，**每个应用每 7 天需要续签一次**，到期未续签会无法启动（存档数据仍在应用内，续签后恢复正常）。

## 安装 <span id="installation"></span> {#一、安装}

### 1. AltStore 安装 <span id="altstore"></span> {#_1-altstore-安装}

<div class="doc-actions">
  <a class="doc-btn brand" href="https://bluearchive.cafe/altstore">添加 AltStore 应用源</a>
  <a class="doc-btn alt" href="https://altstore.io">AltStore 官网</a>
</div>

1. 按 AltStore 官方指引，将设备连接电脑并安装 AltServer 与 AltStore。
2. 点击上方「添加 AltStore 应用源」按钮（或在 AltStore 的 Sources 页面手动添加 `https://bluearchive.cafe/altstore`），从源内下载安装汉化客户端，支持应用内检查更新。
3. 续签时保持设备与电脑在同一局域网且电脑运行 AltServer。

> [!TIP]
> 在电脑 AltServer 设置中启用开机自启动，并在 AltStore 设置中开启「后台刷新」（Background Refresh），可在局域网内自动续签。想直接跳转源也可使用 `altstore://source?url=https://bluearchive.cafe/altstore`。

### 2. SideStore 安装 <span id="sidestore"></span> {#_2-sidestore-安装}

<div class="doc-actions">
  <a class="doc-btn brand" href="https://bluearchive.cafe/sidestore">添加 SideStore 应用源</a>
  <a class="doc-btn alt" href="https://sidestore.io">SideStore 官网</a>
</div>

1. 首次需连接电脑按 SideStore 官方指引完成安装，并安装配置 LocalDevVPN。
2. 在 SideStore 中添加应用源（`https://bluearchive.cafe/sidestore`）并安装客户端，支持自动更新与免电脑续签。
3. 续签时确保设备已开启 LocalDevVPN 并保持联网；建议开启 SideStore 的后台刷新。

### 3. 手动自签安装 <span id="manual-self-signing"></span> {#_3-自签安装}

<div class="doc-actions">
  <a class="doc-btn brand" href="https://download.bluearchive.cafe/ios/latest">下载 iOS 应用包（IPA）</a>
</div>

下载 IPA 后使用 [Impactor](https://impactor.claration.dev)、[爱思助手](https://www.i4.cn) 等自签工具安装。此方式不依赖应用源，但**不支持应用内自动更新**，游戏大版本更新后需重新下载 IPA 自签覆盖（选择保留数据覆盖可避免进度丢失）。

## 常见问题 <span id="faq"></span> {#二、常见问题}

### 如何避免每七天续签应用 <span id="how-can-i-avoid-refreshing-every-seven-days"></span> {#_1-如何避免续签应用}

7 天限制来自 Apple 对免费开发者账号的规定。使用**付费 Apple Developer 账号**（有效期 1 年）或自购签名证书自签可延长有效期，但仍受证书本身有效期约束。

### 提示 `Use of unauthorized apps` 并闪退 <span id="use-of-unauthorized-apps-appears-and-the-game-closes"></span> {#_2-启动后弹窗提示-use-of-unauthorized-apps-并闪退}

通常与越狱环境或自签工具篡改了安装包内容有关。请尝试关闭越狱环境/相关插件，或更换自签工具并确保自签时勾选「不修改应用包 / 原样签名」类选项后重装。
