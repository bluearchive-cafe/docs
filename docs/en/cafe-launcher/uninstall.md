# Uninstall and Data <span id="卸载与数据"></span> {#uninstall-and-data}

Cafe Launcher keeps **program files**, **user data**, and the **game folder** separate. Deleting the program itself does not delete your game or settings—confirm the scope before cleaning up.

## Uninstall the launcher <span id="卸载启动器"></span> {#uninstall-the-launcher}

- **Windows installer**: Uninstall via Windows **Settings → Apps** or Start Menu. The interactive wizard offers to also delete current user data (unchecked by default); silent uninstall keeps user data by default.
- **Windows portable**: Exit the launcher completely and delete the extracted program folder (user data must be cleaned separately).
- **macOS**: Delete `Cafe Launcher.app` from Applications, or run `brew uninstall --cask cafe-launcher`.
- **Linux**: Remove DEB / RPM / Arch packages with your package manager; delete AppImage files or the `tar.gz` folder directly.

## User data directory <span id="用户数据目录"></span> {#user-data-directory}

Open it directly via **Settings → Advanced → Data and recovery → Open data folder**:

| Platform | Default location |
| --- | --- |
| Windows | `%LOCALAPPDATA%\Cafe Launcher` |
| macOS | `~/Library/Application Support/Cafe Launcher` |
| Linux | `$XDG_DATA_HOME/cafe-launcher` (defaults to `~/.local/share/cafe-launcher`) |

On Linux, upgrades try to migrate an older capitalized `Cafe Launcher` data folder into the lowercase path. If conflicts occur, old files are left intact to avoid overwriting—check contents before manual cleanup.

## Data files <span id="数据文件"></span> {#data-files}

| File or folder | Purpose | Effect of deleting |
| --- | --- | --- |
| `settings.json` | Language, theme, game path, proxy, localization UID settings | Resets settings to defaults on next launch |
| `settings.json.bak` | Automatic backup of unreadable/corrupted `settings.json` for reference | Lose manual recovery reference |
| `download_state.json` | Resumable download checkpoints | Loses resume progress for interrupted tasks |
| `unified.log`, `unified_*.log`, `update-apply.log` | Runtime and updater logs | Lose past diagnostic history |
| `shown_notices.json` | Read-notice markers | Some notices may appear again |
| `image-cache/`, `update/`, `log-exports/` | Image cache, staged updates, default ZIP export folder | Safe to delete; recreated/re-downloaded as needed |
| `CrashReports/` | Local crash snapshots | Lose crash diagnostics |
| `compatibility/` | Launcher-managed Linux Wine / Proton Prefixes | **Caution**: deletes game login sessions and runtime environment inside; better cleaned via game uninstall options |

> [!WARNING]
> **Exit Cafe Launcher completely** before deleting or editing user data (if minimized to tray, choose **Exit launcher** from the tray menu).

## Game directory and uninstalling the game <span id="游戏目录"></span> {#game-directory}

The game folder usually sits at `YostarGames/BlueArchive_JP` under your chosen base path and contains `manifest.json`, `game-launcher-config.json`, and all game files. When sharing it with the official launcher, never run writes from both tools at once or move the folder mid-task.

Use **Uninstall** under **Settings → Game → Current Installation** or the [game menu](/en/cafe-launcher/operations#game-menu).

> [!WARNING]
> Uninstall deletes the **entire game directory** (including game-downloaded data and files you added yourself) along with install state, download recovery records, and desktop shortcuts. On Linux, managed Prefixes are kept by default unless you check **also clean launcher-managed compatibility environments**; external custom Prefixes are never removed. Do not force-kill the launcher during uninstall (you can minimize it).

## Remove everything <span id="彻底清理"></span> {#remove-everything}

1. Uninstall the game from inside the launcher (optionally cleaning managed compatibility data).
2. Exit and uninstall/delete the launcher program.
3. Confirm processes have exited, then delete the user data directory above.
4. Delete any separately exported log ZIPs or external custom Prefixes as needed.

Deleting local data and locally saved UIDs **does not delete that UID's settings stored on the server**. To query or remove server-side data, follow the [Privacy Policy](https://github.com/bluearchive-cafe/Cafe.Launcher.Avalonia/blob/main/PRIVACY.md) to contact maintainers.
