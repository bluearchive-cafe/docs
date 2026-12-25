# macOS Installation <span id="macos-平台安装文档"></span> {#macos-installation}

On Mac you run the iOS localization client, which requires an **Apple Silicon (M-series)** Mac. Intel Macs cannot run PlayCover; use Boot Camp with Windows and follow the [Windows guide](/en/platform/windows) instead.

> [!NOTE]
> This page covers playing the game on macOS. There is also an experimental [Cafe Launcher macOS build](/en/cafe-launcher/installation#macos) for managing game files, but it **cannot launch the game**.

## Installation <span id="一、安装"></span> {#installation}

### 1. PlayCover (recommended) <span id="_1-playcover-安装"></span> {#playcover}

<div class="doc-actions">
  <a class="doc-btn brand" href="https://download.bluearchive.cafe/playcover/latest">Download Modified PlayCover</a>
  <a class="doc-btn alt" href="https://bluearchive.cafe/playcover">App source URL</a>
</div>

1. Download the **modified PlayCover** (currently the 4.0.0 build) from the link above and follow the instructions inside the `.dmg`.
2. Add the app source `https://bluearchive.cafe/playcover` inside PlayCover (the DMG includes source setup and usage instructions). Installing from the source supports automatic updates.
3. The app uses bundle ID `cafe.YostarJP.BlueArchive` and won't overwrite the official app.

> [!WARNING]
> **Use the modified PlayCover provided here.** It includes compatibility patches for our localized package (including a bundled dylib that bypasses the package-integrity check crash) and is **not compatible with stock PlayCover or PlayCover Nightly**—keep its app installs separate from official PlayCover.

### 2. Manual installation <span id="_2-手动安装"></span> {#manual-installation}

<div class="doc-actions">
  <a class="doc-btn brand" href="https://download.bluearchive.cafe/macos/latest">Download macOS IPA</a>
</div>

Import the downloaded IPA into PlayCover (still strongly recommended to use the modified PlayCover to avoid crashes), or sideload with a tool like Impactor. Manual installs **do not auto-update**, and 7-day refresh limits apply when sideloading.

### 3. Fallback: manual text resource pack <span id="_3-备用方案"></span> {#fallback-method}

**Text only, broken fonts**, no control panel, Chinese voices, localized media, or auto-updates. For temporary use only.

Extract `TableBundles.zip` from [Releases](https://github.com/bluearchive-cafe/bluearchive-cafe/releases) into `~/Library/Containers/ブルアカ/Data/Documents/TableBundles/`. If that folder path differs under your user container, locate the matching `ブルアカ` container under `~/Library/Containers/`.

## FAQ <span id="二、常见问题"></span> {#faq}

### PlayCover does not start <span id="_1-无法启动-playcover"></span> {#playcover-does-not-start}

- Confirm your Mac uses **Apple Silicon**; Intel Macs cannot run PlayCover.
- If macOS reports the app is damaged or unverified, make sure you downloaded from the link above and allow it under **System Settings → Privacy & Security** (or follow PlayCover's official quarantine-attribute instructions).

### “Use of unauthorized apps” appears and the game closes <span id="_2-启动后弹窗提示-use-of-unauthorized-apps-并闪退"></span> {#use-of-unauthorized-apps-appears-and-the-game-closes}

Commonly caused by **PlayCover Nightly**, mixing stock and modified PlayCover, or modifying the app bundle manually. Remove the current app and reinstall cleanly from the app source using our **modified PlayCover**.
