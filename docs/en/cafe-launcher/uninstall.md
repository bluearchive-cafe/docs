# Uninstall and Data <span id="卸载与数据"></span> {#uninstall-and-data}

Cafe Launcher keeps **application files**, the **user data directory**, and the **game directory** separate. Decide which parts you want to remove before following the steps below.

## Uninstall the launcher <span id="卸载启动器"></span> {#uninstall-the-launcher}

Removing the launcher application leaves the separate game directory intact; whether user data is removed depends on how you installed it.

### Windows installer <span id="windows-安装版"></span> {#windows-installer}

Uninstall from Windows **Settings → Apps → Installed apps** or the Start menu. The interactive uninstaller lets you optionally remove the current user's data (unchecked by default); silent uninstallation preserves user data.

### Windows portable build <span id="windows-便携版"></span> {#windows-portable-build}

Exit Cafe Launcher completely, then delete the extracted application folder. Portable builds write no installer registry entries, though settings and logs still reside in the system user data directory.

### macOS and Linux <span id="macos-与-linux"></span> {#macos-and-linux}

- **macOS**: Delete `Cafe Launcher.app` from Applications (or run `brew uninstall --cask cafe-launcher` if installed via Homebrew Cask).
- **Linux**: Remove DEB, RPM, or Arch packages with your distribution's package manager; delete the AppImage file or extracted `tar.gz` folder directly.

None of these remove the game directory or user data directory automatically.

## User data directory <span id="用户数据目录"></span> {#user-data-directory}

Each platform uses a single data root, accessible via **Settings → Advanced → Data and recovery → Open Data Directory**:

| Platform | Default location |
| --- | --- |
| Windows | `%LOCALAPPDATA%\Cafe Launcher` |
| macOS | `~/Library/Application Support/Cafe Launcher` |
| Linux | `$XDG_DATA_HOME/cafe-launcher` (defaults to `~/.local/share/cafe-launcher` when unset or not an absolute path) |

On Linux upgrades, the launcher attempts a one-time migration from the legacy `Cafe Launcher` folder in the same XDG data directory, preserving existing target files and any unmigrated source files; inspect the legacy folder before removing it.

## Data files <span id="数据文件"></span> {#data-files}

| File or folder | Purpose | Safe to delete manually? |
| --- | --- | --- |
| `settings.json` | Language, theme, paths, proxy, and UID settings | Yes; defaults are recreated on next launch |
| `settings.json.bak` | Backup saved when `settings.json` was unreadable or corrupted | Yes; removes manual recovery reference |
| `download_state.json` | Resumable download checkpoint | Yes; loses resumable progress |
| `unified.log`, `unified_*.log` | Current and rotated diagnostic logs | Yes; loses troubleshooting history |
| `update-apply.log` | Most recent updater helper apply log | Yes; loses update troubleshooting log |
| `shown_notices.json` | Fingerprints of already-shown notices | Yes; some notices may appear again |
| `image-cache/` | Cached remote wallpapers, banners, and release-note images | Yes; re-downloaded when needed |
| `CrashReports/` | Local diagnostic snapshots from fatal crashes | Yes; loses crash diagnostic records |
| `update/` | Staged launcher update packages and checksums | Yes when not updating; re-downloaded later |
| `compatibility/` | Launcher-managed Linux Wine / Proton prefixes | **Caution**: removes in-prefix game login state and compatibility data; prefer the optional checkbox in Game Uninstall |
| `runner_output.log`, `compatibility_environment.json`, `prefix_metadata.json` | Most recent Linux runner output, precheck report, and prefix metadata | Yes; loses corresponding diagnostics |
| `log-exports/` | Default destination for exported diagnostic ZIPs | Yes |

> [!WARNING]
> Exit Cafe Launcher completely before deleting user data. If you plan to report a problem, export diagnostic logs first.

## Game directory <span id="游戏目录"></span> {#game-directory}

Usually located at `YostarGames/BlueArchive_JP` under your chosen base path. It contains official-compatible `manifest.json` and `game-launcher-config.json` alongside all game and asset files. Avoid operating both Cafe Launcher and the official launcher on the same directory simultaneously, and do not move the folder during active downloads, repairs, or uninstallation.

## Uninstall the game <span id="卸载游戏"></span> {#uninstall-the-game}

Close the game, then choose **Uninstall** from **Settings → Game** or the [game menu](/en/cafe-launcher/operations#game-menu). Review the full path, estimated size, and optional checkbox.

> [!WARNING]
> Uninstall deletes the **entire game directory** by default—including game-downloaded assets and user-added files—along with local installation state, download checkpoints, and desktop shortcuts. Back up any files you want to keep first.

Launcher-managed compatibility prefixes are preserved unless you check **Also remove launcher-managed compatibility data**; custom prefixes outside the game directory and selected managed subtree are always preserved. Keep the launcher running (minimizing is fine) until uninstallation finishes and reports deleted counts, freed space, and any leftover paths.

## Remove everything <span id="彻底清理"></span> {#remove-everything}

To remove all components cleanly, follow this order:

1. Uninstall the game inside Cafe Launcher (optionally removing managed compatibility data).
2. Uninstall or delete the Cafe Launcher application files.
3. Confirm all launcher processes have exited, then inspect and delete the user data directory.
4. Separately remove any exported log ZIPs, external custom prefixes, or custom background source files as needed.

Deleting local data or the local UID does not remove server-side Resource Panel settings; to request inquiry or deletion of server-side preferences, contact the maintainers as described in the [Privacy Policy (Chinese)](https://github.com/bluearchive-cafe/Cafe.Launcher.Avalonia/blob/main/PRIVACY.md).
