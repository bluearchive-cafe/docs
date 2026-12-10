# Cafe Launcher

Cafe Launcher is a community-built third-party desktop launcher for Blue Archive JP. The main window shows installation status, game version, notices, and running status; it can reuse an existing official installation or install the game from scratch.

[Download](https://github.com/bluearchive-cafe/Cafe.Launcher.Avalonia/releases) · [Installation and first run](/en/cafe-launcher/installation) · [Troubleshooting](/en/cafe-launcher/faq)

> [!IMPORTANT]
> This community project is not affiliated with Nexon, Nexon Games, Yostar, or the official Blue Archive team. It does not modify the game process or inject code into it. Read the [User Agreement](https://github.com/bluearchive-cafe/Cafe.Launcher.Avalonia/blob/main/TERMS.md) and [Privacy Policy](https://github.com/bluearchive-cafe/Cafe.Launcher.Avalonia/blob/main/PRIVACY.md) before use; the Chinese versions are authoritative.

![Cafe Launcher main window](../../assets/screenshots/main-window.webp)

Shared screenshots show the Chinese interface and may come from earlier versions. Follow the text for current controls and settings groups.

## Start here <span id="从这里开始"></span> {#start-here}

| Your goal | Guide |
| --- | --- |
| Download, reuse existing files, or install for the first time | [Installation and first run](/en/cafe-launcher/installation) |
| Change paths, networking, backgrounds, colors, or motion | [Settings](/en/cafe-launcher/settings) |
| Download, repair, launch, or use the tray | [Game operations](/en/cafe-launcher/operations) |
| Choose Chinese-localized resources and enter a UID | [Resource Panel](/en/cafe-launcher/resource-panel) |
| Remove game files, the launcher, or local data | [Uninstall and data](/en/cafe-launcher/uninstall) |
| Troubleshoot, export logs, and report a problem | [FAQ](/en/cafe-launcher/faq), [feedback](/en/cafe-launcher/feedback) |
| Windows shows an unknown publisher or SmartScreen / Smart App Control blocks the app | [Windows security warnings](/en/cafe-launcher/installation#windows-security-warnings) |

## Features <span id="主要能力"></span> {#features}

Availability depends on the platform. Windows is supported; macOS and Linux limitations are listed below.

### Game management <span id="游戏管理"></span> {#game-management}

Install, incrementally update, repair, launch, terminate the game, and uninstall from the main window. Launch verification checks file existence and size; repair checks file contents using CRC64. Game uninstall removes the whole game directory, with its scope and path shown before confirmation.

### Downloads and networking <span id="下载与网络"></span> {#downloads-and-networking}

Choose Official or Cafe download sources, use up to 10 concurrent transfers, limit speed, pause, and resume. Normal exit preserves a recoverable download task; actively stopping discards that task's recovery record. See [network settings](/en/cafe-launcher/settings#download-and-network).

### Desktop experience <span id="桌面体验"></span> {#desktop-experience}

Use English, Simplified Chinese, Traditional Chinese, or Japanese; system/light/dark themes; wallpaper-derived colors; custom images; and local video backgrounds. Preview appearance changes, then save or discard them.

A system tray, local log viewer, and ZIP diagnostics export are included. Windows and Linux x64 (AppImage, DEB, RPM, Arch) can download and verify launcher updates in-app; macOS and Linux `tar.gz` use manual installation from the release page.

### Chinese localization resources <span id="汉化资源"></span> {#chinese-localization-resources}

The Cafe download source provides game text, main-story Chinese voice, and image/video resources. Toggle each in the [Resource Panel](/en/cafe-launcher/resource-panel) using an eight-uppercase-letter localization UID, distinct from the numeric in-game account UID.

## Platform status <span id="平台状态"></span> {#platform-status}

| Platform | Architecture | Scope |
| --- | --- | --- |
| Windows 10 1809+ / Windows 11 | x64 | Supported, including game launch, video backgrounds, and in-app updates |
| macOS | Apple Silicon | Experimental; install, update, and repair; no game launch |
| Linux | x64 | Experimental; game launch through separately installed UMU / Proton or Wine, with in-app updates for AppImage, DEB, RPM, and Arch |

The Windows x64 launcher and updater are published as Native AOT and require no separate .NET installation; macOS and Linux packages include the .NET Runtime (Linux AppImage also bundles a Native AOT updater helper). Linux anti-cheat compatibility depends on the runner, Proton build, drivers, and game version; historical hardware testing does not establish support for every combination. See [Compatibility runtime](/en/cafe-launcher/settings#compatibility-runtime-linux-only).

## Project links <span id="项目链接"></span> {#project-links}

- [Source and Issues](https://github.com/bluearchive-cafe/Cafe.Launcher.Avalonia)
- [Downloads and release notes](https://github.com/bluearchive-cafe/Cafe.Launcher.Avalonia/releases)
- [User Agreement](https://github.com/bluearchive-cafe/Cafe.Launcher.Avalonia/blob/main/TERMS.md)
- [Privacy policy (Chinese)](https://github.com/bluearchive-cafe/Cafe.Launcher.Avalonia/blob/main/PRIVACY.md)
- [Third-party licenses](https://github.com/bluearchive-cafe/Cafe.Launcher.Avalonia/blob/main/THIRD-PARTY-NOTICES.md)
