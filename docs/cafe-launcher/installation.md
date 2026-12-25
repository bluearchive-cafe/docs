# 安装与首次使用 <span id="installation-and-first-run"></span> {#安装与首次使用}

本页引导你完成启动器下载、安装、首次向导与游戏目录识别。如果你已用官方启动器下载过游戏，**无需先卸载官方启动器**，Cafe Launcher 可以直接复用原有目录。

## 1. 确认平台 <span id="_1-check-your-platform"></span> {#_1-确认平台}

| 平台 | 架构 | 可用发行包 | 是否需要另装 .NET |
| --- | --- | --- | --- |
| Windows 10 1809+ / Windows 11 | x64 | 安装版 `_setup.exe`、便携版 `_win-x64.zip` | 否（Native AOT） |
| macOS（实验性，不能启动游戏） | Apple Silicon | `_osx-arm64.zip`、`cafe-launcher.rb`（Homebrew） | 否（自带运行时） |
| Linux（实验性） | x64 | DEB、RPM、Arch 包、AppImage、`tar.gz` | 否（自带运行时） |

安装前请确保目标磁盘可写、剩余空间充足（建议预留比游戏所需多出至少 10–20 GB 的空间用于更新临时文件），且网络能稳定访问所选下载源。

## 2. 下载正确的文件 <span id="_2-download-the-right-package"></span> {#_2-下载正确的文件}

前往 [GitHub Releases](https://github.com/bluearchive-cafe/Cafe.Launcher.Avalonia/releases)，按系统选择最新稳定版：

| 文件名 | 适用场景 |
| --- | --- |
| `Cafe.Launcher_v*_setup.exe` | Windows 标准安装（推荐） |
| `Cafe.Launcher_v*_win-x64.zip` | Windows 便携版（解压即用） |
| `Cafe.Launcher_v*_osx-arm64.zip` / `cafe-launcher.rb` | Apple Silicon Mac |
| `Cafe.Launcher_v*_linux-x64.deb` / `.rpm` / `.pkg.tar.zst` | Debian/Ubuntu、Fedora/openSUSE、Arch Linux |
| `Cafe.Launcher_v*_linux-x64.AppImage` / `.tar.gz` | Linux 免安装运行 |

日常使用请选择不带 `beta` 标签的正式版。每个发行页附带 `SHA256SUMS` 校验文件，可用于核对下载完整性（较早版本文件名可能带 `Cafe.Launcher.Avalonia` 前缀）。

## 3. 安装启动器 <span id="_3-install-the-launcher"></span> {#_3-安装启动器}

程序目录、用户数据目录与游戏目录彼此独立。覆盖升级前请先退出正在运行的旧版本。

### Windows 安装版 <span id="windows-installer"></span> {#windows-安装版}

1. 运行 `Cafe.Launcher_v*_setup.exe`，选择安装器界面语言（仅影响安装器本身）。
2. 允许管理员权限提示，确认安装位置（默认 `C:\Program Files\Cafe Launcher`）。
3. 按需勾选创建桌面快捷方式并完成安装。安装、升级与卸载均面向所有用户，需要管理员权限，覆盖安装不会删除游戏与用户数据。

::: details 查看安装向导截图
![安装语言](../assets/screenshots/installer-language.webp)
![目标位置](../assets/screenshots/installer-destination.webp)
![附加任务](../assets/screenshots/installer-tasks.webp)
![安装完成](../assets/screenshots/installer-finished.webp)
:::

### Windows 便携版 <span id="windows-portable-build"></span> {#windows-便携版}

将整个 ZIP 完整解压到可写目录后运行 `Cafe.Launcher.exe`。不要在压缩包预览窗口内直接双击运行，也不要删除附带依赖与视频运行库。便携版没有系统卸载入口（直接删除解压目录即可），但设置与日志仍保存在系统用户数据目录中。

### Windows 安全提示：SmartScreen 与智能应用控制 <span id="windows-security-warnings"></span> {#windows-安全提示}

Windows 发行包目前**没有 Authenticode 代码签名**。因此 Microsoft Defender SmartScreen 可能显示「Windows 已保护你的电脑 / 未知发布者」，Windows 11 的「智能应用控制」（Smart App Control）也可能直接阻止运行。这类提示源于未签名与信誉机制，不等于包含病毒。

1. 仅从官方 [Releases](https://github.com/bluearchive-cafe/Cafe.Launcher.Avalonia/releases) 下载，并用同页 `SHA256SUMS` 校验文件哈希。
2. SmartScreen 提示时，点击「更多信息」→「仍要运行」（请先确认来源与哈希无误）。
3. 便携 ZIP 可在解压前右键「属性」→ 勾选底部「解除锁定」，减少逐个文件触发安全提示。
4. **智能应用控制通常不提供「仍要运行」按钮**。关闭它会降低系统对未签名程序的防护，且重新开启通常需要重置或重装 Windows；是否关闭由你自行权衡决定。企业或安全软件策略禁止未签名程序时，上述方法也无法绕过。

> [!WARNING]
> 维护者不建议为了运行本软件而全局关闭系统安全防护。若选择绕过安全提示，请自行承担相应风险。

### macOS <span id="macos"></span> {#macos}

解压 `Cafe.Launcher_v*_osx-arm64.zip`，将 `Cafe Launcher.app` 移入「应用程序」后打开（仅 Apple Silicon）。也可下载 `cafe-launcher.rb` 后执行 `brew install --cask ./cafe-launcher.rb`（Cask 会自动安装 mpv 依赖；ZIP 包已内置视频运行库）。macOS 版可安装、更新与修复游戏文件，**暂不支持启动 Windows 游戏客户端**。

### Linux <span id="linux"></span> {#linux}

| 包类型 | 安装或运行方式 | 应用内更新 |
| --- | --- | --- |
| DEB / RPM | 用系统包管理器安装（自动拉取 `libmpv` 依赖），终端运行 `cafe-launcher` | 支持（弹出交互终端经 `sudo` 安装） |
| Arch 包 | `sudo pacman -U ./Cafe.Launcher_v*_linux-x64.pkg.tar.zst` | 支持 |
| AppImage | 赋予可执行权限后直接运行 | 支持（原位替换镜像） |
| `tar.gz` | 完整解压后运行 `Cafe.Launcher` | 需手动下载替换 |

便携包内的视频运行库要求 glibc 2.35 与 `GLIBCXX_3.4.29`（libstdc++），不满足时会回退系统 `libmpv` 或静态背景。若启动无窗口，请从终端运行并按提示补齐图形或字体库。Linux 发行包**不包含 Wine / UMU / Proton**，启动游戏前请阅读[兼容运行环境](/cafe-launcher/settings#兼容运行环境-仅-linux)。

## 4. 完成首次设置 <span id="_4-complete-first-time-setup"></span> {#_4-完成首次设置}

首次启动会进入七步设置向导：

| 步骤 | 要点 |
| --- | --- |
| 1. 欢迎 | 概览接下来的配置项 |
| 2. 语言 | 选择界面语言（默认跟随系统，支持简中、繁中、英文、日文） |
| 3. 用户协议与隐私政策 | **必须滚动到末尾**才能勾选同意；同意后未点完成前可随时「跳过引导」或按 Esc 进入主界面 |
| 4. 游戏安装路径 | 选择游戏目录，最终会规范化到 `...\YostarGames\BlueArchive_JP` |
| 5. 下载源 | **官方下载源**（原版日文资源）或 **Cafe 下载源**（蔚蓝咖啡厅汉化资源）；中文系统默认 Cafe，其他语言默认官方 |
| 6. 代理 | 自动检测系统代理、直连、系统代理（优先使用手动配置） |
| 7. 确认设置 | 核对无误后点击「完成」 |

稳定构建默认使用稳定版更新通道，预发布构建默认测试版通道。未同意用户协议前退出会直接关闭启动器且不保存配置；日后协议版本更新时只会重新要求确认协议，不影响原有设置。

## 5. 识别或安装游戏 <span id="_5-detect-or-install-the-game"></span> {#_5-识别或安装游戏}

- **复用已有游戏**：在向导「游戏安装路径」步骤、首次安装准备对话框的「定位已安装的游戏」，或「设置 → 游戏」中指定现有的 `BlueArchive_JP` 目录。启动器会读取 `manifest.json` 与 `game-launcher-config.json` 识别安装，只补齐缺失或损坏文件。
- **全新安装**：在主窗口点击「安装游戏」，核对路径、下载量、所需空间与「创建桌面快捷方式」后点击「开始安装」。

> [!IMPORTANT]
> 若要与官方启动器共存，不要让两个启动器**同时**对同一个游戏目录执行下载、修复或卸载。

下一步可阅读[游戏操作](/cafe-launcher/operations)和[资源面板](/cafe-launcher/resource-panel)开启汉化。
