# Cafe Launcher

Cafe Launcher is a community-maintained third-party desktop launcher for Blue Archive JP. It brings installation, updates, repair, launching, and Chinese-localized resource management into one window. If you already installed the game with the official launcher, you can reuse the existing directory without downloading the game again.

[Download on Releases](https://github.com/bluearchive-cafe/Cafe.Launcher.Avalonia/releases) | [Installation and First Run](/en/cafe-launcher/installation) | [FAQ](/en/cafe-launcher/faq)

> [!IMPORTANT]
> This community project is not affiliated with Nexon, Nexon Games, Yostar, or the official Blue Archive team. It does not modify the game process or inject code into it. Read the [User Agreement](https://github.com/bluearchive-cafe/Cafe.Launcher.Avalonia/blob/main/TERMS.md) and [Privacy Policy](https://github.com/bluearchive-cafe/Cafe.Launcher.Avalonia/blob/main/PRIVACY.md) before use; the Simplified Chinese versions are authoritative.

![Cafe Launcher main window](../../assets/screenshots/main-window.webp)

*Note: Shared screenshots show the Chinese interface and may come from earlier versions. Follow the text for current controls, button locations, and settings groups.*

## Start here <span id="从这里开始"></span> {#start-here}

| Your goal | Guide |
| --- | --- |
| Download packages, complete setup, reuse existing files, or install from scratch | [Installation and First Run](/en/cafe-launcher/installation) |
| Windows shows an unknown publisher or SmartScreen / Smart App Control blocks the app | [Windows security warnings](/en/cafe-launcher/installation#windows-security-warnings) |
| Download, update, repair, launch, or terminate the game; use tray and log viewer | [Game Operations](/en/cafe-launcher/operations) |
| Configure paths, proxy, appearance, video backgrounds, and advanced options | [Settings Reference](/en/cafe-launcher/settings) |
| Enter your localization UID and toggle Chinese-localized resources | [Resource Panel](/en/cafe-launcher/resource-panel) |
| Remove the game, the launcher, or inspect local user data | [Uninstall and Data](/en/cafe-launcher/uninstall) |
| Troubleshoot errors, export diagnostics, or open an Issue | [FAQ](/en/cafe-launcher/faq), [Feedback Guide](/en/cafe-launcher/feedback) |

## Platform status <span id="平台状态"></span> {#platform-status}

| Platform | Architecture | Support level | Game launch | Video backgrounds | In-app launcher self-update |
| --- | --- | --- | --- | --- | --- |
| Windows 10 1809+ / Windows 11 | x64 | Supported | Native launch | Bundled | Installer and portable builds |
| Linux | x64 | Experimental | Separately installed UMU / Proton or Wine | Bundled in portable builds; package manager dependency for system packages | AppImage, DEB, RPM (DNF), and Arch; manual for `tar.gz` |
| macOS | Apple Silicon | Experimental | Unavailable (install, update, and repair only) | Bundled | Manual from the release page |

The Windows x64 launcher and updater are published as Native AOT and require no separate .NET installation; macOS and Linux builds bundle the .NET Runtime (Linux AppImage also bundles a Native AOT updater helper). Linux anti-cheat compatibility depends on the runner, Proton build, drivers, and game version; historical hardware testing does not guarantee every setup will work. See [Compatibility runtime](/en/cafe-launcher/settings#compatibility-runtime-linux-only).

## Features <span id="主要能力"></span> {#features}

### Game management <span id="游戏管理"></span> {#game-management}

Install, incremental update, repair, launch, terminate the game, and uninstall are centered in the bottom operation panel. Launch verification checks file existence and size; repair validates file contents with CRC64 against the remote manifest. Game uninstall removes the entire game directory by default and displays the exact path and scope before confirmation.

### Downloads and networking <span id="下载与网络"></span> {#downloads-and-networking}

Choose between the Official download source and the Cafe download source, with up to 10 concurrent transfers, speed limits, pause, and resume. Exiting normally preserves a recoverable download checkpoint; actively stopping discards that task's recovery record. See [Download and Network settings](/en/cafe-launcher/settings#download-and-network).

### Desktop experience <span id="桌面体验"></span> {#desktop-experience}

Supports English, Simplified Chinese, Traditional Chinese, and Japanese; system, light, and dark themes; motion preferences; wallpaper-derived accent colors; custom images; and local video backgrounds. Appearance edits preview live in Settings and persist only on Save. Includes a system tray, local log viewer, ZIP diagnostics export, and an isolated crash report window.

### Chinese localization resources <span id="汉化资源"></span> {#chinese-localization-resources}

When using the Cafe download source, open the [Resource Panel](/en/cafe-launcher/resource-panel) with an eight-uppercase-letter localization UID to toggle game text, main-story Chinese voice, and images and videos independently. The localization UID is distinct from your numeric in-game account UID.

## Project links <span id="项目链接"></span> {#project-links}

- [Source and Issues](https://github.com/bluearchive-cafe/Cafe.Launcher.Avalonia)
- [Releases and release notes](https://github.com/bluearchive-cafe/Cafe.Launcher.Avalonia/releases)
- [User Agreement (Chinese)](https://github.com/bluearchive-cafe/Cafe.Launcher.Avalonia/blob/main/TERMS.md)
- [Privacy Policy (Chinese)](https://github.com/bluearchive-cafe/Cafe.Launcher.Avalonia/blob/main/PRIVACY.md)
- [Third-party licenses](https://github.com/bluearchive-cafe/Cafe.Launcher.Avalonia/blob/main/THIRD-PARTY-NOTICES.md)
