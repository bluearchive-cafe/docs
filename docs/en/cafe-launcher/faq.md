# Frequently Asked Questions <span id="常见问题"></span> {#frequently-asked-questions}

Find the symptom below. If it persists, retain the exact error and occurrence time, then [export diagnostics](/en/cafe-launcher/feedback).

## Which package should I download? <span id="应该下载哪个文件"></span> {#which-package-should-i-download}

Most Windows users can use the installer; choose `win-x64.zip` for portable use. Apple Silicon uses `osx-arm64.zip`. Linux packages depend on your distribution. See the [package table](/en/cafe-launcher/installation#_2-download-the-right-package).

## Windows warns about an unknown publisher or SmartScreen / Smart App Control blocks the app <span id="windows-提示未知发布者或被-smartscreen-阻止"></span> {#windows-warns-unknown-publisher-or-blocks-the-app}

The packages are currently not Authenticode-signed, so Windows may show an unknown publisher, a SmartScreen warning, or block the app outright with Smart App Control. Download only from [Releases](https://github.com/bluearchive-cafe/Cafe.Launcher.Avalonia/releases) and verify `SHA256SUMS`; when SmartScreen offers **More info**, you can choose **Run anyway**, and for the portable ZIP open **Properties** and select **Unblock** before extracting. Smart App Control usually offers no **Run anyway**; turning it off reduces protection and re-enabling it normally requires resetting or reinstalling Windows. Whether to disable it is your decision and risk. See the full steps and disclaimer in the [installation guide](/en/cafe-launcher/installation#windows-security-warnings).

## Can I reuse files downloaded by the official launcher? <span id="可以复用官方启动器下载的游戏吗"></span> {#can-i-reuse-files-downloaded-by-the-official-launcher}

Yes. Select the existing `BlueArchive_JP` directory in the wizard's game installation path step or under Settings → Game. The launcher reads `manifest.json` and `game-launcher-config.json` and validates the game identity. Avoid simultaneous downloads, repairs, or other changes by both launchers.

## Downloads are slow <span id="下载速度很慢"></span> {#downloads-are-slow}

Check unlimited speed → a suitable proxy mode → disk space and write speed → pause and resume. You can also switch sources; repair installed game files afterward to match the new resources.

Restarting can recover a matching task. Explicitly selecting Stop discards its recovery record.

## Downloads fail, verification fails, or retries keep repeating <span id="下载失败、校验失败或反复重试"></span> {#downloads-fail-verification-fails-or-retries-keep-repeating}

Close the game, confirm directory writability and free space, and check security software for blocked `.tmp` or game writes. Try another download source and repair if appropriate.

If it still fails, record the filename and exact error, increase and save the log level, reproduce, then export. Do not delete unknown temporary files during operations; let the launcher stop and finish cleanup first.

## The launcher says the game is running <span id="启动器提示-游戏正在运行"></span> {#the-launcher-says-the-game-is-running}

Close the game and retry. If its window has disappeared, use **Terminate Game** from the primary button, [game menu](/en/cafe-launcher/operations#game-menu), or system tray to end stray processes after confirmation, or check Task Manager for `BlueArchive.exe` and `xldr_BlueArchiveOnline_JP_loader_x64.exe`. Windows automatically skips exited zombie processes and excludes same-named processes running outside the game installation directory (such as the global Steam client).

Linux identifies launcher-owned games and external processes mapped to the installation while excluding same-named processes from external directories. An inconclusive or timed-out scan also blocks writes. Confirm the game has ended; export logs if detection remains incorrect.

## Launch verification reports missing files or size mismatches <span id="启动时提示文件缺失或大小不一致"></span> {#launch-verification-reports-missing-files-or-size-mismatches}

Run Repair under Settings → Game. Switching to the remote manifest only changes the checking reference; it does not repair files. None can temporarily isolate verification problems but does not establish file integrity.

## How do Official and Cafe sources differ? <span id="官方下载源与-cafe-下载源有什么区别"></span> {#how-do-official-and-cafe-sources-differ}

Official supplies original Yostar JP resources. Cafe supplies Chinese-localized resources from BlueArchive.Cafe and enables the Resource Panel. Chinese system languages default to Cafe; others default to Official. You can change this in Settings.

Repair after switching to match the new manifest. Resource switches are saved separately for the localization UID; see [Resource Panel](/en/cafe-launcher/resource-panel).

## Settings changes did not take effect <span id="修改设置后没有生效"></span> {#settings-changes-did-not-take-effect}

Check that you selected Save. Appearance preview does not persist by itself and is restored on discard. Main-window path actions save immediately; path edits inside Settings require Save. Network requests and manual update checks use saved preferences. Save or discard an unsaved draft before leaving Settings.

## Why did my task not start immediately? <span id="为什么另一游戏的任务没有开始"></span> {#why-did-the-other-games-task-not-start}

Install, update, repair, and uninstall share one task slot. Pausing still holds the slot, and Stop must finish cleanup before another action starts. Blocked requests are not queued; finish or stop the current task, wait for cleanup, then retry. The game cannot start while a file operation is running.

## Where are motion and color extraction settings? <span id="找不到动态效果或取色算法"></span> {#where-are-motion-and-color-extraction-settings}

Motion is under Settings → Appearance → Theme and motion. Extraction algorithm, color variant, and neutrals are in the collapsed Advanced colors section. The extraction option appears only for wallpaper-derived accents. See [Appearance](/en/cafe-launcher/settings#appearance).

## Video background does not play or has no sound <span id="视频背景不播放或没有声音"></span> {#video-background-does-not-play-or-has-no-sound}

1. Windows x64, the Linux portable build, and the macOS portable build include the player; Linux system packages install it through the package manager. A missing or incompatible player falls back to the static background.
2. Choose Settings → Appearance → Background → Custom and a local `.mp4`, `.mkv`, or `.webm`.
3. Restore a visible window and check whether reduced motion or system animation preferences paused playback; reduced motion shows only the first frame as a still.
4. Volume defaults to 0. Raise it and unmute; adjustments while muted change retained volume only.
5. On failure, review the notice and logs, select a playable file, and ensure the complete package's video runtime is present. Linux audio also requires a working system audio service and ALSA configuration.

Colors use cover art or the first frame and stay stable during playback. Failure and unsupported platforms show the bundled static fallback.

## How does the launcher update itself? <span id="启动器如何更新"></span> {#how-does-the-launcher-update-itself}

Checks run at startup by default, or manually under Settings → About, using the saved update channel.

Windows installed and portable builds, as well as Linux x64 AppImage, DEB, RPM (Fedora-based DNF), and Arch packages, show release notes, download, verify against the same release's `SHA256SUMS`, then Restart to Update: Windows and Linux AppImage apply the package via an independent updater helper, while Linux system packages invoke the corresponding package manager with `sudo` in an interactive terminal. Missing checksums, packages, or update tools lead to an explained Open Release Page fallback. macOS and Linux `tar.gz` require manual download and installation.

Check failures do not block use. Beta includes prereleases; stable offers stable releases only.

## Can Linux launch the game? <span id="linux-能直接运行游戏吗"></span> {#can-linux-launch-the-game}

The experimental Linux x64 launcher runs the game through separately installed UMU / Proton or Wine. Historical testing includes Arch + UMU 1.4.4 + UMU-Proton 10.0-4 with NTFS3 game files. Anti-cheat compatibility varies with environment and game versions; other combinations are not guaranteed. See [runtime settings](/en/cafe-launcher/settings#compatibility-runtime-linux-only).

## Can the macOS launcher launch the game? <span id="macos-能启动游戏吗"></span> {#can-the-macos-launcher-launch-the-game}

Currently no. The Apple Silicon build installs, updates, and repairs files but does not provide a compatibility layer for launching the Windows game.

## How do I view or export logs? <span id="如何查看或导出日志"></span> {#how-do-i-view-or-export-logs}

Under Settings → Advanced, View Log browses loaded records, Export Logs creates a ZIP for a time range, and Open Data Directory locates the originals. Exports stay local; review paths and UIDs before sharing. See [Export logs](/en/cafe-launcher/feedback#export-logs).

## How do I recover damaged settings? <span id="recover-damaged-settings"></span> {#recover-damaged-settings}

If `settings.json` cannot be parsed, the launcher first copies it to `settings.json.bak` in the data directory, then starts with default settings. If the structure is readable but individual fields are invalid, only those fields are reset. After closing the launcher, you can restore a complete backup from `settings.json.bak`; a newer recovery copy replaces older ones.

## How do I remove everything? <span id="如何彻底卸载"></span> {#how-do-i-remove-everything}

Remove the application, user data, and game directory separately. Check scope and back up first, then follow [Uninstall and data](/en/cafe-launcher/uninstall). Removing user data also deletes managed compatibility environments inside it.

## Language resources are missing at startup <span id="启动时提示语言资源缺失怎么办"></span> {#language-resources-are-missing-at-startup}

If startup fails and the log reports missing or unloadable language resources, download the complete package again from [Releases](https://github.com/bluearchive-cafe/Cafe.Launcher.Avalonia/releases) and reinstall or extract it fully. Do not replace only the main executable and do not delete the package's language folders. User data and game files need no removal; if it still fails, provide logs through the [feedback guide](/en/cafe-launcher/feedback).

## v1.1.0-beta.5 crashes at startup <span id="v1-1-0-beta-5-启动器无法启动-启动即崩溃"></span> {#v1-1-0-beta-5-crashes-at-startup}

This is a historical issue: the initial beta.5 build lacked a concrete `WindowFilePickerService` registration. Logs contain `NoServiceRegistered, Cafe.Launcher.Avalonia.Services.WindowFilePickerService`; the affected CommitSha was `b33915d`.

It was subsequently fixed. Replace that build with a newer complete package from [Releases](https://github.com/bluearchive-cafe/Cafe.Launcher.Avalonia/releases). Separate game files and user settings are preserved. For startup failures in other builds, investigate the actual current error.

## I still need help <span id="仍然无法解决"></span> {#i-still-need-help}

Follow the [feedback guide](/en/cafe-launcher/feedback) with version, environment, steps, expected and actual behavior, and a reviewed log ZIP, then open an [Issue](https://github.com/bluearchive-cafe/Cafe.Launcher.Avalonia/issues).
