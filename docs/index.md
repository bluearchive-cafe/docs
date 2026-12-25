---
layout: home

hero:
  name: 蔚蓝咖啡厅
  text: Blue Archive 日服汉化文档
  tagline: 汉化客户端与 Cafe Launcher 的安装、配置与故障排查指南。
  actions:
    - theme: brand
      text: 安装汉化客户端
      link: /platform/
    - theme: alt
      text: 下载与资源面板
      link: /cafe-launcher/resource-panel
    - theme: alt
      text: 使用 Cafe Launcher
      link: /cafe-launcher/

features:
  - title: 按平台安装客户端
    details: Android APK、iOS 自签与应用源、Windows 启动器以及 macOS PlayCover 的安装说明。
    link: /platform/
    linkText: 选择平台
  - title: 启用汉化功能
    details: 首次启动默认不启用汉化。了解文本、主线中配、图像视频的开关与汉化 UID。
    link: /guide/
    linkText: 配置汉化
  - title: 使用 Cafe Launcher
    details: 面向 Windows 的一键安装、更新、修复与汉化资源管理工具，附 Linux / macOS 实验性构建说明。
    link: /cafe-launcher/
    linkText: 查看启动器指南
  - title: 排查常见问题
    details: 区分汉化客户端与启动器问题，快速找到对应解决方案。
    link: /guide/qa
    linkText: 开始排障
---

::: warning 重要通知：2027-01-20 起日服发行商由 Yostar 变更为 NEXON
- **2027 年 1 月 20 日维护开始前**，请务必将游戏账号绑定 Yostar ID，并在[官方继承手续页](https://ba-account-migration.yostar.co.jp/)完成跳转至 NEXON 页面的全部手续；游客账号无法直接继承。
- 维护结束后，**Yostar ID 将停止用于《蔚蓝档案》登录**，改用 NEXON 会员账号登录。
- **现有「蔚蓝档案 PC 版」与官方 PC 启动器仅可用至维护开始前**；官方新 PC 环境、以及汉化客户端与 Cafe Launcher 后续适用情况请以官方公告与本站通知为准。

详见本站整理的[发行商变更与账号继承指南](https://bluearchive.cafe/news/publisher-transfer-2027/)与[NEXON 官方公告](https://cmn-jp.nexon.com/transfer/bluearchive)。
:::

## 两套方案怎么选 <span id="choose-a-task"></span> {#选择你要做的事}

| 方案 | 适用场景 | 特点 |
| --- | --- | --- |
| **汉化客户端** | Android、iOS、macOS（Apple Silicon）直接游玩，或 Windows 使用修改版官方启动器 | 修改客户端网络与资源请求；首次登录默认关闭汉化，需在控制面板手动开启 |
| **Cafe Launcher** | Windows 10 / 11 PC 一键管理游戏与汉化资源（另提供 Linux 实验性支持） | 第三方独立启动器；提供官方与 Cafe 两种下载源，在资源面板开关汉化 |

> [!NOTE]
> 汉化提供的是**中文**内容；本站英文文档仅用于指导英文用户安装与使用中文汉化，不提供英文游戏资源。

## 两个容易混淆的 UID <span id="uid-types"></span> {#两个容易混淆的-uid}

- **汉化 UID**：由汉化服务器生成，格式为 **8 位大写英文字母**（如 `ABCDEFGH`），用于保存控制面板 / 资源面板里的汉化开关。
- **游戏数字 UID**：游戏内个人资料页显示的纯数字编号，**不能**用于汉化控制面板。

## 获取帮助 <span id="get-help"></span> {#获取帮助}

- 汉化未生效、提示更新、贴图或资源异常：[汉化客户端常见问题](/guide/qa)。
- 启动器下载、SmartScreen、游戏修复或资源面板问题：[Cafe Launcher 常见问题](/cafe-launcher/faq)。
- 仍未解决：按[反馈指南](/cafe-launcher/feedback)准备日志，或发送邮件至 <feedback@bluearchive.cafe>、加入 [QQ 交流群](https://qm.qq.com/q/YPU4KjGVmA)。

## 项目入口 <span id="project-links"></span> {#项目入口}

- [蔚蓝咖啡厅官网](https://bluearchive.cafe/) · [客户端下载页](https://bluearchive.cafe/download/)
- [Cafe Launcher 源码与下载](https://github.com/bluearchive-cafe/Cafe.Launcher.Avalonia) · [Releases](https://github.com/bluearchive-cafe/Cafe.Launcher.Avalonia/releases)
- [文档站源码](https://github.com/bluearchive-cafe/docs)
