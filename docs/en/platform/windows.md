# Windows Installation <span id="windows-平台安装文档"></span> {#windows-installation}

Supports Windows 10 / 11 (x64). On Windows you can run the modified localization client directly, or run the **official JP client with Cafe download source** through Cafe Launcher to receive localized resources.

## Installation <span id="一、安装"></span> {#installation}

### 1. Cafe Launcher (recommended) <span id="_1-cafe-launcher-安装"></span> {#cafe-launcher}

<div class="doc-actions">
  <a class="doc-btn brand" href="https://github.com/bluearchive-cafe/Cafe.Launcher.Avalonia/releases">Download Cafe Launcher</a>
  <a class="doc-btn alt" href="/en/cafe-launcher/installation">Installation guide</a>
</div>

[Cafe Launcher](/en/cafe-launcher/) is the community desktop launcher maintained by BlueArchive.Cafe. It handles one-click install, update, and repair, and provides a [Resource Panel](/en/cafe-launcher/resource-panel) to toggle the three localization categories without opening in-game notices.

> [!IMPORTANT]
> On Chinese systems the first-run wizard defaults to the **Cafe download source** (which serves localized resources); on other languages it defaults to **Official** (original Japanese, no control panel). Switching sources later requires a **Repair** pass to align local files.

### 2. Modified official launcher <span id="_2-启动器安装"></span> {#alternative-windows-launcher}

<div class="doc-actions">
  <a class="doc-btn brand" href="https://download.bluearchive.cafe/launcher/latest">Download launcher ZIP</a>
</div>

Download `BlueArchive_JP_Gamelauncher.zip` (a modified official game launcher, currently based on v1.7.2, which downloads and updates the localization client for you).

1. **Extract the ZIP fully** to a local folder before running the launcher executable—do not run it inside a ZIP preview window.
2. You can overwrite the official launcher or keep it in a separate directory with a desktop shortcut.
3. If the game reports `VP9コーデックのインストールが必要です` (VP9 codec required), install free [VP9 Video Extensions from Microsoft Store](https://apps.microsoft.com/detail/9n4d0msmp0pt) and restart the game.

### 3. Fallback: manual text resource pack <span id="_3-备用方案"></span> {#fallback-method}

Works with the official client for emergencies only: **text only, broken fonts**, no translated notices, Chinese voices, images/videos, control panel, or login acceleration, and no automatic text updates.

Download `TableBundles.zip` from [Releases](https://github.com/bluearchive-cafe/bluearchive-cafe/releases) and extract it into `<install directory>\BlueArchive_JP\BlueArchive_Data\StreamingAssets\TableBundles\`.

## FAQ <span id="二、常见问题"></span> {#faq}

### Localization and the control panel are missing <span id="_1-启动游戏后没有汉化功能及控制面板"></span> {#localization-and-the-control-panel-are-missing}

- **Cafe Launcher users**: Ensure **Settings → Download & Network → Download source** is **Cafe**, run **Repair**, and enable resources in the [Resource Panel](/en/cafe-launcher/resource-panel).
- **Modified official launcher users**: Click **Repair** in the launcher to check resource integrity, and verify you enabled localization in the [control panel](/en/guide/) followed by a game restart.

### “セキュリティモジュールの初期化に失敗しました” appears, or the game closes <span id="セキュリティモジュールの初期化に失敗しました-appears-or-the-game-closes"></span><span id="_2-启动游戏后弹窗提示-セキュリティモジュールの初期化に失敗しました-或弹窗闪退"></span> {#anti-cheat-init-failed}

The anti-cheat module failed to initialize. Try these steps:

1. Fully exit the game (including tray processes) and restart your PC.
2. Close other games' anti-cheat services, trainers, debuggers, or suspicious background tools.
3. Check system clock and antivirus quarantine logs to ensure files in the game folder were not blocked or corrupted; run **Repair** in your launcher if needed.
