# Cafe Launcher

Cafe Launcher 是由蔚蓝咖啡厅社区维护的《蔚蓝档案》日服第三方桌面启动器，用于安装、更新、修复和启动游戏，并通过[资源面板](/cafe-launcher/resource-panel)管理中文汉化资源。当前最新正式版为 **v1.6.1**。

<div class="doc-actions">
  <a class="doc-btn brand" href="https://github.com/bluearchive-cafe/Cafe.Launcher.Avalonia/releases">前往 Releases 下载</a>
  <a class="doc-btn alt" href="/cafe-launcher/installation">安装与首次使用</a>
  <a class="doc-btn alt" href="/cafe-launcher/faq">常见问题</a>
</div>

![Cafe Launcher 主界面](../assets/screenshots/main-window.webp)

*图：主界面示意（截图可能来自较早版本，按钮与分组位置以正文为准）。*

> [!IMPORTANT]
> Cafe Launcher 与 Nexon、NEXON Games、Yostar 及 Blue Archive 官方无隶属或合作关系。启动器本身不向游戏进程注入代码，但使用第三方工具与汉化资源的风险需自行评估。使用前请阅读[用户协议](https://github.com/bluearchive-cafe/Cafe.Launcher.Avalonia/blob/main/TERMS.md)与[隐私政策](https://github.com/bluearchive-cafe/Cafe.Launcher.Avalonia/blob/main/PRIVACY.md)。

## 从这里开始 <span id="start-here"></span> {#从这里开始}

| 你的目标 | 对应页面 |
| --- | --- |
| 下载对应系统的安装包、完成首次向导、识别已有游戏目录 | [安装与首次使用](/cafe-launcher/installation) |
| Windows 提示未知发布者、SmartScreen 或智能应用控制拦截 | [Windows 安全提示](/cafe-launcher/installation#windows-安全提示) |
| 下载、更新、修复、启动、终止游戏，了解任务与托盘逻辑 | [游戏操作](/cafe-launcher/operations) |
| 修改路径、代理、主题背景、视频音量与高级选项 | [设置参考](/cafe-launcher/settings) |
| 填写汉化 UID，开关文本、主线中配与图像视频 | [资源面板](/cafe-launcher/resource-panel) |
| 卸载游戏或启动器、了解本地数据存放位置 | [卸载与数据](/cafe-launcher/uninstall) |
| 导出诊断日志、提交 Issue | [常见问题](/cafe-launcher/faq)、[反馈指南](/cafe-launcher/feedback) |

## 平台状态 <span id="platform-status"></span> {#平台状态}

| 平台 | 架构 | 支持级别 | 游戏启动 | 启动器应用内更新 |
| --- | --- | --- | --- | --- |
| Windows 10 1809+ / Windows 11 | x64 | **正式支持** | 原生启动 | 安装版与便携版均支持 |
| Linux | x64 | 实验性 | 需自备 UMU / Proton 或 Wine | AppImage、DEB、RPM、Arch 支持；`tar.gz` 需手动更新 |
| macOS | Apple Silicon | 实验性 | **暂不支持**（仅管理游戏文件） | 需前往发布页手动更新 |

Windows 主程序与更新助手采用 Native AOT 发布，无需安装 .NET；Linux 与 macOS 发行包自带 .NET Runtime。Linux 反作弊表现取决于运行器、Proton、驱动和游戏版本，配置见[兼容运行环境](/cafe-launcher/settings#兼容运行环境-仅-linux)。

## 主要能力 <span id="features"></span> {#主要能力}

- **游戏管理**：一键安装、增量更新、CRC64 修复、启动校验、终止残留进程；可直接复用官方启动器已有的游戏目录。
- **双下载源**：「官方下载源」拉取 Yostar 原版日文文件；「Cafe 下载源」提供蔚蓝咖啡厅汉化资源，配合资源面板开关文本、主线中配、图像视频。
- **桌面体验**：支持简中、繁中、英文、日文界面，主题与壁纸取色、本地视频背景、系统托盘、日志查看器与一键导出诊断日志。

## 重要提醒：发行商变更 <span id="publisher-transfer"></span> {#发行商变更}

日服将于 **2027 年 1 月 20 日**由 Yostar 运营转为 NEXON 运营，维护后 Yostar ID 停用、现有官方 PC 版环境也将更换。Cafe Launcher 后续对新官方 PC 环境的支持情况请留意官网与仓库公告，详见[发行商变更指南](https://bluearchive.cafe/news/publisher-transfer-2027/)。

## 项目链接 <span id="project-links"></span> {#项目链接}

- [源码仓库与 Issues](https://github.com/bluearchive-cafe/Cafe.Launcher.Avalonia) · [Releases](https://github.com/bluearchive-cafe/Cafe.Launcher.Avalonia/releases)
- [用户协议](https://github.com/bluearchive-cafe/Cafe.Launcher.Avalonia/blob/main/TERMS.md) · [隐私政策](https://github.com/bluearchive-cafe/Cafe.Launcher.Avalonia/blob/main/PRIVACY.md) · [第三方许可声明](https://github.com/bluearchive-cafe/Cafe.Launcher.Avalonia/blob/main/THIRD-PARTY-NOTICES.md)
