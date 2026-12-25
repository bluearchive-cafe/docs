# Cafe Launcher

Cafe Launcher is a community-maintained third-party desktop launcher for Blue Archive JP, built by the BlueArchive.Cafe project. It installs, updates, repairs, and launches the game, and manages Chinese localization through its [Resource Panel](/en/cafe-launcher/resource-panel). The latest stable release is **v1.6.1**.

<div class="doc-actions">
  <a class="doc-btn brand" href="https://github.com/bluearchive-cafe/Cafe.Launcher.Avalonia/releases">Download from Releases</a>
  <a class="doc-btn alt" href="/en/cafe-launcher/installation">Installation and First Run</a>
  <a class="doc-btn alt" href="/en/cafe-launcher/faq">FAQ</a>
</div>

![Cafe Launcher main window](../../assets/screenshots/main-window.webp)

*Screenshot for illustration (Chinese UI); refer to the text for current button and group locations.*

> [!IMPORTANT]
> Cafe Launcher is not affiliated with or endorsed by Nexon, NEXON Games, Yostar, or Blue Archive. The launcher itself does not inject code into the game process, but you are responsible for evaluating the risk of third-party tools and localization resources. See the [Terms](https://github.com/bluearchive-cafe/Cafe.Launcher.Avalonia/blob/main/TERMS.md) and [Privacy Policy](https://github.com/bluearchive-cafe/Cafe.Launcher.Avalonia/blob/main/PRIVACY.md).

## Start here <span id="从这里开始"></span> {#start-here}

| Goal | Page |
| --- | --- |
| Download packages, complete the setup wizard, or import an existing install | [Installation and First Run](/en/cafe-launcher/installation) |
| SmartScreen / Unknown publisher / Smart App Control warnings | [Windows security warnings](/en/cafe-launcher/installation#windows-security-warnings) |
| Download, update, repair, launch, terminate game, task and tray behavior | [Game Operations](/en/cafe-launcher/operations) |
| Paths, proxies, theme/background, video volume, advanced options | [Settings Reference](/en/cafe-launcher/settings) |
| Enter your localization UID and toggle text, voices, images/videos | [Resource Panel](/en/cafe-launcher/resource-panel) |
| Uninstall game or launcher, locate local data | [Uninstall and Data](/en/cafe-launcher/uninstall) |
| Export diagnostic logs and file an issue | [FAQ](/en/cafe-launcher/faq), [Feedback Guide](/en/cafe-launcher/feedback) |

## Platform status <span id="平台状态"></span> {#platform-status}

| Platform | Architecture | Support level | Game launch | In-app launcher updates |
| --- | --- | --- | --- | --- |
| Windows 10 1809+ / Windows 11 | x64 | **Officially supported** | Native launch | Installer and portable |
| Linux | x64 | Experimental | Requires your own UMU / Proton or Wine | AppImage, DEB, RPM, Arch supported; `tar.gz` manual |
| macOS | Apple Silicon | Experimental | **Not supported** (file management only) | Manual from Releases page |

Windows binaries are Native AOT (no .NET install needed); Linux and macOS bundles include the .NET Runtime. Anti-cheat compatibility on Linux varies with runner, Proton, drivers, and game versions—see [Compatibility runtime](/en/cafe-launcher/settings#compatibility-runtime-linux-only).

## Features <span id="主要能力"></span> {#features}

- **Game management**: Install, incremental update, CRC64 repair, launch verification, and terminating leftover processes. Reuses existing official launcher folders.
- **Two download sources**: **Official** serves original Yostar files; **Cafe** serves BlueArchive.Cafe localization resources and works with the Resource Panel.
- **Desktop experience**: Simplified Chinese, Traditional Chinese, English, and Japanese UI; theme/wallpaper colors; local video backgrounds; system tray; built-in log viewer and ZIP export.

## Publisher transfer notice <span id="发行商变更"></span> {#publisher-transfer}

On **January 20, 2027**, JP publishing moves from Yostar to NEXON: Yostar ID login ends and the current official PC client environment is retired. Watch official and repository announcements for Cafe Launcher support afterward. See the [publisher transfer guide](https://bluearchive.cafe/news/publisher-transfer-2027/) (Chinese).

## Project links <span id="项目链接"></span> {#project-links}

- [Source and Issues](https://github.com/bluearchive-cafe/Cafe.Launcher.Avalonia) · [Releases](https://github.com/bluearchive-cafe/Cafe.Launcher.Avalonia/releases)
- [Terms](https://github.com/bluearchive-cafe/Cafe.Launcher.Avalonia/blob/main/TERMS.md) · [Privacy Policy](https://github.com/bluearchive-cafe/Cafe.Launcher.Avalonia/blob/main/PRIVACY.md) · [Third-party notices](https://github.com/bluearchive-cafe/Cafe.Launcher.Avalonia/blob/main/THIRD-PARTY-NOTICES.md)
