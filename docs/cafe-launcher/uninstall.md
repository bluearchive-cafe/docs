# 卸载与数据 <span id="uninstall-and-data"></span> {#卸载与数据}

Cafe Launcher 将**程序文件**、**用户数据目录**与**游戏目录**分开存放。清理前请先确认要删除的范围，再执行对应步骤。

## 卸载启动器 <span id="uninstall-the-launcher"></span> {#卸载启动器}

卸载或删除启动器程序不会自动删除独立的游戏目录；用户数据是否保留取决于安装方式。

### Windows 安装版 <span id="windows-installer"></span> {#windows-安装版}

通过 Windows 设置中的“应用 → 已安装的应用”或开始菜单卸载。交互式卸载向导允许勾选同时删除当前用户数据（默认不勾选）；静默卸载默认保留用户数据。

### Windows 便携版 <span id="windows-portable-build"></span> {#windows-便携版}

先彻底退出启动器，再直接删除解压后的整个程序目录。便携版不写入安装注册表，但设置与日志仍存放在系统用户数据目录。

### macOS 与 Linux <span id="macos-and-linux"></span> {#macos-与-linux}

- **macOS**：删除“应用程序”中的 `Cafe Launcher.app`（通过 Homebrew Cask 安装的可执行 `brew uninstall --cask cafe-launcher`）。
- **Linux**：DEB、RPM、Arch 包使用各自包管理器卸载；AppImage 与 `tar.gz` 直接删除镜像文件或解压目录。

上述操作均不会自动删除游戏目录与用户数据目录。

## 用户数据目录 <span id="user-data-directory"></span> {#用户数据目录}

每个平台使用单一数据根目录，可通过“设置 → 高级 → 数据与恢复 → 打开数据目录”直接定位：

| 平台 | 默认位置 |
| --- | --- |
| Windows | `%LOCALAPPDATA%\Cafe Launcher` |
| macOS | `~/Library/Application Support/Cafe Launcher` |
| Linux | `$XDG_DATA_HOME/cafe-launcher`（未设置有效绝对路径时为 `~/.local/share/cafe-launcher`） |

Linux 升级时会自动尝试迁移同一 XDG 数据目录下的旧 `Cafe Launcher` 目录；若目标已有同名文件或迁移失败，会保留旧文件以防覆盖，清理旧目录前请先核对内容。

## 数据文件 <span id="data-files"></span> {#数据文件}

| 文件或目录 | 用途 | 能否手动删除 |
| --- | --- | --- |
| `settings.json` | 语言、主题、路径、代理与 UID 等设置 | 可以；下次启动恢复默认设置 |
| `settings.json.bak` | `settings.json` 损坏无法解析时保存的原文件备份 | 可以；删除后失去手动恢复参考 |
| `download_state.json` | 可恢复的下载任务检查点 | 可以；删除后失去断点续传进度 |
| `unified.log`、`unified_*.log` | 当前与轮转诊断日志 | 可以；删除后失去历史排障记录 |
| `update-apply.log` | 最近一次更新助手的应用日志 | 可以；删除后失去更新排障记录 |
| `shown_notices.json` | 已读公告指纹记录 | 可以；部分公告可能再次展示 |
| `image-cache/` | 远程壁纸、横幅与更新说明的图片缓存 | 可以；需要时会重新下载 |
| `CrashReports/` | 不可恢复崩溃时生成的本地诊断快照 | 可以；删除后失去崩溃诊断记录 |
| `update/` | 暂存的启动器更新包与校验文件 | 非更新期间可以；之后需重新下载 |
| `compatibility/` | 启动器受管的 Linux Wine / Proton Prefix | **谨慎**：删除会丢失其中的游戏登录态与兼容环境；建议通过游戏卸载附加项清理 |
| `runner_output.log`、`compatibility_environment.json`、`prefix_metadata.json` | Linux 最近一次运行器输出、环境预检与 Prefix 元数据 | 可以；删除后失去对应诊断记录 |
| `log-exports/` | 导出诊断 ZIP 的默认保存目录 | 可以 |

> [!WARNING]
> 删除用户数据前请先彻底退出 Cafe Launcher。如果之后还需要反馈问题，请先导出诊断日志。

## 游戏目录 <span id="game-directory"></span> {#游戏目录}

游戏目录通常位于所选基础路径下的 `YostarGames/BlueArchive_JP`，内含与官方启动器兼容的 `manifest.json`、`game-launcher-config.json` 以及全部游戏本体与资源文件。与官方启动器共用同一目录时，避免同时执行下载、修复或卸载；任务执行期间不要手动移动目录。

## 卸载游戏 <span id="uninstall-the-game"></span> {#卸载游戏}

先关闭游戏，再通过“设置 → 游戏”或主窗口[游戏操作菜单](/cafe-launcher/operations#游戏操作菜单)选择“卸载”，核对完整路径、预计空间及附加选项。

> [!WARNING]
> 卸载默认删除**整个游戏目录**（包含游戏自行下载的数据与用户手动放入的文件），同时清理安装状态、下载恢复记录与桌面快捷方式。请务必提前备份需要保留的文件。

受管兼容环境默认保留，勾选“同时清理启动器管理的兼容环境”后才会一并清理对应子树；位于游戏目录与所选受管子树之外的自定义 Prefix 会保留。卸载执行期间请保持启动器运行（可最小化），完成后可查看删除数量、释放空间及残留列表。

## 彻底清理 <span id="remove-everything"></span> {#彻底清理}

如需从设备上完整移除所有相关内容，建议按以下顺序操作：

1. 在启动器内卸载游戏，并按需勾选清理受管兼容环境。
2. 卸载或删除启动器程序文件。
3. 确认相关进程均已退出后，核对并删除用户数据目录。
4. 按需另行清理已导出的日志 ZIP、外部自定义 Prefix 或本地自定义壁纸原文件。

删除本地数据与本地 UID 不会删除蔚蓝咖啡厅服务端保存的资源面板配置；如需查询或删除服务端配置，请按[隐私政策](https://github.com/bluearchive-cafe/Cafe.Launcher.Avalonia/blob/main/PRIVACY.md)联系维护者。
