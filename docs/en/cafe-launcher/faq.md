# FAQ <span id="常见问题"></span> {#frequently-asked-questions}

This page covers **Cafe Launcher itself**: installation, downloads, settings, and launcher updates. For localization not applying in-game, broken images, or client version prompts, see the [Localization Client FAQ](/en/guide/qa).

## Installation and Security <span id="安装与安全"></span> {#installation-and-security}

### Which package should I download? <span id="应该下载哪个文件"></span> {#which-package-should-i-download}

On Windows choose `_setup.exe` for standard install or `_win-x64.zip` for portable. On Apple Silicon Mac choose `_osx-arm64.zip` or Homebrew. On Linux choose DEB, RPM, Arch, AppImage, or `tar.gz` for your distro. Full table: [Download the right package](/en/cafe-launcher/installation#_2-download-the-right-package).

### Windows warns "Unknown publisher" or blocks the app via SmartScreen / Smart App Control <span id="windows-提示未知发布者或被-smartscreen-阻止"></span> {#windows-warns-unknown-publisher-or-blocks-the-app}

Windows packages are currently not Authenticode-signed. Download only from official [Releases](https://github.com/bluearchive-cafe/Cafe.Launcher.Avalonia/releases) and verify `SHA256SUMS`. SmartScreen allows **More info → Run anyway** after verifying the source, and portable ZIPs can be **Unblocked** in Properties before extracting. Smart App Control usually has no "Run anyway" option—deciding whether to disable it is your call. See [Windows security warnings](/en/cafe-launcher/installation#windows-security-warnings).

### Can I reuse files downloaded by the official launcher? <span id="可以复用官方启动器下载的游戏吗"></span> {#can-i-reuse-files-downloaded-by-the-official-launcher}

Yes. Select your existing `BlueArchive_JP` folder in the wizard path step, **Locate installed game** in the install dialog, or **Settings → Game**. The launcher reads `manifest.json` and `game-launcher-config.json` and downloads only missing/mismatched files. Do not run both launchers on the same folder simultaneously.

## Downloads, Updates, and Launching <span id="下载、更新与启动"></span> {#downloads-updates-and-launching}

### Downloads are slow <span id="下载速度很慢"></span> {#downloads-are-slow}

1. Check **Settings → Download & Network → Speed limit** is set to Unlimited.
2. Adjust the proxy mode (try switching between Automatic system proxy and Direct connection).
3. Ensure disk space is ample and antivirus is not scanning `.tmp` files.
4. Try Pause then Resume, or switch download source (run **Repair** after switching on an installed game).

### Downloads fail, verification fails, or retries keep repeating <span id="下载失败、校验失败或反复重试"></span> {#downloads-fail-verification-fails-or-retries-keep-repeating}

Close the game, ensure the folder is writable and has enough free disk space, and check antivirus quarantine for `.tmp` files. Switch download source and run Repair if needed. Never delete `.tmp` files manually mid-task—stop the task in the launcher and wait for cleanup. If it persists, set log level to Debug, reproduce, and [export logs](/en/cafe-launcher/feedback#export-logs).

### The launcher says "Game is running" <span id="启动器提示-游戏正在运行"></span> {#the-launcher-says-the-game-is-running}

Close the game normally first. If a process remains after the window closes, use **Terminate game** on the primary button, game menu, or system tray (excludes same-named processes outside the install directory). You can also check Task Manager for `BlueArchive.exe` and `xldr_BlueArchiveOnline_JP_loader_x64.exe`.

### Launch verification reports missing files or size mismatches <span id="启动时提示文件缺失或大小不一致"></span> {#launch-verification-reports-missing-files-or-size-mismatches}

Run **Repair**. Switching to "Remote manifest" changes only where the list comes from, not the files; "None" merely bypasses checks and does not mean files are intact.

### How do Official and Cafe download sources differ? <span id="官方下载源与-cafe-下载源有什么区别"></span> {#how-do-official-and-cafe-sources-differ}

- **Official**: Original Yostar Japanese game files; no Chinese control panel by default.
- **Cafe**: Localized manifests/resources provided by BlueArchive.Cafe, with the [Resource Panel](/en/cafe-launcher/resource-panel) to toggle text, main story voices, and images/videos.

Chinese systems default to Cafe and others to Official in the wizard. Switch anytime under **Settings → Download & Network**, then run a **Repair**.

### Why did the next task not start? <span id="为什么另一游戏的任务没有开始"></span> {#why-did-the-other-games-task-not-start}

Install, update, repair, and uninstall share one task slot. A paused task holds that slot, and stopping still requires cleanup/refresh to finish. Blocked actions never queue—wait for the current task to finish. You also cannot launch the game while a file task is running.

## Settings, Appearance, and Video Backgrounds <span id="设置、外观与视频背景"></span> {#settings-appearance-and-video-backgrounds}

### Settings changes did not take effect <span id="settings-changes-did-not-take-effect"></span><span id="修改设置后没有生效"></span> {#settings-changes-did-not-take-effect}

Make sure you clicked **Save** in the bottom bar. Appearance previews live, but leaving with **Discard** reverts it; proxy, HTTP/2, log level, and game path changes also use saved values only.

### Where are motion and color extraction settings? <span id="找不到动态效果或取色算法"></span> {#where-are-motion-and-color-extraction-settings}

- **Motion** is under **Settings → Appearance → Theme and motion**.
- **Extraction algorithm, Variant, and Neutral color** are in the collapsed **Advanced colors** section at the bottom of Appearance. Extraction algorithm appears only when Theme Color is **From Wallpaper**.

### Video background does not play or has no sound <span id="视频背景不播放或没有声音"></span> {#video-background-does-not-play-or-has-no-sound}

1. Ensure Background is set to **Custom** with an `.mp4`, `.mkv`, or `.webm` file.
2. Keep the main window visible and focused (minimizing or losing focus pauses video) and ensure Motion is not set to Reduced motion.
3. Video volume defaults to `0`—raise it and check that Mute is off.
4. Verify you kept the bundled video runtime when extracting; on Linux system packages ensure `libmpv` and audio services are installed.

Playback failures automatically fall back to the static built-in background.

### Recovering from a damaged settings file <span id="设置文件损坏后如何恢复"></span> {#recover-damaged-settings}

If `settings.json` cannot be parsed, the launcher backs it up to `settings.json.bak` in the data directory before starting with defaults (or dropping only invalid fields). After fully exiting the launcher, you can refer to `settings.json.bak` to restore paths manually. Note that future corruption overwrites the previous `.bak`.

## Platforms and Launcher Self-Update <span id="平台与启动器自更新"></span> {#platforms-and-launcher-self-update}

### How does the launcher update itself? <span id="启动器如何更新"></span> {#how-does-the-launcher-update-itself}

It checks in the background at startup by default, or manually via **Settings → About → Check for updates** (using your saved update channel and proxy). Windows, AppImage, DEB, RPM, and Arch packages update in-app; macOS and `tar.gz` require manual download from Releases. When `sudo` is needed, enter your OS password in the terminal prompt (the launcher never reads or stores it).

### Can Linux launch the game directly? <span id="linux-能直接运行游戏吗"></span> {#can-linux-launch-the-game}

Linux x64 is experimental and requires your own UMU / Proton or Wine configured in [Compatibility runtime](/en/cafe-launcher/settings#compatibility-runtime-linux-only). Anti-cheat compatibility depends on runner, drivers, and game version and is not guaranteed.

### Can the macOS launcher launch the game? <span id="macos-能启动游戏吗"></span> {#can-the-macos-launcher-launch-the-game}

Not currently. The macOS build only installs, updates, and repairs game files. To play on an Apple Silicon Mac, use [PlayCover](/en/platform/macos).

## Logs, Uninstallation, and Historical Issues <span id="日志、卸载与历史问题"></span> {#logs-uninstallation-and-historical-issues}

### How do I view or export logs? <span id="如何查看或导出日志"></span> {#how-do-i-view-or-export-logs}

Go to **Settings → Advanced → Diagnostics**: **View logs** filters and searches entries, while **Export logs** creates a local ZIP for a chosen time range (never auto-uploaded). Details: [Export logs](/en/cafe-launcher/feedback#export-logs).

### How do I remove everything? <span id="如何彻底卸载"></span> {#how-do-i-remove-everything}

Program files, user data, and game folders are separate—clean each as needed in [Uninstall and Data](/en/cafe-launcher/uninstall).

### Language resources are missing at startup <span id="启动时提示语言资源缺失怎么办"></span> {#language-resources-are-missing-at-startup}

This usually happens when replacing only the main executable without updating the rest of the program folder. Re-download the full package from [Releases](https://github.com/bluearchive-cafe/Cafe.Launcher.Avalonia/releases) and overwrite after exiting the launcher. Your user data and game folder do not need to be deleted.

### I still need help <span id="仍然无法解决"></span> {#i-still-need-help}

Follow the [Feedback Guide](/en/cafe-launcher/feedback) and open an issue on [GitHub Issues](https://github.com/bluearchive-cafe/Cafe.Launcher.Avalonia/issues) with version, OS environment, reproduction steps, and your reviewed diagnostic ZIP, or email <feedback@bluearchive.cafe>.
