# Installation and First Run <span id="安装与首次使用"></span> {#installation-and-first-run}

This guide walks through downloading and installing Cafe Launcher, completing the first-run wizard, and pointing it to a game folder. If you already have the game from the official launcher, **you do not need to uninstall the official launcher**—Cafe Launcher can reuse that folder.

## 1. Check your platform <span id="_1-确认平台"></span> {#_1-check-your-platform}

| Platform | Arch | Packages | Extra .NET needed? |
| --- | --- | --- | --- |
| Windows 10 1809+ / Windows 11 | x64 | Installer `_setup.exe`, portable `_win-x64.zip` | No (Native AOT) |
| macOS (experimental, cannot launch game) | Apple Silicon | `_osx-arm64.zip`, `cafe-launcher.rb` (Homebrew) | No (bundled runtime) |
| Linux (experimental) | x64 | DEB, RPM, Arch package, AppImage, `tar.gz` | No (bundled runtime) |

Ensure the target drive is writable with ample free space (keep 10–20 GB extra beyond the game's size for update staging files) and a stable connection to your chosen download source.

## 2. Download the right package <span id="_2-下载正确的文件"></span> {#_2-download-the-right-package}

Open [GitHub Releases](https://github.com/bluearchive-cafe/Cafe.Launcher.Avalonia/releases) and pick the latest stable build for your OS:

| File name | Use case |
| --- | --- |
| `Cafe.Launcher_v*_setup.exe` | Standard Windows install (recommended) |
| `Cafe.Launcher_v*_win-x64.zip` | Portable Windows build |
| `Cafe.Launcher_v*_osx-arm64.zip` / `cafe-launcher.rb` | Apple Silicon Mac |
| `Cafe.Launcher_v*_linux-x64.deb` / `.rpm` / `.pkg.tar.zst` | Debian/Ubuntu, Fedora/openSUSE, Arch |
| `Cafe.Launcher_v*_linux-x64.AppImage` / `.tar.gz` | Portable Linux |

Choose releases without a `beta` tag for everyday use. Each release provides `SHA256SUMS` so you can verify downloads (older releases may use a `Cafe.Launcher.Avalonia` filename prefix).

## 3. Install the launcher <span id="_3-安装启动器"></span> {#_3-install-the-launcher}

Application files, user data, and the game folder are stored separately. Exit any running older version before upgrading.

### Windows installer <span id="windows-安装版"></span> {#windows-installer}

1. Run `Cafe.Launcher_v*_setup.exe` and pick the installer's language (installer UI only).
2. Accept the admin prompt and confirm the install directory (default `C:\Program Files\Cafe Launcher`).
3. Optionally create a desktop shortcut and finish. Install, upgrade, and uninstall apply to all users and require administrator rights; upgrading preserves game files and user data.

::: details View installer screenshots (Chinese interface)
![Installer language](../../assets/screenshots/installer-language.webp)
![Destination](../../assets/screenshots/installer-destination.webp)
![Additional tasks](../../assets/screenshots/installer-tasks.webp)
![Finished](../../assets/screenshots/installer-finished.webp)
:::

### Windows portable build <span id="windows-便携版"></span> {#windows-portable-build}

Extract the entire ZIP to a writable directory and run `Cafe.Launcher.exe`. Do not launch from an archive preview window or delete bundled dependencies/video runtimes. There is no uninstaller entry (delete the folder to remove it), though settings and logs still live in the system user data directory.

### Windows security warnings: SmartScreen and Smart App Control <span id="windows-安全提示"></span> {#windows-security-warnings}

Windows packages are **not Authenticode-signed**. Microsoft Defender SmartScreen may show "Windows protected your PC" / "Unknown publisher", and Windows 11 Smart App Control may block execution outright. These stem from reputation/signing checks, not malware detection.

1. Download only from official [Releases](https://github.com/bluearchive-cafe/Cafe.Launcher.Avalonia/releases) and verify against `SHA256SUMS`.
2. On SmartScreen, click **More info → Run anyway** after verifying the source and checksum.
3. For portable ZIPs, right-click **Properties → Unblock** before extracting to avoid per-file prompts.
4. **Smart App Control typically offers no "Run anyway".** Turning it off reduces protection against unsigned apps and re-enabling it usually requires resetting or reinstalling Windows. Enterprise or security policies that block unsigned executables cannot be bypassed by these steps.

> [!WARNING]
> Maintainers do not recommend globally disabling Windows security protections just to run this app. If you choose to bypass prompts, you do so at your own risk.

### macOS <span id="macos"></span> {#macos}

Extract `Cafe.Launcher_v*_osx-arm64.zip` and move `Cafe Launcher.app` to Applications (Apple Silicon only). Alternatively download `cafe-launcher.rb` and run `brew install --cask ./cafe-launcher.rb` (the cask installs its `mpv` dependency; the ZIP bundles its video runtime). The macOS build can install, update, and repair game files, but **cannot launch the Windows game client**.

### Linux <span id="linux"></span> {#linux}

| Package | Install or run | In-app update |
| --- | --- | --- |
| DEB / RPM | Install via package manager (pulls `libmpv`); run `cafe-launcher` | Supported (interactive terminal with `sudo`) |
| Arch package | `sudo pacman -U ./Cafe.Launcher_v*_linux-x64.pkg.tar.zst` | Supported |
| AppImage | `chmod +x` and run directly | Supported (replaces image in place) |
| `tar.gz` | Extract fully and run `Cafe.Launcher` | Manual download required |

Bundled video runtimes need glibc 2.35 and `GLIBCXX_3.4.29` (libstdc++), falling back to system `libmpv` or static background when unavailable. If no window appears, run from a terminal and install missing graphics/font libraries. Linux packages do **not** bundle Wine, UMU, or Proton—see [Compatibility runtime](/en/cafe-launcher/settings#compatibility-runtime-linux-only).

## 4. Complete first-time setup <span id="_4-完成首次设置"></span> {#_4-complete-first-time-setup}

The first launch shows a 7-step wizard:

| Step | Notes |
| --- | --- |
| 1. Welcome | Overview of what will be configured |
| 2. Language | UI language (defaults to system; Simplified/Traditional Chinese, English, Japanese) |
| 3. Terms & Privacy Policy | You must **scroll to the end** to check agreement. After agreeing, you can **Skip wizard** or press Esc to enter the main window |
| 4. Game install path | Pick a directory; normalized to end with `YostarGames/BlueArchive_JP` |
| 5. Download source | **Official** (original Japanese files) or **Cafe** (BlueArchive.Cafe localization resources). Default is Cafe on Chinese systems, Official otherwise |
| 6. Proxy | Automatic system proxy, direct (no proxy), or system proxy (prefer manual settings) |
| 7. Confirm settings | Review and click Finish |

Stable builds default to the stable update channel and prerelease builds to the beta channel. Quitting before agreeing to the terms closes the launcher without saving anything; future terms updates re-prompt only for agreement, keeping all your other settings.

## 5. Detect or install the game <span id="_5-识别或安装游戏"></span> {#_5-detect-or-install-the-game}

- **Reuse an existing install**: Choose your existing `BlueArchive_JP` folder in the wizard's path step, **Locate installed game** in the install dialog, or **Settings → Game**. The launcher reads `manifest.json` and `game-launcher-config.json` and downloads only missing or mismatched files.
- **Fresh install**: Click **Install Game** on the main window, review path, download size, disk space, and **Create desktop shortcut**, then click **Start Install**.

> [!IMPORTANT]
> Never run the official launcher and Cafe Launcher against the **same game directory at the same time** for downloads, repairs, or uninstalls.

Next, see [Game Operations](/en/cafe-launcher/operations) and enable localization in the [Resource Panel](/en/cafe-launcher/resource-panel).
