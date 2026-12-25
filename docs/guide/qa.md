# 常见问题 <span id="localization-faq"></span> {#常见问题}

本页针对**汉化客户端与游戏资源本身**的问题。若你使用 Cafe Launcher 时遇到下载、启动器或更新报错，请先看 [Cafe Launcher 常见问题](/cafe-launcher/faq)。

## 风险问题 <span id="risk"></span> {#风险问题}

### 使用汉化会导致封号吗 <span id="can-using-the-localization-result-in-an-account-ban"></span> {#使用汉化会导致封号吗}

目前没有已知的因使用本项目汉化而被封禁账号的案例，但这不构成绝对保证。是否使用请自行评估风险，**[本项目不对因使用或无法使用本项目所产生的任何损失承担责任](https://github.com/bluearchive-cafe/bluearchive-cafe?tab=AGPL-3.0-1-ov-file)**。

## 使用问题 <span id="usage"></span> {#使用问题}

### 初次使用汉化没有生效 <span id="localization-is-not-applied-on-first-launch"></span> {#初次使用汉化没有生效}

首次登录默认关闭全部汉化开关。请在[公告内控制面板](/guide/#公告内控制面板)、[浏览器控制面板](/guide/#浏览器控制面板)或 Cafe Launcher 的[资源面板](/cafe-launcher/resource-panel)中开启所需功能，保存后**重启游戏**并等待资源下载完成。

### 需下载最新版本客户端 <span id="the-game-asks-for-the-latest-client"></span> {#需下载最新版本客户端}

客户端版本落后于官方版本。前往[官网下载页](https://bluearchive.cafe/download/)下载新版客户端覆盖安装；使用 Cafe Launcher 时点击「更新游戏」更新到最新版本。

### 如何关闭汉化恢复原语言 <span id="how-to-disable-localization"></span> {#如何关闭汉化恢复原语言}

在控制面板中取消勾选对应资源并保存，重启游戏后客户端会下载并切换回日服原版资源。若只想关闭文本或图像，也可单独关闭对应开关。

## 下载问题 <span id="downloads"></span> {#下载问题}

### 下载游戏资源反复损坏 <span id="downloaded-game-resources-are-repeatedly-reported-as-corrupt"></span> {#下载游戏资源反复损坏}

先确认网络连接稳定（可切换网络或代理），并重启游戏重试。若仍反复提示损坏：

1. 完全关闭游戏。
2. 删除游戏资源根目录下的 `catalog_Remote.hash`，以及 `TableBundles`、`AssetBundles`、`MediaPatch` 三个目录内的 `Catalog` 子目录。
3. 重启游戏重新拉取目录索引；若使用 Cafe Launcher，也可直接执行一次[修复](/cafe-launcher/operations#修复)。

> [!TIP]
> 常见游戏资源目录位置：
> - Android：`Android/data/com.YostarJP.BlueArchive/files/`
> - Windows：`BlueArchive_JP/BlueArchive_Data/StreamingAssets/`
> - macOS（PlayCover）：`~/Library/Containers/ブルアカ/Data/Documents/`（汉化包）或对应容器的 Documents 目录

### 替换资源之后卡在加载 <span id="loading-gets-stuck-after-replacing-resources"></span> {#替换资源之后卡在加载}

通常是本地资源目录缓存与当前资源版本不一致。关闭游戏后，按上一节方法删除 `catalog_Remote.hash` 及三个 `Catalog` 子目录（使用备用资源包覆盖时尤其常见），再重启游戏。若问题仅在开启「图像视频」或「文本汉化」后出现，可在控制面板暂时关闭对应开关。

## 异常问题 <span id="other-errors"></span> {#异常问题}

### 图像显示为颠倒的公告 <span id="images-appear-as-upside-down-notices"></span> {#图像显示为颠倒的公告}

这是图像资源版本错位的典型表现。请在标题界面左下角点击 `菜单` → `检查游戏资源完整性` 进行修复（或在 Cafe Launcher 中执行「修复」），重启游戏；也可在控制面板关闭「图像视频」后重启临时规避。

### 切换场景时卡住或闪退 <span id="the-game-freezes-or-crashes-when-changing-scenes"></span> {#切换场景时卡住或闪退}

同样先尝试标题界面 `菜单` → `检查游戏资源完整性` 修复资源，或在控制面板关闭「图像视频」后重启游戏。若关闭图像后仍频繁闪退，再尝试暂时关闭「文本汉化」以缩小排查范围。
