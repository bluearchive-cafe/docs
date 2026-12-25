# 常见问题 <span id="frequently-asked-questions"></span> {#常见问题}

本页针对 **Cafe Launcher 启动器本身**的安装、下载、设置与更新问题。如果游戏内汉化未生效、贴图异常或提示客户端版本过旧，请查看[汉化客户端常见问题](/guide/qa)。

## 安装与安全 <span id="installation-and-security"></span> {#安装与安全}

### 应该下载哪个文件？ <span id="which-package-should-i-download"></span> {#应该下载哪个文件}

Windows 首选 `_setup.exe` 安装版，免安装选 `_win-x64.zip`；Apple Silicon Mac 选 `_osx-arm64.zip` 或 Homebrew；Linux 按发行版选 DEB、RPM、Arch、AppImage 或 `tar.gz`。完整对照见[下载正确的文件](/cafe-launcher/installation#_2-下载正确的文件)。

### Windows 提示“未知发布者”或被 SmartScreen / 智能应用控制阻止 <span id="windows-warns-unknown-publisher-or-blocks-the-app"></span> {#windows-提示未知发布者或被-smartscreen-阻止}

因为 Windows 发行包暂未做 Authenticode 代码签名。请只从官方 [Releases](https://github.com/bluearchive-cafe/Cafe.Launcher.Avalonia/releases) 下载并用 `SHA256SUMS` 核对哈希：SmartScreen 可在确认来源后点「更多信息 → 仍要运行」；便携 ZIP 建议解压前在「属性」里勾选「解除锁定」。智能应用控制（Smart App Control）通常没有「仍要运行」入口，是否关闭请自行权衡风险。详见[Windows 安全提示](/cafe-launcher/installation#windows-安全提示)。

### 可以复用官方启动器下载的游戏吗？ <span id="can-i-reuse-files-downloaded-by-the-official-launcher"></span> {#可以复用官方启动器下载的游戏吗}

可以。在向导路径步骤、安装准备对话框的「定位已安装的游戏」或「设置 → 游戏」中选中已有的 `BlueArchive_JP` 目录即可，启动器会读取其中的 `manifest.json` 与 `game-launcher-config.json` 校验身份并只补缺失文件。请勿让官方启动器与 Cafe Launcher 同时修改同一目录。

## 下载、更新与启动 <span id="downloads-updates-and-launching"></span> {#下载、更新与启动}

### 下载速度很慢 <span id="downloads-are-slow"></span> {#下载速度很慢}

1. 检查「设置 → 下载与网络 → 下载速度限制」是否为「无限制」。
2. 调整代理模式以匹配你的网络环境（可切换自动检测系统代理 / 直连试试）。
3. 确认目标磁盘空间充足且没有安全软件在扫描临时文件。
4. 尝试暂停后继续，或切换下载源；切换下载源后已安装游戏请执行一次「修复」。

### 下载失败、校验失败或反复重试 <span id="downloads-fail-verification-fails-or-retries-keep-repeating"></span> {#下载失败、校验失败或反复重试}

先关闭游戏，确认游戏目录可写、磁盘剩余空间足够，并检查杀毒软件是否隔离了 `.tmp` 文件。必要时切换下载源后执行修复。任务进行中不要手动去文件夹里删 `.tmp` 文件，请先在启动器内停止并等待收尾。仍失败时调高日志级别（调试）复现并[导出日志](/cafe-launcher/feedback#导出日志)。

### 启动器提示“游戏正在运行” <span id="the-launcher-says-the-game-is-running"></span> {#启动器提示-游戏正在运行}

先正常关闭游戏。若窗口已关但进程残留，可通过主按钮、游戏操作菜单或系统托盘的「终止游戏」强制结束（会按安装目录排除目录外的同名进程）；也可在任务管理器核对 `BlueArchive.exe` 与 `xldr_BlueArchiveOnline_JP_loader_x64.exe`。

### 启动时提示文件缺失或大小不一致 <span id="launch-verification-reports-missing-files-or-size-mismatches"></span> {#启动时提示文件缺失或大小不一致}

执行「修复」。把启动校验改成「远程文件清单」只会改变校验来源而不会修复文件；改成「无」仅用于临时绕过检查，不代表文件已完好。

### 官方下载源与 Cafe 下载源有什么区别？ <span id="how-do-official-and-cafe-sources-differ"></span> {#官方下载源与-cafe-下载源有什么区别}

- **官方下载源**：提供 Yostar 原版日文游戏文件；游戏内默认没有中文控制面板。
- **Cafe 下载源**：由蔚蓝咖啡厅提供汉化后的游戏资源清单，支持使用[资源面板](/cafe-launcher/resource-panel)开关文本、主线中配、图像视频。

中文系统首次向导默认 Cafe，其他语言默认官方；随时可在「设置 → 下载与网络」修改，切换后执行一次修复以对齐本地文件。

### 为什么任务没有立即开始？ <span id="why-did-the-other-games-task-not-start"></span> {#为什么另一游戏的任务没有开始}

安装、更新、修复与卸载共用同一个任务位。暂停仍占用任务位，点击停止后也要等收尾刷新完成；受阻操作不会排队，需等当前任务结束。文件任务执行期间也无法启动游戏。

## 设置、外观与视频背景 <span id="settings-appearance-and-video-backgrounds"></span> {#设置、外观与视频背景}

### 修改设置后没有生效 <span id="settings-changes-did-not-take-effect"></span><span id="修改设置后没有生效"></span> {#settings-changes-did-not-take-effect}

请确认点击了底栏的「**保存**」。外观预览是即时的，但未保存前离开并选「放弃」就会还原；网络代理、HTTP/2、日志级别与游戏路径修改同样以保存后的值为准。

### 找不到动态效果或取色算法？ <span id="where-are-motion-and-color-extraction-settings"></span> {#找不到动态效果或取色算法}

- **动态效果**在「设置 → 外观 → 主题与动态效果」。
- **取色算法、配色变体、中性色**在「设置 → 外观」最下方默认折叠的「高级配色」里；其中取色算法只在主题色选择「从壁纸获取」时出现。

### 视频背景不播放或没有声音 <span id="video-background-does-not-play-or-has-no-sound"></span> {#视频背景不播放或没有声音}

1. 确认「背景」选的是「自定义」且文件为 `.mp4`、`.mkv` 或 `.webm`。
2. 保持主窗口可见且激活（最小化/失焦会自动暂停），并确认「动态效果」不是「减少动态效果」（该模式只显示首帧静帧）。
3. 视频音量默认是 `0`，请调高音量并检查「静音」是否开启。
4. 确认完整解压保留了视频运行库；Linux 系统包需安装好 `libmpv` 且音频服务正常。

若播放器报错或环境不兼容，会自动回退为静态背景。

### 设置文件损坏后如何恢复？ <span id="recover-damaged-settings"></span> {#设置文件损坏后如何恢复}

若 `settings.json` 损坏无法按原样解析，启动器会自动把原文件备份为数据目录下的 `settings.json.bak`，并恢复默认设置或只剔除非法字段后启动。彻底退出启动器后，可参照 `settings.json.bak` 手动找回之前的游戏路径等配置（注意：之后再次损坏产生的新备份会覆盖旧 `.bak`）。

## 平台与启动器自更新 <span id="platforms-and-launcher-self-update"></span> {#平台与启动器自更新}

### 启动器如何更新？ <span id="how-does-the-launcher-update-itself"></span> {#启动器如何更新}

默认启动时后台检查更新，也可在「设置 → 关于」手动「检查更新」（遵循已保存的更新通道和代理）。Windows 与 Linux AppImage / DEB / RPM / Arch 支持应用内自动下载更新；macOS 与 Linux `tar.gz` 需前往发布页手动下载覆盖。更新时若提示权限或终端交互，按提示输入系统管理员密码即可（密码不会提供给启动器）。

### Linux 能直接运行游戏吗？ <span id="can-linux-launch-the-game"></span> {#linux-能直接运行游戏吗}

Linux x64 为实验性支持，需自行安装配置 UMU / Proton 或 Wine，并在[兼容运行环境](/cafe-launcher/settings#兼容运行环境-仅-linux)中设置。反作弊能否通过取决于运行器、驱动与游戏版本，不能保证所有环境可运行。

### macOS 能启动游戏吗？ <span id="can-the-macos-launcher-launch-the-game"></span> {#macos-能启动游戏吗}

暂不支持。macOS 构建目前只能安装、更新和修复游戏文件。如果想在 Apple Silicon Mac 上玩游戏，请使用 [PlayCover 安装汉化客户端](/platform/macos)。

## 日志、卸载与历史问题 <span id="logs-uninstallation-and-historical-issues"></span> {#日志、卸载与历史问题}

### 如何查看或导出日志？ <span id="how-do-i-view-or-export-logs"></span> {#如何查看或导出日志}

进入「设置 → 高级 → 诊断」点击「查看日志」（可筛选和搜索）或「导出日志」（按时间范围生成本地 ZIP，不会自动上传），详见[导出日志](/cafe-launcher/feedback#导出日志)。

### 如何彻底卸载？ <span id="how-do-i-remove-everything"></span> {#如何彻底卸载}

程序目录、用户数据目录和游戏目录是分开的，需分别清理；步骤见[卸载与数据](/cafe-launcher/uninstall)。

### 启动时提示语言资源缺失怎么办？ <span id="language-resources-are-missing-at-startup"></span> {#启动时提示语言资源缺失怎么办}

通常是只替换了主程序 `.exe` 而没有更新整个程序目录导致的。请前往 [Releases](https://github.com/bluearchive-cafe/Cafe.Launcher.Avalonia/releases) 重新下载完整发行包，退出旧进程后完整覆盖安装/解压。无需删除用户数据或游戏目录。

### 仍然无法解决 <span id="i-still-need-help"></span> {#仍然无法解决}

请按[反馈指南](/cafe-launcher/feedback)附上版本、系统环境、复现步骤与检查过的诊断日志 ZIP，到 [GitHub Issues](https://github.com/bluearchive-cafe/Cafe.Launcher.Avalonia/issues) 提交问题，或发送邮件至 <feedback@bluearchive.cafe>。
