# 卸载与数据 <span id="uninstall-and-data"></span> {#卸载与数据}

Cafe Launcher 将**程序文件**、**用户数据目录**与**游戏目录**分开存放。删除程序本身不会删除游戏或你的配置数据，清理前请先确认范围。

## 卸载启动器 <span id="uninstall-the-launcher"></span> {#卸载启动器}

- **Windows 安装版**：通过 Windows「设置 → 应用」或开始菜单卸载。交互式卸载向导提供「同时删除当前用户数据」勾选项（**默认不勾选**）；静默卸载默认保留用户数据。
- **Windows 便携版**：彻底退出启动器后直接删除解压出的整个程序目录（用户数据目录仍需单独清理）。
- **macOS**：删除「应用程序」中的 `Cafe Launcher.app`，或执行 `brew uninstall --cask cafe-launcher`。
- **Linux**：DEB / RPM / Arch 包用系统包管理器卸载；AppImage 直接删除镜像文件，`tar.gz` 删除解压目录。

## 用户数据目录 <span id="user-data-directory"></span> {#用户数据目录}

可通过「设置 → 高级 → 数据与恢复 → 打开数据目录」直接打开：

| 平台 | 默认位置 |
| --- | --- |
| Windows | `%LOCALAPPDATA%\Cafe Launcher` |
| macOS | `~/Library/Application Support/Cafe Launcher` |
| Linux | `$XDG_DATA_HOME/cafe-launcher`（未设置时为 `~/.local/share/cafe-launcher`） |

Linux 升级时会尝试把旧版 `Cafe Launcher` 数据目录迁移到新版小写目录；若目标已有同名文件导致冲突，旧文件会保留以防覆盖，手动清理前请先核对内容。

## 数据文件说明 <span id="data-files"></span> {#数据文件}

| 文件或目录 | 用途 | 删除影响 |
| --- | --- | --- |
| `settings.json` | 界面语言、主题、游戏路径、代理、汉化 UID 等设置 | 下次启动恢复默认设置 |
| `settings.json.bak` | `settings.json` 损坏或字段异常时自动保留的原文件备份（供诊断参考） | 失去手动恢复参考 |
| `download_state.json` | 可续传下载任务的检查点 | 失去断点续传进度，下次需重新下载 |
| `unified.log`、`unified_*.log`、`update-apply.log` | 运行诊断日志与更新助手日志 | 失去历史排障记录（删日志前建议先导出需要的部分） |
| `shown_notices.json` | 已读公告标记 | 部分公告可能再次弹出 |
| `image-cache/`、`update/`、`log-exports/` | 图片缓存、暂存更新包、导出的日志 ZIP 默认目录 | 安全删除，需要时会重新生成或下载 |
| `CrashReports/` | 崩溃时的本地诊断快照 | 失去崩溃诊断记录 |
| `compatibility/` | 启动器受管的 Linux Wine / Proton Prefix | **谨慎**：会一并删掉里面的游戏登录态与运行环境，建议通过「卸载游戏」的附加选项清理 |

> [!WARNING]
> 手动删除或修改用户数据前，请先**彻底退出 Cafe Launcher**（若最小化到了托盘，请从托盘菜单选择「退出启动器」）。

## 游戏目录与卸载游戏 <span id="game-directory"></span> {#游戏目录}

游戏目录通常位于所选基础路径下的 `YostarGames/BlueArchive_JP`，内含与官方启动器兼容的 `manifest.json`、`game-launcher-config.json` 和游戏本体及资源。与官方启动器共用目录时，避免两边同时执行写入操作，也不要在下载/修复进行中移动目录。

在「设置 → 游戏 → 当前安装」或[游戏操作菜单](/cafe-launcher/operations#游戏操作菜单)选择「卸载」，可删除整个游戏目录。

> [!WARNING]
> 卸载默认删除**整个游戏目录**（含游戏内自行下载的资源和你自己放进该目录的文件），并同步清理本地安装状态、下载恢复记录与桌面快捷方式。Linux 下的受管 Prefix 默认保留，只有勾选「同时清理启动器管理的兼容环境」才会一并删除；外部自定义 Prefix 始终保留。卸载进行中请勿强行结束启动器（可最小化窗口）。

## 彻底清理 <span id="remove-everything"></span> {#彻底清理}

若要完整移除全部痕迹：

1. 在启动器内卸载游戏（按需勾选清理受管兼容环境）。
2. 退出并卸载/删除启动器程序。
3. 确认相关进程均已退出后，删除上方的用户数据目录。
4. 按需删除另外导出的日志 ZIP 或外部自定义 Prefix。

删除本地数据与本地保存的汉化 UID **不会删除服务端保存的该 UID 配置**；如需处理服务端数据，请按[隐私政策](https://github.com/bluearchive-cafe/Cafe.Launcher.Avalonia/blob/main/PRIVACY.md)联系维护者。
