# Android 安装 <span id="android-installation"></span> {#android-平台安装文档}

支持 Android 手机、平板与模拟器（x86 / ARM 模拟器如遇兼容问题，建议使用支持 ARM 转译的模拟器或真机）。

## 安装 <span id="installation"></span> {#一、安装说明}

### 1. 手动安装（推荐） <span id="manual-installation"></span> {#_1-手动安装}

<div class="doc-actions">
  <a class="doc-btn brand" href="https://download.bluearchive.cafe/android/latest">下载 Android 安装包（APK）</a>
  <a class="doc-btn alt" href="https://bluearchive.cafe/download/">官网下载页</a>
</div>

1. 下载最新 APK 并直接安装。以后游戏更新时，下载新版 APK **覆盖安装**即可，不必先卸载旧汉化版。
2. 首次进入游戏默认未开启汉化，请按[使用与配置](/guide/)打开控制面板启用。

> [!WARNING]
> **汉化版与官方原版包名相同但签名不同，必须先卸载官方原版客户端才能安装。** 直接覆盖官方版会提示签名冲突。

> [!TIP]
> 卸载原版前，可用文件管理器备份 `Android/data/com.YostarJP.BlueArchive/files/` 下的 `TableBundles`、`MediaPatch` 和 `AssetBundles` 三个目录（安装好汉化版后再放回原处），省去重新下载数 GB 游戏资源的时间。

### 2. 备用方案：替换文本资源包 <span id="fallback-method"></span> {#_2-备用方案}

适用于无法卸载原版的临时应急场景，**仅建议应急使用**。

1. 从 [Releases 页面](https://github.com/bluearchive-cafe/bluearchive-cafe/releases)下载最新 `TableBundles.zip`。
2. 解压到 `Android/data/com.YostarJP.BlueArchive/files/TableBundles/` 目录中替换原文件，重启游戏。

> [!WARNING]
> 备用方案仅包含**文本汉化**且**游戏内字体显示异常**，不支持公告汉化、主线中配、图像视频、控制面板与登录加速；每次游戏更新后文本不会自动更新，需重新替换。部分加速器（如 [Kuyo 加速器](https://kuyo.cc)）已同步本项目的文本汉化，也可作为同类替代。

### 关于 Android 安装器（测试） <span id="android-installer-beta"></span> {#android-installer-beta}

官网目前默认隐藏了仍在测试中的 `Cafe.Launcher.Android`（APKS 安装器），可在其 [GitHub Releases](https://github.com/bluearchive-cafe/Cafe.Launcher.Android/releases) 获取测试包。测试版稳定性有限，一般用户建议直接使用上方的手动 APK 安装。

## 常见问题 <span id="faq"></span> {#二、常见问题}

### 无法安装客户端 <span id="the-client-cannot-be-installed"></span> {#_1-无法安装客户端}

绝大多数情况是未卸载官方原版（签名不同）。卸载原版后再安装；若提示解析错误，请检查 APK 是否下载完整，或到下载页重新下载最新版本。

### 提示 `Use of unauthorized apps` 并闪退 <span id="use-of-unauthorized-apps-appears-and-the-game-closes"></span> {#_2-启动后弹窗提示-use-of-unauthorized-apps-并闪退}

游戏检测到运行环境异常，常见原因包括设备已 Root、启用了注入/修改模块、安装了可疑辅助应用，或安装包被第三方重签名。请尝试卸载可疑应用、关闭或隐藏 Root 模块（并恢复环境完整性），或卸载后使用官方直链原版汉化包重装；也可尝试在系统设置中允许或禁止游戏「读取应用列表」权限后再试。
