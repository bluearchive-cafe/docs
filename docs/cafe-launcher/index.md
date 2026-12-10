# Cafe Launcher

Cafe Launcher 是蔚蓝咖啡厅社区维护的 Blue Archive 日服第三方桌面启动器。主窗口集中显示安装状态、游戏版本、公告和运行状态；已有官方安装时可以直接复用同一游戏目录，也可以从零安装。

[下载发行包](https://github.com/bluearchive-cafe/Cafe.Launcher.Avalonia/releases) · [安装与首次使用](/cafe-launcher/installation) · [遇到问题](/cafe-launcher/faq)

> [!IMPORTANT]
> 本项目由社区维护，与 Nexon、Nexon Games、Yostar 及 Blue Archive 官方无隶属或合作关系。启动器不修改游戏进程，也不向游戏注入代码。使用前请阅读[用户协议](https://github.com/bluearchive-cafe/Cafe.Launcher.Avalonia/blob/main/TERMS.md)与[隐私政策](https://github.com/bluearchive-cafe/Cafe.Launcher.Avalonia/blob/main/PRIVACY.md)。

![Cafe Launcher 主界面](../assets/screenshots/main-window.webp)

截图用于操作示意，部分来自较早版本；当前入口和设置分组以正文为准。

## 从这里开始 <span id="start-here"></span> {#从这里开始}

| 你的目标 | 阅读页面 |
| --- | --- |
| 下载启动器、识别已有游戏或首次安装 | [安装与首次使用](/cafe-launcher/installation) |
| 修改路径、网络、背景、配色与动态效果 | [设置参考](/cafe-launcher/settings) |
| 下载、修复、启动游戏或使用托盘 | [游戏操作](/cafe-launcher/operations) |
| 选择汉化资源、填写 UID | [资源面板](/cafe-launcher/resource-panel) |
| 删除游戏、启动器或本地数据 | [卸载与数据](/cafe-launcher/uninstall) |
| 排查故障、导出日志与提交反馈 | [常见问题](/cafe-launcher/faq)、[反馈指南](/cafe-launcher/feedback) |
| Windows 提示未知发布者或被 SmartScreen / 智能应用控制阻止 | [安装指南的 Windows 安全提示](/cafe-launcher/installation#windows-安全提示) |

## 主要能力 <span id="features"></span> {#主要能力}

以下能力取决于平台。Windows 为正式支持平台，macOS 和 Linux 的限制见下方平台状态。

### 游戏管理 <span id="game-management"></span> {#游戏管理}

安装、增量更新、修复、启动、终止游戏和卸载集中在主窗口。启动校验检查文件存在性与大小，修复使用 CRC64 检查文件内容。卸载游戏默认删除整个游戏目录，确认前会说明范围和路径。

### 下载与网络 <span id="downloads-and-networking"></span> {#下载与网络}

提供官方下载源与 Cafe 下载源、最多 10 个并发传输、限速、暂停与继续。正常退出会保留可恢复的下载任务；主动停止会放弃该任务的恢复记录。代理与速度选项见[下载与网络设置](/cafe-launcher/settings#下载与网络)。

### 桌面体验 <span id="desktop-experience"></span> {#桌面体验}

支持 English、简体中文、繁體中文和日本語，系统/浅色/深色主题、背景取色、自定义图片，以及本地视频背景。外观修改即时预览，可以保存或放弃。

提供系统托盘、本地日志查看与 ZIP 导出。Windows 与 Linux x64（AppImage、DEB、RPM、Arch）可在应用内下载并校验启动器更新；macOS 和 Linux `tar.gz` 从发布页手动安装。

### 汉化资源 <span id="chinese-localization-resources"></span> {#汉化资源}

Cafe 下载源提供游戏文本、主线中配、图像视频三类汉化资源。使用八位大写字母组成的汉化 UID 在[资源面板](/cafe-launcher/resource-panel)单独开关；它与游戏内的数字账号 UID 不同。

## 平台状态 <span id="platform-status"></span> {#平台状态}

| 平台 | 架构 | 支持范围 |
| --- | --- | --- |
| Windows 10 1809+ / Windows 11 | x64 | 正式支持，含游戏启动、视频背景与应用内更新 |
| macOS | Apple Silicon | 实验性，可安装、更新和修复，暂不支持启动游戏 |
| Linux | x64 | 实验性，通过自行安装的 UMU / Proton 或 Wine 启动游戏，AppImage、DEB、RPM、Arch 支持应用内更新 |

Windows x64 版主程序与更新助手以 Native AOT 发布，无需另行安装 .NET；macOS 与 Linux 发行包自带 .NET Runtime（Linux AppImage 另含独立 Native AOT 更新助手）。Linux 反作弊兼容性取决于运行器、Proton、驱动和游戏版本；历史实机验证不代表所有组合均可运行。准备方法见[兼容运行环境](/cafe-launcher/settings#兼容运行环境-仅-linux)。

## 项目链接 <span id="project-links"></span> {#项目链接}

- [源码与 Issues](https://github.com/bluearchive-cafe/Cafe.Launcher.Avalonia)
- [发行包与版本说明](https://github.com/bluearchive-cafe/Cafe.Launcher.Avalonia/releases)
- [用户协议](https://github.com/bluearchive-cafe/Cafe.Launcher.Avalonia/blob/main/TERMS.md)
- [隐私政策](https://github.com/bluearchive-cafe/Cafe.Launcher.Avalonia/blob/main/PRIVACY.md)
- [第三方许可](https://github.com/bluearchive-cafe/Cafe.Launcher.Avalonia/blob/main/THIRD-PARTY-NOTICES.md)
