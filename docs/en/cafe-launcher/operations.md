# Game Operations <span id="游戏操作"></span> {#game-operations}

The title bar provides quick access to the Resource Panel, Settings, and window controls. The optional right-hand remote content area displays notices, the banner carousel, news tabs, and community links (a failed card offers **Retry** in place without blocking game tasks). The bottom operation panel keeps a stable layout and adapts its primary button to the current state (**Install Game**, **Update Game**, **Start Game**, **Repair**, or **Terminate Game**).

> [!NOTE]
> Only one install, update, repair, or uninstall task can run at a time. A paused task still holds the active slot, and clicking **Stop** requires waiting for cleanup and refresh to finish before starting another task. Blocked actions notify immediately and do not queue automatically.

## Install and update <span id="安装与更新"></span> {#install-and-update}

1. Click **Install Game** or **Update Game**. First-time installation opens the preparation modal where you can enter, paste, or **Change** the install path, check download size and required space, toggle **Create desktop shortcut** (checked by default), or click **Locate installed game** to reuse an existing installation.
2. The launcher fetches the remote manifest and calculates required files.
3. Downloads write to `.tmp` files and resume from existing partial data when supported; fresh downloads compute checksums while writing.
4. Once all files pass CRC64 verification, local `manifest.json` and `game-launcher-config.json` are updated.

Canceling the first-install preparation dialog starts no download, saves no draft path, and creates no shortcut.

![Download progress (Chinese interface)](../../assets/screenshots/download-progress.webp)

During install, update, repair, and automatic resume, a non-modal **task progress card** floats above the primary button. It shows the current stage, percentage, transferred/total size, and speed (during verification it shows processed/total files; no ETA or per-file list is shown). Pressing Esc does not close or stop the card. If no real progress occurs for 30 seconds while active, a stall notice appears and clears automatically once progress resumes.

| Action | Behavior |
| --- | --- |
| Pause | Pauses transfers while keeping partial progress |
| Resume | Continues the task and reuses valid `.tmp` files |
| Stop | Cancels after confirmation and discards the recovery checkpoint (**Close and Stop** counts as an active stop) |
| Normal exit | Waits for safe shutdown and saves a recovery checkpoint; resumes automatically on next launch if version, manifest, directory, and download source match |
| Speed limit | Configured in [Download and Network settings](/en/cafe-launcher/settings#download-and-network) |

Disk-space prechecks credit bytes already present in resumable `.tmp` files (final CRC64 verification still applies). Individual requests retry along primary and fallback hosts after 60 seconds without response headers or without read progress; continuously progressing large files have no fixed total duration cap.

## Launch the game <span id="启动游戏"></span> {#launch-the-game}

Click **Start Game**. The launcher runs your selected [launch verification mode](/en/cafe-launcher/settings#launch-verification), then launches the entry recorded in the local installation state. By default the launcher minimizes to tray after a successful launch; change this under **Settings → General**.

| Session status | Meaning |
| --- | --- |
| Game starting | Launch requested; waiting for the runner to start and confirm the game process |
| Game running | Game process family confirmed running |
| Game exited | Game session ended (includes exit code when attributable) |
| Launch failed | Failed to reach running state; restores the main window and shows the error |

When no session is active, the status panel hides the session item. Normal exit updates the status text quietly; when **After game launch** is set to **Minimize to tray**, the main window automatically restores once the game exits. If launch verification detects missing files or size mismatches, a repair confirmation dialog appears:

![Launch verification failed (Chinese interface)](../../assets/screenshots/dialog-repair-launch-check.webp)

### Terminate Game <span id="终止游戏"></span> {#terminate-game}

While the game is **Game starting** or **Game running** and no file task is active, the primary button switches to **Terminate Game**. The same action is available in the [game menu](#game-menu) and [system tray](#system-tray) (including for externally launched or leftover game processes after restarting the launcher).

Selecting it scans for matching game processes and lists them in a confirmation dialog before forcefully terminating the tracked host process tree and related game processes. It never terminates the launcher itself and excludes same-name processes outside the configured game directory (such as the Steam Global client). If the scan finds the game has already exited, the status settles immediately to **Game exited** without showing a dialog.

> [!WARNING]
> Force-terminating the game may cause loss of unsaved progress. Use it only when the game is unresponsive or a process is stuck in the background.

Linux launches rely on the [compatibility runtime](/en/cafe-launcher/settings#compatibility-runtime-linux-only); macOS cannot launch the game.

## Repair <span id="修复"></span> {#repair}

1. Close the game completely.
2. Choose **Repair** from **Settings → Game** or the [game menu](#game-menu).
3. Confirm and wait for full CRC64 verification against the remote manifest; missing or mismatched files are redownloaded.
4. Review the result card; on failure, click **View Log** or follow the [Feedback Guide](/en/cafe-launcher/feedback) to export logs.

![Repair confirmation (Chinese interface)](../../assets/screenshots/dialog-repair.webp)

Launch verification checks only file existence and size and cannot replace Repair. After switching between the Official and Cafe download sources, repair your installation so local files match the new manifest.

## Game menu <span id="游戏操作菜单"></span> {#game-menu}

When the game is ready, click the dropdown arrow on the right side of the **Start Game** split button (available regardless of whether the status panel is Compact or Hidden):

| Menu item | Purpose |
| --- | --- |
| Check for updates | Refreshes the remote game version and updates the primary button |
| Create desktop shortcut | Creates a game shortcut (`.lnk` on Windows, `.desktop` on Linux; unavailable on macOS) |
| Open game folder | Opens the currently saved game directory in the file manager |
| Repair | Runs full CRC64 verification and restores missing or damaged files |
| Terminate Game | Scans and, after confirmation, force-terminates running game processes |
| Uninstall | Removes the entire game directory and local installation records after confirmation |

Windows shortcuts point to `run.bat` inside the game directory. Linux shortcuts invoke the launcher with `--launch-game` to run the full launch pipeline; if you use AppImage, keep the AppImage file in place so the shortcut remains valid.

![Game menu (older layout, Chinese interface)](../../assets/screenshots/game-menu.webp)

*Note: This screenshot shows an older layout; the menu now opens from the right side of the Start Game split button.*

## Uninstall the game <span id="卸载游戏"></span> {#uninstall-the-game}

Close the game, then choose **Uninstall** from **Settings → Game** or the game menu. Review the full target path, estimated size, and the optional **Also remove launcher-managed compatibility data** checkbox.

> [!WARNING]
> Uninstall removes the **entire game directory** by default—including game-downloaded assets and user-added files—along with local installation state, download checkpoints, and desktop shortcuts. Back up anything you want to keep beforehand.

Uninstallation runs in three stages (**Scan files → Delete files → Clean up records**). Closing or exiting the launcher is disabled while uninstalling (you may minimize). Custom prefixes located outside the game directory and the selected managed subtree are preserved.

To remove the launcher application or user data, see [Uninstall and Data](/en/cafe-launcher/uninstall).

## Log viewer <span id="日志查看器"></span> {#log-viewer}

Open from **Settings → Advanced → Diagnostics → View Log**, or via **View Log** in an error prompt. Filter by severity (`All`, `Verbose`, `Debug`, `Information`, `Warning`, `Error`, `Fatal`) and search by keyword.

![Log viewer (Chinese interface)](../../assets/screenshots/log-viewer.webp)

Entries load incrementally; filtering and search apply only to currently loaded entries. Use **Load earlier entries** to fetch older records, or click **Export Logs** inside the viewer to package a complete time range (see [Export logs](/en/cafe-launcher/feedback#export-logs)).

Both the log viewer and log export overlay Settings without discarding your settings draft; pressing Esc steps back one layer at a time. Opening the viewer from an uninstall result closes the result overlay and returns to the main window when closed.

## System tray <span id="系统托盘"></span> {#system-tray}

When **Close behavior** is **Minimize to tray**, clicking the window close button hides the window while keeping the launcher running (if no system tray is available, it falls back to minimizing to the taskbar).

The tray context menu provides: **Show Main Window**, **Start Game** (displays session status while active), **Terminate Game** (enabled during an active session; restores the main window before showing confirmation), **Settings**, and **Exit Launcher**.

![System tray menu (Chinese interface)](../../assets/screenshots/system-tray.webp)

Only one launcher instance may run per user data directory; launching again brings the existing window to the front.

*Note: Shared screenshots show the Chinese interface and may come from earlier versions; follow the text for current button positions and menu items.*
