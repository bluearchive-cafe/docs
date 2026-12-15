# Cafe Launcher

Cafe Launcher 是蔚蓝咖啡厅社区维护的 Blue Archive 日服第三方桌面启动器，用于在一处完成游戏安装、更新、修复、启动与汉化资源管理。如果你已通过官方启动器安装过游戏，可以直接复用原有目录，无需重新下载。

[前往 Releases 下载](https://github.com/bluearchive-cafe/Cafe.Launcher.Avalonia/releases) | [安装与首次使用](/cafe-launcher/installation) | [常见问题](/cafe-launcher/faq)

> [!IMPORTANT]
> 本项目由社区维护，与 Nexon、Nexon Games、Yostar 及 Blue Archive 官方无隶属或合作关系。启动器不修改游戏进程，也不向游戏注入代码。使用前请阅读[用户协议](https://github.com/bluearchive-cafe/Cafe.Launcher.Avalonia/blob/main/TERMS.md)与[隐私政策](https://github.com/bluearchive-cafe/Cafe.Launcher.Avalonia/blob/main/PRIVACY.md)。

![Cafe Launcher 主界面](../assets/screenshots/main-window.webp)

*注：文档截图仅用于操作示意，部分来自较早版本；当前入口、按钮位置与设置分组以正文为准。*

## 从这里开始 <span id="start-here"></span> {#从这里开始}

| 你的目标 | 推荐页面 |
| --- | --- |
| 下载发行包、完成首次向导、识别已有游戏或从零安装 | [安装与首次使用](/cafe-launcher/installation) |
| Windows 提示未知发布者或被 SmartScreen / 智能应用控制阻止 | [Windows 安全提示](/cafe-launcher/installation#windows-安全提示) |
| 下载、更新、修复、启动或终止游戏，使用托盘与日志查看器 | [游戏操作](/cafe-launcher/operations) |
| 调整路径、网络代理、外观背景、视频音量与高级选项 | [设置参考](/cafe-launcher/settings) |
| 填写汉化 UID，开关文本、主线中配与图像视频汉化资源 | [资源面板](/cafe-launcher/resource-panel) |
| 卸载游戏、卸载启动器或了解本地数据目录 | [卸载与数据](/cafe-launcher/uninstall) |
| 排查报错、导出诊断日志或提交 Issue | [常见问题](/cafe-launcher/faq)、[反馈指南](/cafe-launcher/feedback) |

## 平台状态 <span id="platform-status"></span> {#平台状态}

| 平台 | 架构 | 支持级别 | 游戏启动 | 视频背景 | 启动器应用内更新 |
| --- | --- | --- | --- | --- | --- |
| Windows 10 1809+ / Windows 11 | x64 | 正式支持 | 原生启动 | 随包内置 | 安装版与便携版均支持 |
| Linux | x64 | 实验性 | 需另装 UMU / Proton 或 Wine | 便携包内置；系统包由包管理器安装依赖 | AppImage、DEB、RPM（DNF）、Arch 支持；`tar.gz` 需手动更新 |
| macOS | Apple Silicon | 实验性 | 暂不支持（仅安装、更新、修复） | 随包内置 | 需从发布页手动更新 |

Windows x64 版主程序与更新助手以 Native AOT 发布，无需另行安装 .NET；macOS 与 Linux 发行包自带 .NET Runtime（Linux AppImage 另含独立 Native AOT 更新助手）。Linux 反作弊兼容性取决于运行器、Proton、驱动和游戏版本，历史实机验证不代表所有组合均可运行，配置说明见[兼容运行环境](/cafe-launcher/settings#兼容运行环境-仅-linux)。

## 主要能力 <span id="features"></span> {#主要能力}

### 游戏管理 <span id="game-management"></span> {#游戏管理}

安装、增量更新、修复、启动、终止游戏和卸载集中在主窗口底部的操作面板。启动校验检查文件存在性与大小；修复按远端文件清单执行 CRC64 校验并补齐损坏或缺失文件。卸载游戏默认删除整个游戏目录，确认前会明确列出路径与清理范围。

### 下载与网络 <span id="downloads-and-networking"></span> {#下载与网络}

提供官方下载源与 Cafe 下载源、最多 10 个并发传输、分档限速、暂停与继续。正常退出会保留可恢复的下载记录，下次启动自动核对恢复；主动停止会放弃本次任务的恢复记录。代理、HTTP/2 与限速配置见[下载与网络设置](/cafe-launcher/settings#下载与网络)。

### 桌面体验 <span id="desktop-experience"></span> {#桌面体验}

支持 English、简体中文、繁體中文和日本語，提供跟随系统、浅色、深色主题，支持动态效果偏好、壁纸取色、自定义图片与本地视频背景。外观修改在设置页即时预览，保存后生效，放弃即恢复。内置系统托盘、本地日志查看器、诊断日志 ZIP 导出与独立崩溃信息窗口。

### 汉化资源 <span id="chinese-localization-resources"></span> {#汉化资源}

切换到 Cafe 下载源后，可在[资源面板](/cafe-launcher/resource-panel)使用八位大写字母组成的汉化 UID，分别开关游戏文本、主线中配和图像视频三类汉化资源。汉化 UID 与游戏账号页面的纯数字 UID 不同。

## 项目链接 <span id="project-links"></span> {#项目链接}

- [源码仓库与 Issues](https://github.com/bluearchive-cafe/Cafe.Launcher.Avalonia)
- [发行包与发布说明](https://github.com/bluearchive-cafe/Cafe.Launcher.Avalonia/releases)
- [用户协议](https://github.com/bluearchive-cafe/Cafe.Launcher.Avalonia/blob/main/TERMS.md)
- [隐私政策](https://github.com/bluearchive-cafe/Cafe.Launcher.Avalonia/blob/main/PRIVACY.md)
- [第三方许可声明](https://github.com/bluearchive-cafe/Cafe.Launcher.Avalonia/blob/main/THIRD-PARTY-NOTICES.md)
