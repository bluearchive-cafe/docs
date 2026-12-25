# Game Operations <span id="游戏操作"></span> {#game-operations}

Top-right title bar buttons open the [Resource Panel](/en/cafe-launcher/resource-panel) and [Settings](/en/cafe-launcher/settings). The optional right-hand content area shows notices, banners, and news (failed loads offer **Retry** in place and never block game tasks; hide under **Settings → General → Display**). The primary button at the bottom changes between **Install Game**, **Update Game**, **Start Game**, **Repair**, and **Terminate Game**.

> [!NOTE]
> Only one install, update, repair, or uninstall task runs at a time. A paused task still occupies the task slot, and after clicking **Stop** you must wait for cleanup and status refresh before starting another task.

## Install and update <span id="安装与更新"></span> {#install-and-update}

1. Click **Install Game** or **Update Game**. First-time installs open a preparation dialog where you confirm path, download size, disk space, and **Create desktop shortcut** (checked by default), or click **Locate installed game** to reuse an existing folder. Canceling starts nothing and saves no path.
2. The launcher fetches the remote manifest and downloads changed files to `.tmp` temporary files with resume support.
3. Once every file passes CRC64 verification, local `manifest.json` and `game-launcher-config.json` are updated.

![Download progress (Chinese UI)](../../assets/screenshots/download-progress.webp)

A non-modal **task progress card** floats above the primary button showing stage, percentage, downloaded/total size, and speed (processed file count during verification). Pressing Esc does not dismiss or stop it. After 30 seconds without real progress it shows a stall notice that clears automatically once progress resumes.

| Action | Behavior |
| --- | --- |
| Pause / Resume | Pauses transfer keeping `.tmp` progress; Resume reuses partial files |
| Stop | Cancels the task after confirmation and discards its recovery checkpoint (**Close and Stop** also counts as an active stop) |
| Normal launcher exit | Lets the task finish safely and saves its checkpoint; resumes automatically on next launch if version, manifest, folder, and download source match |

If deleting the recovery checkpoint fails when stopping a task, the launcher reports a file error and tries to mark the checkpoint as discarded; next launch skips marked tasks and retries cleanup. Requests retry across primary/fallback hosts after 60 seconds without response headers or data reads.

## Launch the game <span id="启动游戏"></span> {#launch-the-game}

Click **Start Game**. The launcher runs your selected [launch verification mode](/en/cafe-launcher/settings#launch-verification) and starts the local entry point. By default the launcher minimizes to the system tray after a successful launch (change under **Settings → General → Action after launching game**); when set to tray, the main window restores automatically after the game exits.

If launch verification finds missing files or size mismatches, a repair confirmation dialog offers to repair now or cancel.

### Terminate game <span id="终止游戏"></span> {#terminate-game}

While the game is starting or running (and no file task is active), the primary button becomes **Terminate Game**, also available in the dropdown menu and system tray. It lists detected game processes first (excluding same-named processes outside the install path, such as a Steam client) and force-terminates the tracked game process tree after confirmation.

> [!WARNING]
> Force termination may lose unsaved progress. Use it only when the game is unresponsive or a process is stuck.

## Repair <span id="修复"></span> {#repair}

1. **Close the game completely.**
2. Open **Settings → Game → Current Installation** or the main button dropdown and click **Repair**.
3. The launcher performs full CRC64 content verification against the remote manifest and re-downloads missing or mismatched files.
4. Review the result when finished; on failure use **View logs** or the [Log Viewer](#log-viewer).

Launch verification checks file presence and size only and is **not a substitute for Repair**. After switching between **Official** and **Cafe** download sources, run a **Repair** pass so local files match the new manifest (this is also required when switching to Cafe to enable localization).

## Game menu <span id="游戏操作菜单"></span> {#game-menu}

When the game is ready, click the dropdown arrow next to **Start Game**:

| Menu item | Purpose |
| --- | --- |
| Check for updates | Refresh remote game version and update the primary button |
| Add desktop shortcut | Create a shortcut (Windows `.lnk` pointing to `run.bat` in the game folder; Linux `.desktop` launching through `--launch-game`) |
| Open game folder | Open the currently **saved** game directory in your file manager |
| Repair | Full CRC64 verification and repair |
| Terminate game | Force-stop running game processes (with confirmation) |
| Uninstall | Delete the game folder and local install record (with confirmation) |

> [!NOTE]
> On Windows, desktop shortcuts run `run.bat` directly and do not apply the launcher's launch check or window-mode settings. Linux `.desktop` shortcuts go through the full launcher flow (keep AppImage files at a fixed path).

## Uninstall the game <span id="卸载游戏"></span> {#uninstall-the-game}

Close the game first, then choose **Uninstall** from **Settings → Game → Current Installation** or the game menu. The confirmation dialog shows the full target path, size, and an option to also clean launcher-managed compatibility environments (Linux).

> [!WARNING]
> Uninstall deletes the **entire game directory**, including game-downloaded assets and files you placed there yourself, along with local install state, download recovery records, and desktop shortcuts. The launcher cannot be closed while uninstalling (you can minimize it).

## Log viewer <span id="日志查看器"></span> {#log-viewer}

Open from **Settings → Advanced → Diagnostics → View logs**, or **View logs** on a failed-task message. Filter by log level, search keywords, and click **Load earlier entries** for more history. It overlays Settings and Esc closes one layer at a time without losing your unsaved settings draft. Use **Export Logs** inside the viewer to package complete logs (see [Export logs](/en/cafe-launcher/feedback#export-logs)).

![Log viewer (Chinese UI)](../../assets/screenshots/log-viewer.webp)

## System tray <span id="系统托盘"></span> {#system-tray}

When **Close action** is set to **Minimize to tray**, clicking the window close button hides the main window and keeps the launcher running (falls back to taskbar minimize if no system tray is available). The tray right-click menu offers: show main window, launch game (or session status while running), terminate game, settings, and exit launcher.

Only one launcher instance can run per user data directory; launching again focuses the existing window.
