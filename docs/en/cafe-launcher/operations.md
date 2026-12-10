# Game Operations <span id="游戏操作"></span> {#game-operations}

The main action changes between Install Game, Update Game, and Start Game based on installation and version status. The bottom operation panel stays stable, while progress appears in a floating card above the main action. Failure notifications offer View Log for troubleshooting. The remote content card at the upper right shows banners and notices and collapses when space is tight or task details are open; a failed content load does not block game operations.

Only one install, update, repair, or uninstall can run at a time. Pausing still occupies the task slot, and after Stop you must wait for cleanup and refresh before starting another action. Blocked actions report immediately and are not queued.

## Install and update <span id="安装与更新"></span> {#install-and-update}

1. Select **Install Game** or **Update Game**. A first install opens a preparation dialog where you can type, paste, or choose **Change** to pick the installation path, confirm download size and required space, and choose whether to create a desktop shortcut.
2. The launcher fetches the manifest and plans transfers.
3. Wait for downloads. Files are written to `.tmp` files first and resumed when supported.
4. After CRC64 verification, the launcher updates the local manifest and game configuration.

Cancelling the first-install preparation dialog starts no download and saves no newly selected path or shortcut. To detect an existing installation, select **Locate installed game** directly in the preparation dialog or configure it under Settings → Game.

![Download progress](../../assets/screenshots/download-progress.webp)

The task progress card shows the current stage, percentage, transferred/total size, and speed; check and verification stages show processed/total files. The card does not show remaining time. While not paused or stopped, 30 seconds without real progress shows a notice that no progress has been detected; it clears when progress resumes.

| Action | Result |
| --- | --- |
| Pause | Suspend transfers and retain current progress |
| Resume | Continue using available temporary files |
| Stop | Confirm cancellation and discard this task's recovery record |
| Normal exit | Wait for cleanup and preserve a recovery record for next launch |
| Speed limit | Adjust in [network settings](/en/cafe-launcher/settings#download-and-network) |

**Close and Stop** counts as an explicit stop. Recovery requires matching game version, manifest, directory, and download source; old tasks are not applied to a different installation.

Disk checks credit resumable `.tmp` bytes in the current plan; final verification is still required. Waiting for a response or receiving no data for 60 seconds triggers a network retry. A large file that keeps receiving data has no fixed total transfer deadline.

## Repair <span id="修复"></span> {#repair}

1. Close the game.
2. Choose **Repair** under Settings → Game or the [game menu](#game-menu).
3. Confirm and wait for CRC64 checks against the remote manifest; missing or mismatched files are downloaded again.
4. Review the result. On failure, use View Log or [export diagnostics](/en/cafe-launcher/feedback).

![Repair confirmation](../../assets/screenshots/dialog-repair.webp)

Launch verification checks only existence and size. Use repair for content integrity and after changing download sources so files match the new manifest.

## Launch the game <span id="启动游戏"></span> {#launch-the-game}

Select **Start Game** to run the configured verification and launch the entry in the local installation state. Successful launch minimizes to tray by default; change this under Settings → General.

| Session status | Meaning |
| --- | --- |
| Game starting | Waiting for the runner and game process |
| Game running | Game process confirmed |
| Game exited | Session ended; an attributable exit code is shown when available |
| Launch failure | No successful running state; the main window is restored with an error |

Without a session, the status panel hides the session item, and a normal exit updates the text without another notification (when **After game launch** is set to **Minimize to tray**, the main window is automatically restored after the game exits, without a toast). Wine / Proton may not provide an attributable exit code; an early runner exit or damaged environment can cause launch failure.

While the session is **Game starting** or **Game running** and no file task is active, the primary button switches to **Terminate Game**. Selecting it scans and lists detected game processes, then—after confirmation—force-terminates the tracked host process tree and related game processes without touching the launcher itself; if the scan finds no running process, the session immediately settles to **Game exited** without showing a confirmation dialog. Unsaved game progress may be lost, so use it only when the game is frozen or leaves stray processes behind.

Missing or mismatched files lead to a repair prompt:

![Launch verification failure](../../assets/screenshots/dialog-repair-launch-check.webp)

Linux requires a [compatibility runtime](/en/cafe-launcher/settings#compatibility-runtime-linux-only). Game launch is unavailable on macOS.

## Game menu <span id="游戏操作菜单"></span> {#game-menu}

When ready, use the menu control beside **Start Game**. The main part still launches directly. Both compact and hidden status-panel layouts provide this control.

| Action | Purpose |
| --- | --- |
| Check for Updates | Refresh the remote game version and main action |
| Add Desktop Shortcut | Create a game entry: Windows `.lnk` or Linux `.desktop`; macOS cannot launch the game, so it is not offered |
| Open Game Directory | Open the current folder |
| Repair | Check CRC64 integrity and restore files |
| Terminate Game | Scan and force-terminate running game processes after confirmation (including processes started externally or left after restarting the launcher) |
| Uninstall | Remove the whole game directory after confirming its scope |

The Windows shortcut points at the distribution's own `run.bat`, so double-clicking matches a direct game start. The Linux shortcut goes through the launcher's `--launch-game` flow; AppImage users must keep the image file instead of deleting it.

![Earlier game menu](../../assets/screenshots/game-menu.webp)

This screenshot shows an older menu. The current control is beside Start Game.

## Uninstall the game <span id="卸载游戏"></span> {#uninstall-the-game}

Close the game, choose **Uninstall** under Settings → Game or the game menu, and review the full path, estimated size, and optional managed compatibility-environment cleanup before confirming.

> [!WARNING]
> The whole game directory is deleted, including game-downloaded resources and files you added. Installation state, recovery records, and desktop shortcuts are also removed. Back up anything needed first.

The panel shows scanning, deletion progress, and results, including paths that could not be removed. Keep the launcher open; minimizing is allowed. A custom Prefix outside the game directory and selected managed subtree is preserved.

Launcher removal is separate. See [Uninstall and data](/en/cafe-launcher/uninstall).

## Log viewer <span id="日志查看器"></span> {#log-viewer}

Open Settings → Advanced → **View Log** to browse, search, and filter current and rotated logs.

![Log viewer](../../assets/screenshots/log-viewer.webp)

Records load in batches. Filters and search apply only to loaded records. For a complete issue time range, [export logs](/en/cafe-launcher/feedback#export-logs).

The log viewer can overlay Settings; Export Logs inside it opens another layer, and Esc returns layer by layer while keeping the settings draft. View Log in an uninstall failure closes the result surface first, then returns to the home screen when the viewer closes.

## System tray <span id="系统托盘"></span> {#system-tray}

With minimize-to-tray close behavior, the close button hides the window and keeps the process running. The tray menu can show the main window, start the game, open Settings, or exit completely.

![Tray menu](../../assets/screenshots/system-tray.webp)

The launch item shows starting/running session status, and **Terminate Game** is enabled in the tray menu during an active session (restoring the main window before showing confirmation). Actions needing confirmation or Settings restore the main window. Running the launcher again activates the existing instance. One instance owns each data directory, including across Linux login sessions.

Screenshots show Chinese and may be from earlier versions; follow the text for current controls.
