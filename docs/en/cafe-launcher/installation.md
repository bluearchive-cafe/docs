# Installation and First Run <span id="安装与首次使用"></span> {#installation-and-first-run}

Follow these five steps to download, install, and configure Cafe Launcher. If you already downloaded the game with the official launcher, you can reuse the existing directory without uninstalling the official launcher first.

## 1. Check your platform <span id="_1-确认平台"></span> {#_1-check-your-platform}

| Platform | Architecture | Available packages |
| --- | --- | --- |
| Windows 10 1809+ / Windows 11 | x64 | Installer (`_setup.exe`), portable ZIP (`_win-x64.zip`) |
| macOS | Apple Silicon | `.app` ZIP (`_osx-arm64.zip`), Homebrew Cask (`cafe-launcher.rb`) |
| Linux | x64 | DEB, RPM, Arch package, AppImage, `tar.gz` |

The Windows x64 launcher and updater are published as Native AOT and need no separate .NET installation; macOS and Linux packages include the .NET Runtime (Linux AppImage also bundles a Native AOT updater helper). Before installing, make sure your target disk is writable with enough free space and your network can reach the selected download source.

> [!WARNING]
> macOS and Linux builds are experimental. macOS cannot launch the game. Linux requires separately installed UMU / Proton or Wine, and anti-cheat compatibility is not guaranteed on every setup.

## 2. Download the right package <span id="_2-下载正确的文件"></span> {#_2-download-the-right-package}

Open [GitHub Releases](https://github.com/bluearchive-cafe/Cafe.Launcher.Avalonia/releases) and download the package for your platform:

| Filename | Use case |
| --- | --- |
| `Cafe.Launcher_v*_setup.exe` | Standard Windows installation (recommended for most Windows users) |
| `Cafe.Launcher_v*_win-x64.zip` | Portable Windows build (no installation required) |
| `Cafe.Launcher_v*_osx-arm64.zip` | Apple Silicon Mac application bundle |
| `cafe-launcher.rb` | macOS Homebrew Cask formula |
| `Cafe.Launcher_v*_linux-x64.deb` | Debian, Ubuntu, and derivatives |
| `Cafe.Launcher_v*_linux-x64.rpm` | Fedora, openSUSE, and RPM distributions |
| `Cafe.Launcher_v*_linux-x64.pkg.tar.zst` | Arch Linux |
| `Cafe.Launcher_v*_linux-x64.AppImage` | Single-file portable Linux image |
| `Cafe.Launcher_v*_linux-x64.tar.gz` | Manual Linux archive |

Choose the latest stable release for everyday use; builds tagged `beta` or similar are prereleases for testing. Every release includes `SHA256SUMS` to verify downloaded files. Older releases may use the `Cafe.Launcher.Avalonia` filename prefix.

## 3. Install the launcher <span id="_3-安装启动器"></span> {#_3-install-the-launcher}

Application files, user data, and game files are stored separately. Exit the previous version before upgrading.

### Windows installer <span id="windows-安装版"></span> {#windows-installer}

1. Run `Cafe.Launcher_v*_setup.exe` and choose the installer language (English, Simplified Chinese, or Japanese). This affects only the installer; choose the launcher UI language during first-run setup.
2. Accept the administrator prompt and verify the destination directory (default `C:\Program Files\Cafe Launcher`).
3. Optionally create a desktop shortcut, finish, and launch Cafe Launcher.

Installation, upgrades, and uninstallation apply to all users and require administrator privileges. Upgrading over an existing installation preserves separate user data and game files.

::: details View installer screenshots (Chinese interface)
![Installer language](../../assets/screenshots/installer-language.webp)
![Destination](../../assets/screenshots/installer-destination.webp)
![Additional tasks](../../assets/screenshots/installer-tasks.webp)
![Finished](../../assets/screenshots/installer-finished.webp)
:::

### Windows portable build <span id="windows-便携版"></span> {#windows-portable-build}

Extract the complete ZIP archive to a writable directory and run `Cafe.Launcher.exe`. Do not launch it from an archive preview window, and keep all accompanying dependencies and the video runtime intact.

The portable build has no standard uninstall entry, though settings and logs still live in the system user data directory. Verified in-app updates work for both portable and installed builds; for manual replacement, exit first and replace the entire application folder.

### Windows security warnings: SmartScreen and Smart App Control <span id="windows-安全提示"></span> {#windows-security-warnings}

Cafe Launcher's Windows packages are currently not Authenticode-signed. Microsoft Defender SmartScreen may display "Windows protected your PC" or "Unknown publisher", and Smart App Control on Windows 11 may block the installer or `Cafe.Launcher.exe` outright. These warnings stem from signing and reputation checks and do not indicate malware.

1. Download only from the official [Releases](https://github.com/bluearchive-cafe/Cafe.Launcher.Avalonia/releases) page, check the filename and version, and verify the file with the same release's `SHA256SUMS` if needed.
2. When SmartScreen offers **More info**, expand it and select **Run anyway** only after confirming the source and checksum.
3. For the portable ZIP, open **Properties** before extracting and check **Unblock**; otherwise extracted files may retain the internet-origin mark and prompt individually.
4. Smart App Control usually offers no **Run anyway** option. Turning it off reduces system protection against unsigned programs, and re-enabling it normally requires resetting or reinstalling Windows. Whether to disable it is your decision and risk.
5. Enterprise, school, or security-software policies may prohibit unsigned executables completely; the steps above cannot bypass those policies.

> [!WARNING]
> The maintainers do not recommend disabling SmartScreen, Smart App Control, or antivirus protection globally just to use this app. Bypassing system warnings or downloading from third-party mirrors increases security risk; you are responsible for any system damage, data loss, or account issues. If the signing policy changes, the release notes are authoritative.

### macOS

Extract `Cafe.Launcher_v*_osx-arm64.zip` and move `Cafe Launcher.app` into Applications (Apple Silicon only). Alternatively, download `cafe-launcher.rb` from the same release and run with Homebrew:

```bash
brew install --cask ./cafe-launcher.rb
```

The cask installs its mpv dependency; the ZIP already bundles the video runtime. The macOS build can install, update, and repair game files, but cannot currently launch the Windows game client.

### Linux

| Package | Installation or launch |
| --- | --- |
| DEB / RPM | Install with your distribution's package manager (pulls the `libmpv` dependency automatically) |
| Arch package | `sudo pacman -U ./Cafe.Launcher_v<version>_linux-x64.pkg.tar.zst` (substitute the actual filename) |
| AppImage | Mark executable and run directly |
| `tar.gz` | Extract the full archive and run `Cafe.Launcher` |

System packages provide the `cafe-launcher` command. The bundled portable video runtime requires glibc 2.35 and a libstdc++ providing `GLIBCXX_3.4.29`; on older systems it falls back to a compatible system `libmpv` at fixed system paths, or otherwise to the static background. If no window appears, launch from a terminal and install any missing graphics or font libraries reported there.

Linux x64 AppImage, DEB, RPM (Fedora-based DNF), and Arch packages support `SHA256SUMS`-verified in-app updates: AppImage replaces the current image in place via its bundled updater helper, while system packages run the corresponding package manager with `sudo` in an interactive terminal. `tar.gz` requires manual updates from the release page.

Linux packages do not install Wine, UMU, or Proton. Prepare a [compatibility runtime](/en/cafe-launcher/settings#compatibility-runtime-linux-only) before launching the game. System packages and AppImage default to suggesting `YostarGames/BlueArchive_JP` under your home directory.

## 4. Complete first-time setup <span id="_4-完成首次设置"></span> {#_4-complete-first-time-setup}

The first-run setup wizard guides you through seven steps:

| Step | What to configure |
| --- | --- |
| 1. Welcome | Overview of the global options ahead |
| 2. Language | Launcher interface language (defaults to Automatic; updates live) |
| 3. User Agreement and Privacy Policy | Displays embedded legal documents; **scroll to the end** to enable the consent checkbox (cannot continue or skip until accepted) |
| 4. Game Install Path | Choose a base directory or existing game installation and verify the normalized `YostarGames/BlueArchive_JP` path and status |
| 5. Download Source | Choose Official (original JP resources) or Cafe (BlueArchive.Cafe Chinese-localized resources) |
| 6. Proxy | Choose Automatic system proxy, Direct connection (no proxy), or System proxy (prefer manual settings) |
| 7. Review Your Settings | Verify all choices, use **Edit** to jump back to any step, then click **Finish** |

Chinese UI cultures default to (and recommend) the Cafe download source; other languages default to Official. Stable builds default to the Stable update channel and prerelease builds to Beta. Theme and motion are configured later under **Settings → Appearance**.

Once you accept the User Agreement and Privacy Policy, you may click **Skip Setup** or press Esc to apply defaults after confirmation. Exiting before accepting closes the launcher without saving settings. If the agreement version updates in a later release, normal startup shows only the agreement step and keeps all existing settings once accepted.

## 5. Detect or install the game <span id="_5-识别或安装游戏"></span> {#_5-detect-or-install-the-game}

- **Existing game files**: Pick your existing `BlueArchive_JP` directory during the wizard's Game Install Path step, choose **Locate installed game** in the first-install preparation dialog, or set it later under **Settings → Game**. The launcher reads `manifest.json` and `game-launcher-config.json` to recognize valid installations without redownloading the full game; incomplete files are filled in against the current manifest.
- **Fresh installation**: Click **Install Game** in the main window, review or edit the path in the preparation dialog, check download size, required space, and **Create desktop shortcut**, then click **Start installation**. Pause and resume are available during download.

![Game download progress (Chinese interface)](../../assets/screenshots/download-progress.webp)

*Note: Screenshots show the Chinese interface and may come from earlier versions.*

Continue with [Game Operations](/en/cafe-launcher/operations) for day-to-day workflows or [Settings Reference](/en/cafe-launcher/settings) for every option.
