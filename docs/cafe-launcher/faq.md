# 常见问题 <span id="frequently-asked-questions"></span> {#常见问题}

请按问题现象查找下方解答。若仍未解决，请保留错误原文与发生时间，按[反馈指南](/cafe-launcher/feedback)导出日志并提交 Issue。

## 安装与安全 <span id="installation-and-security"></span> {#安装与安全}

### 应该下载哪个文件？ <span id="which-package-should-i-download"></span> {#应该下载哪个文件}

Windows 日常使用首选 `Cafe.Launcher_v*_setup.exe`，需要免安装便携运行选 `Cafe.Launcher_v*_win-x64.zip`；Apple Silicon Mac 选 `osx-arm64.zip` 或 Homebrew Cask；Linux 按发行版选择 DEB、RPM、Arch 包、AppImage 或 `tar.gz`。完整对照表见[安装与首次使用](/cafe-launcher/installation#_2-下载正确的文件)。

### Windows 提示“未知发布者”或被 SmartScreen / 智能应用控制阻止 <span id="windows-warns-unknown-publisher-or-blocks-the-app"></span> {#windows-提示未知发布者或被-smartscreen-阻止}

由于 Windows 发行包目前没有 Authenticode 代码签名，Windows 可能弹出 SmartScreen 提示，或由 Windows 11 智能应用控制直接阻止。请仅从官方 [Releases](https://github.com/bluearchive-cafe/Cafe.Launcher.Avalonia/releases) 下载并用 `SHA256SUMS` 校验：

- SmartScreen 出现“更多信息”时，可在确认来源与校验值后选择“仍要运行”。
- 便携 ZIP 建议在解压前右键“属性”并勾选“解除锁定”。
- 智能应用控制通常不提供“仍要运行”；关闭它会降低系统防护且重新开启通常需要重置或重装 Windows，请自行权衡风险。

完整步骤与安全提示见[Windows 安全提示](/cafe-launcher/installation#windows-安全提示)。

### 可以复用官方启动器下载的游戏吗？ <span id="can-i-reuse-files-downloaded-by-the-official-launcher"></span> {#可以复用官方启动器下载的游戏吗}

可以。在首次设置向导的“游戏安装路径”步骤、首次安装准备对话框的“定位已安装的游戏”或“设置 → 游戏”中选择现有 `BlueArchive_JP` 目录即可。启动器会读取其中的 `manifest.json` 和 `game-launcher-config.json` 校验身份，无需重新下载完整游戏。请勿让两个启动器同时修改同一目录。

## 下载、更新与启动 <span id="downloads-updates-and-launching"></span> {#下载、更新与启动}

### 下载速度很慢 <span id="downloads-are-slow"></span> {#下载速度很慢}

按顺序排查：确认“设置 → 下载与网络”中的下载速度限制为“无限制” → 检查代理模式是否匹配当前网络 → 确认目标磁盘剩余空间与写入性能 → 尝试暂停后继续或切换下载源。已安装游戏切换下载源后请执行一次修复。正常退出可保留断点续传，主动点击“停止”则会放弃恢复记录。

### 下载失败、校验失败或反复重试 <span id="downloads-fail-verification-fails-or-retries-keep-repeating"></span> {#下载失败、校验失败或反复重试}

先关闭游戏，确认游戏目录可写、磁盘空间充足，并排查安全软件是否拦截了 `.tmp` 临时文件写入。必要时切换下载源后执行修复。任务进行时不要手动删除 `.tmp` 文件，请先在启动器内停止并等待收尾。仍失败时请记录文件名与错误原文，调高日志级别复现并导出日志。

### 启动器提示“游戏正在运行” <span id="the-launcher-says-the-game-is-running"></span> {#启动器提示-游戏正在运行}

请先正常关闭游戏后重试。若游戏窗口已关闭但进程残留，可通过主按钮、[游戏操作菜单](/cafe-launcher/operations#游戏操作菜单)或系统托盘的“终止游戏”经确认强制结束，或在任务管理器核对 `BlueArchive.exe` 与 `xldr_BlueArchiveOnline_JP_loader_x64.exe`。

Windows 会自动跳过已退出的僵尸进程，并按安装路径排除目录外的同名进程（例如 Steam 国际服客户端）；Linux 会依据启动器所有权标记与安装目录映射识别进程，并排除其他目录或前缀的同名进程。若扫描超时或无法确认，启动器会保守拒绝写入操作；持续误报时请导出日志反馈。

### 启动时提示文件缺失或大小不一致 <span id="launch-verification-reports-missing-files-or-size-mismatches"></span> {#启动时提示文件缺失或大小不一致}

在“设置 → 游戏”或游戏操作菜单执行“修复”。将启动校验改为“远程文件清单”只更换校验来源，不会修复文件；改为“无”仅用于临时排查校验流程，不代表游戏文件完整。

### 官方下载源与 Cafe 下载源有什么区别？ <span id="how-do-official-and-cafe-sources-differ"></span> {#官方下载源与-cafe-下载源有什么区别}

官方下载源提供 Yostar 原始日服文件；Cafe 下载源由蔚蓝咖啡厅日服汉化组提供汉化资源并支持[资源面板](/cafe-launcher/resource-panel)。中文系统默认 Cafe 下载源，其他语言默认官方下载源，随时可在设置中切换；切换后应对已安装游戏执行修复。

### 为什么任务没有立即开始？ <span id="why-did-the-other-games-task-not-start"></span> {#为什么另一游戏的任务没有开始}

安装、更新、修复与卸载共用同一个任务位。暂停仍占用任务位，点击停止也需等待收尾刷新结束；受阻操作不会自动排队，请等当前任务完成后再发起。执行文件任务期间也无法启动游戏。

## 设置、外观与视频背景 <span id="settings-appearance-and-video-backgrounds"></span> {#设置、外观与视频背景}

### 修改设置后没有生效 <span id="settings-changes-did-not-take-effect"></span> {#修改设置后没有生效}

请确认已点击设置页底栏的“保存”。外观选项的即时预览不等于已保存，离开时放弃会恢复原状。网络代理、HTTP/2、日志级别与手动检查更新均读取已保存设置；游戏设置页修改路径后也需先保存，维护按钮才会解锁。

### 找不到动态效果或取色算法？ <span id="where-are-motion-and-color-extraction-settings"></span> {#找不到动态效果或取色算法}

- **动态效果**位于“设置 → 外观 → 主题与动态效果”。
- **取色算法**、**配色变体**与**中性色**位于默认折叠的“高级配色”中；其中取色算法仅在主题色选择“从壁纸获取”时出现。

详见[外观设置](/cafe-launcher/settings#外观)。

### 视频背景不播放或没有声音 <span id="video-background-does-not-play-or-has-no-sound"></span> {#视频背景不播放或没有声音}

1. 确认在“设置 → 外观 → 背景”中选择了“自定义”，并选取了本地 `.mp4`、`.mkv` 或 `.webm` 文件。
2. 确认窗口处于可见且激活状态，且“动态效果”未设为“减少动态效果”（减少动态效果会暂停视频并只显示首帧静帧）。
3. 视频背景音量默认 `0`，请调高音量并确认未勾选“静音”。
4. 确认完整发行包中的视频运行库未被删除；Linux 系统包需确保已安装 `libmpv` 依赖且音频服务与 ALSA 配置正常。

播放失败或缺少兼容播放器时会自动回退到内置静态背景。壁纸取色只提取内嵌封面或首帧，不随播放逐帧变化。

### 设置文件损坏后如何恢复？ <span id="recover-damaged-settings"></span> {#设置文件损坏后如何恢复}

若 `settings.json` 无法解析，启动器会先将其备份为数据目录下的 `settings.json.bak`，再以默认设置启动；若结构可解析但个别字段非法，仅重置非法字段。彻底退出启动器后，可对照 `settings.json.bak` 手动恢复配置（新的损坏备份会覆盖旧副本）。

## 平台与启动器自更新 <span id="platforms-and-launcher-self-update"></span> {#平台与启动器自更新}

### 启动器如何更新？ <span id="how-does-the-launcher-update-itself"></span> {#启动器如何更新}

启动器默认在启动时后台检查更新，也可在“设置 → 关于”点击“检查更新”，遵循已保存的更新通道与代理。

- **Windows 安装版 / 便携版**与 **Linux x64 AppImage**：下载并经 `SHA256SUMS` 校验后，点击“重启以更新”，由独立更新助手自动替换。
- **Linux x64 DEB、RPM（DNF）与 Arch 包**：校验后点击“重启以更新”，在交互终端通过 `sudo` 调用系统包管理器安装。
- **macOS 与 Linux `tar.gz`（或缺少校验包/更新工具时）**：点击“前往发布页”手动下载安装。

### Linux 能直接运行游戏吗？ <span id="can-linux-launch-the-game"></span> {#linux-能直接运行游戏吗}

Linux x64 为实验性构建，游戏需通过自行安装的 UMU / Proton 或 Wine 运行。历史实机测试曾覆盖 `Arch Linux + UMU 1.4.4 + UMU-Proton 10.0-4 + NTFS3`，反作弊兼容性随环境与游戏版本变化，不保证所有组合可用。配置方法见[兼容运行环境](/cafe-launcher/settings#兼容运行环境-仅-linux)。

### macOS 能启动游戏吗？ <span id="can-the-macos-launcher-launch-the-game"></span> {#macos-能启动游戏吗}

暂不支持。Apple Silicon 构建可安装、更新与修复游戏文件，目前尚未提供启动 Windows 游戏所需的兼容运行层。

## 日志、卸载与历史问题 <span id="logs-uninstallation-and-historical-issues"></span> {#日志、卸载与历史问题}

### 如何查看或导出日志？ <span id="how-do-i-view-or-export-logs"></span> {#如何查看或导出日志}

进入“设置 → 高级 → 诊断”：“查看日志”可按级别筛选与搜索已加载记录；“导出日志”按时间范围生成本地诊断 ZIP（不自动上传）。详细步骤与隐私提醒见[导出日志](/cafe-launcher/feedback#导出日志)。

### 如何彻底卸载？ <span id="how-do-i-remove-everything"></span> {#如何彻底卸载}

游戏目录、启动器程序与用户数据目录需分别清理；删除用户数据会同时移除受管兼容环境。请先备份重要文件，再按[卸载与数据](/cafe-launcher/uninstall)逐步清理。

### 启动时提示语言资源缺失怎么办？ <span id="language-resources-are-missing-at-startup"></span> {#启动时提示语言资源缺失怎么办}

请前往 [Releases](https://github.com/bluearchive-cafe/Cafe.Launcher.Avalonia/releases) 重新下载对应平台的完整发行包，重新安装或完整解压覆盖。切勿只替换单个主程序，也不要删除发行包内的语言资源文件。该操作无需删除用户数据或游戏目录。

### v1.1.0-beta.5 启动即崩溃 <span id="v1-1-0-beta-5-crashes-at-startup"></span> {#v1-1-0-beta-5-启动器无法启动-启动即崩溃}

这是已修复的历史版本问题：早期 `v1.1.0-beta.5`（Commit `b33915d`）缺少 `WindowFilePickerService` 注册，日志会出现 `NoServiceRegistered, Cafe.Launcher.Avalonia.Services.WindowFilePickerService`。请直接下载较新的完整发行包覆盖安装，游戏与设置会保留。

### 仍然无法解决 <span id="i-still-need-help"></span> {#仍然无法解决}

请按[反馈指南](/cafe-launcher/feedback)准备版本、系统环境、复现步骤与检查过的诊断日志 ZIP，前往 [GitHub Issues](https://github.com/bluearchive-cafe/Cafe.Launcher.Avalonia/issues) 提交反馈。
