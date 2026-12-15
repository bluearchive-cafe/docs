# 安装与首次使用 <span id="installation-and-first-run"></span> {#安装与首次使用}

按下面五个步骤下载、安装启动器，并完成首次配置。如果你已用官方启动器下载过游戏，可直接复用原有目录，无需先卸载官方启动器。

## 1. 确认平台 <span id="_1-check-your-platform"></span> {#_1-确认平台}

| 平台 | 架构 | 可用发行包 |
| --- | --- | --- |
| Windows 10 1809+ / Windows 11 | x64 | 安装程序（`_setup.exe`）、便携 ZIP（`_win-x64.zip`） |
| macOS | Apple Silicon | `.app` ZIP（`_osx-arm64.zip`）、Homebrew Cask（`cafe-launcher.rb`） |
| Linux | x64 | DEB、RPM、Arch 包、AppImage、`tar.gz` |

Windows x64 版主程序与更新助手以 Native AOT 发布，无需另行安装 .NET；macOS 与 Linux 发行包自带 .NET Runtime（Linux AppImage 另含独立 Native AOT 更新助手）。安装前请确认目标磁盘可写、剩余空间充足，且网络可稳定访问所选下载源。

> [!WARNING]
> macOS 与 Linux 为实验性构建。macOS 暂不支持启动游戏；Linux 启动游戏需自行准备 UMU / Proton 或 Wine，且无法保证反作弊在任意系统组合下均可运行。

## 2. 下载正确的文件 <span id="_2-download-the-right-package"></span> {#_2-下载正确的文件}

前往 [GitHub Releases](https://github.com/bluearchive-cafe/Cafe.Launcher.Avalonia/releases)，按平台选择对应发行包：

| 文件名 | 适用场景 |
| --- | --- |
| `Cafe.Launcher_v*_setup.exe` | Windows 标准安装（推荐大多数 Windows 用户） |
| `Cafe.Launcher_v*_win-x64.zip` | Windows 便携版（免安装，解压即用） |
| `Cafe.Launcher_v*_osx-arm64.zip` | Apple Silicon Mac 应用包 |
| `cafe-launcher.rb` | macOS Homebrew Cask 安装脚本 |
| `Cafe.Launcher_v*_linux-x64.deb` | Debian、Ubuntu 等衍生发行版 |
| `Cafe.Launcher_v*_linux-x64.rpm` | Fedora、openSUSE 等 RPM 发行版 |
| `Cafe.Launcher_v*_linux-x64.pkg.tar.zst` | Arch Linux |
| `Cafe.Launcher_v*_linux-x64.AppImage` | Linux 免安装单文件镜像 |
| `Cafe.Launcher_v*_linux-x64.tar.gz` | Linux 手动解压归档 |

日常使用建议选择最新稳定版；带 `beta` 等预发布标签的版本用于测试。每个发行页均提供 `SHA256SUMS`，可用于核对下载文件的完整性。较早版本的文件名可能带有 `Cafe.Launcher.Avalonia` 前缀。

## 3. 安装启动器 <span id="_3-install-the-launcher"></span> {#_3-安装启动器}

程序文件、用户数据目录与游戏目录彼此独立。覆盖升级前请先退出旧版本。

### Windows 安装版 <span id="windows-installer"></span> {#windows-安装版}

1. 运行 `Cafe.Launcher_v*_setup.exe`，选择安装向导语言（English、简体中文或日本語）。此项仅影响安装器界面，启动器语言在首次设置向导中选择。
2. 接受管理员权限提示并确认安装目录（默认 `C:\Program Files\Cafe Launcher`）。
3. 按需勾选创建桌面快捷方式，完成后启动 Cafe Launcher。

安装、升级与卸载均面向所有用户并需要管理员权限。覆盖安装会保留独立的用户数据与游戏文件。

::: details 查看安装向导示意截图
![安装语言](../assets/screenshots/installer-language.webp)
![目标位置](../assets/screenshots/installer-destination.webp)
![附加任务](../assets/screenshots/installer-tasks.webp)
![安装完成](../assets/screenshots/installer-finished.webp)
:::

### Windows 便携版 <span id="windows-portable-build"></span> {#windows-便携版}

将整个 ZIP 解压到可写目录后运行 `Cafe.Launcher.exe`，不要在压缩包预览窗口内直接启动，也不要删除目录内的附带依赖与视频运行库。

便携版无系统卸载入口，但设置、日志等用户数据仍保存在系统用户数据目录。它同样支持经 `SHA256SUMS` 校验的应用内更新；如需手动替换，请先退出启动器再替换完整程序目录。

### Windows 安全提示：SmartScreen 与智能应用控制 <span id="windows-security-warnings"></span> {#windows-安全提示}

Cafe Launcher 的 Windows 发行包目前没有 Authenticode 代码签名证书。Microsoft Defender SmartScreen 可能提示“Windows 已保护你的电脑”或“未知发布者”；Windows 11 的智能应用控制（Smart App Control）可能直接阻止安装程序或 `Cafe.Launcher.exe`。这类提示源于未签名与信誉机制，不代表检测到恶意代码。

1. 仅从官方 [Releases](https://github.com/bluearchive-cafe/Cafe.Launcher.Avalonia/releases) 下载，核对文件名与版本号，并可使用同页 `SHA256SUMS` 校验文件。
2. SmartScreen 显示“更多信息”时，可展开后点击“仍要运行”。请仅在确认来源与校验值后再执行。
3. 下载便携 ZIP 后，建议在解压前右键打开“属性”并勾选“解除锁定”，避免解压出的文件逐个触发安全询问。
4. 智能应用控制通常不提供“仍要运行”。关闭它会降低系统对未签名程序的防护，且重新开启通常需要重置或重装 Windows；是否关闭由你自行判断并承担风险。
5. 企业、学校或安全软件策略可能全面禁止未签名程序，上述步骤无法绕过此类策略限制。

> [!WARNING]
> 维护者不建议为使用本应用而全局关闭 SmartScreen、智能应用控制或安全软件。绕过系统提示或从第三方镜像下载会显著增加安全风险，由此造成的系统损坏、数据丢失或账号问题需由你自行承担。签名策略若有变动，以 Releases 说明为准。

### macOS

解压 `Cafe.Launcher_v*_osx-arm64.zip`，将 `Cafe Launcher.app` 移入“应用程序”文件夹后打开（仅支持 Apple Silicon）。也可在同一发行页下载 `cafe-launcher.rb`，在已安装 Homebrew 的终端中执行：

```bash
brew install --cask ./cafe-launcher.rb
```

Cask 会安装 mpv 依赖；ZIP 包本身已内置视频运行库。macOS 构建当前可安装、更新与修复游戏文件，暂不支持启动 Windows 游戏客户端。

### Linux

| 包类型 | 安装或运行方式 |
| --- | --- |
| DEB / RPM | 使用发行版包管理器安装，自动拉取 `libmpv` 依赖 |
| Arch 包 | `sudo pacman -U ./Cafe.Launcher_v<版本>_linux-x64.pkg.tar.zst`（替换为实际文件名） |
| AppImage | 赋予可执行权限后直接运行 |
| `tar.gz` | 完整解压后运行 `Cafe.Launcher` |

通过系统包安装后可在终端运行 `cafe-launcher`。便携包随附的视频运行库要求 glibc 2.35 及提供 `GLIBCXX_3.4.29` 的 libstdc++；系统不满足时会自动尝试系统固定路径的兼容 `libmpv`，仍不可用则回退为静态背景。若启动后未出现窗口，请从终端运行并按提示补齐缺失的图形或字体系统库。

Linux x64 的 AppImage、DEB、RPM（Fedora 系 DNF）与 Arch 包支持经 `SHA256SUMS` 校验的应用内更新：AppImage 由随包更新助手原位替换镜像，系统安装包在交互终端经 `sudo` 调用对应包管理器完成更新；`tar.gz` 需从发布页手动更新。

Linux 发行包不包含 Wine、UMU 或 Proton，启动游戏前请按[兼容运行环境](/cafe-launcher/settings#兼容运行环境-仅-linux)完成准备。系统包与 AppImage 默认建议主目录下的 `YostarGames/BlueArchive_JP` 作为游戏目录。

## 4. 完成首次设置 <span id="_4-complete-first-time-setup"></span> {#_4-完成首次设置}

首次启动时会进入七步设置向导：

| 步骤 | 说明 |
| --- | --- |
| 1. 欢迎 | 概览接下来要配置的全局选项 |
| 2. 语言 | 选择启动器界面语言（默认自动跟随系统，切换时即时生效） |
| 3. 用户协议与隐私政策 | 展示内嵌协议正文，**必须滚动到末尾**后才可勾选同意；未同意前无法继续或跳过 |
| 4. 游戏安装路径 | 选择基础目录或已有游戏目录，核对最终以 `YostarGames/BlueArchive_JP` 结尾的路径及目录状态 |
| 5. 下载源 | 选择官方下载源（原始日服资源）或 Cafe 下载源（蔚蓝咖啡厅汉化资源） |
| 6. 代理 | 选择自动检测系统代理、直连（不使用代理）或系统代理（优先使用手动配置） |
| 7. 确认您的设置 | 复核全部配置，可点对应项的“修改”跳回调整，确认后点击“完成” |

中文系统界面默认推荐并选中 Cafe 下载源，其他语言环境默认选中官方下载源；稳定构建默认稳定版更新通道，预发布构建默认测试版通道。外观主题与动态效果不在向导中，完成后可在“设置 → 外观”调整。

同意用户协议与隐私政策后，可随时点击“跳过引导”或按 Esc，经确认后按默认设置进入主界面；未同意协议前退出会直接关闭启动器，不保存任何设置。若日后协议版本更新，常规启动时仅会重新展示协议同意步骤，同意后保留原有全部设置。

## 5. 识别或安装游戏 <span id="_5-detect-or-install-the-game"></span> {#_5-识别或安装游戏}

- **已有游戏文件**：在向导的“游戏安装路径”步骤选择现有 `BlueArchive_JP` 目录，或在主窗口点击“安装游戏”后在准备对话框点击“定位已安装的游戏”，也可稍后在“设置 → 游戏”指定。启动器会读取其中的 `manifest.json` 与 `game-launcher-config.json`，识别有效安装后无需重新下载完整游戏；若文件不全，按当前文件清单补齐即可。
- **全新安装**：在主窗口点击“安装游戏”，在安装准备对话框中输入、粘贴或通过“更改”选择路径，核对下载量、所需空间及“创建桌面快捷方式”勾选项后点击“开始安装”。下载期间支持暂停与继续。

![游戏下载进度](../assets/screenshots/download-progress.webp)

*注：截图可能来自较早版本。*

下一步可阅读[游戏操作](/cafe-launcher/operations)了解日常更新、修复与启动流程，或查看[设置参考](/cafe-launcher/settings)了解全部选项。
