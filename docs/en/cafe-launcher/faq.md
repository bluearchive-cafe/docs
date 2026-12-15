# FAQ <span id="常见问题"></span> {#frequently-asked-questions}

Check the symptom below first. If the issue persists, note the exact error message and time, then follow the [Feedback Guide](/en/cafe-launcher/feedback) to export logs and open an Issue.

## Installation and Security <span id="安装与安全"></span> {#installation-and-security}

### Which package should I download? <span id="应该下载哪个文件"></span> {#which-package-should-i-download}

On Windows, choose `Cafe.Launcher_v*_setup.exe` for standard installation or `Cafe.Launcher_v*_win-x64.zip` for portable use. Choose `osx-arm64.zip` or Homebrew Cask on Apple Silicon Macs, and the matching DEB, RPM, Arch package, AppImage, or `tar.gz` on Linux. See the full table in [Installation and First Run](/en/cafe-launcher/installation#_2-download-the-right-package).

### Windows warns "Unknown publisher" or blocks the app via SmartScreen / Smart App Control <span id="windows-提示未知发布者或被-smartscreen-阻止"></span> {#windows-warns-unknown-publisher-or-blocks-the-app}

Windows packages are currently not Authenticode-signed, so Windows may trigger SmartScreen prompts or Smart App Control blocks on Windows 11. Download only from official [Releases](https://github.com/bluearchive-cafe/Cafe.Launcher.Avalonia/releases) and verify with `SHA256SUMS`:

- When SmartScreen offers **More info**, expand it and choose **Run anyway** after verifying the source and checksum.
- For portable ZIPs, open **Properties** before extracting and check **Unblock**.
- Smart App Control typically offers no **Run anyway** option; disabling it reduces system protection and re-enabling normally requires resetting or reinstalling Windows.

See [Windows security warnings](/en/cafe-launcher/installation#windows-security-warnings) for full steps and disclaimers.

### Can I reuse files downloaded by the official launcher? <span id="可以复用官方启动器下载的游戏吗"></span> {#can-i-reuse-files-downloaded-by-the-official-launcher}

Yes. Select your existing `BlueArchive_JP` directory in the setup wizard's Game Install Path step, via **Locate installed game** in the first-install preparation dialog, or under **Settings → Game**. The launcher reads `manifest.json` and `game-launcher-config.json` without redownloading the whole game. Avoid running both launchers against the same directory simultaneously.

## Downloads, Updates, and Launching <span id="下载、更新与启动"></span> {#downloads-updates-and-launching}

### Downloads are slow <span id="下载速度很慢"></span> {#downloads-are-slow}

Check in order: verify **Download Speed Limit** is **Unlimited** under **Settings → Download & Network** → check whether your **Proxy** mode matches your network → check target disk space and write speed → try pausing and resuming, or switching download sources (repair after switching sources for an existing installation). Normal exit preserves resumable checkpoints; clicking **Stop** discards them.

### Downloads fail, verification fails, or retries keep repeating <span id="下载失败、校验失败或反复重试"></span> {#downloads-fail-verification-fails-or-retries-keep-repeating}

Close the game, confirm the target directory is writable with adequate free space, and check whether security software is blocking `.tmp` writes. Switch download sources and repair if needed. Do not manually delete `.tmp` files while a task is active—stop the task and let cleanup finish first. If failures persist, note the filename and exact error, raise the log level, reproduce, and export logs.

### The launcher says "Game is running" <span id="启动器提示-游戏正在运行"></span> {#the-launcher-says-the-game-is-running}

Close the game normally and retry. If the window is gone but a process remains, use **Terminate Game** from the primary button, [game menu](/en/cafe-launcher/operations#game-menu), or system tray, or check Task Manager for `BlueArchive.exe` and `xldr_BlueArchiveOnline_JP_loader_x64.exe`.

Windows automatically skips exited zombie processes and excludes same-name processes outside your configured game directory (such as the Steam Global client). Linux identifies processes via launcher ownership markers and install-directory mappings while excluding external directories or prefixes. If scanning times out or cannot confirm safety, write operations are conservatively refused; export logs if false positives persist.

### Launch verification reports missing files or size mismatches <span id="启动时提示文件缺失或大小不一致"></span> {#launch-verification-reports-missing-files-or-size-mismatches}

Run **Repair** from **Settings → Game** or the game menu. Switching Launch verification to **Remote Manifest** only changes the verification source without repairing files; **None** only bypasses verification temporarily and does not guarantee intact files.

### How do Official and Cafe download sources differ? <span id="官方下载源与-cafe-下载源有什么区别"></span> {#how-do-official-and-cafe-sources-differ}

The Official download source delivers original Yostar JP files; the Cafe download source delivers Chinese-localized resources from BlueArchive.Cafe and enables the [Resource Panel](/en/cafe-launcher/resource-panel). Chinese UI cultures default to Cafe and other languages default to Official. You can switch anytime in Settings, then repair your installation.

### Why did the next task not start? <span id="为什么另一游戏的任务没有开始"></span> {#why-did-the-other-games-task-not-start}

Install, update, repair, and uninstall share a single task slot. A paused task still occupies that slot, and clicking Stop requires waiting for cleanup and refresh to finish. Blocked requests do not queue automatically; wait for the active task to finish. Launching the game is also blocked while file tasks are running.

## Settings, Appearance, and Video Backgrounds <span id="设置、外观与视频背景"></span> {#settings-appearance-and-video-backgrounds}

### Settings changes did not take effect <span id="修改设置后没有生效"></span> {#settings-changes-did-not-take-effect}

Make sure you clicked **Save** in the bottom bar. Live appearance previews do not persist until saved, and discarding restores prior values. Proxy, HTTP/2, log level, and manual update checks read saved settings; editing the game path in Settings also requires Save before maintenance buttons re-enable.

### Where are motion and color extraction settings? <span id="找不到动态效果或取色算法"></span> {#where-are-motion-and-color-extraction-settings}

- **Motion** is under **Settings → Appearance → Theme and motion**.
- **Color extraction algorithm**, **Palette variant**, and **Neutral colors** are inside the collapsed **Advanced colors** section; the extraction algorithm appears only when Theme Color is set to **From Wallpaper**.

See [Appearance settings](/en/cafe-launcher/settings#appearance).

### Video background does not play or has no sound <span id="视频背景不播放或没有声音"></span> {#video-background-does-not-play-or-has-no-sound}

1. Under **Settings → Appearance → Background**, choose **Custom** and pick a local `.mp4`, `.mkv`, or `.webm` file.
2. Ensure the window is visible and focused, and **Motion** is not set to **Reduced motion** (which pauses video on the first frame as a still).
3. Video volume defaults to `0`; raise the slider and verify **Mute** is off.
4. Keep the bundled video runtime intact; on Linux system packages, ensure `libmpv` and your audio service / ALSA configuration are working.

Playback failures or missing runtimes fall back automatically to the bundled static background. Wallpaper colors are extracted once from cover art or the first frame, not updated per frame.

### Recovering from a damaged settings file <span id="设置文件损坏后如何恢复"></span> {#recover-damaged-settings}

If `settings.json` cannot be parsed, the launcher backs it up to `settings.json.bak` in the data directory and starts with defaults; if only individual fields are invalid, only those fields are reset. After exiting the launcher completely, you can inspect `settings.json.bak` to restore valid values manually (a new backup overwrites the previous one).

## Platforms and Launcher Self-Update <span id="平台与启动器自更新"></span> {#platforms-and-launcher-self-update}

### How does the launcher update itself? <span id="启动器如何更新"></span> {#how-does-the-launcher-update-itself}

The launcher checks in the background at startup by default, or manually under **Settings → About → Check for Updates**, using your saved update channel and proxy:

- **Windows (Installer / Portable) and Linux x64 AppImage**: Downloads, verifies against `SHA256SUMS`, and applies via the independent updater helper when you click **Restart to Update**.
- **Linux x64 DEB, RPM (DNF), and Arch packages**: Verifies via `SHA256SUMS`, then opens an interactive terminal invoking the system package manager with `sudo`.
- **macOS and Linux `tar.gz` (or when a verifiable package/tool is missing)**: Click **Open Release Page** to download and install manually.

### Can Linux launch the game directly? <span id="linux-能直接运行游戏吗"></span> {#can-linux-launch-the-game}

Linux x64 builds are experimental and launch the game through separately installed UMU / Proton or Wine. Historical hardware testing covered `Arch Linux + UMU 1.4.4 + UMU-Proton 10.0-4 + NTFS3`, but anti-cheat compatibility varies by environment and game version and is not guaranteed on every setup. See [Compatibility runtime](/en/cafe-launcher/settings#compatibility-runtime-linux-only).

### Can the macOS launcher launch the game? <span id="macos-能启动游戏吗"></span> {#can-the-macos-launcher-launch-the-game}

Not currently. Apple Silicon builds support installing, updating, and repairing game files, but do not yet include a compatibility layer to launch the Windows game client.

## Logs, Uninstallation, and Historical Issues <span id="日志、卸载与历史问题"></span> {#logs-uninstallation-and-historical-issues}

### How do I view or export logs? <span id="如何查看或导出日志"></span> {#how-do-i-view-or-export-logs}

Go to **Settings → Advanced → Diagnostics**: **View Log** filters and searches loaded entries, while **Export Logs** creates a local diagnostics ZIP for a chosen time range without uploading. See [Export logs](/en/cafe-launcher/feedback#export-logs).

### How do I remove everything? <span id="如何彻底卸载"></span> {#how-do-i-remove-everything}

Game files, the launcher application, and user data must be removed separately; deleting user data also removes launcher-managed compatibility prefixes. Back up important files first and follow [Uninstall and Data](/en/cafe-launcher/uninstall).

### Language resources are missing at startup <span id="启动时提示语言资源缺失怎么办"></span> {#language-resources-are-missing-at-startup}

Download the full package for your platform from [Releases](https://github.com/bluearchive-cafe/Cafe.Launcher.Avalonia/releases) and reinstall or extract the complete archive. Do not replace only the main executable or remove bundled localization files. Your user data and game directory do not need to be deleted.

### v1.1.0-beta.5 crashes at startup <span id="v1-1-0-beta-5-启动器无法启动-启动即崩溃"></span> {#v1-1-0-beta-5-crashes-at-startup}

This is a resolved historical issue: early `v1.1.0-beta.5` builds (Commit `b33915d`) lacked a concrete `WindowFilePickerService` registration, logging `NoServiceRegistered, Cafe.Launcher.Avalonia.Services.WindowFilePickerService`. Download a newer full release package from [Releases](https://github.com/bluearchive-cafe/Cafe.Launcher.Avalonia/releases) and install over it; your game directory and settings will be preserved.

### I still need help <span id="仍然无法解决"></span> {#i-still-need-help}

Follow the [Feedback Guide](/en/cafe-launcher/feedback) to gather your version, environment, reproduction steps, and reviewed diagnostic ZIP, then open an issue on [GitHub Issues](https://github.com/bluearchive-cafe/Cafe.Launcher.Avalonia/issues).
